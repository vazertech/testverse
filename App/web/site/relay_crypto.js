"use strict";
(function (root) {
  const INFO = "moo-relay-v1";
  const enc = new TextEncoder();

  function b64u(bytes) {
    let s = "";
    const a = new Uint8Array(bytes);
    for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function aad(kid, id) {
    return enc.encode(INFO + "|" + kid + "|" + id);
  }

  async function seal(key, id, msg) {
    const subtle = root.crypto.subtle;
    const algo = { name: "ECDH", namedCurve: "P-256" };
    const pc = await subtle.importKey("jwk", key.jwk, algo, false, []);
    const mine = await subtle.generateKey(algo, true, ["deriveBits"]);
    const shared = await subtle.deriveBits({ name: "ECDH", public: pc }, mine.privateKey, 256);
    const epk = new Uint8Array(await subtle.exportKey("raw", mine.publicKey));
    const hk = await subtle.importKey("raw", shared, "HKDF", false, ["deriveKey"]);
    const k = await subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt: epk, info: enc.encode(INFO) }, hk,
                                     { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
    const iv = root.crypto.getRandomValues(new Uint8Array(12));
    const ct = await subtle.encrypt({ name: "AES-GCM", iv, additionalData: aad(key.kid, id) }, k,
                                    enc.encode(JSON.stringify(msg)));
    return JSON.stringify({ v: 1, kid: key.kid, epk: b64u(epk), iv: b64u(iv), ct: b64u(ct) });
  }

  function newId() {
    return b64u(root.crypto.getRandomValues(new Uint8Array(15)));
  }

  const api = { seal, newId, INFO };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.MooRelayCrypto = api;
})(typeof self !== "undefined" ? self : globalThis);
