/* Secret 2: ant trails. */
const nestPic = (x, y) => s('g', { transform: `translate(${x} ${y})` }, PATH('M-22 10Q-12 -16 0 -16T22 10z', 'f-sand s-fg w15'), E(0, 3, 5, 4, 'f-fg'));
const applePic = (x, y) => s('g', { transform: `translate(${x} ${y})` }, C(0, 2, 12, 'f-apple s-fg w15'), PATH('M0 -10q2 -6 7 -7', 'f-none s-fg w2 rc'), E(7, -13, 5, 2.6, 'f-leaf', -25));
const numDisc = (x, y, n) => s('g', null, C(x, y, 11, 'f-card s-fg w15'), txt(x, y + 5, String(n), 'tb mid'));

/* Ten ants at a time choose between a short and a long path. An ant follows the stronger smell more often.
   Ants on the short path are back in half the time, so they lay smell on it twice. Old smell fades by half each round. */
function antRounds(n) {
  let S = 1, G = 1; const out = [];
  for (let i = 0; i < n; i++) { const a = Math.round(10 * S / (S + G)); out.push([a, 10 - a]); S = S / 2 + 2 * a; G = G / 2 + (10 - a); }
  return { out, share: S / (S + G) };
}

W.antTrails = (host, api) => {
  const st = api.st; st.n = clamp(st.n | 0, 0, 5);
  const SHORT = 'M72 150Q210 128 348 150', LONG = 'M72 150C80 -22 340 -22 348 150';
  const sS = PATH(SHORT, 'scent'), sL = PATH(LONG, 'scent'), pS = PATH(SHORT, 'f-none s-fg w1 dash o6'), pL = PATH(LONG, 'f-none s-fg w1 dash o6'), ants = s('g');
  const svg = stage(420, 190, L('An ant nest on the left and a piece of apple on the right, joined by a short path and a long path', 'Et myrebo til venstre og et stykke æble til højre, forbundet af en kort vej og en lang vej', 'Un hormiguero a la izquierda y un trozo de manzana a la derecha, unidos por un camino corto y otro largo'),
    s('rect', { x: 0, y: 0, width: 420, height: 190, class: 'f-z1' }), sS, sL, pS, pL,
    txt(210, 172, L('short path', 'kort vej', 'camino corto'), 'ts tb mid halo-z'), txt(210, 48, L('long path: twice as far', 'lang vej: dobbelt så langt', 'camino largo: mide el doble'), 'ts tb mid halo-z'),
    nestPic(50, 150), applePic(370, 148), ants);
  const say = h('p', { class: 'say', 'aria-live': 'polite' }), tableHost = h('div', { class: 'scroll-x' }), row = h('div', { class: 'row' });
  let busy = false, alive = true;
  onLeave(() => { alive = false; });
  function draw() {
    const r = antRounds(st.n), n = st.n;
    sS.style.opacity = R2(.12 + .8 * r.share); sL.style.opacity = R2(.12 + .8 * (1 - r.share));
    swap(tableHost, n ? h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Round', 'Runde', 'Ronda'), L('Short path', 'Kort vej', 'Camino corto'), L('Long path', 'Lang vej', 'Camino largo')].map(t => h('th', { text: t })))),
      h('tbody', null, r.out.map((x, i) => h('tr', { class: i === n - 1 ? 'new' : '' }, h('td', { text: String(i + 1) }), h('td', { text: x[0] + L(' ants', ' myrer', ' hormigas') }), h('td', { text: x[1] + (x[1] === 1 ? L(' ant', ' myre', ' hormiga') : L(' ants', ' myrer', ' hormigas')) }))))) : null);
    say.className = 'say' + (n >= 5 ? ' good' : '');
    say.textContent = n === 0 ? L('Press the button to send out the first 10 ants.', 'Tryk på knappen for at sende de første 10 myrer ud.', 'Toca el botón para enviar las primeras 10 hormigas.')
      : n === 1 ? L('5 and 5. But the ants on the short path are back first. They walk it again and leave more smell.', '5 og 5. Men myrerne på den korte vej er først tilbage. De går turen igen og lægger mere duft.', '5 y 5. Pero las hormigas del camino corto vuelven antes. Lo recorren otra vez y dejan más olor.')
      : n < 5 ? L(`Now ${r.out[n - 1][0]} of 10 take the short path. Its smell is getting stronger.`, `Nu tager ${r.out[n - 1][0]} ud af 10 den korte vej. Duften dér bliver stærkere.`, `Ahora ${r.out[n - 1][0]} de 10 van por el camino corto. Su olor es cada vez más fuerte.`)
      : L('9 of 10 ants now take the short path. Nobody told them to!', '9 ud af 10 myrer tager nu den korte vej. Og ingen har sagt, at de skal!', '9 de 10 hormigas van ya por el camino corto. ¡Y nadie se lo ha dicho!');
    swap(row, n < 5 ? h('button', { type: 'button', class: 'btn q', 'data-act': 'send', disabled: busy, text: L('Send 10 ants', 'Send 10 myrer ud', 'Enviar 10 hormigas'), onclick: send })
      : h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'ants-again', text: L('Start again', 'Start forfra', 'Empezar de nuevo'), onclick: () => { st.n = 0; api.save(); draw(); } }));
  }
  function send() {
    if (busy || st.n >= 5) return;
    const [a, b] = antRounds(st.n + 1).out[st.n];
    const fin = () => { busy = false; swap(ants, ); st.n++; api.save(); draw(); if (st.n >= 5) api.done(); };
    if (noMotion()) { fin(); return; }
    busy = true; draw();
    say.textContent = L('The ants are on their way…', 'Myrerne er på vej …', 'Las hormigas van de camino…');
    /* Short-path ants make two round trips while long-path ants make one. */
    const T = 2600, lenS = pS.getTotalLength(), lenL = pL.getTotalLength(), t0 = performance.now();
    const dots = Array.from({ length: 10 }, (_, i) => ({ el: s('ellipse', { rx: 3.4, ry: 2.4, class: 'f-fg' }), short: i < a, wait: (i < a ? i : i - a) * 90 }));
    swap(ants, dots.map(d => d.el));
    const frame = now => {
      if (!alive) return;
      const t = now - t0; let moving = false;
      for (const d of dots) {
        const u = clamp((t - d.wait) / T, 0, 1) * (d.short ? 4 : 2), leg = Math.min(Math.floor(u), d.short ? 3 : 1), f = Math.min(1, u - leg);
        const pt = (d.short ? pS : pL).getPointAtLength((d.short ? lenS : lenL) * (leg % 2 ? 1 - f : f));
        d.el.setAttribute('cx', R2(pt.x)); d.el.setAttribute('cy', R2(pt.y));
        if (t - d.wait < T) moving = true;
      }
      if (moving) requestAnimationFrame(frame); else fin();
    };
    requestAnimationFrame(frame);
  }
  put(host, svg, row, say, tableHost);
  draw();
};

/* Three separate paths with step counts on each piece. */
FIG.antMap = () => {
  const N = [42, 124], A = [378, 122];
  const seg = (pts, cls) => s('polyline', { points: pts.map(p => p.join(',')).join(' '), class: 'route ' + cls });
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const stone = [210, 36], flower = [150, 122], leaf = [268, 122], puddle = [210, 208];
  const tagAt = (x, y, n) => s('g', null, s('rect', { x: x - 13, y: y - 13, width: 26, height: 26, rx: 8, class: 'f-q s-edge w15' }), txt(x, y + 5.5, String(n), 'tb mid tink'));
  const disc = (a, b, n) => { const m = mid(a, b); return numDisc(m[0], m[1], n); };
  return s('svg', { viewBox: '0 0 420 244', class: 'stage', role: 'img', 'aria-label': L('Three paths from the nest to the apple. Path 1: 5 and 4 steps. Path 2: 3, 3 and 2 steps. Path 3: 6 and 4 steps.', 'Tre veje fra boet til æblet. Vej 1: 5 og 4 skridt. Vej 2: 3, 3 og 2 skridt. Vej 3: 6 og 4 skridt.', 'Tres caminos del hormiguero a la manzana. Camino 1: 5 y 4 pasos. Camino 2: 3, 3 y 2 pasos. Camino 3: 6 y 4 pasos.') },
    s('rect', { x: 0, y: 0, width: 420, height: 244, class: 'f-z1' }),
    seg([N, stone, A], 'r1'), seg([N, flower, leaf, A], 'r2'), seg([N, puddle, A], 'r3'),
    E(stone[0], stone[1], 15, 10, 'f-stone s-fg w15'), flowerPic(flower[0], flower[1], 0), E(leaf[0], leaf[1], 12, 6, 'f-leaf s-fg w1', -20), E(puddle[0], puddle[1], 18, 9, 'f-water s-fg w1'),
    disc(N, stone, 5), disc(stone, A, 4), disc(N, flower, 3), disc(flower, leaf, 3), disc(leaf, A, 2), disc(N, puddle, 6), disc(puddle, A, 4),
    tagAt(256, 30, 1), tagAt(209, 94, 2), tagAt(258, 214, 3),
    nestPic(N[0], N[1]), applePic(A[0], A[1]));
};

/* A small web of paths: the shortest way uses three pieces. */
FIG.antWeb = () => {
  const N = [44, 124], P = [170, 52], Qn = [252, 192], A = [376, 122];
  const edge = (a, b, n) => [line(a[0], a[1], b[0], b[1], 'route'), numDisc((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, n)];
  const dot = (p, t) => s('g', null, C(p[0], p[1], 14, 'f-q s-edge w15'), txt(p[0], p[1] + 5.5, t, 'tb mid tink'));
  return s('svg', { viewBox: '0 0 420 244', class: 'stage', role: 'img', 'aria-label': L('Paths between the nest, two stops called P and Q, and the apple. Nest to P: 2. Nest to Q: 4. P to Q: 1. P to the apple: 6. Q to the apple: 3.', 'Veje mellem boet, to stop, der hedder P og Q, og æblet. Fra boet til P: 2. Fra boet til Q: 4. Fra P til Q: 1. Fra P til æblet: 6. Fra Q til æblet: 3.', 'Caminos entre el hormiguero, dos paradas llamadas P y Q, y la manzana. Del hormiguero a P: 2. Del hormiguero a Q: 4. De P a Q: 1. De P a la manzana: 6. De Q a la manzana: 3.') },
    s('rect', { x: 0, y: 0, width: 420, height: 244, class: 'f-z1' }),
    edge(N, P, 2), edge(N, Qn, 4), edge(P, Qn, 1), edge(P, A, 6), edge(Qn, A, 3), dot(P, 'P'), dot(Qn, 'Q'), nestPic(N[0], N[1]), applePic(A[0], A[1]));
};
