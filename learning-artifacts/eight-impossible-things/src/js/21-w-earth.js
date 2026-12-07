/* Thing 1: figures and labs for measuring the Earth. */
let uid = 0;
const DEG = Math.PI / 180;
/* A round magnifying glass: draws scene() again, enlarged around (fx, fy), inside a circle at (cx, cy). */
function magnifier(cx, cy, r, zoom, fx, fy, scene) {
  const id = 'mag' + (++uid);
  return s('g', null,
    s('clipPath', { id }, s('circle', { cx, cy, r })),
    s('circle', { cx, cy, r, class: 'f-bg' }),
    s('g', { 'clip-path': `url(#${id})` }, s('g', { transform: `translate(${cx} ${cy}) scale(${zoom}) translate(${-fx} ${-fy})` }, scene())),
    s('circle', { cx, cy, r, class: 'f-none s-fg w3' }));
}

FIG.well = () => stage(420, 200, L('A deep well in Syene with sunlight reaching the water, and an upright pole with no shadow.', 'En dyb brønd i Syene, hvor sollyset når helt ned til vandet, og en lodret stang uden skygge.'),
  [30, 75, 165, 210, 255, 345, 390].map(x => line(x, 0, x, 140, 's-sun w2 o4')),
  line(120, 0, 120, 186, 's-sun w3'), line(300, 0, 300, 70, 's-sun w3'),
  s('rect', { x: 0, y: 140, width: 420, height: 60, class: 'f-sand' }),
  s('rect', { x: 104, y: 140, width: 32, height: 60, class: 'f-night' }),
  s('rect', { x: 104, y: 182, width: 32, height: 18, class: 'f-water' }),
  s('ellipse', { cx: 120, cy: 185, rx: 9, ry: 3, class: 'f-sun' }),
  s('rect', { x: 96, y: 126, width: 9, height: 22, rx: 2, class: 'f-stone' }), s('rect', { x: 135, y: 126, width: 9, height: 22, rx: 2, class: 'f-stone' }),
  s('rect', { x: 296, y: 70, width: 8, height: 70, rx: 2, class: 'f-wood' }),
  txt(14, 26, L('Syene, noon, the longest day', 'Syene, middag, årets længste dag'), 'tb'),
  txt(150, 176, L('sunlight on the water', 'sollys på vandet'), 'ts tink'), txt(314, 160, L('no shadow', 'ingen skygge'), 'ts tink'), txt(300, 60, L('pole', 'stang'), 'ts mid'));

W.earthShadow = (host, api) => {
  const st = api.st;
  if (st.mode !== 'curve') st.mode = 'flat';
  st.d = clamp(+st.d || 0, 0, 1600);
  const R = 640, CX = 330, TOP = 150, CY = TOP + R, H = 62;
  const svg = stage(420, 250, L('Two poles under parallel rays of sunlight. The second pole can be moved north.', 'To stænger under parallelle solstråler. Den anden stang kan flyttes mod nord.'));
  const read = h('p', { class: 'readout', 'aria-live': 'polite' });
  function geom() {
    const a = st.d / 40000 * 2 * Math.PI;
    if (st.mode === 'flat') { const bx = CX - R * a; return { a, bx, by: TOP, tx: bx, ty: TOP - H, sx: bx, sy: TOP }; }
    const bx = CX - R * Math.sin(a), by = CY - R * Math.cos(a);
    const tx = bx - H * Math.sin(a), ty = by - H * Math.cos(a);
    return { a, bx, by, tx, ty, sx: tx, sy: CY - Math.sqrt(R * R - (tx - CX) * (tx - CX)) };
  }
  function scene(g) {
    const flat = st.mode === 'flat';
    return s('g', null,
      [20, 58, 96, 134, 172, 210, 248, 286, 368, 406].map(x => line(x, 0, x, 250, 's-sun w15 o4')),
      line(CX, 0, CX, TOP, 's-sun w2'), line(g.tx, 0, g.tx, g.sy, 's-sun w2'),
      flat ? s('rect', { x: 0, y: TOP, width: 420, height: 100, class: 'f-sand' })
        : s('path', { d: `M0 250 L0 ${R2(CY - Math.sqrt(R * R - CX * CX))} A${R} ${R} 0 0 1 420 ${R2(CY - Math.sqrt(R * R - 90 * 90))} L420 250Z`, class: 'f-sand' }),
      s('line', { x1: g.bx, y1: g.by, x2: g.sx, y2: g.sy, class: 's-ink w4 rc' }),
      line(CX, TOP, CX, TOP - H, 's-wood w6 rc'), line(g.bx, g.by, g.tx, g.ty, 's-wood w6 rc'));
  }
  function draw() {
    const g = geom();
    swap(svg, scene(g),
      txt(CX, TOP + 24, 'Syene', 'ts tb tink mid'),
      g.bx < 285 ? txt(Math.max(g.bx, 176), g.by + 26, st.d === 800 ? 'Alexandria' : L('pole 2', 'stang 2'), 'ts tb tink mid') : null,
      line(78 + 50, 78 + 36, g.bx - 6, g.by - 4, 's-fg w15 dash o6'),
      magnifier(78, 78, 62, 3.4, g.bx - 2, g.by - 12, () => scene(g)),
      txt(78, 158, L('close-up', 'forstørret'), 'ts mid tsoft'));
    const cm = st.mode === 'flat' ? 0 : 100 * Math.tan(g.a);
    swap(read, L('Pole 2 stands ', 'Stang 2 står '), h('b', { text: fmt(st.d) + ' km' }), L(' north of Syene. A pole 1 metre tall casts a shadow ', ' nord for Syene. En stang på 1 meter kaster en skygge på '),
      h('b', { text: cm ? dec(cm, 1) + ' cm' : '0 cm' }), cm ? L(' long.', '.') : L(' long: no shadow at all.', ': slet ingen skygge.'));
    for (const b of seg.children) b.setAttribute('aria-pressed', b.dataset.mode === st.mode ? 'true' : 'false');
  }
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': L('Shape of the ground', 'Jordens form') },
    [['flat', L('Flat ground', 'flad')], ['curve', L('Curved ground', 'krum')]].map(([m, label]) => h('button', { type: 'button', 'data-mode': m, text: label, onclick: () => { st.mode = m; touch(); } })));
  const range = h('input', { type: 'range', id: 'earth-d', min: 0, max: 1600, step: 50, value: st.d });
  function touch() {
    st.d = +range.value;
    if (st.d >= 400) st[st.mode === 'flat' ? 'f' : 'c'] = true;
    api.save(); draw();
    if (st.f && st.c) api.done();
  }
  range.addEventListener('input', touch);
  put(host, svg, h('div', { class: 'ctl' }, h('span', { text: L('The ground is', 'Jorden er') }), seg),
    h('div', { class: 'ctl' }, h('label', { for: 'earth-d', text: L('Walk pole 2 north (Alexandria is at 800 km)', 'Flyt stang 2 mod nord (Alexandria ligger ved 800 km)') }), range), read);
  draw();
};

FIG.protractor = () => {
  const T = [120, 285], r = 250, A = 7.2;
  const at = (rad, deg) => [T[0] + rad * Math.sin(deg * DEG), T[1] - rad * Math.cos(deg * DEG)];
  const X = at(r, A);
  const scene = big => {
    const g = s('g', null);
    for (const x of [40, 200, 280, 360]) put(g, line(x + 250 * Math.tan(A * DEG), 0, x - 60 * Math.tan(A * DEG), 310, 's-sun w15 o2'));
    const far = at(300, A);
    put(g, line(T[0], T[1], T[0], 12, 's-fg w15 dash'), line(far[0], far[1], T[0], T[1], 's-sun w3'),
      s('path', { d: `M${at(r, 0)} A${r} ${r} 0 0 1 ${at(r, 16)}`, class: 'f-none s-fg w2' }));
    for (let d = 0; d <= 16; d++) {
      const five = d % 5 === 0, a = at(r - (five ? 14 : 8), d), b = at(r, d);
      put(g, line(a[0], a[1], b[0], b[1], 's-fg ' + (five ? 'w2' : 'w1')));
      if (big) { const p = at(r + 5, d); put(g, s('text', { x: p[0], y: p[1], class: 'mid tb halo', style: 'font-size:3.4px;stroke-width:1px' }, String(d))); }
      else if (five) { const p = at(r + 15, d); put(g, txt(p[0], p[1] + 4, String(d), 'ts mid tb')); }
    }
    put(g, s('rect', { x: T[0] - 4, y: T[1], width: 8, height: 20, class: 'f-wood' }));
    return g;
  };
  return stage(420, 300, L('A protractor at the tip of the pole. The Sun’s ray crosses the scale a little past 7 degrees.', 'En vinkelmåler ved stangens spids. Solstrålen krydser skalaen lige efter 7 grader.'),
    scene(false), txt(T[0] - 12, 150, L('pole line', 'stangens linje'), 'ts end tsoft'), txt(T[0] + 14, 282, L('tip of the pole', 'stangens spids'), 'ts tsoft'), txt(196, 96, L('Sun’s ray', 'solstråle'), 'ts tsoft'),
    line(X[0] + 4, X[1] + 2, 240, 110, 's-fg w15 dash o6'),
    magnifier(318, 160, 92, 4.6, X[0] + 2, X[1] + 3, () => scene(true)), txt(318, 272, L('close-up of the scale', 'skalaen forstørret'), 'ts mid tsoft'));
};

FIG.sameAngle = () => {
  const O = [250, 268], R = 190, A = 7.2 * DEG, sn = Math.sin(A), cs = Math.cos(A);
  const S = [250, 78], Al = [O[0] - R * sn, O[1] - R * cs], tip = [O[0] - (R + 40) * sn, O[1] - (R + 40) * cs];
  const wedge = (p, len, up) => s('path', { class: 'f-gold', d: up
    ? `M${p} L${p[0]} ${p[1] - len} A${len} ${len} 0 0 0 ${R2(p[0] - len * sn)} ${R2(p[1] - len * cs)}Z`
    : `M${p} L${p[0]} ${p[1] + len} A${len} ${len} 0 0 0 ${R2(p[0] + len * sn)} ${R2(p[1] + len * cs)}Z` });
  return stage(420, 280, L('The angle at the tip of the Alexandria pole is the same as the angle at the centre of the Earth.', 'Vinklen ved spidsen af stangen i Alexandria er den samme som vinklen i Jordens centrum.'),
    s('circle', { cx: O[0], cy: O[1], r: R, class: 'f-sand' }),
    [60, 120, 330, 390].map(x => line(x, 0, x, 280, 's-sun w15 o2')),
    wedge(O, 95, true), wedge(tip, 95, false),
    line(tip[0], 0, tip[0], tip[1] + 150, 's-sun w2'), line(250, 0, 250, 38, 's-sun w2'),
    line(O[0], O[1], S[0], S[1], 's-ink w15 dash'), line(O[0], O[1], Al[0], Al[1], 's-ink w15 dash'),
    line(S[0], S[1], 250, 38, 's-wood w6 rc'), line(Al[0], Al[1], tip[0], tip[1], 's-wood w6 rc'),
    s('circle', { cx: O[0], cy: O[1], r: 4, class: 'f-ink' }),
    txt(258, 262, L('centre of the Earth', 'Jordens centrum'), 'ts tink'), txt(262, 70, 'Syene', 'ts tb'), txt(tip[0] - 10, tip[1] + 6, 'Alexandria', 'ts tb end'),
    txt(188, 116, L('7.2°', '7,2°'), 'tb tink end'), line(192, 111, 218, 111, 's-ink w1'),
    txt(O[0] + 20, 210, L('7.2°', '7,2°'), 'tb tink'), line(O[0] + 17, 205, O[0] - 4, 205, 's-ink w1'));
};

W.sliceStamper = (host, api) => {
  const st = api.st; st.n = clamp(st.n | 0, 0, 5);
  const C = [115, 115], r = 95;
  const pt = deg => [R2(C[0] + r * Math.sin(deg * DEG)), R2(C[1] - r * Math.cos(deg * DEG))];
  const sector = (a0, a1, cls) => s('path', { d: `M${C} L${pt(a0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${pt(a1)}Z`, class: cls });
  const svg = stage(420, 230, L('A circle being filled with slices of 7.2 degrees.', 'En cirkel, der bliver fyldt med udsnit på 7,2 grader.'));
  const say = h('p', { class: 'say', 'aria-live': 'polite' });
  function draw() {
    const kids = [s('circle', { cx: C[0], cy: C[1], r, class: 'f-card2 s-line w2' })];
    for (let i = 0; i < st.n; i++) kids.push(sector(72 * i, 72 * (i + 1), i % 2 ? 'f-q o6' : 'f-q'));
    for (let k = 0; k <= st.n * 10; k++) { const p = pt(7.2 * k); kids.push(line(C[0], C[1], p[0], p[1], 's-ink w1 o4')); }
    kids.push(sector(0, 7.2, 'f-gold s-ink w15'), txt(232, 34, L('1 slice = 7.2°', '1 udsnit = 7,2°'), 'tb'));
    for (let i = 1; i <= st.n; i++) kids.push(txt(232, 34 + 30 * i, L(`${10 * i} slices = ${72 * i}°`, `${10 * i} udsnit = ${72 * i}°`), 'tm'));
    if (st.n === 5) kids.push(txt(232, 216, L('A full circle!', 'En hel cirkel!'), 'tb tq'));
    swap(svg, ...kids);
    say.textContent = st.n === 0 ? L('The thin gold slice is the ground between Syene and Alexandria. Stamp copies of it around the circle.', 'Det tynde gyldne udsnit er landet mellem Syene og Alexandria. Sæt kopier af det hele vejen rundt i cirklen.')
      : st.n < 5 ? L(`${10 * st.n} slices cover ${72 * st.n}° so far.`, `${10 * st.n} udsnit dækker ${72 * st.n}° indtil nu.`) : L('360° exactly. Count how many slices that took.', 'Præcis 360°. Tæl, hvor mange udsnit der skulle til.');
  }
  put(host, svg, h('div', { class: 'row' },
    h('button', { type: 'button', class: 'btn q small', 'data-act': 'stamp', text: L('Stamp 10 slices', 'Tilføj 10 udsnit'), onclick: () => { if (st.n < 5) { st.n++; api.save(); draw(); if (st.n === 5) api.done(); } } }),
    h('button', { type: 'button', class: 'btn ghost small', text: L('Clear', 'Ryd'), onclick: () => { st.n = 0; api.save(); draw(); } })), say);
  draw();
};
