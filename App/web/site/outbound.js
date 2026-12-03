"use strict";
(function () {
  const DAYS = 14, STEPS = [100, 300, 1000];
  const LABEL = { push: "Notification to your phone" };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function size(n) {
    n = Math.max(0, Number(n) || 0);
    const one = x => (x < 10 ? x.toFixed(1).replace(/\.0$/, "") : String(Math.round(x)));
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return one(n / 1024) + " KB";
    if (n < 1024 * 1024 * 1024) return one(n / 1024 / 1024) + " MB";
    return one(n / 1024 / 1024 / 1024) + " GB";
  }
  const took = ms => (ms == null ? "" : ms < 1000 ? ms + " ms" : (ms / 1000).toFixed(1) + " s");
  const hhmm = t => String(t || "").slice(11, 16);
  const path = p => String(p || "/").split(/[?#]/)[0] || "/";
  function purpose(r) {
    if (r.via === "searxng") return "web search through your SearXNG";
    const p = String(r.purpose || "");
    return LABEL[p] || (p && p !== "?" ? p : "unknown");
  }
  function dayName(day, now) {
    const d = new Date(day + "T00:00"), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (isNaN(d)) return String(day || "");
    const ago = Math.round((today - d) / 864e5);
    return ago === 0 ? "Today" : ago === 1 ? "Yesterday" : d.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
  }
  const many = (n, one) => n + " " + one + (n === 1 ? "" : "s");

  function outboundHtml(data, st) {
    st = Object.assign({ host: "", limit: STEPS[0], now: new Date() }, st || {});
    const head = `<div class="out-page"><h3>What left this PC</h3>
      <p class="sub">Every request this PC made to the internet: where to, what for, when. Never what was in it.</p>
      <div class="out-bar"><div class="seg out-tabs" role="tablist"><button role="tab" aria-selected="true" aria-pressed="true">Requests</button></div><span class="out-range">Last ${DAYS} days</span></div>
      ${st.host ? `<div class="out-filter"><span>Only <b>${esc(st.host)}</b> and its subdomains</span><button class="out-x" data-host="" aria-label="Every host again" title="Every host again">✕</button></div>` : ""}`;
    const foot = `<div class="row-actions"><button class="btn ghost" data-close>Close</button></div></div>`;
    if (!data) return head + `<p class="empty-note">Loading…</p>` + foot;
    if (data.error) return head + `<p class="empty-note out-bad">Couldn't load the log.</p><div class="row-actions"><button class="btn ghost" data-retry>Try again</button></div>` + foot;
    const days = data.days || [], rows = data.rows || [];
    if (!days.length && !rows.length) return head + `<p class="empty-note">Nothing left this PC in these days.</p>` + foot;
    const day = d => `<div class="out-day"><div class="out-day-h"><b>${esc(dayName(d.day, st.now))}</b> · ${many(d.n || 0, "request")}${d.failed ? ` · ${d.failed} failed` : ""} · ${size(d.bytes_out)} out · ${size(d.bytes_in)} in</div>
      ${(d.hosts || []).length ? `<div class="out-hosts">${d.hosts.slice(0, 6).map(h => `<button class="out-host" data-host="${esc(h.host)}" title="Only ${esc(h.host)}">${esc(h.host)} <b>${esc(h.n)}</b></button>`).join("")}</div>` : ""}</div>`;
    const status = r => r.error ? `<span class="out-bad">${esc(r.error)}</span>` : r.status == null ? `<span class="out-bad">no answer</span>`
      : r.status >= 400 ? `<span class="out-bad">${esc(r.status)}</span>` : esc(r.status);
    let last = "";
    const list = rows.map(r => {
      const d = String(r.t || "").slice(0, 10), line = d !== last ? `<li class="out-dayline">${esc(dayName(d, st.now))}</li>` : "";
      last = d;
      return line + `<li class="out-row"><span class="out-t">${esc(hhmm(r.t))}</span><div class="out-main">
        <div class="out-l1"><b>${esc(r.host)}</b> <span class="out-p">${esc(purpose(r))}</span></div>
        <code class="out-l2">${esc(String(r.method || "").split(/[?#]/)[0])} ${esc(path(r.path))}</code>
        <div class="out-l3">${[status(r), size(r.bytes_out) + " out", size(r.bytes_in) + " in", took(r.ms)].filter(Boolean).join(" · ")}</div></div></li>`;
    }).join("");
    const next = STEPS.find(x => x > st.limit);
    const more = rows.length >= st.limit && next ? `<div class="row-actions out-more"><button class="btn ghost sm" data-more="${next}">Show more</button></div>` : "";
    return head + days.map(day).join("") + (rows.length ? `<h4 class="out-h">Newest first</h4><ul class="out-rows">${list}</ul>` : "") + more + foot;
  }

  let gen = 0;
  function open(st, keepPlace) {
    st = Object.assign({ host: "", limit: STEPS[0] }, st || {});
    const my = ++gen, box = document.getElementById("sheet");
    if (!keepPlace) sheet(outboundHtml(null, st), b => wire(b, st));
    const q = new URLSearchParams({ limit: String(st.limit), days: String(DAYS) });
    if (st.host) q.set("host", st.host);
    return fetch("/api/outbound?" + q, { cache: "no-store" })
      .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .catch(() => ({ error: true }))
      .then(data => {
        if (my !== gen || box.hidden || !box.querySelector(".out-page")) return;
        const y = box.scrollTop;
        sheet(outboundHtml(data, st), b => wire(b, st));
        box.scrollTop = keepPlace ? y : 0;
      });
  }
  const again = (st, keepPlace) => open(st, keepPlace).catch(e => window.MooBoot && MooBoot.fail("MooOut.open", e));
  function wire(body, st) {
    body.querySelectorAll("[data-host]").forEach(b => b.addEventListener("click", () => again({ host: b.dataset.host, limit: STEPS[0] })));
    body.querySelectorAll("[data-more]").forEach(b => b.addEventListener("click", () => { b.disabled = true; again(Object.assign({}, st, { limit: Number(b.dataset.more) }), true); }));
    body.querySelectorAll("[data-retry]").forEach(b => b.addEventListener("click", () => again(st)));
  }

  window.MooOut = { open, outboundHtml, size };
})();
