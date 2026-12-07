/* Play 6: the star. Players stand in a ring. Each passes to the player a fixed number of places along. The child presses
   "Pass" until the ball is back at the start and sees who never got it. With n players and a jump of k, the ball reaches
   n / gcd(n, k) players: everyone exactly when n and k share no times table. The table keeps every finished round. */
W.passRing = (host, api) => {
  const st = api.st;
  st.res = asObj(st.res);                              // finished rounds: "players-places" -> how many got the ball
  let n = 5, k = 2, had = [0], lines = [], over = false;
  if (st.res['5-2'] && !st.res['6-2']) n = 6;
  const key = () => n + '-' + k;
  const isDone = () => !!(st.res['5-2'] && st.res['6-2'] && Object.keys(st.res).length >= 4);
  const pos = i => { const a = (-90 + i * 360 / n) * DEG; return [R2(150 + 108 * Math.cos(a)), R2(150 + 108 * Math.sin(a))]; };
  const ring = s('g');
  const pic = stage(300, 300, L('Players standing in a ring, with a line for every pass', 'Spillere i en rundkreds med en streg for hver aflevering', 'Jugadores en círculo, con una línea por cada pase'), s('rect', { x: 0, y: 0, width: 300, height: 300, class: 'f-floor' }), C(150, 150, 108, 'ringguide'), ring);
  pic.classList.add('ringpic');
  const segN = h('div', { class: 'seg', role: 'group', 'aria-label': L('Players', 'Spillere', 'Jugadores') }), segK = h('div', { class: 'seg', role: 'group', 'aria-label': L('Pass along', 'Aflevér videre', 'Pase') });
  const say = h('p', { class: 'say', 'aria-live': 'polite' }), tableHost = h('div', { class: 'scroll-x' });
  const tell = (m, c) => { say.className = 'say' + (c ? ' ' + c : ''); say.textContent = m; };
  const places = v => L(v === 1 ? '1 place' : v + ' places', v === 1 ? '1 plads' : v + ' pladser', v === 1 ? '1 puesto' : v + ' puestos');
  const passBtn = h('button', { type: 'button', class: 'btn q', 'data-act': 'pass', text: L('Pass', 'Aflevér', 'Pasar'), onclick: pass });
  const againBtn = h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'ring-again', text: L('Start again', 'Forfra', 'Empezar de nuevo'), onclick: () => reset(true) });

  function reset(talk) {
    had = [0]; lines = []; over = false; draw();
    if (talk !== false) tell(L(`${n} players. Player 1 has the ball and passes it ${places(k)} along. Press “Pass”.`, `${n} spillere. Spiller 1 har bolden og afleverer den ${places(k)} videre. Tryk på »Aflevér«.`, `${n} jugadores. El jugador 1 tiene el balón y lo pasa ${places(k)} más allá. Toca «Pasar».`));
  }
  function draw() {
    swap(segN, [5, 6, 7, 8].map(v => h('button', { type: 'button', 'data-n': v, 'aria-pressed': v === n ? 'true' : 'false', text: String(v), onclick: () => { n = v; reset(); } })));
    swap(segK, [1, 2, 3].map(v => h('button', { type: 'button', 'data-k': v, 'aria-pressed': v === k ? 'true' : 'false', text: places(v), onclick: () => { k = v; reset(); } })));
    const holder = over ? 0 : had[had.length - 1];
    swap(ring, lines.map(([a, b], i) => { const p = pos(a), q = pos(b); return line(p[0], p[1], q[0], q[1], 'passline' + (i === lines.length - 1 ? ' last' : '')); }),
      Array.from({ length: n }, (_, i) => { const p = pos(i), got = had.includes(i);
        return s('g', { transform: `translate(${p[0]} ${p[1]})`, class: 'pl' + (got ? ' got' : '') + (over && !got ? ' out' : '') + (i === holder ? ' has' : '') },
          C(0, 0, 19, 'pdisc'), txt(0, 5.5, String(i + 1), 'tb mid pnum'), i === holder ? s('g', { transform: 'translate(15 -15)' }, ballArt(8)) : null); }));
    passBtn.disabled = over;
    const keys = Object.keys(st.res).sort();
    swap(tableHost, keys.length ? h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Players', 'Spillere', 'Jugadores'), L('Pass along', 'Aflevér videre', 'Pase'), L('Got the ball', 'Fik bolden', 'Reciben el balón'), L('Left out', 'Fik den ikke', 'Se quedan sin balón')].map(t => h('th', { text: t })))),
      h('tbody', null, keys.map(x => { const [a, b] = x.split('-').map(Number), g = st.res[x] | 0; return h('tr', { class: x === key() && over ? 'new' : null }, h('td', { text: String(a) }), h('td', { text: places(b) }), h('td', { text: String(g) }), h('td', { text: String(a - g) })); }))) : null);
  }
  function pass() {
    if (over) return;
    const from = had[had.length - 1], to = (from + k) % n;
    lines.push([from, to]);
    if (to !== 0) {
      had.push(to); draw();
      tell(L(`Pass ${lines.length}: player ${from + 1} to player ${to + 1}.`, `Aflevering ${lines.length}: spiller ${from + 1} til spiller ${to + 1}.`, `Pase ${lines.length}: del jugador ${from + 1} al jugador ${to + 1}.`));
      return;
    }
    over = true;
    const got = had.length;
    st.res[key()] = got; api.save();
    if (isDone()) api.done();
    draw();
    const todo = !st.res['5-2'] ? L(' Now try 5 players and 2 places.', ' Prøv nu 5 spillere og 2 pladser.', ' Ahora prueba con 5 jugadores y 2 puestos.')
      : !st.res['6-2'] ? L(' Now try 6 players and 2 places.', ' Prøv nu 6 spillere og 2 pladser.', ' Ahora prueba con 6 jugadores y 2 puestos.')
      : !isDone() ? L(' Try other numbers too.', ' Prøv også andre tal.', ' Prueba también con otros números.') : '';
    tell(got === n ? L(`Back at the start after ${lines.length} passes. All ${n} players got the ball.`, `Tilbage ved start efter ${lines.length} afleveringer. Alle ${n} spillere fik bolden.`, `De vuelta al principio después de ${lines.length} pases. Los ${n} jugadores han recibido el balón.`) + (k > 1 ? L(' The passes drew a star.', ' Afleveringerne tegnede en stjerne.', ' Los pases han dibujado una estrella.') : '') + todo
      : L(`Back at the start after only ${lines.length} passes. ${got} of ${n} players got the ball. ${n - got} never touched it!`, `Tilbage ved start efter kun ${lines.length} afleveringer. ${got} af ${n} spillere fik bolden. ${n - got} rørte den aldrig!`, `De vuelta al principio después de solo ${lines.length} pases. ${got} de los ${n} jugadores han recibido el balón. ¡${n - got} no lo han tocado nunca!`) + todo, got === n ? 'good' : 'try');
  }
  put(host, pic, h('div', { class: 'ctl' }, h('span', { text: L('Players', 'Spillere', 'Jugadores') }), segN), h('div', { class: 'ctl' }, h('span', { text: L('Pass along', 'Aflevér videre', 'Pase') }), segK),
    h('div', { class: 'row' }, passBtn, againBtn), say, tableHost);
  reset();
};
