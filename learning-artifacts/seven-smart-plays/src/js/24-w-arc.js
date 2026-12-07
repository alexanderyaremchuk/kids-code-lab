/* Play 4: the arc. Two labs, same three arcs.
   The ring is 45 cm across and the ball 24 cm. A ball that comes down at a slant sees the round ring as an oval that is
   45 cm x sin(angle) high. The arcs are chosen so that this "opening" is a whole number: 23, 29 and 35 cm.
   shotLab: ten shots with each arc. Every arc gets the same ten small errors in where the ball comes down, and only clean
   baskets count, where the ball touches nothing. The middle of the ball must then come down inside a "clean zone" that is
   45 - 24 / sin(angle) cm long: nothing for the flat arc, about 8 cm for the medium one, about 14 cm for the high one.
   hoopView: the ring as the falling ball sees it, for the three arcs and from straight above.
   The player lets go 165 cm above the floor, 4 m from a ring that is 305 cm up; the paths are real throwing curves. */
const ARC_RING = 45, ARC_BALL = 24;
const ARCS = () => [{ id: 'flat', open: 23, name: L('Flat', 'Flad', 'Plano'), full: L('Flat arc', 'Flad bue', 'Arco plano') }, { id: 'mid', open: 29, name: L('Medium', 'Mellem', 'Medio'), full: L('Medium arc', 'Mellemhøj bue', 'Arco medio') },
  { id: 'high', open: 35, name: L('High', 'Høj', 'Alto'), full: L('High arc', 'Høj bue', 'Arco alto') }];
const ARC_WOBBLE = [2.6, -6, .8, 9.3, -4.8, -9.3, 4.8, -.8, 6, -2.6];              // where each of the ten balls comes down, in cm from the middle of the ring
const arcSin = a => a.open / ARC_RING;
const arcZone = a => Math.max(0, ARC_RING - ARC_BALL / arcSin(a));                  // length of the clean zone in cm
const arcClean = a => ARC_WOBBLE.filter(e => Math.abs(e) <= arcZone(a) / 2).length;

W.shotLab = (host, api) => {
  const st = api.st, LIST = ARCS();
  st.a = asObj(st.a);
  for (const a of LIST) st.a[a.id] = asObj(st.a[a.id]);
  let cur = (LIST.find(a => !st.a[a.id].ok) || LIST[0]).id;
  let running = false, alive = true, misses = 0;
  onLeave(() => { alive = false; });
  const DIST = 4, Y0 = 1.65, RIM = 3.05, PXM = 62, OX = 58, FLOOR = 300;           // metres, and pixels for each metre
  const X = m => R2(OX + m * PXM), Y = m => R2(FLOOR - m * PXM);
  /* Height of the ball x metres from the player, for an arc and a landing error e (cm). */
  const curve = (a, e) => {
    const sn = arcSin(a), tan0 = sn / Math.sqrt(1 - sn * sn) + 2 * (RIM - Y0) / DIST, end = DIST + e / 100;
    return { end, y: x => Y0 + x * tan0 - x * x * (end * tan0 - (RIM - Y0)) / (end * end) };
  };
  const pathOf = (a, e) => { const c = curve(a, e); let d = ''; for (let i = 0; i <= 40; i++) { const x = c.end * i / 40; d += (i ? 'L' : 'M') + X(x) + ' ' + Y(c.y(x)); } return d; };

  const fan = s('g'), aim = s('g'), ball = C(0, 0, 7.4, 'f-ball sball');
  const hx = X(DIST), hy = Y(RIM);
  const scene = stage(420, 322, L('A player shoots at a basket from four metres away', 'En spiller skyder mod en kurv fra fire meters afstand', 'Alguien lanza a la canasta desde cuatro metros'),
    s('rect', { x: 0, y: 0, width: 420, height: FLOOR, class: 'f-wall' }), s('rect', { x: 0, y: FLOOR, width: 420, height: 22, class: 'f-floor' }), line(0, FLOOR, 420, FLOOR, 'floorline'),
    PATH(`M${hx + 26} ${hy - 20}L${hx + 66} ${hy + 6}V${FLOOR}`, 'post'), s('rect', { x: hx + 22, y: hy - 56, width: 5, height: 66, class: 'bboard' }),
    PATH(`M${hx - 13} ${hy + 2}l5 22M${hx + 13} ${hy + 2}l-5 22M${hx - 4} ${hy + 2}l1 22M${hx + 4} ${hy + 2}l-1 22M${hx - 8} ${hy + 24}h16`, 'net'),
    line(hx - 14, hy, hx + 22, hy, 'rimline'),
    C(40, Y(Y0) + 15, 9, 'kid'), PATH(`M33 ${Y(Y0) + 27}h14v46h-14z`, 'kit'), PATH(`M36 ${Y(Y0) + 73}V${FLOOR}M44 ${Y(Y0) + 73}V${FLOOR}M45 ${Y(Y0) + 31}L${X(0) - 3} ${Y(Y0) + 5}`, 'limb'),
    aim, fan, ball);
  const strip = s('svg', { viewBox: '0 0 420 118', class: 'stage strip', role: 'img' });
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': L('Arc', 'Bue', 'Arco') });
  const say = h('p', { class: 'say', 'aria-live': 'polite' }), row = h('div', { class: 'ask-row' }), tableHost = h('div', { class: 'scroll-x' });
  const tell = (m, c) => { say.className = 'say' + (c ? ' ' + c : ''); say.textContent = m; };
  const ballAt = (xm, ym) => { ball.setAttribute('cx', X(xm)); ball.setAttribute('cy', Y(ym)); };

  /* The ring seen from above, 8 pixels for each centimetre: the clean zone and where the ten balls came down. */
  function drawStrip(a, shown) {
    const z = arcZone(a), K = 8, mid = 210;
    strip.setAttribute('aria-label', L('The ring from above, with the clean zone and a line for each ball', 'Ringen set oppefra med den rene zone og en streg for hver bold', 'El aro visto desde arriba, con la zona limpia y una línea por cada balón'));
    swap(strip, s('rect', { x: mid - 180, y: 50, width: 360, height: 26, class: 'ringbar' }), s('rect', { x: mid - 187, y: 45, width: 7, height: 36, rx: 2, class: 'f-rim' }), s('rect', { x: mid + 180, y: 45, width: 7, height: 36, rx: 2, class: 'f-rim' }),
      z > 0 ? [s('rect', { x: R2(mid - z * K / 2), y: 50, width: R2(z * K), height: 26, class: 'zone-ok' }), txt(mid, 19, L('clean zone', 'ren zone', 'zona limpia'), 'ts tb mid tgood')]
        : txt(mid, 19, L('no clean zone', 'ingen ren zone', 'sin zona limpia'), 'ts tb mid ttry'),
      txt(mid - 187, 104, L('front of the ring', 'ringens forkant', 'parte delantera del aro'), 'ts tsoft'), txt(mid + 187, 104, L('back of the ring', 'ringens bagkant', 'parte trasera del aro'), 'ts end tsoft'),
      shown ? ARC_WOBBLE.map(e => [line(R2(mid + e * K), 42, R2(mid + e * K), 84, 'mark'), C(R2(mid + e * K), 40, 3.6, 'f-ball')]) : null);
  }
  function draw() {
    const a = LIST.find(x => x.id === cur), d = st.a[cur];
    swap(seg, LIST.map(x => h('button', { type: 'button', 'data-arc': x.id, 'aria-pressed': x.id === cur ? 'true' : 'false', disabled: running, text: (st.a[x.id].ok ? '✓ ' : '') + x.name, onclick: () => { cur = x.id; misses = 0; draw(); } })));
    swap(aim, PATH(pathOf(a, 0), 'aimline'));
    swap(fan, d.shot ? ARC_WOBBLE.map(e => PATH(pathOf(a, e), 'fanline')) : null);
    ballAt(0, Y0);
    drawStrip(a, !!d.shot);
    swap(row, );
    if (!d.shot) {
      put(row, h('button', { type: 'button', class: 'btn q', 'data-act': 'shoot', disabled: running, text: L('Shoot 10 times', 'Skyd 10 gange', 'Tirar 10 veces'), onclick: shoot }));
      if (!running) tell(a.full + '. ' + L('The dotted line is the aim. Nobody throws exactly the same twice.', 'Den stiplede linje viser, hvor du sigter. Ingen kaster helt ens to gange.', 'La línea de puntos muestra adónde apuntas. Nadie lanza dos veces exactamente igual.'));
    } else if (!d.ok) {
      const input = h('input', { class: 'num', id: 'shot-n', inputmode: 'numeric', autocomplete: 'off', 'aria-label': L('Number of balls in the clean zone', 'Antal bolde i den rene zone', 'Número de balones en la zona limpia') });
      const check = () => {
        const v = parseNum(input.value);
        if (Number.isNaN(v)) { tell(L('Type a number from 0 to 10.', 'Skriv et tal fra 0 til 10.', 'Escribe un número del 0 al 10.'), 'try'); return; }
        if (v !== arcClean(a)) {
          misses++;
          tell(L('Count once more. Only the lines inside the green zone count.', 'Tæl en gang til. Kun stregerne inde i den grønne zone tæller.', 'Cuenta otra vez. Solo valen las líneas que están dentro de la zona verde.') + (misses >= 2 && !arcZone(a) ? L(' Is there a green zone at all?', ' Er der overhovedet en grøn zone?', ' ¿Hay alguna zona verde?') : ''), 'try');
          return;
        }
        d.ok = true; misses = 0; api.save();
        const all = LIST.every(x => st.a[x.id].ok), was = a;
        if (all) api.done(); else cur = LIST.find(x => !st.a[x.id].ok).id;
        draw();
        tell(was.full + ': ' + L(`${v} clean baskets out of 10.`, `${v} rene scoringer ud af 10.`, `${v} canastas limpias de 10.`) + ' '
          + (all ? L('Now look at your table.', 'Kig nu i din tabel.', 'Ahora mira tu tabla.') : L('Now the next arc.', 'Nu den næste bue.', 'Ahora el arco siguiente.')), 'good');
      };
      input.addEventListener('keydown', ev => { if (ev.key === 'Enter') check(); });
      put(row, h('label', { for: 'shot-n', text: L('How many balls came down in the clean zone?', 'Hvor mange bolde kom ned i den rene zone?', '¿Cuántos balones han caído en la zona limpia?') }), input,
        h('button', { type: 'button', class: 'btn q small', 'data-act': 'shot-check', text: L('Check', 'Tjek', 'Comprobar'), onclick: check }));
      tell(L('Ten shots. Each line below shows where the middle of one ball came down.', 'Ti skud. Hver streg nedenfor viser, hvor midten af én bold kom ned.', 'Diez tiros. Cada línea de abajo muestra dónde ha caído el centro de un balón.'));
    } else {
      tell(LIST.every(x => st.a[x.id].ok) ? L('All three arcs are in your table.', 'Alle tre buer står i din tabel.', 'Los tres arcos están en tu tabla.') : L('This arc is in your table. Pick the next one.', 'Den her bue står i din tabel. Vælg den næste.', 'Este arco ya está en tu tabla. Elige el siguiente.'), 'good');
    }
    const done = LIST.filter(x => st.a[x.id].ok);
    swap(tableHost, done.length ? h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Arc', 'Bue', 'Arco'), L('Clean baskets', 'Rene scoringer', 'Canastas limpias')].map(t => h('th', { text: t })))),
      h('tbody', null, done.map(x => h('tr', null, h('td', { text: x.full }), h('td', { text: L(`${arcClean(x)} of 10`, `${arcClean(x)} af 10`, `${arcClean(x)} de 10`) }))))) : null);
  }
  function shoot() {
    if (running) return;
    const a = LIST.find(x => x.id === cur), half = arcZone(a) / 2, fin = () => { running = false; st.a[a.id].shot = true; api.save(); draw(); };
    if (noMotion()) { fin(); return; }
    running = true; draw();
    tell(L('Watch where each ball comes down.', 'Hold øje med, hvor hver bold kommer ned.', 'Fíjate en dónde cae cada balón.'));
    const FLY = 430, AFTER = 190;
    let i = 0, t0 = performance.now();
    const frame = now => {
      if (!alive) return;
      const e = ARC_WOBBLE[i], c = curve(a, e), t = now - t0;
      if (t <= FLY) { const x = c.end * t / FLY; ballAt(x, c.y(x)); }
      else if (t <= FLY + AFTER) {
        const u = (t - FLY) / AFTER;
        if (Math.abs(e) <= half) ballAt(c.end + .04 * u, RIM - .5 * u);                 // clean: straight through the net
        else ballAt(c.end - .4 * u, RIM + .28 * Math.sin(Math.PI * u));                  // it touched the ring and jumps away
      } else {
        put(fan, PATH(pathOf(a, e), 'fanline')); i++; t0 = now;
        if (i >= ARC_WOBBLE.length) { fin(); return; }
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
  put(host, scene, h('div', { class: 'ctl' }, h('span', { text: L('Arc', 'Bue', 'Arco') }), seg),
    h('p', { class: 'cap', text: L('The ring from above', 'Ringen set oppefra', 'El aro visto desde arriba') }), strip, row, say, tableHost);
  draw();
};

/* The ring as the ball sees it: from the side on the left, through the ball's eyes on the right. */
W.hoopView = (host, api) => {
  const st = api.st;
  st.seen = asObj(st.seen);
  const LIST = ARCS().concat([{ id: 'down', open: 45, full: L('Straight down', 'Lige ned', 'Recto hacia abajo') }]);
  let ix = LIST.length - 1;
  const left = s('g'), right = s('g');
  const pic = stage(420, 236, L('The ring from the side, and the ring as the ball sees it', 'Ringen set fra siden og ringen, som bolden ser den', 'El aro visto de lado y el aro tal como lo ve el balón'),
    s('rect', { x: 0, y: 0, width: 420, height: 236, class: 'f-wall' }), line(212, 14, 212, 222, 'divide'),
    txt(106, 24, L('From the side', 'Fra siden', 'De lado'), 'ts tb mid twall'), txt(316, 24, L('What the ball sees', 'Det, bolden ser', 'Lo que ve el balón'), 'ts tb mid twall'), left, right);
  const range = h('input', { type: 'range', id: 'hv-range', min: 0, max: LIST.length - 1, step: 1, value: ix, 'aria-label': L('How steeply the ball comes down', 'Hvor stejlt bolden kommer ned', 'Con cuánta inclinación baja el balón') });
  const read = h('p', { class: 'readout', 'aria-live': 'polite' }), tableHost = h('div', { class: 'scroll-x' });
  function draw() {
    const a = LIST[ix], sn = a.open / ARC_RING, cs = Math.sqrt(Math.max(0, 1 - sn * sn)), fits = a.open >= ARC_BALL;
    st.seen[a.id] = true; api.save();
    // side view: 2.4 pixels for each centimetre, ring centre at 106,168
    const cx = 106, cy = 168, d = 84, bx = R2(cx - d * cs), by = R2(cy - d * sn);
    swap(left, PATH(`M${cx - 50} ${cy + 3}l8 30M${cx + 50} ${cy + 3}l-8 30M${cx - 17} ${cy + 3}l3 30M${cx + 17} ${cy + 3}l-3 30M${cx - 42} ${cy + 33}h84`, 'net'),
      line(cx - 54, cy, cx + 54, cy, 'rimline'), line(bx, by, R2(cx - 12 * cs), R2(cy - 12 * sn), 'aimline'),
      PATH(`M${cx} ${cy}L${R2(cx - 14 * cs - 6 * sn)} ${R2(cy - 14 * sn + 6 * cs)}L${R2(cx - 14 * cs + 6 * sn)} ${R2(cy - 14 * sn - 6 * cs)}z`, 'aimhead'),
      s('g', { transform: `translate(${bx} ${by})` }, ballArt(28.8)));
    // the ball's view: 3 pixels for each centimetre
    const ry = R2(a.open * 1.5);
    swap(right, E(316, 128, 67.5, ry, 'hole'), s('g', { transform: 'translate(316 128)', class: fits ? '' : 'clash' }, ballArt(36)), E(316, 128, 67.5, ry, 'ringline thick'),
      line(398, R2(128 - ry), 398, R2(128 + ry), 'dim'), line(392, R2(128 - ry), 404, R2(128 - ry), 'dim'), line(392, R2(128 + ry), 404, R2(128 + ry), 'dim'),
      txt(316, 222, L(`Opening: ${a.open} cm`, `Åbning: ${a.open} cm`, `Abertura: ${a.open} cm`), 'tb mid twall'));
    range.setAttribute('aria-valuetext', a.full);
    read.innerHTML = `<b>${a.full}.</b> ` + L(`The opening is <b>${a.open} cm</b> high. The ball is 24 cm across. `, `Åbningen er <b>${a.open} cm</b> høj. Bolden er 24 cm bred. `, `La abertura mide <b>${a.open} cm</b> de alto. El balón mide 24 cm de ancho. `)
      + (fits ? L('It fits.', 'Den kan komme igennem.', 'Cabe.') : L('It cannot get through without touching the ring.', 'Den kan ikke komme igennem uden at røre ringen.', 'No puede pasar sin tocar el aro.'));
    const seen = LIST.filter(x => st.seen[x.id]);
    swap(tableHost, h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Path', 'Boldens vej', 'Camino'), L('Opening', 'Åbning', 'Abertura'), L('Ball', 'Bold', 'Balón')].map(t => h('th', { text: t })))),
      h('tbody', null, seen.map(x => h('tr', null, h('td', { text: x.full }), h('td', { text: x.open + ' cm' }), h('td', { text: '24 cm' }))))));
    if (seen.length === LIST.length) api.done();
  }
  range.addEventListener('input', () => { ix = clamp(parseInt(range.value, 10) || 0, 0, LIST.length - 1); draw(); });
  put(host, pic, h('div', { class: 'ctl' }, h('label', { for: 'hv-range', text: L('Slide: flat on the left, straight down on the right', 'Træk knappen: flad til venstre, lige ned til højre', 'Desliza: plano a la izquierda, recto hacia abajo a la derecha') }), range), read, tableHost);
  draw();
};
