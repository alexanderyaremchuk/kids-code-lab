/* Secret 5: the winter bird count. Five looks at a bird table; the numbers are invented. The lesson is the real rule of
   garden bird counts: for each kind, write down the most you saw at one time. */
const BIRD_KINDS = ['sparrow', 'tit', 'robin', 'black'];
const BIRD_LOOKS = [[2, 1, 1, 0], [4, 2, 0, 1], [1, 2, 1, 2], [0, 0, 0, 0], [3, 3, 1, 1]];        // sparrows, blue tits, robins, blackbirds
const BIRD_MOST = BIRD_KINDS.map((_, k) => Math.max(...BIRD_LOOKS.map(r => r[k])));              // 4, 3, 1, 2
const birdNames = () => ({ sparrow: L('sparrow', 'spurv', 'gorrión'), tit: L('blue tit', 'blåmejse', 'herrerillo'), robin: L('robin', 'rødhals', 'petirrojo'), black: L('blackbird', 'solsort', 'mirlo') });
/* A small bird seen from the side, looking right. Colours: back, belly, head. */
function birdPic(kind, x, y, sc, flip) {
  const k = { sparrow: ['#9A6B45', '#DCC7AA', '#6B5B4E'], tit: ['#8FAE5A', '#F4D548', '#3F7FD1'], robin: ['#8B6B4A', '#D9CDBD', '#8B6B4A'], black: ['#2A2A30', '#2A2A30', '#2A2A30'] }[kind];
  const big = kind === 'black' ? 1.2 : 1, z = (sc || 1) * big;
  return s('g', { transform: `translate(${x} ${y}) scale(${flip ? -z : z} ${z})` },
    s('path', { d: 'M-8 0l-10 -5l2 10z', fill: k[0] }), s('path', { d: 'M-1 10v6M3 10v6', fill: 'none', stroke: '#4A4036', 'stroke-width': 1.4, 'stroke-linecap': 'round' }),
    s('ellipse', { cx: 0, cy: 2, rx: 11, ry: 8.5, fill: k[0], stroke: '#1D2A40', 'stroke-width': .8 }), s('ellipse', { cx: 2, cy: 5, rx: 8, ry: 5.2, fill: k[1] }),
    kind === 'robin' ? s('ellipse', { cx: 7, cy: 1, rx: 6.5, ry: 6.5, fill: '#E9652D' }) : null,
    s('circle', { cx: 9, cy: -6, r: 6, fill: k[2], stroke: '#1D2A40', 'stroke-width': .8 }),
    kind === 'tit' ? s('circle', { cx: 10.5, cy: -4.6, r: 3.6, fill: '#FFFFFF' }) : null,
    kind === 'robin' ? s('circle', { cx: 10.8, cy: -4.2, r: 4.2, fill: '#E9652D' }) : null,
    kind === 'sparrow' ? [s('circle', { cx: 10.4, cy: -4.4, r: 3.3, fill: '#E8DCC8' }), s('ellipse', { cx: 11, cy: 1.2, rx: 3, ry: 2.3, fill: '#2B2B2B' })] : null,
    s('path', { d: 'M14 -7.2l7 1.6l-7 2.2z', fill: kind === 'black' ? '#F59E0B' : '#4A4036' }),
    s('circle', { cx: 11, cy: -7, r: kind === 'black' ? 1.9 : 1.2, fill: '#111111', stroke: kind === 'black' ? '#F59E0B' : 'none', 'stroke-width': 1 }));
}
const birdHead = (kind, names) => h('span', { class: 'bhead' }, s('svg', { viewBox: '-20 -16 44 34', 'aria-hidden': 'true' }, birdPic(kind, 0, 0, 1)), names[kind]);
/* The table of looks. upto: how many looks are finished. live: counts so far in the look that is open. */
function looksTable(upto, live) {
  const names = birdNames();
  return h('div', { class: 'scroll-x' }, h('table', { class: 'nb looks' },
    h('thead', null, h('tr', null, h('th', { text: L('Look', 'Kig', 'Vistazo') }), BIRD_KINDS.map(k => h('th', null, birdHead(k, names))))),
    h('tbody', null, BIRD_LOOKS.map((r, i) => h('tr', { class: live && i === upto ? 'cur' : '' }, h('td', { text: String(i + 1) }),
      BIRD_KINDS.map((_, k) => h('td', { text: i < upto ? String(r[k]) : live && i === upto ? String(live[k]) : '' })))))));
}

W.feederWatch = (host, api) => {
  const st = api.st, names = birdNames(), N = BIRD_LOOKS.length;
  st.look = clamp(st.look | 0, 0, N); if (!Array.isArray(st.tap)) st.tap = [];
  const SLOTS = [[176, 112], [252, 112], [52, 198], [104, 206], [158, 212], [262, 212], [316, 204], [370, 198], [46, 78], [94, 69], [214, 54]];
  const birdsOf = i => BIRD_LOOKS[i].flatMap((n, k) => Array.from({ length: n }, () => BIRD_KINDS[k]));
  const layer = s('g');
  const svg = s('svg', { viewBox: '0 0 420 236', class: 'stage', role: 'group', 'aria-label': L('A bird table in a snowy garden', 'Et foderbræt i en have med sne', 'Un comedero de pájaros en un jardín nevado') },
    s('rect', { x: 0, y: 0, width: 420, height: 236, class: 'f-snow2' }), PATH('M0 236V178Q110 160 210 174T420 168V236z', 'f-snow'),
    PATH('M0 96Q40 84 112 76', 'f-none s-woodink w6 rc'), PATH('M64 84l14 -22', 'f-none s-woodink w3 rc'),
    s('rect', { x: 208, y: 126, width: 10, height: 62, class: 'f-wood s-woodink w1' }), s('rect', { x: 146, y: 120, width: 136, height: 9, rx: 3, class: 'f-wood s-woodink w15' }),
    PATH('M160 120V84M268 120V84', 'f-none s-woodink w3'), PATH('M146 86L214 62L282 86z', 'f-wood s-woodink w15'), PATH('M150 84L214 61L278 84', 'f-none s-flake w4 rc'),
    layer);
  const say = h('p', { class: 'say', 'aria-live': 'polite' }), row = h('div', { class: 'row' }), tableHost = h('div');
  function draw() {
    const i = st.look, list = i < N ? birdsOf(i) : [], live = BIRD_KINDS.map(k => list.filter((b, j) => b === k && st.tap.includes(j)).length);
    swap(layer, i < N && !list.length ? PATH('M270 44Q286 30 300 40Q314 30 330 44Q314 39 304 46L300 54L296 46Q286 39 270 44Z', 'f-print') : null,
      list.map((kind, j) => {
        const [x, y] = SLOTS[(i * 3 + j * 4) % SLOTS.length], done = st.tap.includes(j);
        const g = s('g', { class: 'bird' + (done ? ' counted' : ''), 'data-bird': done ? null : j }, C(x, y, 20, 'f-none'), birdPic(kind, x, y, 1.15, j % 2 === 1),
          done ? s('g', null, C(x + 13, y - 15, 7, 'badge'), PATH(`M${x + 9.6} ${y - 15}l2.4 2.6l4.6 -5`, 'badge-t')) : null);
        return done ? g : hit(g, names[kind], () => { st.tap.push(j); api.save(); draw(); });
      }));
    swap(tableHost, looksTable(i, i < N ? live : null));
    const all = st.tap.length >= list.length;
    swap(row, i < N && all ? h('button', { type: 'button', class: 'btn q', 'data-act': 'next-look', text: i === N - 1 ? L('Done', 'Færdig', 'Listo') : L('Next look', 'Næste kig', 'Siguiente vistazo'), onclick: () => { st.look++; st.tap = []; api.save(); draw(); if (st.look >= N) api.done(); } }) : null);
    say.className = 'say' + (i >= N ? ' good' : '');
    say.textContent = i >= N ? L('Five looks done. Now look down each column of your table.', 'Fem kig er klaret. Kig nu ned ad hver kolonne i din tabel.', 'Cinco vistazos hechos. Ahora mira cada columna de tu tabla de arriba abajo.')
      : !list.length ? L(`Look ${i + 1} of 5. No birds! A hawk flew over, and they all hid.`, `Kig ${i + 1} af 5. Ingen fugle! En høg fløj forbi, og de gemte sig alle sammen.`, `Vistazo ${i + 1} de 5. ¡Ningún pájaro! Ha pasado un gavilán y se han escondido todos.`)
      : all ? L(`Look ${i + 1} of 5. All counted.`, `Kig ${i + 1} af 5. Alle er talt.`, `Vistazo ${i + 1} de 5. Todos contados.`)
      : L(`Look ${i + 1} of 5. Tap every bird you see.`, `Kig ${i + 1} af 5. Tryk på hver fugl, du ser.`, `Vistazo ${i + 1} de 5. Toca cada pájaro que veas.`);
  }
  put(host, svg, say, row, tableHost);
  draw();
};

W.birdChart = (host, api) => {
  const st = api.st, names = birdNames(); st.v = asObj(st.v);
  const chart = h('div', { class: 'chart4' }), say = h('p', { class: 'say', 'aria-live': 'polite' });
  const val = k => clamp(st.v[k] | 0, 0, 5);
  function draw() {
    swap(chart, BIRD_KINDS.map(k => h('div', { class: 'bcol', 'data-bar': k }, h('b', { text: String(val(k)) }),
      h('div', { class: 'bstack' }, [5, 4, 3, 2, 1].map(n => h('i', { class: n <= val(k) ? 'on' : '' }))), birdHead(k, names),
      h('div', { class: 'pm' }, h('button', { type: 'button', 'data-act': 'down', 'aria-label': L('One fewer: ', 'En færre: ', 'Uno menos: ') + names[k], text: '−', onclick: () => { st.v[k] = clamp(val(k) - 1, 0, 5); api.save(); draw(); } }),
        h('button', { type: 'button', 'data-act': 'up', 'aria-label': L('One more: ', 'En mere: ', 'Uno más: ') + names[k], text: '+', onclick: () => { st.v[k] = clamp(val(k) + 1, 0, 5); api.save(); draw(); } })))));
  }
  const check = h('button', { type: 'button', class: 'btn q small', 'data-act': 'check-chart', text: L('Check my chart', 'Tjek mit diagram', 'Comprobar mi gráfico'), onclick: () => {
    const bad = BIRD_KINDS.findIndex((k, i) => val(k) !== BIRD_MOST[i]);
    if (bad < 0) { say.className = 'say good'; say.textContent = L('Your chart is right: 4, 3, 1 and 2.', 'Dit diagram er rigtigt: 4, 3, 1 og 2.', 'Tu gráfico está bien: 4, 3, 1 y 2.'); api.done(); return; }
    say.className = 'say try';
    say.textContent = L(`Look at the ${names[BIRD_KINDS[bad]]} column again. What is the biggest number in it?`, `Kig på kolonnen med ${names[BIRD_KINDS[bad]]} igen. Hvad er det største tal i den?`, `Mira otra vez la columna del ${names[BIRD_KINDS[bad]]}. ¿Cuál es su número más grande?`);
  } });
  say.className = 'say'; say.textContent = L('Use + and − to set each bar.', 'Brug + og − til at bygge hver søjle.', 'Usa + y − para subir o bajar cada barra.');
  put(host, looksTable(BIRD_LOOKS.length, null), chart, h('div', { class: 'row' }, check), say);
  draw();
};
