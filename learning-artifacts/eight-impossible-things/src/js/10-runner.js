/* Quest runner: draws one step of one thing, block by block. A block that needs an answer holds back the blocks after it. */
function parseNum(str, big) {
  let t = String(str).trim().replace(/[\s  ]/g, '').replace(/^[^\d+\-.,]+/, '').replace(/[^\d.,]+$/, '');
  if (!t) return NaN;
  if (big) t = t.replace(/[.,'’]/g, '');       // 40,000 or 40.000 or 40 000 all mean forty thousand
  else t = t.replace(',', '.');                    // 7,2 and 7.2 are the same number
  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(t)) return NaN;
  return parseFloat(t);
}
const letters = v => String(v).toUpperCase().replace(/[^A-Z]/g, '');
const words = v => (String(v).trim().match(/[^\s]+/g) || []).length;
const TRY = () => [L('Look again, slowly.', 'Kig en gang til, stille og roligt.'), L('Not this time. What could you check?', 'Ikke denne gang. Hvad kunne du tjekke?'), L('Have another go. A nudge is there if you want one.', 'Prøv en gang til. Der er en ledetråd, hvis du vil have en.')];
let tryIx = 0;
const GATED = { predict: 1, ask: 1, lab: 1, write: 1 };
function gateOpen(b, p) {
  if (b.t === 'predict') return p.a[b.id] != null;
  if (b.t === 'ask' || b.t === 'lab') return !!p.ok[b.id];
  if (b.t === 'write') return words(p.text[b.id] || '') >= (b.min || 8);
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
    const lock = h('button', { type: 'button', class: 'btn q small', 'data-act': 'lock', text: L('Lock in my prediction', 'Lås mit bud fast'),
      onclick: () => { if (pick == null) { msg.textContent = L('Choose one first.', 'Vælg et svar først.'); return; } p.a[b.id] = pick; save(); paint(); c.open(); } });
    function paint() {
      const locked = p.a[b.id] != null;
      btns.forEach((bt, i) => { const on = b.opts[i][0] === pick; bt.classList.toggle('sel', on); bt.setAttribute('aria-pressed', on ? 'true' : 'false'); bt.disabled = locked; });
      lock.hidden = locked;
      if (locked) msg.textContent = L('Locked in. A prediction is never marked wrong here. You are about to test it yourself.', 'Låst. Her bliver et bud aldrig markeret som forkert. Nu skal du selv teste det.');
    }
    paint();
    return h('div', { class: 'predict' }, h('span', { class: 'tag', text: L('Predict first', 'Dit bud først') }), h('p', { class: 'qq', html: b.q }),
      h('div', { class: 'opts', role: 'group', 'aria-label': L('Your prediction', 'Dit bud') }, btns), h('div', { class: 'row' }, lock), msg);
  },

  revisit(b, c) {
    const pick = c.p.a[b.id];
    const pb = findBlock(c.q, 'predict', b.id);
    const opt = pb && pb.opts.find(o => o[0] === pick);
    const hitIt = [].concat(b.truth).includes(pick);
    return h('div', { class: 'revisit' }, h('span', { class: 'tag', text: L('Your prediction', 'Dit bud') }),
      h('p', { class: 'you', html: opt ? L('“' + opt[1] + '”', '»' + opt[1] + '«') : L('You skipped the prediction.', 'Du sprang buddet over.') }),
      h('p', { html: hitIt ? (b.yes || L('The evidence agrees with you. A prediction that survives a test is worth more than a lucky guess.', 'Beviserne giver dig ret. Et bud, der klarer en test, er mere værd end et heldigt gæt.'))
        : (b.no || L('The evidence points another way. Changing your mind when the evidence changes is what scientists do.', 'Beviserne peger en anden vej. At skifte mening, når beviserne siger noget andet, er præcis det, forskere gør.')) }));
  },

  ask(b, c) {
    const p = c.p, id = b.id;
    const fb = h('div', { 'aria-live': 'polite' });
    const nud = h('div', { class: 'nudges' });
    const tools = h('div', { class: 'row' });
    const body = h('div', { class: 'ask-body' });
    const box = h('div', { class: 'ask', 'data-ask': id }, b.tag ? h('span', { class: 'tag', text: b.tag }) : null, h('p', { class: 'qq', html: b.q }), body, fb, nud, tools);
    const solved = () => !!p.ok[id];
    const accepted = v => (b.alts && b.alts.includes(v)) || (b.range ? (v >= b.range[0] && v <= b.range[1]) : Math.abs(v - b.ans) <= (b.tol || 0) + 1e-9);
    const showText = () => b.show || (b.kind === 'num' ? L(`The answer is <b>${fmt(b.ans)}${b.unit ? ' ' + b.unit : ''}</b>. Type it in, then ask someone to talk it through with you.`, `Svaret er <b>${fmt(b.ans)}${b.unit ? ' ' + b.unit : ''}</b>. Skriv det ind, og bed så nogen om at gennemgå det sammen med dig.`)
      : b.kind === 'word' ? L('The answer is ', 'Svaret er ') + `<b>${[].concat(b.ans)[0]}</b>.` : '');
    function drawRight() {
      swap(fb, h('div', { class: 'fb good' }, h('b', { text: p.shown[id] ? L('There it is.', 'Sådan.') : L('Yes.', 'Ja.') }), b.right ? h('div', { html: b.right }) : null));
    }
    function drawNudges() {
      swap(nud, );
      (b.hints || []).slice(0, p.h[id] | 0).forEach((t, i) => put(nud, h('div', { class: 'nudge' }, h('b', { text: L('Nudge ', 'Ledetråd ') + (i + 1) }), h('span', { html: t }))));
      if (p.shown[id] && showText()) put(nud, h('div', { class: 'nudge' }, h('b', { text: L('How to do it', 'Sådan gør man') }), h('span', { html: showText() })));
    }
    function drawTools() {
      swap(tools, );
      if (solved()) return;
      const used = p.h[id] | 0, n = (b.hints || []).length;
      if (used < n) put(tools, h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'nudge', text: used ? L(`Another nudge (${used + 1} of ${n})`, `En ledetråd mere (${used + 1} af ${n})`) : L('Need a nudge?', 'Brug for en ledetråd?'),
        onclick: () => { p.h[id] = used + 1; save(); drawNudges(); drawTools(); } }));
      else if (!p.shown[id] && showText() && (p.tries[id] | 0) >= 2) put(tools, h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'show', text: L('Show me how', 'Vis mig hvordan'),
        onclick: () => { p.shown[id] = true; save(); drawNudges(); drawTools(); } }));
    }
    function miss(text) {
      p.tries[id] = (p.tries[id] | 0) + 1; save();
      swap(fb, h('div', { class: 'fb try' }, h('b', { text: L('Not yet.', 'Ikke endnu.') }), h('div', { html: text || TRY()[tryIx++ % 3] })));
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
      const check = h('button', { type: 'button', class: 'btn q small', 'data-act': 'check', text: L('Check', 'Tjek'), onclick: () => {
        let good = 0, empty = 0;
        for (const f of ins) { const v = parseNum(f.el.value); if (Number.isNaN(v)) empty++; else if (v === f.ans) good++; }
        if (empty) { swap(fb, h('div', { class: 'fb info', text: L('Fill in every box with a number.', 'Skriv et tal i hvert felt.') })); return; }
        if (good === ins.length) win(ins.map(f => f.ans)); else miss(b.wrong ? b.wrong(good) : L(`${good} of ${ins.length} are right. Count the others again.`, `${good} af ${ins.length} rigtige. Tæl de andre en gang til.`));
      } });
      lock = () => { ins.forEach(f => { f.el.value = f.ans; f.el.readOnly = true; }); check.hidden = true; };
      put(body, h('div', { class: 'fields' }, ins.map(f => h('label', null, f.label, f.el))), h('div', { class: 'row' }, check));
      for (const f of ins) f.el.addEventListener('keydown', e => { if (e.key === 'Enter') check.click(); });
    } else {
      const isWord = b.kind === 'word';
      const input = h('input', { class: 'num' + (isWord ? ' word' : ''), id: `a-${c.q.id}-${id}`, inputmode: isWord ? 'text' : 'decimal', autocomplete: 'off', autocapitalize: isWord ? 'characters' : 'off',
        spellcheck: 'false', 'aria-label': L('Your answer', 'Dit svar') });
      const check = h('button', { type: 'button', class: 'btn q small', 'data-act': 'check', text: L('Check', 'Tjek'), onclick: () => {
        if (solved()) return;
        if (isWord) {
          const v = letters(input.value);
          if (!v) { swap(fb, h('div', { class: 'fb info', text: L('Type your answer first.', 'Skriv dit svar først.') })); return; }
          if ([].concat(b.ans).map(letters).includes(v)) win(v); else miss(b.wrong && b.wrong(v));
        } else {
          const big = b.big != null ? b.big : (Number.isInteger(b.ans) && Math.abs(b.ans) >= 1000);
          const v = parseNum(input.value, big);
          if (Number.isNaN(v)) { swap(fb, h('div', { class: 'fb info', text: L('Type a number.', 'Skriv et tal.') })); return; }
          if (accepted(v)) win(v); else miss(b.wrong && b.wrong(v));
        }
      } });
      input.addEventListener('keydown', e => { if (e.key === 'Enter') check.click(); });
      lock = () => { input.value = isWord ? ([].concat(b.ans).find(x => letters(x) === p.a[id]) || p.a[id]) : fmt(p.a[id]); input.readOnly = true; check.hidden = true; };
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
    return h('div', { class: 'lab', 'data-lab': b.id }, h('div', { class: 'lab-head' }, h('span', { class: 'tag', text: b.o.tag || L('Lab', 'Forsøg') }), goal), host);
  },

  write(b, c) {
    const p = c.p, min = b.min || 8;
    const ta = h('textarea', { id: `w-${c.q.id}-${b.id}`, rows: 5, maxlength: 1500, placeholder: b.ph || L('Write it here, in your own words.', 'Skriv her med dine egne ord.'), 'aria-label': L('Your explanation', 'Din forklaring') });
    ta.value = typeof p.text[b.id] === 'string' ? p.text[b.id] : '';
    const count = h('span', { class: 'count', 'aria-live': 'polite' });
    const chips = (b.words || []).map(w => h('span', { class: 'chip', text: w.split('|')[0] }));
    let opened = gateOpen(b, p);
    function upd() {
      const n = words(ta.value), low = ta.value.toLowerCase();
      count.textContent = L(n + (n === 1 ? ' word' : ' words') + (n < min ? ` · keep going to ${min} or more` : ''), n + ' ord' + (n < min ? ` · skriv videre til mindst ${min}` : ''));
      (b.words || []).forEach((w, i) => chips[i].classList.toggle('on', new RegExp('(^|[^a-zæøå])(' + w.toLowerCase() + ')').test(low)));
      if (!opened && n >= min) { opened = true; c.open(); }
    }
    ta.addEventListener('input', () => { p.text[b.id] = ta.value; save(); upd(); });
    const starters = (b.starters || []).map(sx => h('button', { type: 'button', text: sx, onclick: () => {
      ta.value = (ta.value && !/\s$/.test(ta.value) ? ta.value + ' ' : ta.value) + sx.replace(/…$/, '') + ' ';
      p.text[b.id] = ta.value; save(); upd(); ta.focus();
    } }));
    upd();
    return h('div', { class: 'write' }, h('span', { class: 'tag', text: b.tag || L('In your own words', 'Med dine egne ord') }), h('p', { class: 'qq', html: b.q }),
      starters.length ? h('div', { class: 'starters', role: 'group', 'aria-label': L('Sentence starters', 'Begyndelser på sætninger') }, starters) : null, ta,
      chips.length ? h('div', { class: 'wordchips' }, L('Words that help:', 'Ord, der hjælper:'), chips) : null, count);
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
  return h('div', { class: 'page' }, h('h1', { text: L('Who is exploring?', 'Hvem er på opdagelse?') }),
    h('p', { class: 'lede', text: L('Choose an explorer on the sky page first, so your stars and your writing are saved under your name.', 'Vælg først en opdager på himmelsiden, så dine stjerner og det, du skriver, bliver gemt under dit navn.') }),
    h('div', { class: 'row' }, h('a', { class: 'btn', href: '#sky', text: L('Go to the sky', 'Gå til himlen') })));
}

function viewQuest(view, q) {
  const m = me();
  if (!m) { put(view, needExplorer()); return; }
  const p = prog(q.id);
  const steps = q.steps.concat([{ id: 'star', rail: L('Star', 'Stjerne'), title: p.done ? L('This star is lit', 'Stjernen er tændt') : L('Light the star', 'Tænd stjernen'), star: true }]);
  const last = steps.length - 1;
  p.max = clamp(p.max, 0, last); p.s = clamp(p.s, 0, p.max);
  const idx = p.s, step = steps[idx];
  const n = Q.indexOf(q) + 1;
  const goStep = k => { p.s = clamp(k, 0, last); p.max = Math.max(p.max, p.s); save(true); render(); };

  const rail = h('ol', { class: 'rail', 'aria-label': L('Steps', 'Trin') }, steps.map((st, k) => h('li', null,
    h('button', { type: 'button', class: k === idx ? 'cur' : (k < p.max || (k === p.max && p.done) ? 'done' : ''), disabled: k > p.max, 'aria-current': k === idx ? 'step' : null,
      onclick: () => { if (k !== idx) goStep(k); } }, h('span', { text: st.rail })))));
  const body = h('section', { class: 'step', 'aria-labelledby': 'step-title' }, h('h2', { id: 'step-title', text: step.title }));
  const why = h('p', { class: 'why', 'aria-live': 'polite' });
  let ready = false;
  const next = idx < last ? h('button', { type: 'button', class: 'btn q', 'data-act': 'next', 'aria-disabled': 'true', text: idx === last - 1 ? L('To the star', 'Til stjernen') : L('Continue', 'Videre'),
    onclick: () => { if (ready) goStep(idx + 1); else { why.textContent = L('Finish the part above first.', 'Gør delen ovenfor færdig først.'); const w = body.lastElementChild; if (w) w.scrollIntoView({ behavior: noMotion() ? 'auto' : 'smooth', block: 'center' }); } } }) : null;
  const nav = h('nav', { class: 'stepnav', 'aria-label': L('Step', 'Trin') },
    idx > 0 ? h('button', { type: 'button', class: 'btn ghost', 'data-act': 'back', text: L('Back', 'Tilbage'), onclick: () => goStep(idx - 1) }) : h('span'), next, why);

  put(view, h('article', { class: `quest qc q-${q.id}` },
    h('a', { class: 'back', href: '#sky', text: L('← Back to the sky', '← Tilbage til himlen') }),
    h('header', { class: 'qhead' },
      h('p', { class: 'eyebrow', text: L(`Impossible thing ${n} of 8`, `Umulig ting ${n} af 8`) }), h('h1', null, h('span', { text: q.title })),
      h('p', { class: 'meta' }, [q.who, q.where, q.when].concat(q.skills).map(t => h('span', { class: 'chip', text: t })))),
    rail, body, nav));

  const setReady = () => { ready = true; if (next) next.setAttribute('aria-disabled', 'false'); why.textContent = ''; };
  if (step.star) starPage(q, p, body);
  else drawBlocks(step.blocks, q, p, body, setReady);
}

function starPage(q, p, host) {
  const away = h('input', { type: 'checkbox', id: `away-${q.id}` }); away.checked = !!p.x.away;
  away.addEventListener('change', () => { p.x.away = away.checked; save(); });
  put(host, 
    h('div', { class: 'idea' }, h('p', { class: 'eyebrow', text: L('The big idea', 'Den store idé') }), h('h3', { text: q.idea.t }), h('p', { html: q.idea.d })),
    h('div', { class: 'duo' },
      h('div', { class: 'mini' }, h('p', { class: 'eyebrow', text: L('Away from the screen', 'Væk fra skærmen') }), h('h3', { text: q.away.t }), h('p', { html: q.away.d }),
        h('label', { class: 'check', for: `away-${q.id}` }, away, L('I tried it', 'Jeg har prøvet det'))),
      h('div', { class: 'mini' }, h('p', { class: 'eyebrow', text: L('For the dinner table', 'Til middagsbordet') }), h('h3', { text: L('Talk about it', 'Snak om det') }), h('p', { html: q.table }))));
  if (q.stretch) {
    const inner = h('div', { class: 'inner' });
    const d = h('details', { class: 'stretch' }, h('summary', { text: (p.x.stretch ? '✓ ' : '') + L('Stretch: ', 'Ekstra: ') + q.stretch.t }), inner);
    d.open = !!p.x.stretchOpen;
    d.addEventListener('toggle', () => { p.x.stretchOpen = d.open; save(); });
    drawBlocks(q.stretch.blocks, q, p, inner, () => { if (!p.x.stretch) { p.x.stretch = true; save(); $('summary', d).textContent = '✓ ' + L('Stretch: ', 'Ekstra: ') + q.stretch.t; } });
    put(host, d);
  }
  const row = h('div', { class: 'row' });
  if (!p.done) {
    put(row, h('button', { type: 'button', class: 'btn q', 'data-act': 'light', text: L('Light this star', 'Tænd stjernen'),
      onclick: () => { p.done = true; p.doneAt = today(); save(true); justLit = q.id; go('sky'); } }));
  } else {
    const again = h('div', { class: 'confirm' });
    const ask = () => swap(again, h('button', { type: 'button', class: 'btn ghost small', text: L('Do this one again from the start', 'Tag den her forfra'), onclick: () => {
      swap(again, h('span', { text: L('This clears your answers for this star. Your writing is cleared too.', 'Det sletter dine svar til den her stjerne. Det, du har skrevet, bliver også slettet.') }),
        h('button', { type: 'button', class: 'btn danger small', text: L('Yes, start again', 'Ja, forfra'), onclick: () => { me().q[q.id] = blankProg(); save(true); render(); } }),
        h('button', { type: 'button', class: 'btn ghost small', text: L('Keep it', 'Behold den'), onclick: ask }));
    } }));
    ask();
    put(row, h('a', { class: 'btn q', href: '#sky', text: L('Back to the sky', 'Tilbage til himlen') }), again);
  }
  put(host, row);
}
