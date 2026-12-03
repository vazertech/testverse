(function (root) {
  "use strict";
  const INFO = new TextEncoder().encode("moo-backup-v1");
  const MAGIC = new TextEncoder().encode("MOOBAK1\n");
  const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const ORDER = BigInt("0xFFFFFFFF00000000FFFFFFFFFFFFFFFFBCE6FAADA7179E84F3B9CAC2FC632551");
  const subtle = () => root.crypto.subtle;

  function b32enc(bytes) {
    let out = "", bits = 0, val = 0;
    for (const b of bytes) {
      val = (val << 8) | b;
      bits += 8;
      while (bits >= 5) { out += ALPHA[(val >>> (bits - 5)) & 31]; bits -= 5; }
      val &= (1 << bits) - 1;
    }
    if (bits > 0) out += ALPHA[(val << (5 - bits)) & 31];
    return out;
  }

  function b32dec(s) {
    const out = [];
    let bits = 0, val = 0;
    for (const c of s) {
      const i = ALPHA.indexOf(c);
      if (i < 0) throw new Error("not base32");
      val = (val << 5) | i;
      bits += 5;
      if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; }
      val &= (1 << bits) - 1;
    }
    return new Uint8Array(out);
  }

  function b64u(bytes) {
    let s = "";
    for (const b of bytes) s += String.fromCharCode(b);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function unb64u(s) {
    s = String(s).replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(s + "===".slice((s.length + 3) % 4));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function cat(...parts) {
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let o = 0;
    for (const p of parts) { out.set(p, o); o += p.length; }
    return out;
  }

  async function sha256(bytes) { return new Uint8Array(await subtle().digest("SHA-256", bytes)); }
  const hex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

  async function keyText(d) {
    const check = (await sha256(cat(INFO, d))).slice(0, 2);
    return b32enc(cat(d, check)).match(/.{1,5}/g).join("-");
  }

  async function parseKey(text) {
    const s = String(text || "").replace(/[\s\-_.]/g, "").toUpperCase().replace(/0/g, "O").replace(/1/g, "I")
      .replace(/8/g, "B");
    if (s.length !== 55 || !/^[A-Z2-7]+$/.test(s)) {
      throw new Error("A recovery key is 55 letters and digits (11 groups of 5). This one has " + s.length + ".");
    }
    const raw = b32dec(s);
    const d = raw.slice(0, 32), check = raw.slice(32, 34);
    const want = (await sha256(cat(INFO, d))).slice(0, 2);
    if (want[0] !== check[0] || want[1] !== check[1]) {
      throw new Error("The recovery key has a typo: its last letters don't match the rest.");
    }
    const n = BigInt("0x" + hex(d));
    if (n < 1n || n >= ORDER) throw new Error("That isn't a recovery key.");
    return d;
  }

  async function kidOf(x, y) {
    return hex(await sha256(cat(new Uint8Array([4]), unb64u(x), unb64u(y)))).slice(0, 16);
  }

  async function makeKey() {
    const pair = await subtle().generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
    const jwk = await subtle().exportKey("jwk", pair.privateKey);
    const d = unb64u(jwk.d);
    if (d.length !== 32) throw new Error("the phone made an odd key; try again");
    return { d, x: jwk.x, y: jwk.y, kid: await kidOf(jwk.x, jwk.y), text: await keyText(d) };
  }

  function readFile(buf) {
    const data = new Uint8Array(buf);
    if (data.length < MAGIC.length + 4 || MAGIC.some((b, i) => data[i] !== b)) throw new Error("not a Moo backup file");
    const n = new DataView(data.buffer, data.byteOffset + MAGIC.length, 4).getUint32(0, false);
    const start = MAGIC.length + 4;
    if (!(n > 0 && n <= 4096) || data.length < start + n + 16) throw new Error("the file is cut short");
    const hb = data.slice(start, start + n);
    const h = JSON.parse(new TextDecoder().decode(hb));
    if (!h || h.v !== 1) throw new Error("a backup file of another version");
    return { h, hb, sealed: data.slice(start + n) };
  }

  async function gunzip(bytes) {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function openFile(buf, d, x, y, step) {
    step = step || (() => {});
    const { h, hb, sealed } = readFile(buf);
    const kid = await kidOf(x, y);
    if (h.kid !== kid) throw new Error("This file is locked for another key (" + h.kid + "), not " + kid + ".");
    let priv;
    try {
      priv = await subtle().importKey("jwk", { kty: "EC", crv: "P-256", d: b64u(d), x, y, ext: true },
                                      { name: "ECDH", namedCurve: "P-256" }, false, ["deriveBits"]);
    } catch (e) {
      throw new Error("That recovery key isn't this backup's key.");
    }
    const epk = unb64u(h.epk);
    const pub = await subtle().importKey("raw", epk, { name: "ECDH", namedCurve: "P-256" }, false, []);
    const shared = await subtle().deriveBits({ name: "ECDH", public: pub }, priv, 256);
    const hk = await subtle().importKey("raw", shared, "HKDF", false, ["deriveKey"]);
    const aes = await subtle().deriveKey({ name: "HKDF", hash: "SHA-256", salt: epk, info: INFO }, hk,
                                         { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    let gz;
    try {
      gz = new Uint8Array(await subtle().decrypt({ name: "AES-GCM", iv: unb64u(h.iv), additionalData: hb }, aes, sealed));
    } catch (e) {
      throw new Error("It didn't open: a wrong recovery key, or the file was changed.");
    }
    step("Unlocked with your key; the lock's seal is intact");
    const db = await gunzip(gz);
    step("Unpacked: " + mb(db.length));
    if (db.length !== h.size) throw new Error("The size differs from the backup's record.");
    if (hex(await sha256(db)) !== h.sha256) throw new Error("The bytes differ from the backup's record (sha256).");
    step("Every byte matches the copy made on " + h.day + " (sha256)");
    if (new TextDecoder().decode(db.slice(0, 15)) !== "SQLite format 3") throw new Error("It isn't a database.");
    step("It's Moo's memory database, whole");
    return { h, db };
  }

  function mb(n) { return n >= 1e9 ? (n / 1e9).toFixed(2) + " GB" : (n / 1e6).toFixed(1) + " MB"; }

  const api = { b32enc, b32dec, b64u, unb64u, keyText, parseKey, kidOf, makeKey, readFile, openFile };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.MooBackup = api;
  if (typeof document === "undefined") return;

  try {
    const t = localStorage.getItem("moo-theme");
    if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
  } catch (e) { /* no storage: the system's theme */ }

  const $ = (id) => document.getElementById(id);
  let ST = null, made = null;

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  async function call(path, body) {
    const r = await fetch(path, body === undefined ? { credentials: "same-origin" } : {
      method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" },
      body: JSON.stringify(body) });
    if (r.status === 401) { location.href = "/login"; throw new Error("signed out"); }
    if (!r.ok) {
      let msg = r.status + "";
      try { msg = (await r.json()).detail || msg; } catch (e) { /* not JSON */ }
      const err = new Error(msg);
      err.status = r.status;
      throw err;
    }
    return r;
  }

  function say(id, text, cls) { const e = $(id); e.textContent = text || ""; e.className = "msg" + (cls ? " " + cls : ""); }

  function when(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    return isNaN(d) ? iso : d.toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  }

  function tile(k, v) {
    const t = el("div", "tile");
    t.append(el("div", "k", k), el("div", "v", v));
    return t;
  }

  function render(st) {
    ST = st;
    const head = $("headline");
    const last = st.last_ok;
    const fresh = last && last.at && (Date.now() - new Date(last.at).getTime()) < st.alert_h * 3600e3;
    const newestRow = (st.days || [])[0];
    if (!st.enabled) { head.textContent = "Off: " + st.why_off; head.className = "big warn"; }
    else if (!st.key) { head.textContent = "Make your key below to start"; head.className = "big warn"; }
    else if (st.running) { head.textContent = "Backing up now…"; head.className = "big"; }
    else if (fresh) { head.textContent = "Backed up and checked: " + when(last.at); head.className = "big ok"; }
    else {
      head.textContent = last ? "No checked backup since " + when(last.at) : "No checked backup yet";
      if (newestRow && !newestRow.ok && newestRow.error) head.textContent += ". " + newestRow.error;
      head.className = "big bad";
    }
    $("when").textContent = st.running ? "running" : "";

    const u = st.usage || {};
    const tiles = $("tiles");
    tiles.textContent = "";
    const okRow = (st.days || []).find((r) => r.ok);
    tiles.append(
      tile("Last checked", last ? last.day : "none"),
      tile("Size", okRow && okRow.size ? mb(okRow.size) : "–"),
      tile("Space used", u.bytes != null ? mb(u.bytes) + " of " + (u.cap ? mb(u.cap) : "9 GB") : "–"),
      tile("This month", (u.a + u.b) + " ops"));
    $("now").hidden = !(st.enabled && st.key);

    $("noKey").hidden = !!st.key || !!made;
    $("made").hidden = !made;
    $("hasKey").hidden = !st.key || !!made;
    $("keyState").textContent = st.key ? "id " + st.key.kid.slice(0, 8) : "";
    if (st.key) {
      let line = "Made " + when(st.key.made) + ". Every backup is locked for it; only your recovery key opens them.";
      if (st.old_keys) line += " " + st.old_keys + " older key" + (st.old_keys > 1 ? "s" : "") + " kept for older files.";
      $("keyLine").textContent = line;
    }

    const dr = st.drill;
    $("drillState").textContent = dr ? (dr.ok ? "passed " : "failed ") + when(dr.at) : "never run";
    $("test").disabled = !(st.enabled && st.key && st.newest);

    const days = $("days");
    days.textContent = "";
    if (!(st.days || []).length) days.append(el("li", "none", "Nothing yet. The first backup runs once your key is made."));
    for (const r of st.days || []) {
      const li = el("li");
      li.append(el("span", "d", r.day));
      li.append(el("span", "r " + (r.ok ? "ok" : "bad"),
                   r.ok ? "Checked in Cloudflare" + (r.rows != null ? " · " + r.tables + " tables, " + r.rows + " rows" : "")
                        : "Failed at " + (r.stage || "start") + ": " + (r.error || "")));
      li.append(el("span", "s", r.size ? mb(r.size) : ""));
      days.append(li);
    }
    const r2 = st.r2;
    $("daysState").textContent = r2 ? r2.total + " file" + (r2.total === 1 ? "" : "s") + " in Cloudflare"
      : (st.r2_error ? "Cloudflare: " + st.r2_error : "");
  }

  async function load(withR2) {
    try {
      render(await (await call("/api/backup" + (withR2 ? "?r2=1" : ""))).json());
    } catch (e) {
      $("headline").textContent = "Couldn't load: " + e.message;
      $("headline").className = "big bad";
    }
  }

  function forget() {
    if (made && made.d) made.d.fill(0);
    made = null;
    $("rk").textContent = "";
    $("confirm").value = "";
  }

  async function startMake(replace) {
    try {
      made = await makeKey();
      made.replace = replace;
      $("rk").textContent = made.text;
      say("copyMsg", "");
      say("saveMsg", "");
      render(ST);
      $("made").scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) {
      alert("Couldn't make a key on this phone: " + e.message);
    }
  }

  async function save() {
    if (!made) return;
    let d;
    try {
      d = await parseKey($("confirm").value);
    } catch (e) {
      say("saveMsg", e.message, "bad");
      return;
    }
    if (d.length !== made.d.length || d.some((b, i) => b !== made.d[i])) {
      say("saveMsg", "That isn't the key above. Copy it again into your password manager, then paste it here.", "bad");
      return;
    }
    $("save").disabled = true;
    try {
      await call("/api/backup/key", { x: made.x, y: made.y, kid: made.kid, replace: !!made.replace });
      forget();
      await load(false);
      say("nowMsg", "Key saved. The first backup is running.", "good");
      setTimeout(() => load(true), 8000);
    } catch (e) {
      say("saveMsg", e.status === 409 ? "A key is there already. Use \"Make a new key\" to replace it." : e.message, "bad");
    } finally {
      $("save").disabled = false;
    }
  }

  async function test() {
    const steps = $("steps");
    steps.textContent = "";
    const step = (text, cls) => { steps.append(el("li", cls || "good", text)); };
    $("test").disabled = true;
    let name = "";
    try {
      const d = await parseKey($("testKey").value);
      step("Recovery key typed right (its check letters match)");
      const r = await call("/api/backup/file/latest");
      name = r.headers.get("x-backup-name") || "";
      const buf = await r.arrayBuffer();
      step("Downloaded " + (name || "the newest backup") + " from Cloudflare (" + mb(buf.byteLength) + ")");
      await openFile(buf, d, ST.key.x, ST.key.y, (t) => step(t));
      d.fill(0);
      step("Passed. This backup can be brought back with your key.");
      if (name) await call("/api/backup/drill", { name, ok: true, why: "" });
    } catch (e) {
      step(e.message, "bad");
      if (name) { try { await call("/api/backup/drill", { name, ok: false, why: e.message }); } catch (x) { /* shown */ } }
    } finally {
      $("testKey").value = "";
      await load(false);
    }
  }

  function wire() {
    $("make").addEventListener("click", () => startMake(false));
    $("remake").addEventListener("click", () => {
      if (confirm("Make a new key? Backups so far stay locked to your current key, so keep that one too.")) startMake(true);
    });
    $("copy").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(made.text); say("copyMsg", "Copied. Paste it into your password manager.", "good"); }
      catch (e) { say("copyMsg", "Couldn't copy: select the key and copy it by hand.", "bad"); }
    });
    $("save").addEventListener("click", save);
    $("test").addEventListener("click", test);
    $("now").addEventListener("click", async () => {
      try {
        const r = await (await call("/api/backup/now", {})).json();
        say("nowMsg", r.started ? "Started. This takes a minute." : "One is running already.", "good");
        setTimeout(() => load(true), 15000);
      } catch (e) { say("nowMsg", e.message, "bad"); }
    });
    window.addEventListener("pagehide", forget);
    load(true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
})(typeof self !== "undefined" ? self : globalThis);
