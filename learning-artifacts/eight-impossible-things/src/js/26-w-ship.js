/* Thing 6: the spinning Earth seen from above the North Pole, and a foggy Atlantic chart. */
const lonText = w => { w = ((w + 180) % 360 + 360) % 360 - 180; return w === 0 ? '0°' : Math.abs(w) === 180 ? '180°' : w > 0 ? `${w}° ${L('W', 'V')}` : `${-w}° ${L('E', 'Ø')}`; };
const hhmm = t => `${String(((Math.floor(t) % 24) + 24) % 24).padStart(2, '0')}:00`;

W.spinEarth = (host, api) => {
  const st = api.st;
  st.t = Number.isInteger(st.t) ? clamp(st.t, 0, 24) : 12;
  st.task = clamp(st.task | 0, 0, 2);
  const TASKS = [{ t: 15, text: L('Make it noon on the 45° W line.', 'Sørg for, at det bliver middag på linjen 45° V.') }, { t: 10, text: L('Now make it noon on the 30° E line.', 'Sørg nu for, at det bliver middag på linjen 30° Ø.') }];
  const C = [210, 204], R = 98;
  let shown = 15 * (st.t - 12), alive = true, raf = 0;
  const disc = s('g', null);
  const clock = txt(12, 24, '', 'tm ts');
  const svg = stage(420, 330, L('The Earth seen from above the North Pole, with the Sun at the top', 'Jorden set oppefra, over Nordpolen, med Solen øverst'),
    s('circle', { cx: 210, cy: -22, r: 50, class: 'f-sun' }), [150, 180, 210, 240, 270].map(x => line(x, 36, x, 58, 's-sun w3 rc')),
    disc,
    s('path', { d: `M${C[0] - R} ${C[1]} A${R} ${R} 0 0 0 ${C[0] + R} ${C[1]}Z`, class: 'f-night o4' }),
    line(C[0], C[1], C[0], C[1] - R, 's-sun w3 rc'), s('path', { d: `M${C[0] - 7} ${C[1] - R - 42} L${C[0] + 7} ${C[1] - R - 42} L${C[0]} ${C[1] - R - 31}Z`, class: 'f-sun' }), txt(C[0] + 13, C[1] - R - 32, L('noon is here', 'her er det middag'), 'ts tb'),
    s('circle', { cx: C[0], cy: C[1], r: 5, class: 'f-fg' }), txt(C[0] + 9, C[1] + 16, L('North Pole', 'Nordpolen'), 'ts tsoft'), txt(C[0], C[1] + R - 12, L('night side', 'natside'), 'ts mid tfaint'), clock);
  function drawDisc(rho) {     // rho: degrees the Earth has turned (anticlockwise) since Greenwich noon
    const kids = [s('circle', { cx: C[0], cy: C[1], r: R, class: 'f-sea s-fg w2' })];
    for (let lam = -180; lam < 180; lam += 15) {       // lam: longitude, east positive
      const a = (lam + rho) * DEG, ux = -Math.sin(a), uy = -Math.cos(a), zero = lam === 0;
      kids.push(line(C[0], C[1], R2(C[0] + ux * R), R2(C[1] + uy * R), zero ? 's-gold w3' : 's-fg w1 o4'));
      if (lam % 30 === 0) kids.push(txt(R2(C[0] + ux * (R + 21)), R2(C[1] + uy * (R + 21) + 4.5), lam === -180 ? '180°' : lonText(-lam).replace(/ /g, ''), 'ts mid' + (zero ? ' tb' : ' tsoft')));
    }
    const g = (rho) * DEG; kids.push(s('circle', { cx: R2(C[0] - Math.sin(g) * R), cy: R2(C[1] - Math.cos(g) * R), r: 6, class: 'f-gold s-ink w15' }));
    swap(disc, ...kids);
  }
  const read = h('p', { class: 'readout', 'aria-live': 'polite' });
  const say = h('p', { class: 'say', 'aria-live': 'polite' });
  function settle() {
    const west = 15 * (st.t - 12);
    clock.textContent = L('Greenwich clock ', 'Greenwich-uret ') + hhmm(st.t);
    swap(read, L('The Greenwich clock says ', 'Greenwich-uret viser '), h('b', { text: hhmm(st.t) }), L('. The Sun is highest over the ', '. Solen står højest over linjen '), h('b', { text: lonText(west) }), L(' line', ''),
      west === 0 ? L(', which runs through Greenwich (the gold line).', ', som går gennem Greenwich (den gyldne linje).') : '.');
    if (st.task < 2 && st.t === TASKS[st.task].t) { st.task++; api.save(); if (st.task === 2) api.done(); }
    say.className = st.task === 2 ? 'say good' : 'say';
    say.textContent = st.task === 2 ? L('Both done. Every hour the Earth turns the same amount, and noon moves on to a new line.', 'Begge er klaret. Hver time drejer Jorden lige meget, og middagen rykker videre til en ny linje.') : TASKS[st.task].text;
  }
  function turn(d) {
    const next = st.t + d; if (next < 0 || next > 24) return;
    st.t = next; api.save(); settle();
    const target = 15 * (st.t - 12);
    cancelAnimationFrame(raf);
    if (noMotion()) { shown = target; drawDisc(shown); return; }
    const from = shown, t0 = performance.now();
    const tick = now => { if (!alive) return; const f = Math.min(1, (now - t0) / 280); shown = from + (target - from) * f; drawDisc(shown); if (f < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
  }
  onLeave(() => { alive = false; cancelAnimationFrame(raf); });
  put(host, svg, h('div', { class: 'row' },
    h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'hour-back', text: L('− 1 hour', '− 1 time'), onclick: () => turn(-1) }),
    h('button', { type: 'button', class: 'btn q small', 'data-act': 'hour', text: L('+ 1 hour', '+ 1 time'), onclick: () => turn(1) })), read, say);
  drawDisc(shown); settle();
};

/* ---- the foggy chart ---- */
const LEGS = [
  { h: 13, m: 0, lon: 15, lat: 44, when: 'Week 1' }, { h: 15, m: 0, lon: 45, lat: 31, when: 'Week 4' },
  { h: 16, m: 20, lon: 65, lat: 23, when: 'Week 7' }, { h: 17, m: 8, lon: 77, lat: 18, when: 'Week 9' }];
const LAND = [   // rough coastlines as "longitude,latitude" pairs: a stylised chart, not for navigation
  '8,58 7,58 8.1,57 8.2,55.5 8.7,54 7,53.5 4.8,53 3.5,51.4 1.6,50.9 0.2,49.5 -1.6,49.6 -1.6,48.7 -4.7,48.5 -4.3,47.8 -2.2,47.2 -1.2,46 -1.2,44.5 -1.8,43.4 -8,43.7 -9.3,43 -8.8,41.2 -9.5,38.8 -8.9,37 -6.3,36.8 -5.6,36 -5.3,36.1 -4.4,36.7 -2.2,36.7 -0.7,37.6 0.2,38.8 -0.3,39.5 0.9,41 3.2,41.9 3,43.2 4.5,43.4 6.5,43.1 8,43.9 8,36.9 5,36.8 1,36.4 -2,35.1 -5.3,35.9 -5.9,35.8 -6.8,34 -9.8,31.5 -9.7,30 -13,27.8 -14.5,26.2 -16,23.7 -17,21 -16.2,19 -16.5,16 -17.5,14.7 -16.7,12.5 -15,11 -13.3,9.2 -12.5,7.5 -11.3,6.6 -10.5,6 8,6',
  '-5.7,50.1 -3.5,50.2 -1.2,50.7 1.4,51.2 1.7,52.7 0.2,53.1 -0.2,54.5 -1.6,55.2 -2,56 -1.8,57.5 -3.3,57.7 -3.2,58 -5.4,58 -6.2,57 -5.2,55.5 -4.9,54.8 -3.2,54.2 -3,53.4 -4.5,53.2 -4.2,52.3 -5.2,51.8 -3.2,51.5 -4.5,51',
  '-10,51.6 -8,51.6 -6.1,52.2 -6,53.5 -5.5,54.6 -6.3,55.2 -8.2,55.2 -10,54.2 -9.5,53.2 -10.3,52.2',
  '-92,58 -64,58 -61.5,56.3 -57.5,54.5 -55.7,52.5 -58.5,51.4 -60,50.2 -66.5,50.2 -65,48.9 -64.3,48.1 -65.5,47.5 -64.5,46.2 -61.5,45.8 -61,45.2 -64.5,44.2 -66,43.6 -66,44.5 -67,45 -70.2,43.6 -70.8,42.5 -70,41.7 -71.5,41.4 -74,40.6 -74,39.5 -75.5,38 -76,36.9 -75.6,35.3 -77,34.6 -78.5,33.8 -81,31.8 -81.4,30.5 -80,27 -80.3,25.3 -81.2,25.2 -82.8,27.8 -82.6,29.5 -84.2,30 -86,30.4 -88.5,30.3 -89.5,29.2 -91,29.3 -92,29.6',
  '-59.3,47.6 -56,46.9 -53,46.7 -52.7,47.6 -53.6,48.5 -53.5,49.3 -55.8,49.9 -55.6,51.5 -57.3,50.5 -58.4,49',
  '-92,18.7 -90.5,21.2 -87.2,21.5 -86.8,20.9 -87.6,19 -88.3,17.5 -88.7,15.9 -85,15.9 -83.3,15 -83.6,11 -82.2,9.1 -79.6,9.6 -77.4,8.6 -76.8,8.2 -75.6,10.6 -73,11.5 -71.7,12.4 -71.3,11 -70,11.8 -68.3,10.9 -64.5,10.3 -62,10.7 -61,9.5 -60,8.5 -57.5,6.4 -57,6 -77.4,6 -77.5,6.8 -78.3,7.5 -78.2,8.3 -79.5,8.9 -80.2,8.3 -80.4,7.4 -81.6,7.6 -82.9,8.1 -83.6,8.5 -85.7,9.9 -85.8,11.1 -87.5,12.9 -89.6,13.4 -91.5,14 -92,14.5',
  '-84.9,21.9 -83.2,23 -81.2,23.2 -79,22.4 -77,21.5 -74.2,20.3 -75.5,19.9 -77.7,19.9 -78.5,21 -81.5,21.8 -83.5,22.2',
  '-74.4,18.4 -73.4,19.8 -71.7,19.9 -69.9,19.7 -68.4,18.7 -69.6,18.3 -71,18.2 -71.7,17.8 -73,18.2',
  '-78.4,18.4 -77,18.5 -76.2,18.1 -76.4,17.9 -77.7,17.9', '-67.2,18.5 -65.7,18.4 -65.8,18 -67.2,18'];

W.fogVoyage = (host, api, o) => {
  const st = api.st, legs = o.legs.map(i => LEGS[i]);
  st.n = clamp(st.n | 0, 0, legs.length); st.hint = st.hint | 0;
  const X = lon => R2(5 + (lon + 92) * 4.1), Y = lat => R2(30 + (58 - lat) * 4.1);
  const svg = stage(420, 250, L('A chart of the Atlantic Ocean covered in fog, with lines of longitude every 15 degrees', 'Et søkort over Atlanterhavet dækket af tåge, med længdegrader for hver 15 grader'));
  const say = h('p', { class: 'say', 'aria-live': 'polite' });
  const prompt = h('p', { class: 'readout' });
  const deg = h('input', { class: 'num', id: 'fog-deg-' + o.legs[0], inputmode: 'decimal', autocomplete: 'off', 'aria-label': L('Degrees', 'Grader') });
  let side = null;
  const sideSeg = h('div', { class: 'seg', role: 'group', 'aria-label': L('East or west of Greenwich', 'Øst eller vest for Greenwich') },
    [['W', L('West', 'Vest')], ['E', L('East', 'Øst')]].map(([v, label]) => h('button', { type: 'button', 'data-side': v, text: label, 'aria-pressed': 'false', onclick: () => { side = v; [...sideSeg.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.side === v ? 'true' : 'false')); } })));
  const form = h('div', { class: 'row' });
  function draw() {
    const found = LEGS.slice(0, o.legs[0] + st.n), all = st.n === legs.length && o.legs[legs.length - 1] === LEGS.length - 1;
    const kids = [s('rect', { x: 0, y: 0, width: 420, height: 250, class: 'f-sea' })];
    for (const poly of LAND) kids.push(s('polygon', { points: poly.split(' ').map(p => { const [a, b] = p.split(',').map(Number); return X(a) + ',' + Y(b); }).join(' '), class: 'f-land' }));
    const stops = [[-1.1, 50.8]].concat(found.map(l => [-l.lon, l.lat]));
    kids.push(s('polyline', { points: stops.map(p => X(p[0]) + ',' + Y(p[1])).join(' '), class: 'f-none s-gold w2 dash' }));
    if (!all) for (let l = -92; l < 8; l += 5) {
      const clear = l >= -7 || found.some(f => l + 5 > -f.lon - 8 && l < -f.lon + 8);
      if (!clear) kids.push(s('rect', { x: X(l), y: 24, width: 21, height: 226, class: 'fog', style: `opacity:${.9 + ((l * 7) % 5 + 5) % 5 * .015}` }));
    }
    for (let l = -90; l <= 0; l += 15) kids.push(line(X(l), 24, X(l), 250, l === 0 ? 's-gold w2' : 's-fg w1 o4'), l > -90 ? txt(X(l), 16, lonText(-l).replace(/ /g, ''), 'ts mid' + (l === 0 ? ' tb' : ' tsoft')) : null);
    kids.push(s('circle', { cx: X(-1.1), cy: Y(50.8), r: 4, class: 'f-gold s-ink w1' }), txt(X(-1.1) - 8, Y(50.8) - 6, 'Portsmouth', 'ts tb end halo'));
    if (all) kids.push(txt(X(-77) + 2, Y(18) + 20, 'Jamaica', 'ts tb mid halo'));
    const here = stops[stops.length - 1];
    kids.push(s('g', { transform: `translate(${X(here[0])} ${Y(here[1])})` }, s('path', { d: 'M-10 1 L10 1 L6 7 L-6 7Z', class: 'f-wood s-ink w1' }), line(0, 1, 0, -13, 's-ink w15'), s('path', { d: 'M1 -13 L9 -1 L1 -1Z', class: 'f-paper s-ink w1' })));
    swap(svg, ...kids);
    const leg = legs[st.n];
    form.hidden = !leg;
    swap(prompt, ...(leg ? [h('b', { text: L(leg.when, leg.when.replace('Week', 'Uge')) + '. ' }), L('Fog all around. At the moment the Sun is highest over the ship, the Greenwich clock reads ', 'Tåge overalt. I det øjeblik Solen står højest over skibet, viser Greenwich-uret '), h('b', { text: `${leg.h}:${String(leg.m).padStart(2, '0')}` }), '.']
      : [all ? L('Land ahead: Jamaica, exactly where the clock said it would be.', 'Land forude: Jamaica, præcis dér, hvor uret sagde, at øen ville ligge.') : L('Found twice. The fog has lifted wherever you fixed your position.', 'Fundet to gange. Tågen er lettet de steder, hvor du har bestemt skibets position.')]));
  }
  function check() {
    const leg = legs[st.n]; if (!leg) return;
    const v = parseNum(deg.value);
    if (Number.isNaN(v)) { say.className = 'say try'; say.textContent = L('Type the number of degrees.', 'Skriv antallet af grader.'); return; }
    if (!side) { say.className = 'say try'; say.textContent = L('Choose west or east of Greenwich.', 'Vælg vest eller øst for Greenwich.'); return; }
    const hours = leg.h - 12;
    if (Math.abs(v - leg.lon) < 0.26 && side === 'W') {
      st.n++; st.hint = 0; api.save(); deg.value = '';
      say.className = 'say good'; say.textContent = L(`${leg.lon}° west. The fog lifts and there is the ship.`, `${leg.lon}° vest. Tågen letter, og dér er skibet.`);
      draw(); if (st.n === legs.length) api.done();
      return;
    }
    say.className = 'say try';
    say.textContent = side === 'E' && Math.abs(v - leg.lon) < 0.26 ? L('Right number, wrong side. At your noon the Greenwich clock is already past twelve, so the Sun reached Greenwich first. You are to the west.', 'Rigtigt tal, forkert side. Når det er middag hos dig, viser Greenwich-uret allerede mere end tolv, så Solen nåede Greenwich først. Du er vest for Greenwich.')
      : v === hours ? L('That is the number of hours since Greenwich noon. Each hour is worth 15°.', 'Det er antallet af timer siden middag i Greenwich. Hver time svarer til 15°.')
      : (leg.m && v === hours * 15) ? L('That covers the hours. Now add the minutes: every 4 minutes is 1 more degree.', 'Det dækker timerne. Læg nu minutterne til: Hvert 4. minut er 1 grad mere.')
      : L('Not yet. Count the hours since noon at Greenwich and multiply by 15.', 'Ikke endnu. Tæl timerne siden middag i Greenwich, og gang med 15.') + (leg.m ? L(' Then add 1° for every 4 minutes.', ' Læg så 1° til for hvert 4. minut.') : '');
  }
  deg.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  put(form, deg, h('span', { class: 'unit', text: L('degrees', 'grader') }), sideSeg, h('button', { type: 'button', class: 'btn q small', 'data-act': 'mark', text: L('Mark the chart', 'Sæt et mærke på kortet'), onclick: check }),
    h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'fog-nudge', text: L('Need a nudge?', 'Brug for en ledetråd?'), onclick: () => {
      const leg = legs[st.n]; if (!leg) return;
      const hrs = leg.h - 12, now = `${leg.h}:${String(leg.m).padStart(2, '0')}`;
      const hints = [L(`Greenwich had its noon at 12:00. How long ago was that, if the clock now reads ${now}?`, `Greenwich havde middag klokken 12:00. Hvor længe siden er det, når uret nu viser ${now}?`),
        L(`${hrs} ${hrs === 1 ? 'hour' : 'hours'}${leg.m ? ' and ' + leg.m + ' minutes' : ''}. The Earth turns 15° every hour${leg.m ? ', and 1° every 4 minutes' : ''}.`, `${hrs} ${hrs === 1 ? 'time' : 'timer'}${leg.m ? ' og ' + leg.m + ' minutter' : ''}. Jorden drejer 15° hver time${leg.m ? ' og 1° for hvert 4. minut' : ''}.`),
        L(`${hrs} × 15 = ${hrs * 15}${leg.m ? `, plus ${leg.m} ÷ 4 = ${leg.m / 4}` : ''}. The Sun reached Greenwich first, so the ship is to the west.`, `${hrs} · 15 = ${hrs * 15}${leg.m ? `, plus ${leg.m} : 4 = ${leg.m / 4}` : ''}. Solen nåede Greenwich først, så skibet er mod vest.`)];
      say.className = 'say'; say.textContent = hints[Math.min(st.hint, 2)]; st.hint++; api.save();
    } }));
  put(host, svg, prompt, form, say);
  draw();
  say.textContent = st.n === legs.length ? L('This part of the voyage is done.', 'Denne del af rejsen er klaret.') : L('Work out the ship’s longitude and mark it on the chart.', 'Regn skibets længdegrad ud, og sæt et mærke på kortet.');
};
