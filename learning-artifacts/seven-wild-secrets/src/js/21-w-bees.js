/* Secret 1: the bee dance. Directions are counted in eighths of a turn, clockwise, starting from "toward the Sun".
   A dance is [direction, seconds]; one second of wiggling stands for 1 km. */
const BEE_WAY = () => ({ 0: L('toward the Sun', 'hen mod Solen', 'hacia el Sol'), 2: L('to the right of the Sun', 'til højre for Solen', 'a la derecha del Sol'),
  4: L('away from the Sun', 'væk fra Solen', 'en dirección contraria al Sol'), 6: L('to the left of the Sun', 'til venstre for Solen', 'a la izquierda del Sol') });
const BEE_WIGGLE = () => L('Wiggle: ', 'Vrik: ', 'Meneo: ');
/* A bee seen from above, head up. */
const beePic = () => s('g', null, E(-7, 0, 3.4, 6.5, 'f-wing s-fg w1', -35), E(7, 0, 3.4, 6.5, 'f-wing s-fg w1', 35), E(0, 2, 5, 8, 'f-bee s-ink w1'),
  line(-4.6, 0, 4.6, 0, 's-ink w2'), line(-4.4, 4.5, 4.4, 4.5, 's-ink w2'), C(0, -8, 3.6, 'f-ink'));
const flowerPic = (x, y, k) => s('g', { transform: `translate(${x} ${y})` }, [0, 72, 144, 216, 288].map(a => C(R2(5 * Math.sin(a * DEG)), R2(-5 * Math.cos(a * DEG)), 3.4, 'fl' + (k % 4))), C(0, 0, 2.6, 'f-sun'));
const hexPath = (x, y, r) => 'M' + [0, 1, 2, 3, 4, 5].map(k => R2(x + r * Math.cos((60 * k - 90) * DEG)) + ' ' + R2(y + r * Math.sin((60 * k - 90) * DEG))).join('L') + 'Z';

/* The dance floor: a piece of honeycomb with the bee on it. */
function beeComb(label) {
  const CX = 90, CY = 82;
  const cells = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) cells.push(PATH(hexPath(c * 34 + (r % 2 ? 17 : 0) - 12, r * 29.5 - 8, 19.6), 'f-none s-wax w15'));
  const run = s('g'), bee = s('g', null, beePic()), clock = txt(90, 178, '', 'tb mid');
  const svg = s('svg', { viewBox: '0 0 180 188', class: 'stage comb', role: 'img', 'aria-label': label },
    s('rect', { x: 0, y: 0, width: 180, height: 188, class: 'f-comb' }), cells, s('rect', { x: 0, y: 160, width: 180, height: 28, class: 'f-card' }),
    line(CX, 152, CX, 14, 's-fg w1 dash o4'), PATH(`M${CX - 5} 20l5 -8l5 8`, 'f-none s-fg w15 rc o6'), txt(CX + 9, 22, L('up', 'op', 'arriba'), 'ts tb'),
    run, bee, clock);
  const geo = (rel, km) => { const a = rel * 45 * DEG, dx = Math.sin(a), dy = -Math.cos(a), len = 22 * km; return { dx, dy, len, x0: CX - dx * len / 2, y0: CY - dy * len / 2, x1: CX + dx * len / 2, y1: CY + dy * len / 2 }; };
  const place = (x, y, deg) => bee.setAttribute('transform', `translate(${R2(x)} ${R2(y)}) rotate(${R2(deg)})`);
  const bend = (g, side) => [CX - g.dy * side * (g.len / 2 + 26), CY + g.dx * side * (g.len / 2 + 26)];
  function show(rel, km, secs) {
    const g = geo(rel, km), n = km * 4, pts = [[g.x0, g.y0]];
    for (let i = 0; i < n; i++) { const f = (i + .5) / n, sg = i % 2 ? -1 : 1; pts.push([g.x0 + g.dx * g.len * f - g.dy * 4 * sg, g.y0 + g.dy * g.len * f + g.dx * 4 * sg]); }
    pts.push([g.x1, g.y1]);
    const loop = side => { const b = bend(g, side); return `M${R2(g.x1)} ${R2(g.y1)}Q${R2(b[0])} ${R2(b[1])} ${R2(g.x0)} ${R2(g.y0)}`; };
    swap(run, PATH(loop(1), 'f-none s-fg w1 dash o4'), PATH(loop(-1), 'f-none s-fg w1 dash o4'),
      s('polyline', { points: pts.map(p => R2(p[0]) + ',' + R2(p[1])).join(' '), class: 'waggle' }),
      Array.from({ length: km }, (_, k) => C(R2(g.x0 + g.dx * 22 * (k + 1)), R2(g.y0 + g.dy * 22 * (k + 1)), 2.6, 'f-fg')));
    place(g.x1, g.y1, rel * 45);
    clock.textContent = BEE_WIGGLE() + (secs == null ? km : secs) + SEC();
  }
  let token = 0;
  /* Two rounds of the dance in real time: the wiggle run lasts as many seconds as it says. */
  function play(rel, km, done) {
    const my = ++token, g = geo(rel, km);
    if (noMotion()) { show(rel, km); if (done) done(); return; }
    show(rel, km, 0);
    const T = km * 1000, B = 650, t0 = performance.now();
    const frame = now => {
      if (my !== token) return;
      const t = now - t0, lap = Math.floor(t / (T + B)), u = t - lap * (T + B);
      if (lap >= 2) { show(rel, km); if (done) done(); return; }
      if (u < T) {
        const f = u / T, w = Math.sin(u / 1000 * Math.PI * 26) * 3;
        place(g.x0 + g.dx * g.len * f - g.dy * w, g.y0 + g.dy * g.len * f + g.dx * w, rel * 45 + w * 4);
        clock.textContent = BEE_WIGGLE() + Math.floor(u / 1000) + SEC();
      } else {
        const v = (u - T) / B, b = bend(g, lap % 2 ? -1 : 1), k = 1 - v;
        place(k * k * g.x1 + 2 * k * v * b[0] + v * v * g.x0, k * k * g.y1 + 2 * k * v * b[1] + v * v * g.y0, rel * 45 + 180);
        clock.textContent = BEE_WIGGLE() + km + SEC();
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
  return { svg, show, play, stop: () => { token++; } };
}

/* The meadow from above: hive in the middle, rings at 1, 2 and 3 km, the Sun at the edge. */
function beeMap(sun, label) {
  const CX = 168, CY = 176, K = 38;
  const xy = (abs, km) => [R2(CX + km * K * Math.sin(abs * 45 * DEG)), R2(CY - km * K * Math.cos(abs * 45 * DEG))];
  const sx = R2(CX + 144 * Math.sin(sun * 45 * DEG)), sy = R2(CY - 144 * Math.cos(sun * 45 * DEG));
  const spots = s('g'), top = s('g');
  const svg = s('svg', { viewBox: '0 0 336 340', class: 'stage beemap', role: 'group', 'aria-label': label },
    s('rect', { x: 0, y: 0, width: 336, height: 340, class: 'f-grass' }),
    [1, 2, 3].map(k => [C(CX, CY, k * K, 'f-none s-fg w1 dash o4'), txt(R2(CX + k * K * Math.sin(225 * DEG)), R2(CY - k * K * Math.cos(225 * DEG) + 4), k + ' km', 'ts mid tb halo-g')]),
    s('g', { transform: `translate(${sx} ${sy})` }, [0, 45, 90, 135, 180, 225, 270, 315].map(a => line(R2(15 * Math.cos(a * DEG)), R2(15 * Math.sin(a * DEG)), R2(20 * Math.cos(a * DEG)), R2(20 * Math.sin(a * DEG)), 's-sun w2 rc')), C(0, 0, 12, 'f-sun')),
    sun === 0 ? txt(sx + 26, sy + 5, L('Sun', 'Solen', 'Sol'), 'ts tb') : txt(332, sy + 38, L('Sun', 'Solen', 'Sol'), 'ts tb end'),
    PATH(`M${CX - 13} ${CY + 9}v-10a13 13 0 0 1 26 0v10z`, 'f-wood s-fg w15'), s('rect', { x: CX - 4, y: CY + 1, width: 8, height: 8, rx: 3, class: 'f-fg' }),
    spots, top);
  return { svg, xy, spots, top };
}

W.beeDance = (host, api, o) => {
  const st = api.st, enc = o.mode === 'encode', sun = o.sun | 0, rounds = o.rounds, WAY = BEE_WAY(), DIRS = [0, 2, 4, 6];
  st.r = clamp(st.r | 0, 0, rounds.length);
  const abs = rel => (rel + sun) % 8;
  const map = beeMap(sun, L('A meadow seen from above. The hive is in the middle. Rings show 1, 2 and 3 km.', 'En eng set oppefra. Bikuben står i midten. Ringene viser 1, 2 og 3 km.', 'Un prado visto desde arriba. La colmena está en el centro. Los círculos marcan 1, 2 y 3 km.'));
  const comb = beeComb(L('A bee dancing on the honeycomb', 'En bi, der danser på bikagen', 'Una abeja bailando en el panal'));
  const say = h('p', { class: 'say', 'aria-live': 'polite' }), tools = h('div', { class: 'row' }), pad = h('div', { class: 'padrow' });
  const tell = (m, c) => { say.className = 'say' + (c ? ' ' + c : ''); say.textContent = m; };
  onLeave(() => comb.stop());
  const wonBee = (x, y) => s('g', { transform: `translate(${x + 10} ${y - 10}) scale(.8)` }, beePic());

  if (!enc) {
    /* Read a dance, then tap the place it means. */
    const draw = () => swap(map.spots, DIRS.map(d => [1, 2, 3].map(km => {
      const [x, y] = map.xy(d, km), won = rounds.slice(0, st.r).some(r => abs(r[0]) === d && r[1] === km);
      const g = s('g', { 'data-patch': d + '-' + km, class: 'spot' + (won ? ' won' : '') }, C(x, y, 14, 'ring'), flowerPic(x, y, d / 2 + km), won ? wonBee(x, y) : null);
      return hit(g, `${km} km ${WAY[(d - sun + 8) % 8]}`, () => pick(d, km));
    })));
    const again = () => h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'play', text: L('Watch the dance again', 'Se dansen igen', 'Ver el baile otra vez'), onclick: () => comb.play(rounds[st.r][0], rounds[st.r][1]) });
    function dance() {
      const [rel, km] = rounds[st.r];
      comb.play(rel, km);
      tell(L(`Dance ${st.r + 1} of ${rounds.length}. Where are the flowers? Tap the place on the map.`, `Dans ${st.r + 1} af ${rounds.length}. Hvor er blomsterne? Tryk på stedet på kortet.`, `Baile ${st.r + 1} de ${rounds.length}. ¿Dónde están las flores? Toca el lugar en el mapa.`));
      swap(tools, again());
    }
    function pick(d, km) {
      if (st.r >= rounds.length) return;
      const [rel, k] = rounds[st.r], okD = abs(rel) === d, okK = k === km;
      if (!(okD && okK)) {
        tell(okD ? L('Right direction! Now the distance: each second of wiggling is 1 km.', 'Rigtig retning! Nu afstanden: Tæl sekunderne, mens bien vrikker. Hvert sekund er 1 km.', '¡Dirección correcta! Ahora la distancia: cada segundo de meneo es 1 km.')
          : okK ? L('Right distance! Now the direction: up on the honeycomb means toward the Sun.', 'Rigtig afstand! Nu retningen: Op på bikagen betyder hen mod Solen.', '¡Distancia correcta! Ahora la dirección: hacia arriba en el panal significa hacia el Sol.')
          : L('Not there. Look at the dance again. Which way does the bee point when she wiggles?', 'Ikke dér. Kig på dansen igen. Hvilken vej peger bien, når hun vrikker?', 'Ahí no. Mira el baile otra vez. ¿Hacia dónde apunta la abeja cuando se menea?'), 'try');
        return;
      }
      st.r++; api.save(); draw();
      tell(L(`Yes! ${k} km ${WAY[rel]}. The bees find the flowers.`, `Ja! ${k} km ${WAY[rel]}. Bierne finder blomsterne.`, `¡Sí! ${k} km ${WAY[rel]}. Las abejas encuentran las flores.`), 'good');
      if (st.r >= rounds.length) { swap(tools, ); api.done(); }
      else swap(tools, h('button', { type: 'button', class: 'btn q small', 'data-act': 'next-dance', text: L('Next dance', 'Næste dans', 'Siguiente baile'), onclick: dance }));
    }
    draw();
    if (st.r >= rounds.length) { const last = rounds[rounds.length - 1]; comb.show(last[0], last[1]); tell(L('All the flowers are found.', 'Alle blomsterne er fundet.', 'Has encontrado todas las flores.'), 'good'); }
    else { const [rel, km] = rounds[st.r]; comb.show(rel, km); dance(); }
  } else {
    /* Make the dance that sends the other bees to the right flowers. */
    let dir = DIRS.includes(st.d) ? st.d : 0, secs = clamp(st.s | 0, 1, 3), busy = false;
    const draw = miss => swap(map.spots, rounds.map(([rel, km, name], i) => {
      const [x, y] = map.xy(abs(rel), km), won = i < st.r;
      return s('g', { class: 'spot' + (won ? ' won' : i === st.r ? ' aim' : '') }, C(x, y, 14, 'ring'), flowerPic(x, y, i + 3), txt(x, y + 29, name, 'ts tb mid halo-g'), won ? wonBee(x, y) : null);
    }), miss ? s('g', { 'data-miss': miss.join('-') }, C(map.xy(miss[0], miss[1])[0], map.xy(miss[0], miss[1])[1], 12, 'f-none s-fg w15 dash'), txt(map.xy(miss[0], miss[1])[0], map.xy(miss[0], miss[1])[1] + 5, '?', 'tb mid')) : null);
    const arrows = { 0: '↑', 2: '→', 4: '↓', 6: '←' }, names = { 0: L('up', 'op', 'arriba'), 2: L('right', 'til højre', 'la derecha'), 4: L('down', 'ned', 'abajo'), 6: L('left', 'til venstre', 'la izquierda') };
    const dirBtn = d => h('button', { type: 'button', 'data-dir': d, 'aria-label': L('Wiggle pointing ', 'Vrik, der peger ', 'Meneo que apunta hacia ') + names[d], 'aria-pressed': d === dir ? 'true' : 'false', text: arrows[d], onclick: () => { dir = st.d = d; api.save(); controls(); } });
    function controls() {
      swap(pad, h('div', { class: 'ctl' }, h('span', { text: L('The wiggle points', 'Vrikket peger', 'El meneo apunta hacia') }),
        h('div', { class: 'pad', role: 'group' }, h('span'), dirBtn(0), h('span'), dirBtn(6), s('svg', { viewBox: '-14 -14 28 28', 'aria-hidden': 'true' }, beePic()), dirBtn(2), h('span'), dirBtn(4), h('span'))),
        h('div', { class: 'ctl' }, h('span', { text: L('The wiggle lasts', 'Vrikket varer', 'El meneo dura') }),
          h('div', { class: 'seg', role: 'group' }, [1, 2, 3].map(n => h('button', { type: 'button', 'data-secs': n, 'aria-pressed': n === secs ? 'true' : 'false', text: n + SEC(), onclick: () => { secs = st.s = n; api.save(); controls(); } }))),
          st.r < rounds.length ? h('button', { type: 'button', class: 'btn q', 'data-act': 'dance', text: L('Dance!', 'Dans!', '¡Baila!'), onclick: send }) : null));
      if (!busy) comb.show(dir, secs);
    }
    const prompt = () => tell(L(`Set your dance. Then send your sisters to ${rounds[st.r][3]}.`, `Lav din dans. Send så dine søstre hen til ${rounds[st.r][3]}.`, `Prepara tu baile. Luego envía a tus hermanas a ${rounds[st.r][3]}.`));
    function send() {
      if (busy || st.r >= rounds.length) return;
      const [rel, km, , the] = rounds[st.r], d = dir, n = secs;
      busy = true;
      comb.play(d, n, () => {
        busy = false;
        if (d === rel && n === km) {
          st.r++; api.save(); draw();
          const more = st.r < rounds.length;
          tell(L(`Your sisters fly ${km} km ${WAY[rel]} and find ${the}!`, `Dine søstre flyver ${km} km ${WAY[rel]} og finder ${the}!`, `¡Tus hermanas vuelan ${km} km ${WAY[rel]} y encuentran ${the}!`)
            + (more ? ' ' + L(`Now send them to ${rounds[st.r][3]}.`, `Send dem nu hen til ${rounds[st.r][3]}.`, `Ahora envíalas a ${rounds[st.r][3]}.`) : ''), 'good');
          if (!more) { controls(); api.done(); }
        } else {
          draw([abs(d), n]);
          tell(L(`Your sisters fly ${n} km ${WAY[d]}. Only grass there! Look at the map and change your dance.`, `Dine søstre flyver ${n} km ${WAY[d]}. Dér er der kun græs! Kig på kortet, og lav din dans om.`, `Tus hermanas vuelan ${n} km ${WAY[d]}. ¡Allí solo hay hierba! Mira el mapa y cambia tu baile.`), 'try');
        }
      });
    }
    draw(); controls();
    if (st.r >= rounds.length) tell(L('Your sisters found all the flowers.', 'Dine søstre fandt alle blomsterne.', 'Tus hermanas han encontrado todas las flores.'), 'good'); else prompt();
  }
  put(host, h('div', { class: 'duo-lab' }, comb.svg, map.svg), enc ? pad : null, say, tools);
};
