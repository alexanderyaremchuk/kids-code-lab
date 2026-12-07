/* Core: DOM helpers, language, saved state, explorers, routing. */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const SVGNS = 'http://www.w3.org/2000/svg';
const DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/* Language: English, Danish or Spanish. L(en, da, es) picks the text for the language in use. Every visible string goes
   through it at draw time, so switching language redraws the same view in the other language. */
const LANGS = ['en', 'da', 'es'];
let LANG = 'en';
const L = (en, da, es) => (LANG === 'da' ? da : LANG === 'es' ? es : en);
/* Numbers on this page are kept small on purpose: no decimals and nothing above 9999. So they are written the same way
   in all three languages and need no separators. */
const fmt = n => String(n);
/* The short word for seconds after a number. Danish primary schools write "sek.". */
const SEC = () => L(' s', ' sek.', ' s');
const noMotion = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

function setAttrs(el, attrs) {
  if (!attrs) return el;
  for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'html') el.innerHTML = v;                 // authored copy only, never anything a viewer typed
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  return el;
}
function addKids(el, kids) {
  for (const k of kids.flat(Infinity)) {
    if (k == null || k === false) continue;
    el.append(k.nodeType ? k : document.createTextNode(String(k)));
  }
  return el;
}
const h = (tag, attrs, ...kids) => addKids(setAttrs(document.createElement(tag), attrs), kids);
const s = (tag, attrs, ...kids) => addKids(setAttrs(document.createElementNS(SVGNS, tag), attrs), kids);
/* Safe versions of append and replaceChildren: they flatten arrays and skip null or false, which the native methods would print as text. */
const put = (el, ...kids) => addKids(el, kids);
const swap = (el, ...kids) => { el.replaceChildren(); return addKids(el, kids); };
const stage = (w, hh, label, ...kids) => s('svg', { viewBox: `0 0 ${w} ${hh}`, class: 'stage', role: 'img', 'aria-label': label }, ...kids);
const txt = (x, y, str, cls) => s('text', { x, y, class: cls || '' }, str);
const line = (x1, y1, x2, y2, cls) => s('line', { x1, y1, x2, y2, class: cls });
const C = (cx, cy, r, cls) => s('circle', { cx, cy, r, class: cls });
const E = (cx, cy, rx, ry, cls, rot) => s('ellipse', { cx, cy, rx, ry, class: cls, transform: rot ? `rotate(${rot} ${cx} ${cy})` : null });
const PATH = (d, cls) => s('path', { d, class: cls });
const R2 = n => Math.round(n * 100) / 100;
/* Makes an SVG element behave like a button for mouse, touch and keyboard. */
function hit(el, label, fn) {
  setAttrs(el, { tabindex: 0, role: 'button', 'aria-label': label });
  el.classList.add('hit');
  el.addEventListener('click', fn);
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } });
  return el;
}

/* Views register clean-up work (animation loops, timers) to run when they are replaced. */
let leaveFns = [];
const onLeave = fn => leaveFns.push(fn);
function runLeave() { const fns = leaveFns; leaveFns = []; for (const f of fns) { try { f(); } catch (e) {} } }

let toastTimer = 0;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3400);
}

/* ---------- registries filled by the later files ---------- */
const DEFS = [];     // one function per secret. Each returns the secret in the language in use, so it is called again on a language change.
let Q = [];          // the seven secrets in the language in use, in trail order
const W = {};        // lab widgets: W.name(host, api, options)
const FIG = {};      // static figures: FIG.name() -> svg
const ICON = {};     // small pictures, one per stop
const QIDS = ['bees', 'ants', 'cricket', 'tree', 'birds', 'tracks', 'snow'];
const quest = id => Q.find(q => q.id === id);

/* ---------- saved state (this browser only) ---------- */
const KEY = 'seven-wild-secrets-v1';
let DB = { v: 1, lang: null, cur: null, ex: [] };
let memoryOnly = false;
const noName = () => L('No name', 'Uden navn', 'Sin nombre');

function cleanJSON(v, d = 0) {
  if (v === null || typeof v === 'boolean') return v;
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  if (typeof v === 'string') return v.slice(0, 4000);
  if (d > 6) return null;
  if (Array.isArray(v)) return v.slice(0, 300).map(x => cleanJSON(x, d + 1));
  if (typeof v === 'object') {
    const o = {}; let n = 0;
    for (const k of Object.keys(v)) {
      if (++n > 300) break;
      if (!/^[\w-]{1,40}$/.test(k) || k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
      o[k] = cleanJSON(v[k], d + 1);
    }
    return o;
  }
  return null;
}
const asObj = x => (x && typeof x === 'object' && !Array.isArray(x)) ? x : {};
const blankProg = () => ({ s: 0, max: 0, done: false, doneAt: '', a: {}, ok: {}, h: {}, shown: {}, tries: {}, lab: {}, text: {}, x: {} });
function cleanProg(p) {
  p = asObj(cleanJSON(p));
  return { s: Math.max(0, p.s | 0), max: Math.max(0, p.max | 0), done: !!p.done, doneAt: typeof p.doneAt === 'string' ? p.doneAt.slice(0, 30) : '',
    a: asObj(p.a), ok: asObj(p.ok), h: asObj(p.h), shown: asObj(p.shown), tries: asObj(p.tries), lab: asObj(p.lab), text: asObj(p.text), x: asObj(p.x) };
}
function cleanExplorer(e) {
  e = asObj(e);
  const q = {}; const src = asObj(e.q);
  for (const id of [...QIDS, 'own']) if (src[id]) q[id] = cleanProg(src[id]);
  return { id: typeof e.id === 'string' && /^[\w-]{1,24}$/.test(e.id) ? e.id : newId(), name: (typeof e.name === 'string' ? e.name : '').trim().slice(0, 24) || noName(),
    hue: clamp(e.hue | 0, 1, 8), at: typeof e.at === 'string' ? e.at.slice(0, 30) : '', lang: LANGS.includes(e.lang) ? e.lang : null, q };
}
function cleanDB(o) {
  o = asObj(o);
  const ex = (Array.isArray(o.ex) ? o.ex : []).slice(0, 6).map(cleanExplorer);
  const ids = new Set(); for (const e of ex) { while (ids.has(e.id)) e.id = newId(); ids.add(e.id); }
  return { v: 1, lang: LANGS.includes(o.lang) ? o.lang : null, cur: ex.some(e => e.id === o.cur) ? o.cur : (ex[0] ? ex[0].id : null), ex };
}
function newId() { return 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function loadDB() {
  try { const raw = localStorage.getItem(KEY); if (raw) DB = cleanDB(JSON.parse(raw)); }
  catch (e) { memoryOnly = true; }
}
let saveTimer = 0;
function save(now) {
  clearTimeout(saveTimer);
  const write = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { memoryOnly = true; } };
  if (now) write(); else saveTimer = setTimeout(write, 300);
}
const me = () => DB.ex.find(e => e.id === DB.cur) || null;
function prog(id) { const m = me(); if (!m) return null; return m.q[id] || (m.q[id] = blankProg()); }
const peek = (m, id) => (m && m.q[id]) || null;
const foundCount = m => QIDS.filter(id => peek(m, id) && peek(m, id).done).length;
function addExplorer(name, hue) {
  const e = { id: newId(), name: String(name).trim().slice(0, 24) || noName(), hue: clamp(hue | 0, 1, 8), at: new Date().toISOString().slice(0, 10), lang: LANG, q: {} };
  DB.ex.push(e); DB.cur = e.id; save(true); return e;
}
const today = () => new Date().toISOString().slice(0, 10);
function useLang(l) {
  LANG = LANGS.includes(l) ? l : 'en';
  Q = DEFS.map(f => f()).sort((a, b) => QIDS.indexOf(a.id) - QIDS.indexOf(b.id));
  document.documentElement.lang = LANG;
}
/* The explorer's own choice, else this device's last choice, else the browser's language. */
function pickLang() {
  const m = me();
  let nav = ''; try { nav = String(navigator.language || '').toLowerCase(); } catch (e) {}
  useLang((m && m.lang) || DB.lang || (nav.startsWith('da') ? 'da' : nav.startsWith('es') ? 'es' : 'en'));
}
function setLang(l) { useLang(l); DB.lang = LANG; const m = me(); if (m) m.lang = LANG; save(true); render(); }

/* ---------- routing: one plain #name per view ---------- */
const VIEWS = {};
function routeName() {
  const n = (location.hash || '').replace(/^#/, '');
  return VIEWS[n] ? n : 'trail';
}
function go(name) { if (routeName() === name) render(); else location.hash = name; }
let hasRendered = false;
let justFound = null;                   // stop to animate the next time the trail is drawn
const TITLE = () => L('Seven Wild Secrets', 'Syv vilde hemmeligheder', 'Siete secretos salvajes');
function render() {
  runLeave();
  const name = routeName();
  const view = $('#view');
  view.replaceChildren();
  view.className = '';
  view.dataset.route = name;
  const NAV = { trail: L('Trail', 'Stien', 'Sendero'), book: L('Notebook', 'Notesbog', 'Cuaderno'), grownups: L('Grown-ups', 'Voksne', 'Adultos') };
  for (const a of $$('[data-nav]')) { a.textContent = NAV[a.dataset.nav]; if (a.dataset.nav === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
  $('.nav').setAttribute('aria-label', L('Sections', 'Sektioner', 'Secciones'));
  $('.brand span').textContent = TITLE();
  $('.brand').setAttribute('aria-label', TITLE() + L(', back to the trail', ', tilbage til stien', ', volver al sendero'));
  swap($('#lang-slot'), h('div', { class: 'seg lang', role: 'group', 'aria-label': 'Language / Sprog / Idioma' },
    [['en', 'EN', 'English'], ['da', 'DA', 'Dansk'], ['es', 'ES', 'Español']].map(([l, short, full]) => h('button', { type: 'button', 'data-lang': l, 'aria-pressed': LANG === l ? 'true' : 'false', 'aria-label': full, title: full, text: short, onclick: () => { if (LANG !== l) setLang(l); } }))));
  drawWho();
  VIEWS[name](view);
  window.scrollTo(0, 0);
  if (hasRendered) { try { view.focus({ preventScroll: true }); } catch (e) {} }
  hasRendered = true;
}

/* ---------- explorer switcher in the top bar ---------- */
function drawWho() {
  const slot = $('#who-slot'); slot.replaceChildren();
  const m = me(); if (!m) return;
  const menu = h('div', { class: 'who-menu' });
  const d = h('details', { class: 'who' },
    h('summary', { 'aria-label': L('Explorer: ' + m.name + '. Switch explorer', 'Opdager: ' + m.name + '. Skift opdager', 'Explora: ' + m.name + '. Cambiar') }, h('span', { class: 'dot', style: `--q:var(--h${m.hue})` }), h('span', { text: m.name })), menu);
  for (const e of DB.ex) {
    menu.append(h('button', { type: 'button', 'aria-current': e.id === m.id ? 'true' : null, onclick: () => { DB.cur = e.id; pickLang(); save(true); d.open = false; go('trail'); } },
      h('span', { class: 'dot', style: `--q:var(--h${e.hue})` }), h('span', { text: e.name }), h('span', { class: 'chip', text: foundCount(e) + L(' of 7', ' af 7', ' de 7') })));
  }
  if (DB.ex.length < 6) menu.append(h('button', { type: 'button', 'data-act': 'another', onclick: () => { d.open = false; wantNew = true; go('trail'); } }, h('span', { text: L('+ Another explorer', '+ En opdager mere', '+ Alguien más') })));
  slot.append(d);
  const close = e => { if (d.open && !d.contains(e.target)) d.open = false; };
  document.addEventListener('click', close);
  onLeave(() => document.removeEventListener('click', close));
}
let wantNew = false;                    // show the new-explorer card on the trail

/* ---------- small content helpers used by the secret files ---------- */
const P = html => ({ t: 'html', html });
const FIGB = (name, cap, o) => ({ t: 'fig', name, cap, o });
const NOTE = (label, html) => ({ t: 'note', label, html });
const PRED = (id, q, opts) => ({ t: 'predict', id, q, opts });
const ASK = o => Object.assign({ t: 'ask', kind: 'num' }, o);
const LAB = (id, w, goal, o) => ({ t: 'lab', id, w, goal, o: o || {} });
const WRITE = o => Object.assign({ t: 'write', min: 6 }, o);
const SEEN = (id, truth, o) => Object.assign({ t: 'revisit', id, truth }, o);
/* Step names used by every secret. */
const RAIL = () => ({ look: L('Look', 'Kig', 'Mira'), try: L('Try', 'Prøv', 'Prueba'), solve: L('Solve', 'Løs', 'Resuelve'), tell: L('Tell', 'Fortæl', 'Explica') });
