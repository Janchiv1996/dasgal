// Builds page elements. h('div.card', { onclick: fn }, 'text', child)
// Text always goes in as text, never as markup, so content cannot break the page.
export function h(tag, attrs, ...kids) {
  const [name, ...classes] = tag.split('.');
  const el = document.createElement(name);
  if (classes.length) el.className = classes.join(' ');
  if (attrs != null && (attrs.nodeType || typeof attrs !== 'object' || Array.isArray(attrs))) { kids.unshift(attrs); attrs = null; }
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') for (const [p, x] of Object.entries(v)) el.style.setProperty(p, x);
    else if (k === 'value') el.value = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  add(el, kids);
  return el;
}

// a line never breaks between a formula and its ending: H₂O-д, 10-1-ийн
const glue = text => text.replace(/-(?=[а-яөүё])/gi, '-\u2060');

export function add(el, kids) {
  for (const kid of [kids].flat(9)) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : glue(String(kid)));
  return el;
}

// does something when el is on the page: a new page is made while the wave (js/ui/whoosh.js) still covers the old one
export function shown(el, then, left = 200) {
  if (el.isConnected) then(); else if (left) setTimeout(() => shown(el, then, left - 1), 40);
}

// Only for drawings written in this app's own files. Never pass a student's or the server's text here.
export function svg(markup, cls = '') {
  const box = document.createElement('span');
  box.className = 'svg ' + cls;
  box.innerHTML = markup;
  return box;
}
