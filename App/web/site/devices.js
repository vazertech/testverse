"use strict";
(function () {
  const st = { on: false, data: null, code: null, note: "", busy: false, timer: 0 };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const realFetch = window.fetch ? window.fetch.bind(window) : null;
  let leaving = false;
  if (realFetch) {
    window.fetch = function (input, init) {
      return realFetch(input, init).then(r => {
        if (r.status === 401 && r.headers.get("X-Moo-Login") && !leaving) { leaving = true; location.replace("/login"); }
        return r;
      });
    };
  }

  function call(path, opts) {
    return fetch(path, Object.assign({ credentials: "same-origin", cache: "no-store" }, opts || {})).then(r => {
      if (r.status === 404 && path === "/api/devices") return null;
      return r.json().catch(() => ({})).then(j => (r.ok ? j : Promise.reject(new Error(j.detail || "HTTP " + r.status))));
    });
  }

  const day = t => { const x = new Date(Number(t) * 1000); return isNaN(x) ? "" : x.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }); };
  function ago(t) {
    const s = Math.max(0, Date.now() / 1000 - Number(t));
    if (!t || isNaN(s)) return "";
    if (s < 90) return "just now";
    if (s < 3600) return Math.round(s / 60) + " min ago";
    if (s < 86400) return Math.round(s / 3600) + " h ago";
    return Math.round(s / 86400) + " days ago";
  }
  function left() {
    if (!st.code) return "";
    const s = Math.max(0, Math.round(st.code.expires - Date.now() / 1000));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function section() {
    if (!st.on || !st.data) return "";
    const d = st.data, owner = !!d.owner, host = String(d.login || "").replace(/^https?:\/\//, "");
    const rows = (d.devices || []).map(x => `<div><dt><b>${esc(x.name)}</b>${x.id === d.this ? " · this device" : ""}<br>`
      + `<small>Added ${esc(day(x.created))} · seen ${esc(ago(x.last_seen))}</small></dt>`
      + (owner ? `<dd><button type="button" class="btn sm ghost danger" data-dev="revoke" data-id="${esc(x.id)}" data-name="${esc(x.name)}">Revoke</button></dd>` : "<dd></dd>")
      + "</div>").join("");
    const code = st.code ? `<p class="push-main" role="status"><b class="dev-code">${esc(st.code.code)}</b>`
      + `<span>Type it on the new device at ${esc(host)} · works once · <span data-dev-left>${left()}</span> left</span></p>` : "";
    return '<h2 class="v2-sec">Devices</h2><div class="v2-group v2-push"><div class="push-box">'
      + `<p class="push-main"><b>Devices that open Moo at ${esc(host || "the tunnel")}</b><span>Without Tailscale: each one paired once with a code.</span></p>`
      + (st.note ? `<p class="push-note" role="status">${esc(st.note)}</p>` : "") + code
      + (rows ? `<dl class="push-state">${rows}</dl>` : '<p class="push-rule">No devices paired yet.</p>')
      + (owner ? `<div class="push-acts"><button type="button" class="btn" data-dev="code"${st.busy ? " disabled" : ""}>${st.code ? "New code" : "Add a device"}</button></div>` : "")
      + "</div></div>";
  }
  const html = () => section();
  function repaint() { const h = section(); document.querySelectorAll("[data-dev-slot]").forEach(b => { b.innerHTML = h; }); }

  function tick() {
    if (!st.code) { clearInterval(st.timer); st.timer = 0; return; }
    if (st.code.expires <= Date.now() / 1000) { st.code = null; st.note = "That code ran out: add a device again for a new one."; clearInterval(st.timer); st.timer = 0; repaint(); return; }
    document.querySelectorAll("[data-dev-left]").forEach(el => { el.textContent = left(); });
  }
  function newCode() {
    st.busy = true; st.note = ""; repaint();
    call("/api/devices/code", { method: "POST" })
      .then(c => { st.code = { code: c.code, expires: Date.now() / 1000 + Number(c.ttl || 600) }; if (!st.timer) st.timer = setInterval(tick, 1000); })
      .catch(e => { st.note = "No code: " + e.message; })
      .then(() => { st.busy = false; repaint(); });
  }
  function revoke(id, name) {
    if (!window.confirm(`Revoke ${name}? It needs a new code to open Moo again.`)) return;
    call("/api/devices/" + encodeURIComponent(id) + "/revoke", { method: "POST" })
      .then(() => { st.note = ""; return refresh(); })
      .catch(e => { st.note = "Not revoked: " + e.message; repaint(); });
  }
  function refresh() {
    return call("/api/devices").then(d => { st.on = !!d; st.data = d; repaint(); }).catch(() => { repaint(); });
  }
  function wire(root) {
    const slots = root && root.querySelectorAll ? Array.from(root.querySelectorAll("[data-dev-slot]")) : [];
    slots.forEach(b => {
      if (b.dataset.devWired) return;
      b.dataset.devWired = "1";
      b.addEventListener("click", e => {
        const a = e.target && e.target.closest ? e.target.closest("[data-dev]") : null;
        if (!a || a.disabled) return;
        if (a.dataset.dev === "code") newCode(); else if (a.dataset.dev === "revoke") revoke(a.dataset.id, a.dataset.name);
      });
    });
    return refresh();
  }

  window.MooDev = { html, wire, refresh };
})();
