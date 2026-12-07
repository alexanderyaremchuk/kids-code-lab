/* Core: DOM helpers, saved state, explorers, routing. */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const SVGNS = 'http://www.w3.org/2000/svg';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/* Language: English or Danish. L(en, da) picks the text for the language in use; every visible string goes through it at draw time. */
let LANG = 'en';
const L = (en, da) => (LANG === 'da' ? da : en);
const fmt = n => Number(n).toLocaleString(LANG === 'da' ? 'da-DK' : 'en-GB');
const dec = (n, dp) => { const t = Number(n).toFixed(dp); return LANG === 'da' ? t.replace('.', ',') : t; };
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
const QUESTS = { en: [], da: [] };   // the eight things in each language, in star order
let Q = QUESTS.en;   // the list for the language in use
const W = {};        // lab widgets: W.name(host, api, options)
const FIG = {};      // static figures: FIG.name() -> svg
const QIDS = ['earth', 'code', 'swing', 'light', 'bridges', 'ship', 'loom', 'map'];
const quest = id => Q.find(q => q.id === id);

/* ---------- saved state (this browser only) ---------- */
const KEY = 'eight-impossible-things-v1';
let DB = { v: 1, lang: null, cur: null, ex: [] };
let memoryOnly = false;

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
  for (const id of [...QIDS, 'ninth']) if (src[id]) q[id] = cleanProg(src[id]);
  return { id: typeof e.id === 'string' && /^[\w-]{1,24}$/.test(e.id) ? e.id : newId(), name: (typeof e.name === 'string' ? e.name : '').trim().slice(0, 24) || L('Explorer', 'Opdager'),
    hue: clamp(e.hue | 0, 1, 8), at: typeof e.at === 'string' ? e.at.slice(0, 30) : '', lang: e.lang === 'da' || e.lang === 'en' ? e.lang : null, q };
}
function cleanDB(o) {
  o = asObj(o);
  const ex = (Array.isArray(o.ex) ? o.ex : []).slice(0, 6).map(cleanExplorer);
  const ids = new Set(); for (const e of ex) { while (ids.has(e.id)) e.id = newId(); ids.add(e.id); }
  return { v: 1, lang: o.lang === 'da' || o.lang === 'en' ? o.lang : null, cur: ex.some(e => e.id === o.cur) ? o.cur : (ex[0] ? ex[0].id : null), ex };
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
const litCount = m => QIDS.filter(id => peek(m, id) && peek(m, id).done).length;
function addExplorer(name, hue) {
  const e = { id: newId(), name: String(name).trim().slice(0, 24) || L('Explorer', 'Opdager'), hue: clamp(hue | 0, 1, 8), at: new Date().toISOString().slice(0, 10), lang: LANG, q: {} };
  DB.ex.push(e); DB.cur = e.id; save(true); return e;
}
const today = () => new Date().toISOString().slice(0, 10);
function useLang(l) { LANG = l === 'da' ? 'da' : 'en'; Q = QUESTS[LANG]; document.documentElement.lang = LANG; }
/* The explorer's own choice, else this device's last choice, else the browser's language. */
function pickLang() {
  const m = me();
  let nav = ''; try { nav = String(navigator.language || '').toLowerCase(); } catch (e) {}
  useLang((m && m.lang) || DB.lang || (nav.startsWith('da') ? 'da' : 'en'));
}
function setLang(l) { useLang(l); DB.lang = LANG; const m = me(); if (m) m.lang = LANG; save(true); render(); }

/* ---------- routing: one plain #name per view ---------- */
const VIEWS = {};
function routeName() {
  const n = (location.hash || '').replace(/^#/, '');
  return VIEWS[n] ? n : 'sky';
}
function go(name) { if (routeName() === name) render(); else location.hash = name; }
let hasRendered = false;
let justLit = null;                     // star to animate the next time the sky is drawn
function render() {
  runLeave();
  const name = routeName();
  const view = $('#view');
  view.replaceChildren();
  view.className = '';
  view.dataset.route = name;
  const NAV = { sky: L('The sky', 'Himlen'), book: L('My book', 'Min bog'), grownups: L('Grown-ups', 'Voksne') };
  for (const a of $$('[data-nav]')) { a.textContent = NAV[a.dataset.nav]; if (a.dataset.nav === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
  $('.brand span').textContent = L('Eight Impossible Things', 'Otte umulige ting');
  $('.brand').setAttribute('aria-label', L('Eight Impossible Things, back to the sky', 'Otte umulige ting, tilbage til himlen'));
  swap($('#lang-slot'), h('div', { class: 'seg lang', role: 'group', 'aria-label': 'Language / Sprog' },
    [['en', 'EN', 'English'], ['da', 'DA', 'Dansk']].map(([l, short, full]) => h('button', { type: 'button', 'data-lang': l, 'aria-pressed': LANG === l ? 'true' : 'false', 'aria-label': full, title: full, text: short, onclick: () => { if (LANG !== l) setLang(l); } }))));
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
    h('summary', { 'aria-label': L('Explorer: ' + m.name + '. Switch explorer', 'Opdager: ' + m.name + '. Skift opdager') }, h('span', { class: 'dot', style: `--q:var(--h${m.hue})` }), h('span', { text: m.name })), menu);
  for (const e of DB.ex) {
    menu.append(h('button', { type: 'button', 'aria-current': e.id === m.id ? 'true' : null, onclick: () => { DB.cur = e.id; pickLang(); save(true); d.open = false; go('sky'); } },
      h('span', { class: 'dot', style: `--q:var(--h${e.hue})` }), h('span', { text: e.name }), h('span', { class: 'chip', text: litCount(e) + L(' of 8', ' af 8') })));
  }
  if (DB.ex.length < 6) menu.append(h('button', { type: 'button', onclick: () => { d.open = false; wantNew = true; go('sky'); } }, h('span', { text: L('+ Another explorer', '+ En opdager mere') })));
  slot.append(d);
  const close = e => { if (d.open && !d.contains(e.target)) d.open = false; };
  document.addEventListener('click', close);
  onLeave(() => document.removeEventListener('click', close));
}
let wantNew = false;                    // show the new-explorer card on the sky

/* ---------- small content helpers used by the quest files ---------- */
const P = html => ({ t: 'html', html });
const FIGB = (name, cap, o) => ({ t: 'fig', name, cap, o });
const NOTE = (label, html) => ({ t: 'note', label, html });
const PRED = (id, q, opts) => ({ t: 'predict', id, q, opts });
const ASK = o => Object.assign({ t: 'ask', kind: 'num' }, o);
const LAB = (id, w, goal, o) => ({ t: 'lab', id, w, goal, o: o || {} });
const WRITE = o => Object.assign({ t: 'write', min: 8 }, o);
const SEEN = (id, truth, o) => Object.assign({ t: 'revisit', id, truth }, o);
