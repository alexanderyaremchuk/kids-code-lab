/* Thing 4: watching Io from five places on Earth's orbit. Distances are to scale; the sizes of the Sun, planets and Io's orbit are not. */
const minSec = sec => sec < 60 ? `${sec} s` : `${Math.floor(sec / 60)} min ${sec % 60 ? sec % 60 + ' s' : ''}`.trim();

W.ioClock = (host, api) => {
  const st = api.st;
  st.post = clamp(st.post | 0, 0, 4); st.obs = asObj(st.obs);
  const SUN = [64, 122], AU = 52, JUP = [SUN[0] + 5.2 * AU, 122], IO = [JUP[0] + 21, 111];
  const PHI = [0, 55.1, 84.5, 115.3, 180], EXTRA = [0, 75, 150, 225, 300], NAME = 'ABCDE';
  const pos = i => [R2(SUN[0] + AU * Math.cos(PHI[i] * DEG)), R2(SUN[1] - AU * Math.sin(PHI[i] * DEG))];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const normal = dist(IO, pos(0));
  let running = false, alive = true, raf = 0;

  const earth = s('circle', { r: 7, class: 'f-water s-fg w2' });
  const base = line(0, 0, 0, 0, 's-soft w15 dash'), extra = line(0, 0, 0, 0, 's-q w4 rc');
  const pulse = s('circle', { r: 5, class: 'f-gold s-ink w1', visibility: 'hidden' });
  const io = s('circle', { cx: IO[0], cy: IO[1], r: 3.5, class: 'f-fg' });
  const clock = txt(410, 228, '', 'tm end');
  const svg = stage(420, 240, L('Earth’s orbit around the Sun, with Jupiter and its moon Io far to the right', 'Jordens bane rundt om Solen, med Jupiter og dens måne Io langt ude til højre'),
    s('circle', { cx: SUN[0], cy: SUN[1], r: AU, class: 'f-none s-line w15 dash' }),
    s('path', { d: `M${JUP[0]} ${JUP[1] - 12} L420 ${JUP[1] - 7} L420 ${JUP[1] + 7} L${JUP[0]} ${JUP[1] + 12}Z`, class: 'f-night o6' }),
    s('circle', { cx: JUP[0], cy: JUP[1], r: 21, class: 'f-none s-line w1 dot2' }),
    base, extra,
    s('circle', { cx: SUN[0], cy: SUN[1], r: 11, class: 'f-sun' }), txt(SUN[0], SUN[1] + 28, L('Sun', 'Solen'), 'ts mid tsoft'),
    s('circle', { cx: JUP[0], cy: JUP[1], r: 12, class: 'f-sand s-edge w15' }), line(JUP[0] - 10, JUP[1] - 4, JUP[0] + 10, JUP[1] - 4, 's-wood w2'), line(JUP[0] - 11, JUP[1] + 3, JUP[0] + 11, JUP[1] + 3, 's-wood w2'),
    txt(JUP[0], JUP[1] + 40, 'Jupiter', 'ts mid tsoft'), io, txt(IO[0] + 8, IO[1] - 6, 'Io', 'ts tb'), txt(400, JUP[1] + 26, L('shadow', 'skygge'), 'ts end tfaint'),
    PHI.map((_, i) => {
      const p = pos(i), ux = (p[0] - SUN[0]) / AU, uy = (p[1] - SUN[1]) / AU;
      const g = s('g', { 'data-post': i }, s('circle', { cx: p[0], cy: p[1], r: 14, class: 'f-none' }), s('circle', { cx: p[0], cy: p[1], r: 4, class: 'f-card s-fg w15' }),
        txt(R2(p[0] + ux * 17), R2(p[1] + uy * 17 + 5), NAME[i], 'tb mid'));
      g.style.pointerEvents = 'all';
      return hit(g, L('Move Earth to post ', 'Flyt Jorden til post ') + NAME[i], () => move(i));
    }),
    earth, pulse, txt(SUN[0], 14, L('Earth’s orbit', 'Jordens bane'), 'ts mid tfaint'), clock);
  svg.setAttribute('role', 'group');

  const read = h('p', { class: 'readout', 'aria-live': 'polite' });
  const say = h('p', { class: 'say', 'aria-live': 'polite', text: L('Post A is the nearest point to Jupiter. Watch for Io there first.', 'Post A er det sted, der er tættest på Jupiter. Hold øje med Io dér først.') });
  const tableHost = h('div', { class: 'scroll-x' });
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': L('Earth’s position', 'Jordens position') }, PHI.map((_, i) => h('button', { type: 'button', 'data-set': 'post' + i, text: 'Post ' + NAME[i], onclick: () => move(i) })));
  const go = h('button', { type: 'button', class: 'btn q', 'data-act': 'watch', text: L('Watch for Io', 'Hold øje med Io'), onclick: watch });

  function split() {
    const e = pos(st.post), total = dist(IO, e), f = normal / total;
    return { e, total, mid: [IO[0] + (e[0] - IO[0]) * f, IO[1] + (e[1] - IO[1]) * f] };
  }
  function draw() {
    const g = split();
    setAttrs(earth, { cx: g.e[0], cy: g.e[1] });
    setAttrs(base, { x1: IO[0], y1: IO[1], x2: R2(g.mid[0]), y2: R2(g.mid[1]) });
    setAttrs(extra, { x1: R2(g.mid[0]), y1: R2(g.mid[1]), x2: g.e[0], y2: g.e[1] });
    [...seg.children].forEach((b, i) => b.setAttribute('aria-pressed', i === st.post ? 'true' : 'false'));
    clock.textContent = '';
    const mio = L(' million km', ' millioner km');
    swap(read, L('Earth is at post ', 'Jorden står ved post '), h('b', { text: NAME[st.post] }), ': ', h('b', { text: 630 + EXTRA[st.post] + mio }), L(' from Jupiter', ' fra Jupiter'),
      st.post ? [L(', which is ', ', og det er '), h('b', { text: EXTRA[st.post] + mio }), L(' farther than at post A.', ' længere væk end ved post A.')] : L(', the closest it gets.', ', og tættere kommer den ikke.'));
  }
  function table() {
    const rows = [0, 1, 2, 3, 4].filter(i => st.obs[i]).map(i => h('tr', null, [NAME[i], EXTRA[i] + L(' million km', ' millioner km'), EXTRA[i] ? `${fmt(EXTRA[i] * 10 / 3)} s` : L('on time', 'til tiden')].map(c => h('td', { text: c }))));
    swap(tableHost, rows.length ? h('table', { class: 'nb' }, h('thead', null, h('tr', null, ['Post', L('Farther than at A', 'Længere væk end ved A'), L('Io was late by', 'Io var forsinket')].map(c => h('th', { text: c })))), h('tbody', null, rows))
      : h('p', { class: 'count', text: L('Your notebook is empty. Press “Watch for Io”.', 'Din forsøgsbog er tom. Tryk på »Hold øje med Io«.') }));
  }
  function move(i) { if (running) return; st.post = i; api.save(); draw(); }
  function watch() {
    if (running) return;
    const g = split(), late = EXTRA[st.post] * 10 / 3;
    const finish = () => {
      running = false; go.disabled = false; pulse.setAttribute('visibility', 'hidden');
      st.obs[st.post] = true; api.save(); table();
      clock.textContent = late ? L(`late by ${fmt(late)} s`, `${fmt(late)} s forsinket`) : L('on time', 'til tiden');
      say.className = 'say good';
      say.textContent = late ? L(`Io appeared ${fmt(late)} seconds after the timetable said it would (${minSec(late)}).`, `Io dukkede frem ${fmt(late)} sekunder senere, end køreplanen sagde (${minSec(late)}).`)
        : L('Io appeared exactly when the timetable said. From here the timetable is right.', 'Io dukkede frem præcis på det tidspunkt, køreplanen sagde. Herfra passer køreplanen.');
      if (Object.keys(st.obs).filter(k => st.obs[k]).length >= 3) api.done();
    };
    running = true; go.disabled = true;
    if (noMotion()) { finish(); return; }
    const dur = 700 + g.total * 4, t0 = performance.now();
    pulse.setAttribute('visibility', 'visible');
    const tick = now => {
      if (!alive) return;
      const f = Math.min(1, (now - t0) / dur), gone = f * g.total;
      setAttrs(pulse, { cx: R2(IO[0] + (g.e[0] - IO[0]) * f), cy: R2(IO[1] + (g.e[1] - IO[1]) * f) });
      const soFar = Math.round((gone - normal) / Math.max(1, g.total - normal) * late);
      clock.textContent = gone <= normal ? L('light on its way…', 'lyset er på vej…') : L(`late by ${fmt(soFar)} s`, `${fmt(soFar)} s forsinket`);
      if (f >= 1) finish(); else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  onLeave(() => { alive = false; cancelAnimationFrame(raf); });
  put(host, svg, h('p', { class: 'cap', text: L('Distances are to scale. The Sun, the planets and Io’s little orbit are drawn much too big, or you could not see them.', 'Afstandene er tegnet i rigtig målestok. Solen, planeterne og Ios lille bane er tegnet alt for store, for ellers kunne du ikke se dem.') }),
    h('div', { class: 'ctl' }, h('span', { text: L('Move Earth to', 'Flyt Jorden til') }), seg), read, h('div', { class: 'row' }, go), say, tableHost);
  draw(); table();
};
