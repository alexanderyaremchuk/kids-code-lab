/* Runner: draws one step of one secret, block by block. A block that needs an answer holds back the blocks after it. */
function parseNum(str) {
  const t = String(str).trim().replace(/[\s  ]/g, '').replace(/^[^\d+\-]+/, '').replace(/[^\d]+$/, '');
  if (!/^[-+]?\d+$/.test(t)) return NaN;           // whole numbers only: this page has no decimals
  return parseInt(t, 10);
}
const words = v => (String(v).trim().match(/[^\s]+/g) || []).length;
const TRY = () => [L('Look again, slowly.', 'Kig en gang til, stille og roligt.', 'Mira otra vez, con calma.'),
  L('Not this time. What could you check?', 'Ikke denne gang. Hvad kunne du tjekke?', 'Esta vez no. ¿Qué podrías comprobar?'),
  L('Have another go. There is a hint if you want one.', 'Prøv en gang til. Der er en ledetråd, hvis du vil have en.', 'Prueba otra vez. Hay una pista si la quieres.')];
let tryIx = 0;
const GATED = { predict: 1, ask: 1, lab: 1, write: 1 };
function gateOpen(b, p) {
  if (b.t === 'predict') return p.a[b.id] != null;
  if (b.t === 'ask' || b.t === 'lab') return !!p.ok[b.id];
  if (b.t === 'write') return words(p.text[b.id] || '') >= (b.min || 6);
  return true;
}
function findBlock(q, t, id) {
  for (const st of q.steps) for (const b of st.blocks || []) if (b.t === t && b.id === id) return b;
  return null;
}

const BLOCK = {
  html: b => h('div', { class: 'prose', html: b.html }),
  fig(b) {
    const f = h('figure', { class: 'fig' }, FIG[b.name](b.o || {}));
    if (b.cap) put(f, h('figcaption', { html: b.cap }));
    return f;
  },
  note: b => h('aside', { class: 'note' }, h('b', { text: b.label }), h('div', { html: b.html })),

  predict(b, c) {
    const p = c.p;
    let pick = p.a[b.id] != null ? p.a[b.id] : null;
    const msg = h('p', { class: 'count', 'aria-live': 'polite' });
    const btns = b.opts.map(([id, label], i) => h('button', { type: 'button', class: 'opt', 'data-k': 'abcd'[i], 'data-choice': id, html: label,
      onclick: () => { if (p.a[b.id] != null) return; pick = id; msg.textContent = ''; paint(); } }));
    const lock = h('button', { type: 'button', class: 'btn q small', 'data-act': 'lock', text: L('Lock in my guess', 'Lås mit bud fast', 'Guardar mi idea'),
      onclick: () => { if (pick == null) { msg.textContent = L('Choose one first.', 'Vælg et svar først.', 'Primero elige una.'); return; } p.a[b.id] = pick; save(); paint(); c.open(); } });
    function paint() {
      const locked = p.a[b.id] != null;
      btns.forEach((bt, i) => { const on = b.opts[i][0] === pick; bt.classList.toggle('sel', on); bt.setAttribute('aria-pressed', on ? 'true' : 'false'); bt.disabled = locked; });
      lock.hidden = locked;
      if (locked) msg.textContent = L('Locked in. A guess is never marked wrong here. Now test it yourself.', 'Låst. Du får aldrig en fejl for et bud her. Nu skal du selv teste det.', 'Guardada. Aquí una idea nunca se marca como error. Ahora compruébala tú.');
    }
    paint();
    return h('div', { class: 'predict' }, h('span', { class: 'tag', text: L('Guess first', 'Dit bud først', 'Primero, tu idea') }), h('p', { class: 'qq', html: b.q }),
      h('div', { class: 'opts', role: 'group', 'aria-label': L('Your guess', 'Dit bud', 'Tu idea') }, btns), h('div', { class: 'row' }, lock), msg);
  },

  revisit(b, c) {
    const pick = c.p.a[b.id];
    const pb = findBlock(c.q, 'predict', b.id);
    const opt = pb && pb.opts.find(o => o[0] === pick);
    const hitIt = [].concat(b.truth).includes(pick);
    return h('div', { class: 'revisit' }, h('span', { class: 'tag', text: L('Your guess', 'Dit bud', 'Tu idea') }),
      h('p', { class: 'you', html: opt ? L('“' + opt[1] + '”', '»' + opt[1] + '«', '«' + opt[1] + '»') : L('You skipped the guess.', 'Du sprang buddet over.', 'Te has saltado este paso.') }),
      h('p', { html: hitIt ? (b.yes || L('Your guess passed the test. Now you do not just guess it. You know it.', 'Dit bud klarede testen. Nu gætter du ikke bare. Du ved det.', 'Tu idea ha pasado la prueba. Ya no es solo una idea: ahora lo sabes.'))
        : (b.no || L('The test shows something else. Changing your mind after a test is what scientists do.', 'Testen viser noget andet. At skifte mening efter en test er præcis det, forskere gør.', 'El experimento dice otra cosa. Cambiar de idea después de un experimento es lo que se hace en ciencia.')) }));
  },

  ask(b, c) {
    const p = c.p, id = b.id;
    const fb = h('div', { 'aria-live': 'polite' });
    const nud = h('div', { class: 'nudges' });
    const tools = h('div', { class: 'row' });
    const body = h('div', { class: 'ask-body' });
    const box = h('div', { class: 'ask', 'data-ask': id }, b.tag ? h('span', { class: 'tag', text: b.tag }) : null, h('p', { class: 'qq', html: b.q }), body, fb, nud, tools);
    const solved = () => !!p.ok[id];
    const accepted = v => v === b.ans || (b.alts && b.alts.includes(v));
    const showText = () => b.show || (b.kind === 'num' ? L(`The answer is <b>${fmt(b.ans)}${b.unit ? ' ' + b.unit : ''}</b>. Type it in. Then ask someone to go through it with you.`,
      `Svaret er <b>${fmt(b.ans)}${b.unit ? ' ' + b.unit : ''}</b>. Skriv det ind. Få så en anden til at vise dig, hvordan man finder svaret.`,
      `La respuesta es <b>${fmt(b.ans)}${b.unit ? ' ' + b.unit : ''}</b>. Escríbela. Luego pide a alguien que la repase contigo.`) : '');
    function drawRight() {
      swap(fb, h('div', { class: 'fb good' }, h('b', { text: p.shown[id] ? L('There it is.', 'Sådan.', 'Ahí está.') : L('Yes!', 'Ja!', '¡Sí!') }), b.right ? h('div', { html: b.right }) : null));
    }
    function drawNudges() {
      swap(nud, );
      (b.hints || []).slice(0, p.h[id] | 0).forEach((t, i) => put(nud, h('div', { class: 'nudge' }, h('b', { text: L('Hint ', 'Ledetråd ', 'Pista ') + (i + 1) }), h('span', { html: t }))));
      if (p.shown[id] && showText()) put(nud, h('div', { class: 'nudge' }, h('b', { text: L('How to do it', 'Sådan gør man', 'Cómo se hace') }), h('span', { html: showText() })));
    }
    function drawTools() {
      swap(tools, );
      if (solved()) return;
      const used = p.h[id] | 0, n = (b.hints || []).length;
      if (used < n) put(tools, h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'nudge', text: used ? L(`Another hint (${used + 1} of ${n})`, `En ledetråd mere (${used + 1} af ${n})`, `Otra pista (${used + 1} de ${n})`) : L('Need a hint?', 'Brug for en ledetråd?', '¿Quieres una pista?'),
        onclick: () => { p.h[id] = used + 1; save(); drawNudges(); drawTools(); } }));
      else if (!p.shown[id] && showText() && (p.tries[id] | 0) >= 2) put(tools, h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'show', text: L('Show me how', 'Vis mig hvordan', 'Enséñame cómo'),
        onclick: () => { p.shown[id] = true; save(); drawNudges(); drawTools(); } }));
    }
    function miss(text) {
      p.tries[id] = (p.tries[id] | 0) + 1; save();
      swap(fb, h('div', { class: 'fb try' }, h('b', { text: L('Not yet.', 'Ikke endnu.', 'Todavía no.') }), h('div', { html: text || TRY()[tryIx++ % 3] })));
      drawTools();
    }
    function win(val) { p.ok[id] = true; p.a[id] = val; save(); lock(); drawRight(); drawTools(); c.open(); }
    let lock = () => {};

    if (b.kind === 'choice') {
      const right = [].concat(b.ans);
      const btns = b.opts.map(([oid, label, why], i) => h('button', { type: 'button', class: 'opt', 'data-k': 'abcd'[i], 'data-choice': oid, html: label,
        onclick: e => { if (solved()) return; if (right.includes(oid)) win(oid); else { e.currentTarget.classList.add('wrong'); e.currentTarget.disabled = true; miss(why); } } }));
      lock = () => btns.forEach((bt, i) => { bt.disabled = true; if (right.includes(b.opts[i][0]) && (p.a[id] === b.opts[i][0] || right.length === 1)) bt.classList.add('right'); });
      put(body, h('div', { class: 'opts', role: 'group' }, btns));
    } else if (b.kind === 'fields') {
      const ins = b.fields.map(([fid, label, ans]) => ({ fid, ans, el: h('input', { class: 'num', id: `a-${c.q.id}-${id}-${fid}`, inputmode: 'numeric', autocomplete: 'off', 'aria-label': label }), label }));
      const check = h('button', { type: 'button', class: 'btn q small', 'data-act': 'check', text: L('Check', 'Tjek', 'Comprobar'), onclick: () => {
        let good = 0, empty = 0;
        for (const f of ins) { const v = parseNum(f.el.value); if (Number.isNaN(v)) empty++; else if (v === f.ans) good++; }
        if (empty) { swap(fb, h('div', { class: 'fb info', text: L('Fill in every box with a number.', 'Skriv et tal i hvert felt.', 'Escribe un número en cada casilla.') })); return; }
        if (good === ins.length) win(ins.map(f => f.ans));
        else miss(L(`${good} of ${ins.length} right. Add the others up again.`, `${good} af ${ins.length} rigtige. Læg de andre sammen en gang til.`, `Aciertos: ${good} de ${ins.length}. Vuelve a sumar lo que falta.`));
      } });
      lock = () => { ins.forEach(f => { f.el.value = f.ans; f.el.readOnly = true; }); check.hidden = true; };
      put(body, h('div', { class: 'fields' }, ins.map(f => h('label', null, f.label, f.el))), h('div', { class: 'row' }, check));
      for (const f of ins) f.el.addEventListener('keydown', e => { if (e.key === 'Enter') check.click(); });
    } else {
      const input = h('input', { class: 'num', id: `a-${c.q.id}-${id}`, inputmode: 'numeric', autocomplete: 'off', spellcheck: 'false', 'aria-label': L('Your answer', 'Dit svar', 'Tu respuesta') });
      const check = h('button', { type: 'button', class: 'btn q small', 'data-act': 'check', text: L('Check', 'Tjek', 'Comprobar'), onclick: () => {
        if (solved()) return;
        const v = parseNum(input.value);
        if (Number.isNaN(v)) { swap(fb, h('div', { class: 'fb info', text: L('Type a number.', 'Skriv et tal.', 'Escribe un número.') })); return; }
        if (accepted(v)) win(v); else miss(b.wrong && b.wrong(v));
      } });
      input.addEventListener('keydown', e => { if (e.key === 'Enter') check.click(); });
      lock = () => { input.value = fmt(p.a[id]); input.readOnly = true; check.hidden = true; };
      put(body, h('div', { class: 'ask-row' }, input, b.unit ? h('span', { class: 'unit', html: b.unit }) : null, check));
    }
    drawNudges(); drawTools();
    if (solved()) { lock(); drawRight(); }
    return box;
  },

  lab(b, c) {
    const p = c.p;
    const st = asObj(p.lab[b.id]); p.lab[b.id] = st;
    const goal = h('p', { class: 'goal' + (p.ok[b.id] ? ' done' : ''), html: b.goal });
    const host = h('div', { class: 'controls' });
    const api = { st, q: c.q, p, save: () => save(), isDone: () => !!p.ok[b.id],
      done: () => { if (p.ok[b.id]) return; p.ok[b.id] = true; save(); goal.classList.add('done'); c.open(); } };
    W[b.w](host, api, b.o);
    return h('div', { class: 'lab', 'data-lab': b.id }, h('div', { class: 'lab-head' }, h('span', { class: 'tag', text: b.o.tag || L('Try it', 'Prøv selv', 'Prueba tú') }), goal), host);
  },

  write(b, c) {
    const p = c.p, min = b.min || 6;
    const ta = h('textarea', { id: `w-${c.q.id}-${b.id}`, rows: 4, maxlength: 1200, placeholder: b.ph || L('Write here, in your own words.', 'Skriv her med dine egne ord.', 'Escribe aquí con tus palabras.'), 'aria-label': L('Your sentence', 'Din sætning', 'Tu frase') });
    ta.value = typeof p.text[b.id] === 'string' ? p.text[b.id] : '';
    const count = h('span', { class: 'count', 'aria-live': 'polite' });
    /* A helper word may list extra stems after a bar ('dance|dancing'): the chip shows the first and lights on any of them. */
    const chips = (b.words || []).map(w => h('span', { class: 'chip', text: w.split('|')[0] }));
    let opened = gateOpen(b, p);
    function upd() {
      const n = words(ta.value), low = ta.value.toLowerCase();
      count.textContent = L(n + (n === 1 ? ' word' : ' words') + (n < min ? ` · write at least ${min}` : ''), n + ' ord' + (n < min ? ` · skriv mindst ${min}` : ''), n + (n === 1 ? ' palabra' : ' palabras') + (n < min ? ` · escribe al menos ${min}` : ''));
      (b.words || []).forEach((w, i) => chips[i].classList.toggle('on', new RegExp('(^|[^a-zæøåáéíóúüñ])(' + w.toLowerCase() + ')').test(low)));
      if (!opened && n >= min) { opened = true; c.open(); }
    }
    ta.addEventListener('input', () => { p.text[b.id] = ta.value; save(); upd(); });
    const starters = (b.starters || []).map(sx => h('button', { type: 'button', text: sx, onclick: () => {
      ta.value = (ta.value && !/\s$/.test(ta.value) ? ta.value + ' ' : ta.value) + sx.replace(/\s*…$/, '') + ' ';
      p.text[b.id] = ta.value; save(); upd(); ta.focus();
    } }));
    upd();
    return h('div', { class: 'write' }, h('span', { class: 'tag', text: b.tag || L('In your own words', 'Med dine egne ord', 'Con tus palabras') }), h('p', { class: 'qq', html: b.q }),
      starters.length ? h('div', { class: 'starters', role: 'group', 'aria-label': L('Ways to start', 'Måder at begynde på', 'Maneras de empezar') }, starters) : null, ta,
      chips.length ? h('div', { class: 'wordchips' }, L('Words that help:', 'Hjælpeord:', 'Palabras que ayudan:'), chips) : null, count);
  }
};

/* Draws a list of blocks into host. Calls ready() once every gate in the list is open. */
function drawBlocks(blocks, q, p, host, ready) {
  let i = 0, waitingOn = -1;
  function pump(scroll) {
    let first = null;
    waitingOn = -1;
    while (i < blocks.length) {
      const ix = i++, b = blocks[ix];
      const el = BLOCK[b.t](b, { q, p, open: () => { if (waitingOn === ix) pump(true); } });
      put(host, el);
      if (!first) first = el;
      if (GATED[b.t] && !gateOpen(b, p)) { waitingOn = ix; break; }
    }
    if (waitingOn < 0) ready();
    if (scroll && first) first.scrollIntoView({ behavior: noMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }
  pump(false);
  return () => waitingOn;
}

function needExplorer() {
  return h('div', { class: 'page' }, h('h1', { text: L('Who is on the trail?', 'Hvem er på tur?', '¿Quién va por el sendero?') }),
    h('p', { class: 'lede', text: L('First pick a codename on the trail page. Then your secrets are saved under it.', 'Gå først til stien, og vælg et kodenavn. Så bliver dine hemmeligheder gemt under det.', 'Primero elige un nombre en clave en la página del sendero. Así tus secretos se guardan con ese nombre.') }),
    h('div', { class: 'row' }, h('a', { class: 'btn', href: '#trail', text: L('Go to the trail', 'Gå til stien', 'Ir al sendero') })));
}

function viewQuest(view, q) {
  const m = me();
  if (!m) { put(view, needExplorer()); return; }
  const p = prog(q.id);
  const steps = q.steps.concat([{ id: 'secret', rail: L('Secret', 'Hemmelighed', 'Secreto'), secret: true,
    title: p.done ? L('This secret is in your notebook', 'Hemmeligheden står i din notesbog', 'Este secreto ya está en tu cuaderno') : L('You found the secret', 'Du har fundet hemmeligheden', 'Has encontrado el secreto') }]);
  const last = steps.length - 1;
  p.max = clamp(p.max, 0, last); p.s = clamp(p.s, 0, p.max);
  const idx = p.s, step = steps[idx];
  const n = Q.indexOf(q) + 1;
  const goStep = k => { p.s = clamp(k, 0, last); p.max = Math.max(p.max, p.s); save(true); render(); };

  const rail = h('ol', { class: 'rail', 'aria-label': L('Steps', 'Trin', 'Pasos') }, steps.map((st, k) => h('li', null,
    h('button', { type: 'button', class: k === idx ? 'cur' : (k < p.max || (k === p.max && p.done) ? 'done' : ''), disabled: k > p.max, 'aria-current': k === idx ? 'step' : null,
      onclick: () => { if (k !== idx) goStep(k); } }, h('span', { text: st.rail })))));
  const body = h('section', { class: 'step', 'aria-labelledby': 'step-title' }, h('h2', { id: 'step-title', text: step.title }));
  const why = h('p', { class: 'why', 'aria-live': 'polite' });
  let ready = false;
  const next = idx < last ? h('button', { type: 'button', class: 'btn q', 'data-act': 'next', 'aria-disabled': 'true', text: idx === last - 1 ? L('To the secret', 'Til hemmeligheden', 'Al secreto') : L('Continue', 'Videre', 'Continuar'),
    onclick: () => { if (ready) goStep(idx + 1); else { why.textContent = L('Finish the part above first.', 'Gør først det færdigt, der står ovenfor.', 'Primero termina la parte de arriba.'); const w = body.lastElementChild; if (w) w.scrollIntoView({ behavior: noMotion() ? 'auto' : 'smooth', block: 'center' }); } } }) : null;
  const nav = h('nav', { class: 'stepnav', 'aria-label': L('Step', 'Trin', 'Paso') },
    idx > 0 ? h('button', { type: 'button', class: 'btn ghost', 'data-act': 'back', text: L('Back', 'Tilbage', 'Atrás'), onclick: () => goStep(idx - 1) }) : h('span'), next, why);

  put(view, h('article', { class: `quest qc q-${q.id}` },
    h('a', { class: 'back', href: '#trail', text: L('← Back to the trail', '← Tilbage til stien', '← Volver al sendero') }),
    h('header', { class: 'qhead' },
      h('p', { class: 'eyebrow', text: L(`Secret ${n} of 7`, `Hemmelighed ${n} af 7`, `Secreto ${n} de 7`) }),
      h('div', { class: 'qtitle' }, medal(q.id, p.done), h('h1', null, h('span', { text: q.title }))),
      h('p', { class: 'meta' }, [q.season].concat(q.skills).map(t => h('span', { class: 'chip', text: t })))),
    rail, body, nav));

  const setReady = () => { ready = true; if (next) next.setAttribute('aria-disabled', 'false'); why.textContent = ''; };
  if (step.secret) secretPage(q, p, body);
  else drawBlocks(step.blocks, q, p, body, setReady);
}

/* The same word in all three languages, whatever language the page is in. */
const threeWords = q => h('div', { class: 'w3' }, [['English', 'en'], ['dansk', 'da'], ['español', 'es']].map(([name, code], i) => h('span', { class: 'w3i', lang: code }, h('b', { text: q.word[i] }), h('small', { text: name }))));

function secretPage(q, p, host) {
  const away = h('input', { type: 'checkbox', id: `away-${q.id}` }); away.checked = !!p.x.away;
  away.addEventListener('change', () => { p.x.away = away.checked; save(); });
  put(host,
    h('div', { class: 'idea' }, h('p', { class: 'eyebrow', text: L('The secret', 'Hemmeligheden', 'El secreto') }), h('h3', { text: q.idea.t }), h('p', { html: q.idea.d })),
    h('div', { class: 'duo' },
      h('div', { class: 'mini' }, h('p', { class: 'eyebrow', text: L('Away from the screen', 'Væk fra skærmen', 'Lejos de la pantalla') }), h('h3', { text: q.away.t }), h('p', { html: q.away.d }),
        h('label', { class: 'check', for: `away-${q.id}` }, away, L('I tried it', 'Jeg har prøvet det', 'Ya lo probé'))),
      h('div', { class: 'mini' }, h('p', { class: 'eyebrow', text: L('At dinner', 'Ved middagsbordet', 'En la cena') }), h('h3', { text: L('Talk about it', 'Snak om det', 'Para conversar') }), h('p', { html: q.table })),
      h('div', { class: 'mini words3' }, h('p', { class: 'eyebrow', text: L('One word, three languages', 'Ét ord, tre sprog', 'Una palabra, tres idiomas') }), threeWords(q))));
  if (q.stretch) {
    const inner = h('div', { class: 'inner' });
    const label = L('Extra: ', 'Ekstra: ', 'Extra: ') + q.stretch.t;
    const d = h('details', { class: 'stretch' }, h('summary', { text: (p.x.stretch ? '✓ ' : '') + label }), inner);
    d.open = !!p.x.stretchOpen;
    d.addEventListener('toggle', () => { p.x.stretchOpen = d.open; save(); });
    drawBlocks(q.stretch.blocks, q, p, inner, () => { if (!p.x.stretch) { p.x.stretch = true; save(); $('summary', d).textContent = '✓ ' + label; } });
    put(host, d);
  }
  const row = h('div', { class: 'row' });
  if (!p.done) {
    put(row, h('button', { type: 'button', class: 'btn q', 'data-act': 'keep', text: L('Put it in my notebook', 'Gem den i min notesbog', 'Guardarlo en mi cuaderno'),
      onclick: () => { p.done = true; p.doneAt = today(); save(true); justFound = q.id; go('trail'); } }));
  } else {
    const again = h('div', { class: 'confirm' });
    const ask = () => swap(again, h('button', { type: 'button', class: 'btn ghost small', text: L('Do this one again from the start', 'Tag den her forfra', 'Hacerlo otra vez desde el principio'), onclick: () => {
      swap(again, h('span', { text: L('This clears your answers and your writing for this secret.', 'Det sletter dine svar og din tekst til den her hemmelighed.', 'Esto borra tus respuestas y tu texto de este secreto.') }),
        h('button', { type: 'button', class: 'btn danger small', text: L('Yes, start again', 'Ja, forfra', 'Sí, empezar de nuevo'), onclick: () => { me().q[q.id] = blankProg(); save(true); render(); } }),
        h('button', { type: 'button', class: 'btn ghost small', text: L('Keep it', 'Behold den', 'Dejarlo así'), onclick: ask }));
    } }));
    ask();
    put(row, h('a', { class: 'btn q', href: '#trail', text: L('Back to the trail', 'Tilbage til stien', 'Volver al sendero') }), again);
  }
  put(host, row);
}
