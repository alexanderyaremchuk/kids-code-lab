/* Secret 7: snowflakes. The child sets twigs on one arm; the snowflake repeats them on all six. */
W.flakeMaker = (host, api) => {
  const st = api.st, CX = 150, CY = 150, SITES = [34, 60, 86, 108], LEN = [0, 15, 28];
  if (!Array.isArray(st.t) || st.t.length !== 4) st.t = [0, 0, 0, 0];
  st.t = st.t.map(v => clamp(v | 0, 0, 2));
  const flake = s('g', { transform: `translate(${CX} ${CY})` }), dots = s('g', { transform: `translate(${CX} ${CY})` });
  const svg = s('svg', { viewBox: '0 0 300 300', class: 'stage', role: 'group', 'aria-label': L('A snowflake with six arms on a dark glove', 'Et snefnug med seks arme på en mørk vante', 'Un copo de nieve con seis brazos sobre un guante oscuro') },
    s('rect', { x: 0, y: 0, width: 300, height: 300, class: 'f-dusk' }), flake, dots);
  const read = h('p', { class: 'readout', 'aria-live': 'polite' }), row = h('div', { class: 'row' });
  const armPath = () => 'M0 0V-120' + st.t.map((v, i) => { if (!v) return ''; const l = LEN[v] * (1 - i * .1), dx = R2(l * Math.sin(60 * DEG)), dy = R2(l * Math.cos(60 * DEG)); return `M0 ${-SITES[i]}l${-dx} ${-dy}M0 ${-SITES[i]}l${dx} ${-dy}`; }).join('');
  function draw() {
    const d = armPath(), n = st.t.filter(Boolean).length * 2;
    swap(flake, st.plate ? PATH(hexPath(0, 0, 20), 'plate') : null, [60, 120, 180, 240, 300, 0].map(a => s('path', { d, class: 'arm' + (a ? '' : ' me'), transform: `rotate(${a})` })));
    swap(dots, SITES.map((r, i) => {
      const g = s('g', { 'data-site': i }, C(0, -r, 7, 'site' + (st.t[i] ? ' on' : '')), C(0, -r, 15, 'site-hit'));
      return hit(g, L(`Place ${i + 1} on the golden arm: `, `Sted ${i + 1} på den gyldne arm: `, `Punto ${i + 1} del brazo dorado: `) + [L('no twigs', 'ingen grene', 'sin ramitas'), L('short twigs', 'korte grene', 'ramitas cortas'), L('long twigs', 'lange grene', 'ramitas largas')][st.t[i]],
        () => { st.t[i] = (st.t[i] + 1) % 3; api.save(); draw(); });
    }));
    swap(read, L('Twigs on the golden arm: ', 'Grene på den gyldne arm: ', 'Ramitas en el brazo dorado: '), h('b', { text: String(n) }), L('. On the whole snowflake: ', '. På hele snefnugget: ', '. En el copo entero: '), h('b', { text: String(n * 6) }), '.');
    swap(row, h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'plate', 'aria-pressed': st.plate ? 'true' : 'false', text: st.plate ? L('Take away the middle plate', 'Fjern pladen i midten', 'Quitar la placa del centro') : L('Add a plate in the middle', 'Sæt en plade i midten', 'Poner una placa en el centro'), onclick: () => { st.plate = !st.plate; api.save(); draw(); } }),
      h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'surprise', text: L('Surprise me', 'Overrask mig', 'Sorpréndeme'), onclick: () => { st.t = st.t.map(() => Math.floor(Math.random() * 3)); if (!st.t.some(Boolean)) st.t[1] = 2; st.plate = Math.random() < .5; api.save(); draw(); } }),
      h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'melt', text: L('Melt it', 'Lad det smelte', 'Derretirlo'), onclick: () => { st.t = [0, 0, 0, 0]; st.plate = false; api.save(); draw(); } }));
    if (st.t.filter(Boolean).length >= 2) api.done();
  }
  put(host, svg, read, row);
  draw();
};

/* Finish a mirror picture on a grid. One half is given; the child colours the other half. axis 'v': mirror line down the
   middle, left half given. axis 'h': mirror line across the middle, top half given. */
W.mirrorGrid = (host, api, o) => {
  const st = api.st, flat = o.axis === 'h', ROWS = flat ? 6 : 5, COLS = flat ? 5 : 6, key = (r, c) => r + '-' + c;
  st.on = asObj(st.on);
  const given = new Set(o.cells.map(([r, c]) => key(r, c)));
  const want = new Set(o.cells.map(([r, c]) => flat ? key(ROWS - 1 - r, c) : key(r, COLS - 1 - c)));
  const mine = (r, c) => flat ? r >= ROWS / 2 : c >= COLS / 2;
  const grid = h('div', { class: 'mgrid', role: 'group', 'aria-label': L('Mirror picture', 'Spejlbillede', 'Dibujo en espejo') });
  grid.style.gridTemplateColumns = flat ? `repeat(${COLS},auto)` : 'repeat(3,auto) 6px repeat(3,auto)';
  const say = h('p', { class: 'say', 'aria-live': 'polite' });
  function draw() {
    const kids = [];
    for (let r = 0; r < ROWS; r++) {
      if (flat && r === ROWS / 2) kids.push(h('i', { class: 'mline', style: 'grid-column:1/-1;grid-row:4;height:6px' }));
      for (let c = 0; c < COLS; c++) {
        if (!flat && c === COLS / 2 && r === 0) kids.push(h('i', { class: 'mline', style: `grid-row:1/span ${ROWS};grid-column:4` }));
        const k = key(r, c), col = flat ? c + 1 : c + (c >= COLS / 2 ? 2 : 1), row = flat ? r + (r >= ROWS / 2 ? 2 : 1) : r + 1, pos = `grid-column:${col};grid-row:${row}`;
        if (!mine(r, c)) kids.push(h('span', { class: given.has(k) ? 'on' : '', style: pos }));
        else kids.push(h('button', { type: 'button', 'data-cell': k, style: pos, 'aria-pressed': st.on[k] ? 'true' : 'false', 'aria-label': L(`Row ${r + 1}, square ${c + 1}`, `Række ${r + 1}, felt ${c + 1}`, `Fila ${r + 1}, cuadro ${c + 1}`),
          onclick: () => { st.on[k] = !st.on[k]; api.save(); draw(); } }));
      }
    }
    swap(grid, kids);
    const picked = Object.keys(st.on).filter(k => st.on[k]), good = picked.filter(k => want.has(k)).length, extra = picked.length - good;
    const done = good === want.size && !extra;
    say.className = 'say' + (done ? ' good' : '');
    say.textContent = done ? L('Both sides match. That is a mirror picture.', 'De to sider passer sammen. Det er et spejlbillede.', 'Los dos lados coinciden. Eso es un dibujo en espejo.')
      : extra ? L(`${extra === 1 ? 'One square has' : extra + ' squares have'} no partner on the other side. Tap to take ${extra === 1 ? 'it' : 'them'} away.`, `${extra === 1 ? 'Ét felt har' : extra + ' felter har'} ingen makker på den anden side. Tryk for at fjerne ${extra === 1 ? 'det' : 'dem'}.`, `${extra === 1 ? 'Un cuadro no tiene' : extra + ' cuadros no tienen'} pareja en el otro lado. Toca para ${extra === 1 ? 'quitarlo' : 'quitarlos'}.`)
      : L(`${good} of ${want.size} squares placed. Each coloured square needs a partner just as far from the mirror line.`, `${good} af ${want.size} felter er sat. Hvert farvet felt skal have en makker lige så langt fra spejllinjen.`, `${good} de ${want.size} cuadros colocados. Cada cuadro de color necesita una pareja a la misma distancia de la línea del espejo.`);
    if (done) api.done();
  }
  put(host, grid, say);
  draw();
};
