window.MooDeskDisplay = class {
  constructor(rig, busy) {
    this.rig = rig;
    this.busy = busy;
    this.lastTouch = this.lastSeen = Date.now();
    this.present = false;
    try {
      this.always = window.MooDesk?.alwaysActive?.() ?? (localStorage.getItem("moo.desk.alwaysActive") === "true");
    } catch (_) { this.always = false; }
    const toggle = document.querySelector("#always-active");
    if (toggle) {
      toggle.checked = this.always;
      toggle.addEventListener("change", () => {
        this.always = toggle.checked;
        window.MooDesk?.setAlwaysActive?.(this.always);
        try { localStorage.setItem("moo.desk.alwaysActive", String(this.always)); } catch (_) {}
        this.activity();
      });
    }
    document.querySelector("#wake-screen").addEventListener("click", () => this.activity());
    document.addEventListener("keydown", () => this.activity());
    this.update();
  }
  activity() { this.lastTouch = Date.now(); this.update(); }
  presence(seenAgo) {
    const fresh = Number.isFinite(seenAgo) && seenAgo >= 0 && seenAgo < 5000;
    if (fresh) {
      this.lastSeen = Date.now() - seenAgo;
      if (!this.present) this.lastTouch = Date.now();
    }
    this.present = fresh;
    this.update();
  }
  update() {
    const now = Date.now();
    let mode = "active";
    if (!this.always && !this.busy()) {
      if (now - Math.max(this.lastTouch,this.lastSeen) >= 300000) mode = "blank";
      else if (now - this.lastTouch >= 120000) mode = "dim";
    }
    if (mode === this.mode) return;
    this.mode = mode;
    document.body.dataset.display = mode;
    window.MooDesk?.setDisplayMode?.(mode);
    this.rig.setResting?.(mode === "blank");
  }
};
