/* Play 1: the bounce. A ball is dropped beside a measuring pole. In this lab it comes back to half its height at every bounce
   (the soft ball: to a quarter), so every number stays whole. The child reads the first bounce off the pole; a table keeps
   every drop. Options: ratio (2 or 4), heights (cm), bounces (how many are shown), soft (draws a slightly flat ball). */
function ballArt(r, soft) {
  const k = r * .7;
  return s('g', { transform: soft ? 'scale(1.07 .93)' : null }, C(0, 0, r, 'f-ball'), PATH(`M${-r} 0H${r}M0 ${-r}V${r}M${-R2(k)} ${-R2(k)}Q0 0 ${-R2(k)} ${R2(k)}M${R2(k)} ${-R2(k)}Q0 0 ${R2(k)} ${R2(k)}`, 'seam'));
}

W.dropLab = (host, api, o) => {
  const st = api.st, ratio = o.ratio || 2, HEIGHTS = o.heights || [160, 120, 80], NB = o.bounces || 3;
  st.d = asObj(st.d);
  for (const H of HEIGHTS) st.d[H] = asObj(st.d[H]);
  let cur = HEIGHTS.find(H => !st.d[H].ok); if (cur == null) cur = HEIGHTS[0];
  let running = false, alive = true, misses = 0;
  onLeave(() => { alive = false; });
  const FLOOR = 262, PX = 1.45, X0 = 124, X1 = 386, RB = 13, POLE = 66;      // floor line, pixels for each centimetre, where the ball starts and stops
  const yAt = cm => R2(FLOOR - cm * PX);
  const tFall = cm => 1.7 * Math.sqrt(cm / 490.5);                              // seconds to fall that far, slowed down so it can be watched
  function plan(H) {
    const segs = [], tops = []; let t = 0, hh = H;
    segs.push({ t, T: tFall(hh), top: hh, up: false }); t += tFall(hh);
    for (let k = 0; k < NB; k++) {
      hh = hh / ratio;
      segs.push({ t, T: tFall(hh), top: hh, up: true }); t += tFall(hh); tops.push({ t, h: hh });
      segs.push({ t, T: tFall(hh), top: hh, up: false }); t += tFall(hh);
    }
    const total = t;
    const at = tt => {
      const g = segs.find(q => tt <= q.t + q.T) || segs[segs.length - 1], u = clamp((tt - g.t) / g.T, 0, 1);
      return { x: X0 + (X1 - X0) * tt / total, h: g.top * (g.up ? 1 - (1 - u) * (1 - u) : 1 - u * u) };
    };
    return { T: total, at, tops: tops.map(a => ({ x: R2(X0 + (X1 - X0) * a.t / total), h: a.h })) };
  }

  const ticks = [];
  for (let cm = 0; cm <= 160; cm += 10) {
    ticks.push(line(POLE, yAt(cm), POLE + (cm % 20 ? 7 : 14), yAt(cm), 'ptick'));
    if (cm % 20 === 0 && cm > 0) ticks.push(txt(POLE - 6, yAt(cm) + 4.5, String(cm), 'ts end twall'));
  }
  const dyn = s('g'), ball = s('g', null, ballArt(RB, o.soft));
  const scene = stage(420, 290, L('A ball beside a measuring pole marked in centimetres', 'En bold ved siden af en målestok med centimeter', 'Un balón junto a una vara de medir marcada en centímetros'),
    s('rect', { x: 0, y: 0, width: 420, height: FLOOR, class: 'f-wall' }), s('rect', { x: 0, y: FLOOR, width: 420, height: 28, class: 'f-floor' }), line(0, FLOOR, 420, FLOOR, 'floorline'),
    s('rect', { x: POLE, y: yAt(168), width: 14, height: R2(168 * PX), class: 'pole' }), ticks, txt(POLE + 7, yAt(168) - 6, 'cm', 'ts mid twall'), dyn, ball);
  const place = (x, hh) => ball.setAttribute('transform', `translate(${R2(x)} ${R2(FLOOR - hh * PX - RB)})`);

  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': L('Drop from', 'Slip fra', 'Soltar desde') });
  const say = h('p', { class: 'say', 'aria-live': 'polite' }), row = h('div', { class: 'ask-row' }), tableHost = h('div', { class: 'scroll-x' });
  const tell = (m, c) => { say.className = 'say' + (c ? ' ' + c : ''); say.textContent = m; };
  const bounceName = k => L('Bounce ', 'Hop ', 'Rebote ') + k;

  function draw() {
    const d = st.d[cur], pl = plan(cur);
    swap(seg, HEIGHTS.map(H => h('button', { type: 'button', 'data-h': H, 'aria-pressed': H === cur ? 'true' : 'false', disabled: running, text: (st.d[H].ok ? '✓ ' : '') + H + ' cm', onclick: () => { cur = H; misses = 0; draw(); } })));
    swap(dyn, ); swap(row, );
    if (!d.drop) {
      if (!running) {
        put(dyn, line(POLE + 14, yAt(cur), X0, yAt(cur), 'guide'));
        place(X0, cur);
        tell(L(`The ball is ${cur} cm above the floor. Let it go.`, `Bolden er ${cur} cm over gulvet. Slip den.`, `El balón está a ${cur} cm del suelo. Suéltalo.`));
      }
      put(row, h('button', { type: 'button', class: 'btn q', 'data-act': 'drop', disabled: running, text: L('Drop the ball', 'Slip bolden', 'Soltar el balón'), onclick: drop }));
    } else {
      let path = '';
      for (let i = 0; i <= 140; i++) { const p = pl.at(pl.T * i / 140); path += (i ? 'L' : 'M') + R2(p.x) + ' ' + R2(FLOOR - p.h * PX - RB); }
      put(dyn, PATH(path, 'flight'), line(POLE + 14, yAt(cur), X0, yAt(cur), 'guide faint'));
      pl.tops.forEach((a, k) => put(dyn, line(POLE + 14, yAt(a.h), a.x, yAt(a.h), 'guide' + (k ? ' faint' : '')), C(a.x, yAt(a.h) - RB, RB, 'ghost'),
        txt(a.x, yAt(a.h) - 2 * RB - 7, d.ok ? a.h + ' cm' : (k ? '' : '?'), 'tb mid twall halo-w')));
      place(X1, 0);
      if (!d.ok) {
        const input = h('input', { class: 'num', id: 'drop-n-' + api.q.id + '-' + ratio, inputmode: 'numeric', autocomplete: 'off', 'aria-label': L('Height of the first bounce in centimetres', 'Højden på det første hop i centimeter', 'Altura del primer rebote en centímetros') });
        const check = () => {
          const v = parseNum(input.value);
          if (Number.isNaN(v)) { tell(L('Type the number you read on the pole.', 'Skriv det tal, du læser på målestokken.', 'Escribe el número que lees en la vara.'), 'try'); return; }
          if (v !== cur / ratio) {
            misses++;
            tell(L('Not quite. Follow the dotted line from the “?” to the pole.', 'Ikke helt. Følg den stiplede linje fra »?« hen til målestokken.', 'Casi. Sigue la línea de puntos desde el «?» hasta la vara.') + (misses >= 2 ? L(' The marks go up in tens.', ' Der er 10 cm mellem stregerne.', ' Las marcas van de diez en diez.') : ''), 'try');
            return;
          }
          d.ok = true; misses = 0; api.save();
          const all = HEIGHTS.every(H => st.d[H].ok), was = cur, tops = pl.tops.map(a => a.h + ' cm').join(L(', then ', ', så ', ', luego '));
          if (all) api.done(); else cur = HEIGHTS.find(H => !st.d[H].ok);
          draw();
          tell(L(`Right. From ${was} cm it came back to ${tops}.`, `Rigtigt. Fra ${was} cm kom den op til ${tops}.`, `Correcto. Desde ${was} cm ha vuelto a subir hasta ${tops}.`) + ' '
            + (all ? L('Now look at your table.', 'Kig nu i din tabel.', 'Ahora mira tu tabla.') : L('Now the next height.', 'Nu den næste højde.', 'Ahora la altura siguiente.')), 'good');
        };
        input.addEventListener('keydown', ev => { if (ev.key === 'Enter') check(); });
        put(row, h('label', { for: input.id, text: L('How high was the first bounce?', 'Hvor højt var det første hop?', '¿Qué altura tiene el primer rebote?') }), input, h('span', { class: 'unit', text: 'cm' }),
          h('button', { type: 'button', class: 'btn q small', 'data-act': 'drop-check', text: L('Check', 'Tjek', 'Comprobar'), onclick: check }));
        tell(L('We measure to the bottom of the ball. Read the first bounce on the pole.', 'Vi måler til bunden af bolden. Aflæs det første hop på målestokken.', 'Medimos hasta la parte de abajo del balón. Lee el primer rebote en la vara.'));
      } else {
        tell(HEIGHTS.every(H => st.d[H].ok) ? L('Every drop is in your table.', 'Alle forsøg står i din tabel.', 'Todas las pruebas están en tu tabla.')
          : L('This drop is in your table. Pick the next height.', 'Det her forsøg står i din tabel. Vælg den næste højde.', 'Esta prueba ya está en tu tabla. Elige la altura siguiente.'), 'good');
      }
    }
    const done = HEIGHTS.filter(H => st.d[H].ok);
    swap(tableHost, done.length ? h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Dropped from', 'Sluppet fra', 'Soltado desde')].concat(Array.from({ length: NB }, (_, k) => bounceName(k + 1))).map(t => h('th', { text: t })))),
      h('tbody', null, done.map(H => h('tr', null, h('td', { text: H + ' cm' }), plan(H).tops.map(a => h('td', { text: a.h + ' cm' })))))) : null);
  }
  function drop() {
    if (running) return;
    const H = cur, pl = plan(H), fin = () => { running = false; st.d[H].drop = true; api.save(); draw(); };
    if (noMotion()) { fin(); return; }
    running = true; draw();
    tell(L('Watch the ball.', 'Hold øje med bolden.', 'Observa el balón.'));
    place(X0, H);
    const t0 = performance.now();
    const frame = now => {
      if (!alive) return;
      const t = (now - t0) / 1000, p = pl.at(Math.min(t, pl.T));
      place(p.x, p.h);
      if (t < pl.T) requestAnimationFrame(frame); else fin();
    };
    requestAnimationFrame(frame);
  }
  put(host, scene, h('div', { class: 'ctl' }, h('span', { text: L('Drop from', 'Slip fra', 'Soltar desde') }), seg), row, say, tableHost);
  draw();
};
