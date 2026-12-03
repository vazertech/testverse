"use strict";
(function () {
  const $ = id => document.getElementById(id);
  const ua = navigator.userAgent || "";
  const ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const ios = ipad || /iPhone|iPod/.test(ua);
  const standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

  function guess() {
    if (ipad) return "iPad";
    if (ios) return "iPhone";
    if (/Android/.test(ua)) return /Mobile/.test(ua) ? "Android phone" : "Android tablet";
    if (/Macintosh/.test(ua)) return "Mac";
    if (/Windows/.test(ua)) return "Windows PC";
    if (/CrOS/.test(ua)) return "Chromebook";
    if (/Linux/.test(ua)) return "Linux PC";
    return "Browser";
  }
  const norm = s => String(s || "").toUpperCase().replace(/[\s-]/g, "");
  const shown = c => (c.length > 4 ? c.slice(0, 4) + "-" + c.slice(4, 8) : c);

  function say(text, bad) {
    const m = $("msg");
    m.textContent = text;
    m.classList.toggle("bad", !!bad);
  }

  function start() {
    const form = $("pair"), code = $("code"), name = $("name"), go = $("go");
    name.value = guess() + (standalone ? "" : ios ? " (Safari)" : "");
    if (ios && !standalone) {
      const h = $("hint");
      h.textContent = "Using Moo from your Home Screen? Add it first (Share → Add to Home Screen), then open it there and pair it: the Home Screen app keeps its own sign-in.";
      h.hidden = false;
    }
    code.addEventListener("input", () => {
      const c = norm(code.value).slice(0, 8);
      if (shown(c) !== code.value) code.value = shown(c);
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const c = norm(code.value);
      if (c.length !== 8 || [...c].some(ch => !ALPHABET.includes(ch))) { say("A code is 8 letters and digits, like ABCD-EFGH.", true); code.focus(); return; }
      go.disabled = true;
      say("Pairing…");
      fetch("/api/login", { method: "POST", credentials: "same-origin", cache: "no-store",
                            headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: c, name: name.value }) })
        .then(r => r.json().catch(() => ({})).then(j => ({ r, j })))
        .then(({ r, j }) => {
          if (r.ok && j.ok) { say("Paired. Opening Moo…"); location.replace("/"); return; }
          go.disabled = false;
          say(j.detail || "That didn't work. Try again.", true);
        })
        .catch(() => { go.disabled = false; say("Moo can't be reached right now. Try again in a moment.", true); });
    });
    code.focus();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
