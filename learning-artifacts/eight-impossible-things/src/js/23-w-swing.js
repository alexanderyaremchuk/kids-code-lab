/* Thing 3: the pendulum lab. Three modes: main (fair tests), pattern (three lengths), wide (big swings). */
const agm = (a, b) => { for (let i = 0; i < 24; i++) { const t = (a + b) / 2; b = Math.sqrt(a * b); a = t; } return a; };
/* Exact time of one there-and-back swing, in seconds, for a string of cm centimetres released at deg degrees. */
const swingTime = (cm, deg) => 2 * Math.PI * Math.sqrt(cm / 100 / 9.81) / agm(1, Math.cos(deg * DEG / 2));

W.pendulum = (host, api, o) => {
  const st = api.st, mode = o.mode || 'main';
  const LENS = mode === 'pattern' ? [25, 100, 225] : mode === 'wide' ? [100] : [25, 50, 75, 100, 125, 150, 175, 200, 225];
  const ANGS = mode === 'wide' ? [10, 40, 60, 80] : mode === 'pattern' ? [10] : [5, 10, 20];
  const MASS = [[L('light, 50 g', 'let, 50 g'), 8], [L('medium, 200 g', 'mellem, 200 g'), 12], [L('heavy, 1 kg', 'tung, 1 kg'), 17]];
  const NAMES = { m: L('weight', 'vægten'), a: L('size of the swing', 'udsvingets størrelse'), L: L('string length', 'snorens længde') };
  const dp = mode === 'wide' ? 2 : 1;
  st.runs = Array.isArray(st.runs) ? st.runs.filter(r => r && typeof r === 'object' && Number.isFinite(r.t)).slice(-30) : [];
  st.fair = asObj(st.fair);
  if (!LENS.includes(st.L)) st.L = mode === 'pattern' ? 25 : 100;
  if (!ANGS.includes(st.a)) st.a = 10;
  st.m = mode === 'main' && Number.isInteger(st.m) ? clamp(st.m, 0, 2) : 1;
  let running = false, alive = true, raf = 0, fast = false;

  const PX = 210, PY = 18, len = () => 26 + st.L * 1.15;
  const string = line(PX, PY, PX, PY + len(), 's-fg w2');
  const bob = s('circle', { r: 12, class: 'f-q s-edge w2' });
  const tText = txt(14, 48, '', 'tm'), nText = txt(14, 70, '', 'ts tsoft');
  const svg = stage(420, 330, L('A pendulum hanging from a beam', 'Et pendul, der hænger fra en bjælke'),
    s('rect', { x: 90, y: 6, width: 240, height: 12, rx: 3, class: 'f-wood' }), line(PX, PY, PX, 322, 's-line w1 dash'), string, bob,
    s('circle', { cx: PX, cy: PY, r: 4, class: 'f-fg' }), tText, nText);
  function pose(frac, t, n) {
    const th = st.a * DEG * frac, x = PX + len() * Math.sin(th), y = PY + len() * Math.cos(th);
    setAttrs(string, { x2: R2(x), y2: R2(y) }); setAttrs(bob, { cx: R2(x), cy: R2(y), r: MASS[st.m][1] });
    tText.textContent = dec(t, 1) + ' s'; nText.textContent = L(`swing ${Math.min(n + 1, 5)} of 5`, `sving ${Math.min(n + 1, 5)} af 5`);
  }
  const say = h('p', { class: 'say', 'aria-live': 'polite' });
  const tableHost = h('div', { class: 'scroll-x' });
  const fairRow = h('div', { class: 'wordchips' });
  const go = h('button', { type: 'button', class: 'btn q', 'data-act': 'release', text: L('Release', 'Slip'), onclick: release });

  function table() {
    const cols = mode === 'pattern' ? [L('String', 'Snor'), L('1 swing', '1 sving')] : mode === 'wide' ? [L('Run', 'Forsøg'), L('Swing', 'Udsving'), L('5 swings', '5 sving'), L('1 swing', '1 sving')]
      : [L('Run', 'Forsøg'), L('String', 'Snor'), L('Weight', 'Vægt'), L('Swing', 'Udsving'), L('5 swings', '5 sving'), L('1 swing', '1 sving')];
    const shown = st.runs.slice(-8), base = st.runs.length - shown.length;
    const rows = shown.map((r, i) => {
      const cells = mode === 'pattern' ? [r.L + ' cm', dec(r.t / 5, 1) + ' s']
        : mode === 'wide' ? [base + i + 1, r.a + '°', dec(r.t, 2) + ' s', dec(r.t / 5, 2) + ' s']
        : [base + i + 1, r.L + ' cm', MASS[r.m][0].split(',')[0], r.a + '°', dec(r.t, 1) + ' s', dec(r.t / 5, 1) + ' s'];
      return h('tr', { class: i === shown.length - 1 ? 'new' : null }, cells.map(c => h('td', { text: String(c) })));
    });
    swap(tableHost, st.runs.length ? h('table', { class: 'nb' }, h('thead', null, h('tr', null, cols.map(c => h('th', { text: c })))), h('tbody', null, rows))
      : h('p', { class: 'count', text: L('Your lab notebook is empty. Release the pendulum to time five swings.', 'Din forsøgsbog er tom. Slip pendulet for at tage tid på fem sving.') }));
    if (mode === 'main') swap(fairRow, L('Fair tests done:', 'Fair tests lavet:'), ['m', 'a', 'L'].map(k => h('span', { class: 'chip' + (st.fair[k] ? ' on' : ''), text: (st.fair[k] ? '✓ ' : '') + NAMES[k] })));
  }
  function record(total) {
    const run = { L: st.L, m: st.m, a: st.a, t: Math.round(total * 100) / 100 };
    const prev = st.runs[st.runs.length - 1];
    st.runs.push(run);
    let msg = '', cls = 'say';
    if (mode === 'main') {
      if (!prev) msg = L('First run recorded. Now change one thing, and release again.', 'Første forsøg er skrevet ned. Lav nu om på én ting, og slip igen.');
      else {
        const ch = ['m', 'a', 'L'].filter(k => prev[k] !== run[k]);
        if (ch.length === 1) { st.fair[ch[0]] = true; cls = 'say good'; msg = L(`A fair test: only the ${NAMES[ch[0]]} changed. Five swings took ${dec(prev.t, 1)} s before and ${dec(run.t, 1)} s now.`, `En fair test: Kun ${NAMES[ch[0]]} blev ændret. Fem sving tog ${dec(prev.t, 1)} s før og ${dec(run.t, 1)} s nu.`); }
        else if (!ch.length) msg = L(`Same set-up, and ${dec(run.t, 1)} s again. Repeating a measurement is how you check that it can be trusted.`, `Samme opstilling, og ${dec(run.t, 1)} s igen. Når man gentager en måling, tjekker man, om man kan stole på den.`);
        else { cls = 'say try'; msg = L(`${ch.length === 2 ? 'Two' : 'Three'} things changed at once (${ch.map(k => NAMES[k]).join(', ')}), so you cannot tell which one made the difference. Change one thing at a time.`, `${ch.length === 2 ? 'To' : 'Tre'} ting blev ændret på én gang (${ch.map(k => NAMES[k]).join(', ')}), så du kan ikke vide, hvilken af dem der gjorde forskellen. Lav kun om på én ting ad gangen.`); }
      }
      if (st.fair.m && st.fair.a && st.fair.L) api.done();
    } else if (mode === 'pattern') {
      msg = L(`${run.L} cm: one swing takes ${dec(run.t / 5, 1)} s.`, `${run.L} cm: Ét sving tager ${dec(run.t / 5, 1)} s.`);
      if (LENS.every(cm => st.runs.some(r => r.L === cm))) api.done();
    } else {
      msg = L(`At ${run.a}°, one swing takes ${dec(run.t / 5, 2)} s.`, `Ved ${run.a}° tager ét sving ${dec(run.t / 5, 2)} s.`);
      if (st.runs.some(r => r.a === 10) && st.runs.some(r => r.a === 80)) api.done();
    }
    say.className = cls; say.textContent = msg;
    api.save(); table();
  }
  function release() {
    if (running) return;
    const T = swingTime(st.L, st.a), total = 5 * T;
    const finish = () => { running = false; go.disabled = false; pose(1, total, 4); record(total); };
    running = true; go.disabled = true;
    if (noMotion()) { finish(); return; }
    let t = 0, last = performance.now();
    const tick = now => {
      if (!alive) return;
      t += Math.min(0.25, (now - last) / 1000) * (fast ? 4 : 1); last = now;
      if (t >= total) { finish(); return; }
      pose(Math.cos(2 * Math.PI * t / T), t, Math.floor(t / T));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  onLeave(() => { alive = false; cancelAnimationFrame(raf); });

  const segOf = (key, items, label) => {
    const el = h('div', { class: 'seg', role: 'group', 'aria-label': label }, items.map(([v, text]) => h('button', { type: 'button', 'data-set': key + v, text,
      onclick: () => { if (running) return; st[key] = v; api.save(); sync(); } })));
    el.sync = () => [...el.children].forEach((b, i) => b.setAttribute('aria-pressed', items[i][0] === st[key] ? 'true' : 'false'));
    return el;
  };
  const range = h('input', { type: 'range', id: 'pend-L-' + mode, min: 25, max: 225, step: 25, value: st.L });
  const lenOut = h('b');
  range.addEventListener('input', () => { if (running) { range.value = st.L; return; } st.L = +range.value; api.save(); sync(); });
  const lenSeg = segOf('L', LENS.map(cm => [cm, cm + ' cm']), L('String length', 'Snorens længde'));
  const massSeg = segOf('m', MASS.map((m, i) => [i, m[0]]), L('Weight', 'Vægt'));
  const angSeg = segOf('a', ANGS.map(a => [a, a + '°']), L('Size of the swing', 'Udsvingets størrelse'));
  function sync() { lenOut.textContent = st.L + ' cm'; range.value = st.L; lenSeg.sync(); massSeg.sync(); angSeg.sync(); pose(1, 0, 0); }
  const ff = h('input', { type: 'checkbox', id: 'pend-ff-' + mode });
  ff.addEventListener('change', () => { fast = ff.checked; });

  put(host, svg,
    mode === 'main' ? h('div', { class: 'ctl' }, h('label', { for: 'pend-L-' + mode }, L('String length: ', 'Snorens længde: '), lenOut), range) : null,
    mode === 'pattern' ? h('div', { class: 'ctl' }, h('span', { text: L('String length', 'Snorens længde') }), lenSeg) : null,
    mode === 'main' ? h('div', { class: 'ctl' }, h('span', { text: L('Weight', 'Vægt') }), massSeg) : null,
    mode !== 'pattern' ? h('div', { class: 'ctl' }, h('span', { text: L('Pull it back by', 'Træk det tilbage med') }), angSeg) : null,
    h('div', { class: 'row' }, go, h('label', { class: 'check', for: 'pend-ff-' + mode }, ff, L('Fast-forward', 'Spol frem'))),
    say, mode === 'main' ? fairRow : null, tableHost);
  sync(); table();
  say.textContent = st.runs.length ? L('Your earlier runs are still in the notebook.', 'Dine tidligere forsøg står stadig i forsøgsbogen.') : L('Set up the pendulum, then release it.', 'Stil pendulet, som du vil have det, og slip det så.');
};
