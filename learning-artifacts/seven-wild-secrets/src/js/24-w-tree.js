/* Secret 4: tree rings. The pine is invented: 14 rings, cut in 2024, with its thinnest ring in the dry summer of 2018. */
const RING_Y0 = 2011, RING_W = [8, 7, 8, 6, 7, 10, 7, 3, 6, 8, 7, 6, 9, 7];      // width of each ring in mm, from the middle outwards

W.treeRings = (host, api) => {
  const st = api.st, N = RING_W.length, CX = 160, CY = 160, SC = 1.3, THIN = RING_W.indexOf(Math.min(...RING_W)) + 1;
  st.k = clamp(st.k | 0, 0, N); st.max = clamp(st.max | 0, 0, N);
  const rad = [5]; RING_W.forEach(w => rad.push(R2(rad[rad.length - 1] + w * SC)));       // rad[k] is the outer edge of ring k
  const mark = s('g');
  const svg = s('svg', { viewBox: '0 0 320 320', class: 'stage', role: 'group', 'aria-label': L('A tree stump seen from above, with 14 rings', 'En træstub set oppefra med 14 årringe', 'Un tocón visto desde arriba, con 14 anillos') },
    C(CX, CY, rad[N] + 9, 'f-wood s-woodink w2'), C(CX, CY, rad[N], 'f-wood2'), rad.slice(0, N).map(r => C(CX, CY, r, 'f-none s-woodink w15 o6')), C(CX, CY, rad[N], 'f-none s-woodink w2'),
    PATH(`M${CX} ${CY}l-54 112M${CX} ${CY}l96 -64`, 'f-none s-woodink w1 o4'), mark,
    RING_W.map((w, i) => { const c = s('circle', { cx: CX, cy: CY, r: R2((rad[i] + rad[i + 1]) / 2), class: 'ring-hit', style: `stroke-width:${R2(w * SC)}px` }); c.addEventListener('click', () => setK(i + 1)); return c; }));
  const pin = h('input', { type: 'range', id: 'ring-pin', min: 0, max: N, step: 1, value: st.k });
  const read = h('p', { class: 'readout', 'aria-live': 'polite' }), say = h('p', { class: 'say', 'aria-live': 'polite' });
  const tell = (m, c) => { say.className = 'say' + (c ? ' ' + c : ''); say.textContent = m; };
  function setK(k) { st.k = clamp(k | 0, 0, N); st.max = Math.max(st.max, st.k); pin.value = st.k; api.save(); draw(); check(); }
  function check() { if (st.max >= N && st.thin) api.done(); }
  function draw() {
    const k = st.k;
    if (!k) swap(mark, );
    else {
      const mid = (rad[k - 1] + rad[k]) / 2, a = -34 * DEG, px = R2(CX + mid * Math.cos(a)), py = R2(CY + mid * Math.sin(a));
      swap(mark, s('circle', { cx: CX, cy: CY, r: R2(mid), class: 'ring-on', style: `stroke-width:${R2(rad[k] - rad[k - 1])}px` }), line(CX, CY, px, py, 's-woodink w2'), C(px, py, 5, 'f-flake s-woodink w2'));
    }
    swap(read, k ? [L('Ring ', 'Årring ', 'El anillo '), h('b', { text: String(k) }), L(' grew in ', ' voksede i ', ' creció en '), h('b', { text: String(RING_Y0 + k - 1) }), L('. It is ', '. Den er ', '. Mide '), h('b', { text: RING_W[k - 1] + ' mm' }), L(' wide.', ' bred.', ' de ancho.')]
      : L('The pin is in the middle of the tree. Slide it outwards.', 'Nålen sidder i midten af træet. Skub den udad.', 'La aguja está en el centro del árbol. Deslízala hacia la corteza.'));
  }
  pin.addEventListener('input', () => setK(+pin.value));
  const thin = h('button', { type: 'button', class: 'btn q small', 'data-act': 'thin', text: L('This is the thinnest ring', 'Det her er den smalleste årring', 'Este es el anillo más fino'), onclick: () => {
    if (!st.k) { tell(L('Move the pin onto a ring first.', 'Flyt først nålen hen på en årring.', 'Primero pon la aguja sobre un anillo.'), 'try'); return; }
    if (st.k !== THIN) { tell(L(`Ring ${st.k} is ${RING_W[st.k - 1]} mm wide. One ring is thinner. Keep looking.`, `Årring ${st.k} er ${RING_W[st.k - 1]} mm bred. Én årring er smallere. Kig videre.`, `El anillo ${st.k} mide ${RING_W[st.k - 1]} mm. Hay uno más fino. Sigue buscando.`), 'try'); return; }
    st.thin = true; api.save();
    tell(L(`Yes: ring ${THIN}, from ${RING_Y0 + THIN - 1}. Only ${RING_W[THIN - 1]} mm. A dry year.`, `Ja: årring ${THIN}, fra ${RING_Y0 + THIN - 1}. Kun ${RING_W[THIN - 1]} mm. Et tørt år.`, `Sí: el anillo ${THIN}, de ${RING_Y0 + THIN - 1}. Solo ${RING_W[THIN - 1]} mm. Un año seco.`)
      + (st.max < N ? L(' Now slide the pin all the way to the bark to count every ring.', ' Skub nu nålen helt ud til barken, så du får talt alle årringene.', ' Ahora lleva la aguja hasta la corteza para contar todos los anillos.') : ''), 'good');
    check();
  } });
  put(host, svg, h('div', { class: 'ctl' }, h('label', { for: 'ring-pin', text: L('Move the pin from the middle to the bark', 'Flyt nålen fra midten og ud til barken', 'Mueve la aguja del centro a la corteza') }), pin), read, h('div', { class: 'row' }, thin), say);
  draw();
  if (st.thin) tell(L(`The thinnest ring is ring ${THIN}, from ${RING_Y0 + THIN - 1}.`, `Den smalleste årring er nummer ${THIN}, fra ${RING_Y0 + THIN - 1}.`, `El anillo más fino es el ${THIN}, de ${RING_Y0 + THIN - 1}.`), 'good');
  else tell(L('Slide the pin. Each step is one ring, and one year.', 'Skub nålen. Hvert trin er én årring og ét år.', 'Desliza la aguja. Cada paso es un anillo, y un año.'));
};

/* Dating a ship's plank: the plank's six rings fit the long tree calendar in only one place. Tall bar = wide ring.
   The pattern is invented; the year it leads to, 1042, is the real felling date of the oak in the Skuldelev 2 ship. */
const PLANK_M = [2, 3, 1, 2, 2, 3, 1, 3, 1, 1, 3, 2, 3, 1, 2, 2], PLANK_AT = 7, PLANK_Y0 = 1030;

W.ringMatch = (host, api) => {
  const st = api.st, S = PLANK_M.slice(PLANK_AT, PLANK_AT + 6), X0 = 34, SW = 22, MAXO = PLANK_M.length - 6;
  st.off = clamp(st.off | 0, 0, MAXO);
  const plank = s('g');
  const svg = s('svg', { viewBox: '0 0 420 196', class: 'stage', role: 'img', 'aria-label': L('A row of bars for the years 1030 to 1045, and below it a plank with six bars that can slide along', 'En række søjler for årene 1030 til 1045 og nedenunder en planke med seks søjler, som kan skubbes frem og tilbage', 'Una fila de barras para los años 1030 a 1045 y, debajo, un tablón con seis barras que se puede deslizar') },
    txt(X0, 18, L('Tree calendar', 'Træ-kalender', 'Calendario de árboles'), 'ts tb'),
    PLANK_M.map((v, i) => s('rect', { x: X0 + i * SW + 2, y: 74 - v * 14, width: SW - 4, height: v * 14, rx: 2, class: 'f-wood s-fg w1' })),
    line(X0, 74, X0 + PLANK_M.length * SW, 74, 's-fg w15'),
    PLANK_M.map((_, i) => i % 5 === 0 ? txt(X0 + i * SW + SW / 2, 91, String(PLANK_Y0 + i), 'ts mid tb') : line(X0 + i * SW + SW / 2, 74, X0 + i * SW + SW / 2, 79, 's-fg w1')),
    plank);
  const slide = h('input', { type: 'range', id: 'plank-slide', min: 0, max: MAXO, step: 1, value: st.off });
  const read = h('p', { class: 'readout', 'aria-live': 'polite' }), say = h('p', { class: 'say', 'aria-live': 'polite' });
  function setOff(v) { st.off = clamp(v | 0, 0, MAXO); slide.value = st.off; api.save(); draw(); }
  function draw() {
    const o = st.off, same = S.map((v, j) => PLANK_M[o + j] === v), m = same.filter(Boolean).length, x = X0 + o * SW, lastX = x + 5 * SW + SW / 2;
    swap(plank, s('rect', { x: x - 5, y: 106, width: 6 * SW + 10, height: 60, rx: 8, class: 'f-wood2 s-woodink w15' }),
      S.map((v, j) => s('rect', { x: x + j * SW + 2, y: 160 - v * 14, width: SW - 4, height: v * 14, rx: 2, class: (same[j] ? 'f-good' : 'f-wood') + ' s-woodink w1' })),
      PATH(`M${lastX} 104V84M${lastX - 4} 90l4 -6l4 6`, 'f-none s-fg w15 rc'), txt(x + 3 * SW, 186, L('plank from the ship', 'planke fra skibet', 'tablón del barco'), 'ts tb mid'));
    swap(read, L('Rings that match: ', 'Årringe, der passer: ', 'Anillos que coinciden: '), h('b', { text: String(m) }), L(' of 6. The last ring is under the year ', ' af 6. Den sidste årring står under år ', ' de 6. El último anillo queda bajo el año '), h('b', { text: String(PLANK_Y0 + o + 5) }), '.');
    say.className = 'say' + (m === 6 ? ' good' : '');
    say.textContent = m === 6 ? L('All six match! The last ring grew in 1042. That is the year the tree was cut down.', 'Alle seks passer! Den sidste årring voksede i 1042. Det år blev træet fældet.', '¡Coinciden los seis! El último anillo creció en 1042. Ese año talaron el árbol.')
      : L('Tall bar: a wide ring. Short bar: a thin ring. Slide until the plank looks just like the bars above it.', 'Høj søjle: en bred årring. Lav søjle: en smal årring. Skub, til planken ligner søjlerne lige over den.', 'Barra alta: anillo ancho. Barra baja: anillo fino. Desliza hasta que el tablón sea igual que las barras de arriba.');
    if (m === 6) api.done();
  }
  slide.addEventListener('input', () => setOff(+slide.value));
  const step = (d, label, act) => h('button', { type: 'button', class: 'btn ghost small', 'data-act': act, 'aria-label': label, text: d < 0 ? '◀' : '▶', onclick: () => setOff(st.off + d) });
  put(host, svg, h('div', { class: 'ctl' }, h('label', { for: 'plank-slide', text: L('Slide the plank', 'Skub planken', 'Desliza el tablón') }),
    h('div', { class: 'row', style: 'flex-wrap:nowrap' }, step(-1, L('One year back', 'Ét år tilbage', 'Un año atrás'), 'plank-back'), slide, step(1, L('One year on', 'Ét år frem', 'Un año adelante'), 'plank-on'))), read, say);
  draw();
};
