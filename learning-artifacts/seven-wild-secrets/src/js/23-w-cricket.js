/* Secret 3: the cricket thermometer. Three evenings; on each the child records 8 seconds of chirping and counts the marks.
   The numbers follow the simple rule "chirps in 8 seconds + 5 = degrees Celsius". */
const CHIRP_EVES = () => [{ n: 10, t: 15, name: L('Cool night', 'Kølig aften', 'Noche fresca') }, { n: 15, t: 20, name: L('Mild night', 'Lun aften', 'Noche templada') }, { n: 20, t: 25, name: L('Warm night', 'Varm aften', 'Noche calurosa') }];
let chirpAudio = null;
function chirpSound() {
  try {
    chirpAudio = chirpAudio || new (window.AudioContext || window.webkitAudioContext)();
    const t = chirpAudio.currentTime;
    for (let k = 0; k < 3; k++) {
      const o = chirpAudio.createOscillator(), g = chirpAudio.createGain(), a = t + k * .045;
      o.frequency.value = 4300; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.07, a + .008); g.gain.linearRampToValueAtTime(0, a + .03);
      o.connect(g); g.connect(chirpAudio.destination); o.start(a); o.stop(a + .04);
    }
  } catch (e) {}
}

W.chirpRecorder = (host, api) => {
  const st = api.st, EVES = CHIRP_EVES(), X0 = 30, PX = 45;                  // the tape: 45 px for each second
  st.e = asObj(st.e);
  for (let i = 0; i < 3; i++) st.e[i] = asObj(st.e[i]);
  let cur = [0, 1, 2].find(i => !st.e[i].ok); if (cur == null) cur = 2;
  let running = false, alive = true, sound = false, misses = 0;
  onLeave(() => { alive = false; });

  const arcs = s('g', { opacity: 0 }, PATH('M168 70q6 -8 0 -16M176 74q10 -12 0 -24M184 78q14 -16 0 -32', 'chirp'));
  const thermo = s('g');
  const scene = stage(420, 150, L('A cricket on a blade of grass at night, with a thermometer beside it', 'En fårekylling på et græsstrå om aftenen med et termometer ved siden af', 'Un grillo en una brizna de hierba por la noche, con un termómetro al lado'),
    s('rect', { x: 0, y: 0, width: 420, height: 150, class: 'f-dusk' }), C(62, 36, 15, 'f-flake o8'), [[120, 20], [200, 34], [258, 16], [300, 52], [24, 84], [228, 70]].map(p => C(p[0], p[1], 1.3, 'f-flake o6')),
    PATH('M0 150V118Q60 104 120 116T240 112T420 120V150z', 'f-dusk2'),
    [[40, 0], [84, 6], [126, -4], [214, 4], [262, -6], [300, 6]].map(([x, b]) => PATH(`M${x} 150Q${x + 6} ${112 + b} ${x - 8} ${84 + b}`, 'f-none s-fir w3 rc')),
    PATH('M118 150Q150 128 196 96', 'f-none s-fir w4 rc'),
    s('g', { transform: 'translate(150 100) rotate(-28)' }, E(4, -5, 11, 3.6, 'f-crk2', -8), E(0, 0, 16, 6, 'f-crk'), C(-16, -2, 6, 'f-crk'), C(-18, -3, 1.4, 'f-dusk'),
      PATH('M6 -1L16 -16L24 4M-4 5l-3 9M-10 4l-4 9', 'f-none s-crk w3 rc'), PATH('M-20 -6Q-30 -22 -14 -26', 'f-none s-crk w15 rc')),
    arcs, thermo);
  const marks = s('g'), head = line(X0, 6, X0, 52, 's-q w2');
  const tape = s('svg', { viewBox: '0 0 420 74', class: 'stage tape', role: 'img', 'aria-label': L('The recorder tape: one mark for each chirp', 'Båndet fra båndoptageren: ét mærke for hvert pip', 'La cinta de la grabadora: una marca por cada chirrido') },
    [0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => [line(X0 + k * PX, 8, X0 + k * PX, 50, 's-fg w1 o2'), k % 2 ? null : txt(X0 + k * PX, 68, k + SEC(), 'ts mid tsoft')]),
    line(X0, 50, X0 + 8 * PX, 50, 's-fg w15 o6'), marks, head);
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': L('Night', 'Aften', 'Noche') });
  const say = h('p', { class: 'say', 'aria-live': 'polite' }), row = h('div', { class: 'ask-row' }), tableHost = h('div', { class: 'scroll-x' });
  const tell = (m, c) => { say.className = 'say' + (c ? ' ' + c : ''); say.textContent = m; };
  const xAt = k => R2(X0 + (k + .5) * 8 / EVES[cur].n * PX);
  const drawMarks = n => swap(marks, Array.from({ length: n }, (_, k) => line(xAt(k), 16, xAt(k), 44, 'tick')));

  function drawThermo() {
    const ok = !!st.e[cur].ok, t = EVES[cur].t, top = 118 - (t - 5) * 3.6;
    swap(thermo, s('rect', { x: 352, y: 22, width: 16, height: 100, rx: 8, class: 'f-flake' }), C(360, 126, 13, 'f-flake'),
      ok ? [s('rect', { x: 356, y: R2(top), width: 8, height: R2(124 - top), rx: 4, class: 'f-apple' }), C(360, 126, 9, 'f-apple')] : null,
      txt(360, 14, ok ? t + ' °C' : '? °C', 'tb mid tdusk'));
  }
  function draw() {
    swap(seg, EVES.map((e, i) => h('button', { type: 'button', 'data-eve': i, 'aria-pressed': i === cur ? 'true' : 'false', disabled: running, text: (st.e[i].ok ? '✓ ' : '') + e.name, onclick: () => { cur = i; misses = 0; draw(); } })));
    const e = st.e[cur];
    drawThermo(); drawMarks(e.rec ? EVES[cur].n : 0); head.setAttribute('visibility', 'hidden');
    swap(row, );
    if (!e.rec) {
      put(row, h('button', { type: 'button', class: 'btn q', 'data-act': 'record', disabled: running, text: L('Record 8 seconds', 'Optag 8 sekunder', 'Grabar 8 segundos'), onclick: record }),
        h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'sound', 'aria-pressed': sound ? 'true' : 'false', text: sound ? L('Sound is on', 'Lyden er tændt', 'Sonido activado') : L('Sound is off', 'Lyden er slukket', 'Sonido desactivado'), onclick: () => { sound = !sound; if (sound) chirpSound(); draw(); } }));
      if (!running) tell(L(`${EVES[cur].name}. Press the button and watch the tape.`, `${EVES[cur].name}. Tryk på knappen, og hold øje med båndet.`, `${EVES[cur].name}. Toca el botón y observa la cinta.`));
    } else if (!e.ok) {
      const input = h('input', { class: 'num', id: 'chirp-n', inputmode: 'numeric', autocomplete: 'off', 'aria-label': L('Number of marks', 'Antal mærker', 'Número de marcas') });
      const check = () => {
        const v = parseNum(input.value);
        if (Number.isNaN(v)) { tell(L('Type the number of marks.', 'Skriv antallet af mærker.', 'Escribe el número de marcas.'), 'try'); return; }
        if (v !== EVES[cur].n) {
          misses++;
          tell(L('Count the marks once more.', 'Tæl mærkerne en gang til.', 'Cuenta las marcas otra vez.') + (misses >= 2 ? L(' Tip: count the marks between two lines, then add them up.', ' Tip: Tæl mærkerne mellem to streger, og læg dem så sammen.', ' Un truco: cuenta las marcas entre dos líneas y luego súmalas.') : ''), 'try');
          return;
        }
        e.ok = true; misses = 0; api.save();
        const all = [0, 1, 2].every(i => st.e[i].ok), was = cur;
        if (all) api.done(); else cur = [0, 1, 2].find(i => !st.e[i].ok);
        draw();
        tell(all ? L('Three nights recorded. Look at your table: what do you add to the chirps to get the degrees?', 'Tre aftener er optaget. Kig i din tabel: Hvilket tal skal du lægge til pippene for at få graderne?', 'Tres noches grabadas. Mira tu tabla: ¿cuánto hay que sumar a los chirridos para obtener los grados?')
          : L(`Right: ${EVES[was].n} chirps, and the thermometer says ${EVES[was].t} °C. Now the next night.`, `Rigtigt: ${EVES[was].n} pip, og termometeret viser ${EVES[was].t} °C. Nu den næste aften.`, `Correcto: ${EVES[was].n} chirridos, y el termómetro marca ${EVES[was].t} °C. Ahora la noche siguiente.`), 'good');
      };
      input.addEventListener('keydown', ev => { if (ev.key === 'Enter') check(); });
      put(row, h('label', { for: 'chirp-n', text: L('How many marks?', 'Hvor mange mærker?', '¿Cuántas marcas?') }), input, h('button', { type: 'button', class: 'btn q small', 'data-act': 'chirp-check', text: L('Check', 'Tjek', 'Comprobar'), onclick: check }));
      tell(L('The 8 seconds are over. Count the marks on the tape.', 'De 8 sekunder er gået. Tæl mærkerne på båndet.', 'Han pasado los 8 segundos. Cuenta las marcas de la cinta.'));
    }
    const done = [0, 1, 2].filter(i => st.e[i].ok);
    swap(tableHost, done.length ? h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Night', 'Aften', 'Noche'), L('Chirps in 8 s', 'Pip på 8 sek.', 'Chirridos en 8 s'), L('Thermometer', 'Termometer', 'Termómetro')].map(t => h('th', { text: t })))),
      h('tbody', null, done.map(i => h('tr', null, h('td', { text: EVES[i].name }), h('td', { text: String(EVES[i].n) }), h('td', { text: EVES[i].t + ' °C' }))))) : null);
  }
  function record() {
    if (running) return;
    const N = EVES[cur].n, fin = () => { running = false; st.e[cur].rec = true; api.save(); draw(); };
    if (noMotion()) { fin(); return; }
    running = true; draw();
    tell(L('Recording…', 'Optager …', 'Grabando…'));
    head.setAttribute('visibility', 'visible');
    const t0 = performance.now(); let shown = 0, flash = 0;
    const frame = now => {
      if (!alive) return;
      const el = (now - t0) / 1000, due = Math.min(N, Math.floor(el / 8 * N + .5));
      if (due > shown) { shown = due; drawMarks(shown); flash = now; if (sound) chirpSound(); }
      arcs.setAttribute('opacity', now - flash < 130 && shown ? 1 : 0);
      const x = X0 + Math.min(8, el) * PX; head.setAttribute('x1', R2(x)); head.setAttribute('x2', R2(x));
      if (el < 8.15) requestAnimationFrame(frame); else fin();
    };
    requestAnimationFrame(frame);
  }
  put(host, scene, h('div', { class: 'ctl' }, h('span', { text: L('Night', 'Aften', 'Noche') }), seg), tape, row, say, tableHost);
  draw();
};
