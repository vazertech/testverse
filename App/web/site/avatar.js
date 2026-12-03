(function () {
  "use strict";
  const C = window.MooFaceCore, $ = s => document.querySelector(s);
  class Avatar {
    constructor(face) {
      this.face = face; this.current = C.EX.soft; this.from = this.target = this.current;
      this.started = 0; this.duration = 400; this.gaze = { x: 0, y: 0 }; this.look = { x: 0, y: 0 };
      this.voice = 0; this.round = 0; this.blinkAt = 0; this.nextBlink = performance.now() + 1700 + Math.random()*4000;
      this.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches; this.last = 0; this.cache = new Map();
      this.frame = this.frame.bind(this); this.raf = requestAnimationFrame(this.frame);
      this.onVisibility=() => { cancelAnimationFrame(this.raf); if (!document.hidden) { this.last = 0; this.raf = requestAnimationFrame(this.frame); } };
      document.addEventListener("visibilitychange",this.onVisibility);
    }
    attr(el, name, value) { const k = el.id + name; if (this.cache.get(k) !== value) { el.setAttribute(name, value); this.cache.set(k, value); } }
    set(name, pose, duration = 420) {
      this.face.dataset.x = name; this.from = this.current; this.target = pose || C.EX[name] || C.EX.soft;
      this.started = performance.now(); this.duration = this.reduced ? 80 : duration;
    }
    gazeTo(x, y) { this.gaze = { x: C.clamp(x, -7, 7), y: C.clamp(y, -3.5, 3.5) }; }
    blink() { this.blinkAt = performance.now(); }
    speak(level, round = 0) { this.voice = C.clamp(level, 0, 1); this.round = C.clamp(round, 0, 1); }
    frame(now) {
      this.raf = requestAnimationFrame(this.frame);
      if (now - this.last < 32 || document.hidden) return;
      const dt = Math.min(64, now - (this.last || now)); this.last = now;
      let p = this.target;
      const t = C.clamp((now - this.started) / this.duration, 0, 1), ease = 1 - (1 - t) ** 3;
      if (t < 1) p = C.mix([this.from, this.target], [1 - ease, ease]);
      this.current = p;
      const direct = this.face.classList.contains("talk");
      if(direct)p={...p,left:C.EX.listening.left,right:C.EX.listening.right,icon:0,daze:0};
      const state = this.face.dataset.x;
      if (now > this.nextBlink && !["sleepy", "relieved", "giggle", "happy", "wink", "winkRight", "dizzy"].includes(state)) {
        this.blink(); this.nextBlink = now + (state === "listening" ? 3800 : 2400) + Math.random() * 4500;
        if (state === "shy" || Math.random() < .12) setTimeout(() => this.blink(), 230);
      } else if (now > this.nextBlink) this.nextBlink = now + 3500;
      const b = this.blinkAt ? (now - this.blinkAt) / 185 : 2, closing = b >= 0 && b < 1 ? Math.sin(Math.PI * b) ** .7 : 0;
      this.face.classList.toggle("blink",closing>.65);
      if(p!==this.drawnPose || closing!==this.drawnBlink){
        this.attr($("#pl"), "d", C.path(p.left, closing)); this.attr($("#pr"), "d", C.path(p.right, closing)); this.drawnPose=p;this.drawnBlink=closing;
      }
      this.look.x += ((direct ? 0 : this.gaze.x + p.gx) - this.look.x) * Math.min(1, dt / 140);
      this.look.y += ((direct ? 0 : this.gaze.y + p.gy) - this.look.y) * Math.min(1, dt / 160);
      const gx = C.clamp(this.look.x, -9, 9), gy = C.clamp(this.look.y, -5, 5);
      this.attr($("#look"), "transform", `translate(${gx.toFixed(2)} ${gy.toFixed(2)}) rotate(${p.tilt.toFixed(2)} 120 64)`);
      this.attr($("#body-motion"), "transform", `translate(0 ${p.lift.toFixed(2)}) translate(120 64) scale(${p.scale.toFixed(3)}) translate(-120 -64)`);
      this.face.style.setProperty("--blush-opacity", p.blush.toFixed(3)); this.face.style.setProperty("--warmth", p.warmth.toFixed(3));
      this.attr($("#brow-l"), "transform", `rotate(${p.browL.toFixed(2)} 67 17)`); this.attr($("#brow-r"), "transform", `rotate(${p.browR.toFixed(2)} 173 17)`);
      this.attr($("#momo-brow-l"), "transform", `rotate(${(p.browL*1.8).toFixed(2)} 98 39)`); this.attr($("#momo-brow-r"), "transform", `rotate(${(p.browR*1.8).toFixed(2)} 142 39)`);
      this.attr($("#iris-look"), "transform", `translate(${(gx*.20).toFixed(2)} ${(gy*.25).toFixed(2)})`);
      this.face.style.setProperty("--brow-opacity", p.browShow.toFixed(3));
      const speaking = this.face.classList.contains("talk"), v = this.voice, open = speaking ? Math.max(0, (v - .045) * 8) : p.mh;
      const w = speaking ? 5.8 - this.round * 2.7 + v * 1.4 : p.mw, curve = speaking ? 1.3 : p.curve;
      let mouth;
      if (open > .3) mouth = `M${-w},0 Q${-w},${-open * .7} 0,${-open * .55} Q${w},${-open * .7} ${w},0 Q${w},${open * 1.3} 0,${open * 1.3} Q${-w},${open * 1.3} ${-w},0Z`;
      else mouth = `M${-w},0 Q0,${curve * 2} ${w},0`;
      this.attr($("#pm"), "d", mouth); this.attr($("#pm"), "fill", open > .3 ? "var(--ink)" : "none"); this.attr($("#pm"), "opacity", String(speaking ? 1 : p.mouth));
    }
    destroy() { cancelAnimationFrame(this.raf);document.removeEventListener?.("visibilitychange",this.onVisibility); }
  }
  window.MooLegacyAvatarRig = Avatar;
  window.MooAvatarRig = class { constructor(face) { return document.querySelector("#reference-stage") ? new window.MooReferenceRig(face) : new Avatar(face); } };
})();
