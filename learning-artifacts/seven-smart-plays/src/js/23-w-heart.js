/* Play 3: the heart. The child counts their own pulse for 15 seconds, at rest and after 30 jumps, and does the sums with their
   own numbers. The timer is only a helper: the number boxes always work without it. "Sample numbers" stand in for a child who
   cannot or should not jump. Nothing here judges the numbers; they are checked only for being a believable count. */
let pulseAudio = null;
function pulseBeep(n) {
  try {
    pulseAudio = pulseAudio || new (window.AudioContext || window.webkitAudioContext)();
    const t = pulseAudio.currentTime;
    for (let k = 0; k < n; k++) {
      const osc = pulseAudio.createOscillator(), g = pulseAudio.createGain(), a = t + k * .24;
      osc.frequency.value = 880; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.12, a + .01); g.gain.linearRampToValueAtTime(0, a + .16);
      osc.connect(g); g.connect(pulseAudio.destination); osc.start(a); osc.stop(a + .18);
    }
  } catch (e) {}
}

W.pulseLab = (host, api) => {
  const st = api.st;
  let alive = true, tick = 0, sound = true;
  onLeave(() => { alive = false; clearInterval(tick); });
  const ok = v => Number.isInteger(v) && v >= 8 && v <= 60;          // beats in 15 seconds that a child could really count
  const say = h('p', { class: 'say', 'aria-live': 'polite' });
  const tell = (m, c) => { say.className = 'say' + (c ? ' ' + c : ''); say.textContent = m; };
  const body = h('div', { class: 'pulse-steps' });
  const startText = () => L('Find your pulse first. Then start with step 1.', 'Find først din puls. Begynd så med trin 1.', 'Primero búscate el pulso. Luego empieza por el paso 1.');

  /* One counting card: a 15-second timer and a box for the number. */
  function countCard(key, title, text) {
    const done = ok(st[key]) && (key === 'rest' || st[key] > st.rest);
    const clock = h('b', { class: 'clock', text: '15' }), bar = h('i');
    const input = h('input', { class: 'num', id: 'pulse-' + key, inputmode: 'numeric', autocomplete: 'off' });
    const card = h('div', { class: 'pcard' + (done ? ' done' : ''), 'data-card': key }, h('h3', { text: (done ? '✓ ' : '') + title }));
    if (done) { put(card, h('p', { class: 'readout', html: L(`<b>${st[key]}</b> beats in 15 seconds`, `<b>${st[key]}</b> slag på 15 sekunder`, `<b>${st[key]}</b> latidos en 15 segundos`) })); return card; }
    const start = h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'timer', text: L('Start 15 seconds', 'Start 15 sekunder', 'Empezar 15 segundos'), onclick: () => {
      clearInterval(tick); start.disabled = true;
      if (sound) pulseBeep(1);
      const t0 = performance.now();
      tell(L('Count the beats…', 'Tæl slagene …', 'Cuenta los latidos…'));
      tick = setInterval(() => {
        if (!alive) return;
        const left = Math.max(0, 15 - (performance.now() - t0) / 1000);
        clock.textContent = String(Math.ceil(left)); bar.style.width = Math.round(100 * (15 - left) / 15) + '%';
        if (left <= 0) {
          clearInterval(tick); start.disabled = false; if (sound) pulseBeep(2);
          tell(L('Stop! Write the number you counted.', 'Stop! Skriv det tal, du nåede til.', '¡Alto! Escribe el número que has contado.'), 'good');
          try { input.focus({ preventScroll: true }); } catch (e) {}
        }
      }, 200);
    } });
    const check = () => {
      const v = parseNum(input.value);
      if (!ok(v)) { tell(L('Type how many beats you counted in 15 seconds. It is mostly between 15 and 45.', 'Skriv, hvor mange slag du talte på 15 sekunder. Det er for det meste mellem 15 og 45.', 'Escribe cuántos latidos has contado en 15 segundos. Casi siempre son entre 15 y 45.'), 'try'); return; }
      if (key === 'after' && v <= st.rest) { tell(L(`After jumping, the number is nearly always higher than at rest (${st.rest}). Jump again and count straight away. Or use the sample numbers.`, `Efter hoppene er tallet næsten altid højere end i hvile (${st.rest}). Hop igen, og tæl med det samme. Eller brug eksempeltallene.`, `Después de saltar, el número casi siempre es mayor que en reposo (${st.rest}). Salta otra vez y cuenta enseguida. O usa los números de ejemplo.`), 'try'); return; }
      st[key] = v; api.save(); draw();
      tell(key === 'rest' ? L(`${v} beats in 15 seconds. Now get moving!`, `${v} slag på 15 sekunder. Nu skal du røre dig!`, `${v} latidos en 15 segundos. ¡Ahora a moverse!`)
        : L(`${v} beats in 15 seconds. Now the sums, with your own numbers.`, `${v} slag på 15 sekunder. Nu skal der regnes med dine egne tal.`, `${v} latidos en 15 segundos. Ahora las cuentas, con tus propios números.`), 'good');
    };
    input.addEventListener('keydown', ev => { if (ev.key === 'Enter') check(); });
    put(card, h('p', { text }), h('div', { class: 'timer' }, clock, h('span', { class: 'tbar' }, bar), start),
      h('div', { class: 'ask-row' }, h('label', { for: input.id, text: L('Beats in 15 seconds', 'Slag på 15 sekunder', 'Latidos en 15 segundos') }), input,
        h('button', { type: 'button', class: 'btn q small', 'data-act': 'pulse-ok', text: L('OK', 'OK', 'Aceptar'), onclick: check })));
    return card;
  }
  function moveCard() {
    const card = h('div', { class: 'pcard' + (st.moved ? ' done' : ''), 'data-card': 'move' }, h('h3', { text: (st.moved ? '✓ ' : '') + L('2. Move', '2. Rør dig', '2. Muévete') }));
    if (st.moved) return card;
    put(card, h('p', { text: L('Do 30 jumps on the spot. Then come straight back.', 'Hop 30 gange på stedet. Kom så tilbage med det samme.', 'Da 30 saltos en el mismo lugar. Luego vuelve enseguida.') }),
      h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn q small', 'data-act': 'moved', text: L('I have jumped', 'Jeg har hoppet', 'Ya he saltado'), onclick: () => { st.moved = true; api.save(); draw(); tell(L('Count straight away!', 'Tæl med det samme!', '¡Cuenta enseguida!'), 'good'); } })));
    return card;
  }
  /* Three sums with the child's own numbers, one after another. */
  function sumsCard() {
    const R = st.rest * 4, A = st.after * 4, D = A - R;
    const sums = [
      { k: 's1', ans: R, q: L(`At rest you counted ${st.rest} beats in 15 seconds. A minute is 4 times as long. How many beats in a minute?`, `I hvile talte du ${st.rest} slag på 15 sekunder. Et minut er 4 gange så langt. Hvor mange slag på et minut?`, `En reposo has contado ${st.rest} latidos en 15 segundos. Un minuto son 4 veces 15 segundos. ¿Cuántos latidos en un minuto?`),
        hint: L(`Double ${st.rest}. Then double the answer.`, `Gang ${st.rest} med 2. Gang så svaret med 2.`, `Calcula el doble de ${st.rest}. Luego el doble del resultado.`) },
      { k: 's2', ans: A, q: L(`After jumping you counted ${st.after}. How many beats in a minute?`, `Efter hoppene talte du ${st.after}. Hvor mange slag på et minut?`, `Después de saltar has contado ${st.after}. ¿Cuántos latidos en un minuto?`),
        hint: L(`Double ${st.after}. Then double the answer.`, `Gang ${st.after} med 2. Gang så svaret med 2.`, `Calcula el doble de ${st.after}. Luego el doble del resultado.`) },
      { k: 's3', ans: D, q: L('How many more beats in a minute after jumping?', 'Hvor mange flere slag på et minut efter hoppene?', '¿Cuántos latidos más por minuto después de saltar?'), hint: `${A} − ${R}` }];
    const all = sums.every(x => st[x.k]);
    const card = h('div', { class: 'pcard' + (all ? ' done' : ''), 'data-card': 'sums' }, h('h3', { text: (all ? '✓ ' : '') + L('4. Your numbers', '4. Dine tal', '4. Tus números') }));
    for (const x of sums) {
      const input = h('input', { class: 'num', id: 'pulse-' + x.k, inputmode: 'numeric', autocomplete: 'off' });
      const fb = h('p', { class: 'count', 'aria-live': 'polite' });
      const line1 = h('div', { class: 'psum' }, h('label', { class: 'qq', for: input.id, text: x.q }));
      if (st[x.k]) { input.value = String(x.ans); input.readOnly = true; put(line1, h('div', { class: 'ask-row' }, input)); put(card, line1); continue; }
      const check = () => {
        const v = parseNum(input.value);
        if (Number.isNaN(v)) { fb.textContent = L('Type a number.', 'Skriv et tal.', 'Escribe un número.'); return; }
        if (v !== x.ans) { fb.textContent = L('Not yet. Hint: ', 'Ikke endnu. Ledetråd: ', 'Todavía no. Pista: ') + x.hint; return; }
        st[x.k] = true; api.save();
        const fin = sums.every(y => st[y.k]);
        if (fin) api.done();
        draw();
        if (fin) tell(L('Those are your own heart numbers. Look at the two bars.', 'Det er dit eget hjertes tal. Kig på de to søjler.', 'Esos son los números de tu propio corazón. Mira las dos barras.'), 'good');
      };
      input.addEventListener('keydown', ev => { if (ev.key === 'Enter') check(); });
      put(line1, h('div', { class: 'ask-row' }, input, h('button', { type: 'button', class: 'btn q small', 'data-act': 'sum-' + x.k, text: L('Check', 'Tjek', 'Comprobar'), onclick: check })), fb);
      put(card, line1);
      break;                                        // one sum at a time
    }
    if (all) {
      const bar = (label, v) => h('div', { class: 'hbar' }, h('span', { text: label }), h('i', { style: `width:${Math.round(100 * v / A)}%` }), h('b', { text: String(v) }));
      put(card, h('div', { class: 'hbars', role: 'img', 'aria-label': L(`At rest ${R} beats a minute, after jumping ${A}`, `I hvile ${R} slag i minuttet, efter hoppene ${A}`, `En reposo ${R} latidos por minuto, después de saltar ${A}`) },
        bar(L('At rest', 'I hvile', 'En reposo'), R), bar(L('After jumping', 'Efter hoppene', 'Después de saltar'), A)),
        h('p', { class: 'readout', html: L(`At rest: <b>${R}</b> beats a minute. After jumping: <b>${A}</b>. That is <b>${D}</b> more beats every minute.`, `I hvile: <b>${R}</b> slag i minuttet. Efter hoppene: <b>${A}</b>. Det er <b>${D}</b> flere slag hvert minut.`, `En reposo: <b>${R}</b> latidos por minuto. Después de saltar: <b>${A}</b>. Son <b>${D}</b> latidos más cada minuto.`) }));
    }
    return card;
  }
  function draw() {
    clearInterval(tick);
    swap(body, countCard('rest', L('1. At rest', '1. I hvile', '1. En reposo'), L('Sit still for a minute. Then count your pulse for 15 seconds.', 'Sid stille i et minut. Tæl så din puls i 15 sekunder.', 'Quédate en la silla un minuto sin moverte. Luego cuenta los latidos durante 15 segundos.')));
    if (!ok(st.rest)) return;
    put(body, moveCard());
    if (!st.moved) return;
    put(body, countCard('after', L('3. Straight after', '3. Lige bagefter', '3. Justo después'), L('Count your pulse again for 15 seconds. Do it straight away: the heart calms down quickly.', 'Tæl din puls igen i 15 sekunder. Gør det med det samme: Hjertet falder hurtigt til ro.', 'Cuenta otra vez los latidos durante 15 segundos. Hazlo enseguida: el corazón se calma pronto.')));
    if (!ok(st.after) || st.after <= st.rest) return;
    put(body, sumsCard());
  }
  const soundBtn = h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'beep', 'aria-pressed': 'true' });
  const paintSound = () => { soundBtn.textContent = sound ? L('Beep is on', 'Bippet er tændt', 'Pitido activado') : L('Beep is off', 'Bippet er slukket', 'Pitido desactivado'); soundBtn.setAttribute('aria-pressed', sound ? 'true' : 'false'); };
  soundBtn.addEventListener('click', () => { sound = !sound; paintSound(); });
  paintSound();
  const reset = () => { for (const k of ['rest', 'after', 'moved', 'sample', 's1', 's2', 's3']) delete st[k]; };
  put(host, body, say, h('div', { class: 'row' },
    h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'sample', text: L('Use sample numbers', 'Brug eksempeltal', 'Usar números de ejemplo'), onclick: () => {
      reset(); st.rest = 20; st.after = 35; st.moved = true; st.sample = true; api.save(); draw();
      tell(L('Sample numbers: 20 beats at rest and 35 after jumping. Now the sums.', 'Eksempeltal: 20 slag i hvile og 35 efter hoppene. Nu skal der regnes.', 'Números de ejemplo: 20 latidos en reposo y 35 después de saltar. Ahora las cuentas.'));
    } }),
    h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'again', text: L('Measure again', 'Mål igen', 'Medir otra vez'), onclick: () => { reset(); api.save(); draw(); tell(startText()); } }),
    soundBtn));
  draw();
  tell(st.s1 && st.s2 && st.s3 ? L('Your numbers are saved. You can measure again any day.', 'Dine tal er gemt. Du kan måle igen en anden dag.', 'Tus números están guardados. Puedes medir otra vez otro día.') : startText());
};
