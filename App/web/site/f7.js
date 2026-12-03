(function () {
  "use strict";
  const doc = document.documentElement;
  const CHEV = "m9.5 6 6 6-6 6";

  const el = (tag, cls, kids) => { const e = document.createElement(tag); e.className = cls; (kids || []).forEach(k => e.appendChild(k)); return e; };
  const isChev = k => k.nodeType === 1 && k.tagName.toLowerCase() === "svg" && k.innerHTML.indexOf(CHEV) >= 0;

  function row(r) {
    const kids = Array.from(r.childNodes).filter(k => k.nodeType === 1 || k.textContent.trim());
    const text = kids.find(k => k.nodeType === 1 && k.tagName === "SPAN" && k.querySelector(":scope > b"));
    const chev = kids.find(isChev);
    if (chev) chev.remove();
    r.classList.remove("v2-item", "v2-static");
    r.classList.add("item-content");
    if (chev) r.classList.add("item-link");
    if (text) {
      const at = kids.indexOf(text), before = kids.slice(0, at), after = kids.slice(at + 1).filter(k => k !== chev);
      const title = el("div", "item-title", Array.from(text.childNodes));
      title.querySelectorAll(":scope > small").forEach(s => s.classList.add("item-footer"));
      text.remove();
      const inner = el("div", "item-inner", [title].concat(after.length ? [el("div", "item-after", after)] : []));
      r.replaceChildren.apply(r, (before.length ? [el("div", "item-media", before)] : []).concat([inner]));
    }
    return r;
  }
  function list(g) {
    let ul = g.querySelector(":scope > ul");
    if (!ul) ul = el("ul", "");
    g.classList.add("f7", "list", "inset");
    Array.from(g.childNodes).forEach(k => {
      if (k === ul) return;
      if (k.nodeType !== 1) { if (k.textContent.trim()) ul.appendChild(el("li", "f7-raw", [k])); else k.remove(); return; }
      ul.appendChild(el("li", k.classList.contains("v2-item") ? "" : "f7-raw", [k.classList.contains("v2-item") ? row(k) : k]));
    });
    if (!ul.parentNode) g.appendChild(ul);
  }
  function check(input, on) { if (input && input.checked !== on) input.checked = on; }
  function toggle(i) {
    const t = el("span", "toggle f7", [el("input", ""), el("span", "toggle-icon")]);
    const inp = t.firstChild; inp.type = "checkbox"; inp.tabIndex = -1; inp.setAttribute("aria-hidden", "true");
    i.replaceWith(t);
    sync(t.closest("[role=switch]"));
  }
  function tick(b) {
    b.classList.remove("v2-check");
    b.classList.add("f7-check");
    const c = el("span", "checkbox f7", [el("input", ""), el("i", "icon-checkbox")]);
    const inp = c.firstChild; inp.type = "checkbox"; inp.tabIndex = -1; inp.setAttribute("aria-hidden", "true");
    b.appendChild(c);
    sync(b);
  }
  function seg(s) {
    s.classList.remove("v2-seg");
    s.classList.add("f7", "segmented", "segmented-strong");
    s.querySelectorAll(":scope > button").forEach(b => { b.classList.add("button"); sync(b); });
  }
  function sync(x) {
    if (!x) return;
    if (x.getAttribute("role") === "switch") check(x.querySelector(".toggle input"), x.getAttribute("aria-checked") === "true");
    else if (x.classList.contains("f7-check")) check(x.querySelector(".checkbox input"), x.getAttribute("aria-pressed") === "true");
    else if (x.classList.contains("button") && x.parentNode && x.parentNode.classList && x.parentNode.classList.contains("segmented"))
      x.classList.toggle("button-active", x.getAttribute("aria-pressed") === "true");
  }
  function pass() {
    document.querySelectorAll(".v2-group").forEach(g => { if (!g.classList.contains("f7") || g.querySelector(":scope > :not(ul)")) list(g); });
    document.querySelectorAll("i.v2-switch").forEach(toggle);
    document.querySelectorAll("button.v2-check").forEach(tick);
    document.querySelectorAll(".v2-seg").forEach(seg);
  }
  let queued = false;
  function soon() { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; pass(); }); } }
  function start() {
    if (!doc.classList.contains("ios-app") || !document.body) return false;
    pass();
    new MutationObserver(ms => {
      let more = false;
      ms.forEach(m => { if (m.type === "attributes") sync(m.target); else if (m.addedNodes.length) more = true; });
      if (more) soon();
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-checked", "aria-pressed"] });
    return true;
  }
  window.MooF7 = { start, pass, row, list };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
