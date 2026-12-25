(() => {
  if (window.MooTales) return;
  const post = m => { try { webkit.messageHandlers.shell.postMessage(m); } catch (_) {} };
  const T = { on: () => window.__kosmosV2 === true };
  window.MooTales = T;
  const css = document.createElement("style");
  css.textContent = `
    #uiStatus.tales { gap: 14px; padding: 6px 4px 14px; }
    #uiStatus.tales > .v2-st { width: 72px; }
    #uiStatus.tales > .ios-story { display: none !important; }      /* Pulse and Markets are among the phone's own circles */
    #uiStatus.tales .v2-ring { width: 72px; height: 72px; padding: 0 !important; display: grid; place-items: center; transition: transform .22s cubic-bezier(.2,.8,.2,1); }
    #uiStatus.tales .v2-ring::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: none !important; -webkit-mask: none !important; mask: none !important;
      border: 2.5px solid var(--tale-off, #d2d2d2); box-sizing: border-box; }
    #uiStatus.tales .v2-st.new .v2-ring::before { border-color: #e60023; }
    #uiStatus.tales .v2-st:active .v2-ring { transform: scale(.94); }
    #uiStatus.tales .tale-disc { width: 60px; height: 60px; border-radius: 50%; background: #e60023; display: grid; place-items: center; overflow: hidden; position: relative; }
    #uiStatus.tales .tale-disc img { width: 28px; height: 28px; object-fit: contain; }
    #uiStatus.tales .v2-st.away .tale-disc { visibility: hidden; }
    #uiStatus.tales small { color: inherit; font-size: 13px; }
    :root[data-theme="dark"] #uiStatus.tales, .dark #uiStatus.tales { --tale-off: #3a3a3a; }
    @media (prefers-color-scheme: dark) { #uiStatus.tales { --tale-off: #3a3a3a; } #uiStatus.tales .v2-st.new .v2-ring::before, #uiStatus.tales .tale-disc { --r: #d10020; } #uiStatus.tales .tale-disc { background: var(--r); } }
    @media (prefers-reduced-motion: reduce) { #uiStatus.tales .v2-ring { transition: none; } }`;
  (document.head || document.documentElement).append(css);

  let phone = [], icons = {};
  const row = () => document.getElementById("uiStatus");
  const key = b => b.dataset.tale || (b.dataset.act === "today" ? "today" : b.dataset.story || b.dataset.id || "");
  const iconOf = b => b.dataset.tale ? "" : ({ today: "sun.max.fill", daily: "newspaper.fill", learn: "book.fill", "pulse-team": "person.2.fill", "week-diet": "fork.knife", "week-time": "clock.fill" })[key(b)]
    || (/remind/i.test(b.textContent) ? "bell.fill" : "bubble.left.fill");
  function draw() {
    const st = row();
    if (!st) return;
    const v2 = T.on();
    st.classList.toggle("tales", v2);
    if (!v2) { st.querySelectorAll("[data-tale]").forEach(x => x.remove()); return; }
    const have = new Map([...st.querySelectorAll("[data-tale]")].map(b => [b.dataset.tale, b]));
    let after = null;
    phone.forEach(p => {
      let b = have.get(p.id);
      have.delete(p.id);
      if (!b) {
        b = document.createElement("button");
        b.type = "button"; b.className = "v2-st"; b.dataset.tale = p.id;
        b.innerHTML = '<span class="v2-ring"><span class="tale-disc"><img alt=""></span></span><small></small>';
      }
      if (b.previousElementSibling !== after || b.parentNode !== st) { if (after) after.after(b); else st.prepend(b); }
      after = b;
      b.classList.toggle("new", !!p.fresh);
      const s = b.querySelector("small"), i = b.querySelector("img");
      if (s.textContent !== p.label) s.textContent = p.label;
      if (i.dataset.n !== p.icon) { i.dataset.n = p.icon; i.src = icons[p.icon] || ""; }
      b.setAttribute("aria-label", p.label + (p.fresh ? ", new" : ""));
    });
    have.forEach(b => b.remove());
    st.querySelectorAll(":scope > .v2-st:not([data-tale]):not(.ios-story)").forEach(b => {
      const r = b.querySelector(".v2-ring"), n = iconOf(b);
      if (!r || !icons[n] || (r.firstElementChild && r.firstElementChild.className === "tale-disc" && r.dataset.n === n)) return;
      r.dataset.n = n;
      r.innerHTML = '<span class="tale-disc"><img alt="" src="' + icons[n] + '"></span>';
    });
  }
  T.draw = draw;
  T.set = (rings, pics) => { phone = rings || []; if (pics) icons = Object.assign(icons, pics); draw(); };

  const all = () => {
    const st = row();
    if (!st) return [];
    const l = [...st.querySelectorAll(":scope > .v2-st:not(.ios-story)")].filter(key);
    return l.filter(b => b.classList.contains("new")).concat(l.filter(b => !b.classList.contains("new")));
  };
  const find = id => all().find(b => key(b) === id);
  const place = b => {
    const d = b && (b.querySelector(".tale-disc") || b.querySelector(".v2-ring"));
    if (!d) return null;
    const r = d.getBoundingClientRect();
    return r.width ? [r.left, r.top, r.width, r.height] : null;
  };
  addEventListener("click", e => {
    if (!T.on()) return;
    const b = e.target.closest && e.target.closest("#uiStatus > .v2-st");
    if (!b || b.dataset.iosPass) return;
    e.preventDefault(); e.stopImmediatePropagation();
    let muted = false;
    try { muted = localStorage.getItem("ios.stories.muted") === "1"; } catch (_) {}
    post({ tales: { act: "open", at: key(b), rect: place(b), muted, rings: all().map(x => ({ id: key(x), label: (x.querySelector("small")?.textContent || "").trim(), icon: iconOf(x), fresh: x.classList.contains("new"), mine: !!x.dataset.tale })) } });
  }, true);

  T.place = id => {
    const b = find(id), st = row();
    all().forEach(x => x.classList.toggle("away", x === b));
    if (!b || !st) return null;
    const r = b.getBoundingClientRect(), s = st.getBoundingClientRect();
    if (r.left < s.left + 8 || r.right > s.right - 8) st.scrollLeft += r.left - s.left - (s.width - r.width) / 2;
    return place(b);
  };
  T.closed = () => { all().forEach(x => x.classList.remove("away")); };
  T.read = async id => {
    const b = find(id), H = window.MooIOS && window.MooIOS.tales;
    if (!b || !H) return "[]";
    const kind = id === "today" ? "brief" : "chat";
    const got = await H.data({ id, kind, label: (b.querySelector("small")?.textContent || "").trim(), fresh: b.classList.contains("new") });
    return JSON.stringify(got && got.slides || []);
  };
  T.seen = id => { const H = window.MooIOS && window.MooIOS.tales; if (H) H.seen({ id, kind: id === "today" ? "brief" : "chat" }); find(id)?.classList.remove("new"); };

  let a = null, path = "", last = 0;
  const tell = s => a && post({ tales: { act: "voice", path, t: a.currentTime || 0, d: Number.isFinite(a.duration) ? a.duration : 0, s } });
  T.stop = () => { if (a) { const x = a; a = null; x.pause(); x.removeAttribute("src"); x.load(); } path = ""; };
  T.say = (p, muted) => {
    T.stop();
    if (!/^\/api\/highlights\/[0-9-]+\/[a-z0-9]+$/.test(p)) return;
    path = p;
    const x = a = new Audio(p);
    x.muted = muted;
    const mine = f => () => { if (a === x) f(); };
    x.onplaying = x.onseeked = mine(() => tell(x.paused ? "pause" : "play"));
    x.onpause = mine(() => { if (!x.ended) tell("pause"); });
    x.onwaiting = mine(() => tell("pause"));
    x.onended = mine(() => tell("end"));
    x.onerror = mine(() => tell("fail"));
    x.ontimeupdate = mine(() => { const n = performance.now(); if (n - last > 240 && !x.paused) { last = n; tell("play"); } });
    x.play().catch(e => { if (a === x && e.name !== "AbortError") tell("fail"); });
  };
  T.hush = () => { if (a) a.pause(); };
  T.go = () => { if (a) a.play().catch(() => {}); };
  T.seek = t => { if (a) { a.currentTime = t; a.play().catch(() => {}); } };
  T.mute = m => { if (a) a.muted = m; try { localStorage.setItem("ios.stories.muted", m ? "1" : "0"); } catch (_) {} };
  post({ tales: { act: "hello" } });
})();
