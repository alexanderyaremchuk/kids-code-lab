/* Views: the sky (home), my book, grown-ups. */
const STARS = [ // x, y, label dx, label dy, label anchor
  [118, 168, -40, 6, 'end'], [142, 98, -40, 6, 'end'], [212, 62, 0, -41, 'middle'], [284, 96, 40, 6, 'start'], [304, 172, 40, 6, 'start'],
  [262, 240, 40, 6, 'start'], [212, 300, -40, 6, 'end'], [208, 384, 40, 6, 'start'], [208, 468, 40, 6, 'start']];
const NAMES_A = () => L(['Curious', 'Patient', 'Bold', 'Careful', 'Bright', 'Steady', 'Quiet', 'Daring'], ['Nysgerrig', 'Tålmodig', 'Modig', 'Omhyggelig', 'Kvik', 'Rolig', 'Stille', 'Dristig']);
const NAMES_B = () => L(['Comet', 'Quill', 'Lantern', 'Orbit', 'Cipher', 'Falcon', 'Atlas', 'Ember', 'Pixel', 'Maple', 'Otter', 'Compass'], ['Komet', 'Fjerpen', 'Lygte', 'Kode', 'Falk', 'Glød', 'Pixel', 'Ahorn', 'Odder', 'Ugle', 'Ræv', 'Stjerne']);
const pickName = () => { const a = NAMES_A(), b = NAMES_B(); return a[Math.floor(Math.random() * a.length)] + ' ' + b[Math.floor(Math.random() * b.length)]; };
/* 'The Book of Ada' in English; in Danish the name takes the possessive: 'Adas bog', or 'Jens’ bog' after s, x or z. */
const bookTitle = name => L('The Book of ' + name, name + (/[sxz]$/i.test(name) ? '’' : 's') + ' bog');
const plain = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/\s+/g, ' ').trim(); };

function constellation(m) {
  const lit = i => { const p = peek(m, i < 8 ? QIDS[i] : 'ninth'); return !!(p && p.done); };
  const svg = s('svg', { viewBox: '-14 0 440 520', role: 'group', 'aria-label': L('The constellation: eight stars and a ninth', 'Stjernebilledet: otte stjerner og en niende') });
  for (let i = 0; i < 8; i++) {
    const [x1, y1] = STARS[i], [x2, y2] = STARS[i + 1];
    const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    const on = lit(i) && lit(i + 1);
    const fresh = on && justLit && (justLit === QIDS[i] || justLit === (QIDS[i + 1] || 'ninth'));
    put(svg, line(R2(x1 + ux * 27), R2(y1 + uy * 27), R2(x2 - ux * 27), R2(y2 - uy * 27), 'link' + (on ? ' lit' : '') + (fresh ? ' just' : '')));
  }
  STARS.forEach(([x, y, dx, dy, anchor], i) => {
    const q = Q[i], id = q ? q.id : 'ninth';
    const locked = !q && litCount(m) < 8;
    const g = s('g', { class: `star qc q-${id}${lit(i) ? ' lit' : ''}${locked ? ' locked' : ''}${justLit === id ? ' just' : ''}`, transform: `translate(${x} ${y})`, 'data-star': id },
      s('g', { class: 'rays' }, [0, 45, 90, 135, 180, 225, 270, 315].map(a => line(R2(24 * Math.cos(a * DEG)), R2(24 * Math.sin(a * DEG)), R2(31 * Math.cos(a * DEG)), R2(31 * Math.sin(a * DEG)), ''))),
      s('circle', { class: 'core', r: 19 }),
      s('text', { class: 'n', y: 6 }, q ? String(i + 1) : '?'),
      s('text', { class: 'lbl', x: dx, y: dy, 'text-anchor': anchor }, q ? q.short : L('Yours', 'Din')));
    hit(g, q ? `${i + 1}. ${q.title}${lit(i) ? L(' (lit)', ' (tændt)') : ''}` : L('The ninth star: your own question', 'Den niende stjerne: dit eget spørgsmål') + (locked ? L(' (opens when all eight are lit)', ' (åbner, når alle otte er tændt)') : ''), () => {
      if (!m) { askForExplorer(); return; }
      if (locked) { toast(L('The ninth star opens when all eight are lit.', 'Den niende stjerne åbner, når alle otte er tændt.')); return; }
      go(id);
    });
    put(svg, g);
  });
  const n = litCount(m);
  return h('figure', { class: 'constellation' }, svg,
    h('figcaption', { text: !m ? L('Nine stars. They make a shape.', 'Ni stjerner. De danner en figur.') : n === 0 ? L('No stars lit yet. Start anywhere.', 'Ingen stjerner er tændt endnu. Begynd, hvor du vil.') : n < 8 ? L(`${n} of 8 stars lit.`, `${n} af 8 stjerner er tændt.`)
      : (lit(8) ? L('All nine stars are lit.', 'Alle ni stjerner er tændt.') : L('All eight are lit. One star is left, and it is yours.', 'Alle otte er tændt. Der er én stjerne tilbage, og den er din.')) }));
}
function askForExplorer() {
  const f = $('#ex-name'); if (f) { f.focus(); f.scrollIntoView({ behavior: noMotion() ? 'auto' : 'smooth', block: 'center' }); }
  toast(L('First pick a codename, so your stars are saved.', 'Vælg først et kodenavn, så dine stjerner bliver gemt.'));
}

function explorerCard() {
  let hue = 1 + (DB.ex.length % 8);
  const name = h('input', { id: 'ex-name', class: 'text-in', maxlength: 24, autocomplete: 'off', placeholder: L('For example ', 'For eksempel ') + pickName() });
  const msg = h('p', { class: 'count', 'aria-live': 'polite' });
  const sw = [1, 2, 3, 4, 5, 6, 7, 8].map(k => h('button', { type: 'button', class: 'swatch', style: `--q:var(--h${k})`, 'aria-label': L('Star colour ', 'Stjernefarve ') + k, 'aria-pressed': k === hue ? 'true' : 'false',
    onclick: () => { hue = k; sw.forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === k ? 'true' : 'false')); } }));
  const form = h('form', { class: 'card explorer-card', id: 'explorer-form', onsubmit: e => {
    e.preventDefault();
    if (!name.value.trim()) { msg.textContent = L('Type a codename, or press “Suggest one”.', 'Skriv et kodenavn, eller tryk på »Foreslå et«.'); name.focus(); return; }
    addExplorer(name.value, hue); wantNew = false; render();
  } },
    h('h2', { text: DB.ex.length ? L('Another explorer', 'Endnu en opdager') : L('Who is exploring tonight?', 'Hvem er på opdagelse i aften?') }),
    h('p', { text: L('Pick a codename. Your stars and your writing are saved under it, on this device only.', 'Vælg et kodenavn. Dine stjerner og det, du skriver, bliver gemt under det, og kun på denne enhed.') }),
    h('div', { class: 'ctl' }, h('label', { for: 'ex-name', text: L('Codename', 'Kodenavn') }),
      h('div', { class: 'row' }, name, h('button', { type: 'button', class: 'btn ghost small', text: L('Suggest one', 'Foreslå et'), onclick: () => { name.value = pickName(); msg.textContent = ''; } }))),
    h('div', { class: 'ctl' }, h('span', { text: L('Star colour', 'Stjernefarve') }), h('div', { class: 'swatches', role: 'group', 'aria-label': L('Star colour', 'Stjernefarve') }, sw)),
    h('div', { class: 'row' }, h('button', { type: 'submit', class: 'btn', 'data-act': 'begin', text: L('Begin', 'Begynd') }),
      DB.ex.length ? h('button', { type: 'button', class: 'btn ghost', text: L('Cancel', 'Annuller'), onclick: () => { wantNew = false; render(); } }) : null), msg);
  return form;
}

VIEWS.sky = view => {
  const m = me();
  const list = h('ol', { class: 'things' }, Q.map((q, i) => {
    const p = peek(m, q.id), total = q.steps.length + 1;
    const state = p && p.done ? 'lit' : (p && (p.max > 0 || Object.keys(p.a).length) ? 'going' : '');
    return h('li', null, h('a', { class: `thing qc q-${q.id} ${state}`, href: '#' + q.id, 'data-thing': q.id, onclick: e => { if (!m) { e.preventDefault(); askForExplorer(); } } },
      h('span', { class: 'num', text: String(i + 1) }),
      h('span', { class: 't' }, h('strong', { text: q.title }), h('small', { text: `${q.who} · ${q.when}` })),
      h('span', { class: 'status', text: state === 'lit' ? L('★ Lit', '★ Tændt') : state === 'going' ? L(`Step ${Math.min(p.s + 1, total)} of ${total}`, `Trin ${Math.min(p.s + 1, total)} af ${total}`) : 'Start' })));
  }));
  const p9 = peek(m, 'ninth'), open9 = m && litCount(m) === 8;
  const ninth = h(open9 ? 'a' : 'div', { class: `thing qc q-ninth ${p9 && p9.done ? 'lit' : ''} ${open9 ? '' : 'locked'}`, href: open9 ? '#ninth' : null, 'data-thing': 'ninth' },
    h('span', { class: 'num', text: '?' }),
    h('span', { class: 't' }, h('strong', { text: L('Ask your own impossible question', 'Stil dit eget umulige spørgsmål') }), h('small', { text: open9 ? L('You · today', 'Dig · i dag') : L('Opens when all eight stars are lit', 'Åbner, når alle otte stjerner er tændt') })),
    h('span', { class: 'status', text: p9 && p9.done ? L('★ Lit', '★ Tændt') : open9 ? L('Open', 'Åben') : L('Locked', 'Låst') }));
  put(view, 
    h('section', { class: 'hero' },
      h('p', { class: 'eyebrow', text: L('Eight discoveries to re-do yourself · ages 9 and up', 'Otte opdagelser, du selv gentager · fra 9 år') }),
      h('h1', { text: L('Eight Impossible Things', 'Otte umulige ting') }),
      h('p', { class: 'lede', html: L('The White Queen told Alice she had sometimes believed as many as six impossible things before breakfast. You are going to <em>do</em> eight.', 'Den Hvide Dronning fortalte Alice, at hun somme tider havde troet på hele seks umulige ting før morgenmaden. Du skal <em>gøre</em> otte.') }),
      h('p', { class: 'lede', text: L('Each star is something that sounds impossible. A real person did each one, with a clever idea and a lot of patience. Light all eight and see what shape they make.', 'Hver stjerne er noget, der lyder umuligt. Et rigtigt menneske gjorde det alligevel, med en snedig idé og en masse tålmodighed. Tænd alle otte, og se, hvilken figur de danner.') })),
    h('div', { class: 'sky-grid' }, constellation(m),
      h('div', { class: 'things' }, (!m || wantNew) ? explorerCard() : null, list, ninth)),
    h('section', { class: 'how', 'aria-label': L('How it works', 'Sådan foregår det') },
      h('div', null, h('h3', { text: L('Predict', 'Giv et bud') }), h('p', { text: L('Before each experiment you say what you think will happen. Being wrong is allowed. Being surprised is the point.', 'Før hvert forsøg siger du, hvad du tror, der sker. Det er helt i orden at tage fejl. Meningen er, at du skal blive overrasket.') })),
      h('div', null, h('h3', { text: 'Test' }), h('p', { text: L('Then you run the experiment yourself. Every star has a small lab: a pendulum, a code wheel, a foggy ocean.', 'Så laver du selv forsøget. Hver stjerne har et lille laboratorium: et pendul, et kodehjul, et tåget hav.') })),
      h('div', null, h('h3', { text: L('Explain', 'Forklar') }), h('p', { text: L('Last, you explain it in your own words. Your explanations collect in a book that is yours.', 'Til sidst forklarer du det med dine egne ord. Dine forklaringer bliver samlet i en bog, som er din.') })),
      h('div', null, h('h3', { text: L('No clock, no scores', 'Intet ur, ingen point') }), h('p', { text: L('Take the time you need. Nudges are free. One star a day is plenty.', 'Tag den tid, du har brug for. Ledetråde er gratis. Én stjerne om dagen er rigeligt.') }))));
  justLit = null;
};

VIEWS.book = view => {
  const m = me();
  if (!m) { put(view, needExplorer()); return; }
  const page = h('div', { class: 'page' }, h('p', { class: 'eyebrow', text: L('My book', 'Min bog') }), h('h1', { text: bookTitle(m.name) }),
    h('p', { class: 'lede', text: L('Everything you explained, in your own words. Read it aloud to someone.', 'Alt det, du har forklaret, med dine egne ord. Læs det højt for nogen.') }));
  let any = false; const out = [bookTitle(m.name), ''];
  Q.forEach((q, i) => {
    const p = peek(m, q.id), text = p && typeof p.text.explain === 'string' ? p.text.explain.trim() : '';
    if (text) { any = true; out.push(`${i + 1}. ${q.title}`, text, ''); }
    put(page, h('section', { class: `entry qc q-${q.id}` }, h('h2', { text: `${i + 1}. ${q.title}` }),
      p && p.done ? h('p', { class: 'big-idea' }, h('strong', { text: L('Big idea: ', 'Den store idé: ') }), q.idea.t + '.') : null,
      text ? h('blockquote', { text }) : h('p', { class: 'none' }, L('Nothing written yet. ', 'Der er ikke skrevet noget endnu. '), h('a', { href: '#' + q.id, text: L('Open this star', 'Åbn stjernen') }), '.')));
  });
  const p9 = peek(m, 'ninth'), q9 = p9 && typeof p9.text.question === 'string' ? p9.text.question.trim() : '';
  if (q9) {
    any = true; out.push(L('My own impossible question', 'Mit eget umulige spørgsmål'), q9, typeof p9.text.step === 'string' ? L('First step: ', 'Første skridt: ') + p9.text.step.trim() : '');
    put(page, h('section', { class: 'entry qc q-ninth' }, h('h2', { text: L('My own impossible question', 'Mit eget umulige spørgsmål') }), h('blockquote', { text: q9 }),
      p9.text.step ? h('p', { class: 'big-idea' }, h('strong', { text: L('My first step: ', 'Mit første skridt: ') }), String(p9.text.step).trim()) : null));
  }
  if (any) {
    const box = h('textarea', { class: 'code-box', readonly: true, hidden: true, 'aria-label': L('Your book as plain text', 'Din bog som ren tekst') });
    put(page, h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn ghost', text: L('Copy my book', 'Kopiér min bog'), onclick: () => {
      const text = out.join('\n');
      const fallback = () => { box.hidden = false; box.value = text; box.select(); toast(L('Select the text and copy it.', 'Markér teksten, og kopiér den.')); };
      try { navigator.clipboard.writeText(text).then(() => toast(L('Copied. Paste it into a message or a document.', 'Kopieret. Sæt det ind i en besked eller et dokument.')), fallback); } catch (e) { fallback(); }
    } })), box);
  }
  put(view, page);
};

function keyList(q) {
  const items = [];
  const each = b => {
    if (b.t !== 'ask') return;
    let a;
    if (b.kind === 'choice') a = [].concat(b.ans).map(id => plain((b.opts.find(o => o[0] === id) || [])[1] || '')).join(' / ');
    else if (b.kind === 'fields') a = b.fields.map(f => `${f[1]}: ${f[2]}`).join(', ');
    else if (b.kind === 'word') a = [].concat(b.ans)[0];
    else a = fmt(b.ans) + (b.unit ? ' ' + plain(b.unit) : '');
    items.push(h('li', null, plain(b.q) + ' ', h('span', { class: 'a', text: a })));
  };
  q.steps.forEach(st => (st.blocks || []).forEach(each));
  if (q.stretch) q.stretch.blocks.forEach(each);
  return items;
}

VIEWS.grownups = view => {
  const page = h('div', { class: 'page' },
    h('p', { class: 'eyebrow', text: L('For grown-ups', 'Til de voksne') }), h('h1', { text: L('How to use this path', 'Sådan bruger I forløbet') }),
    h('p', { class: 'lede', text: L('Eight short investigations, each built around a real discovery. A child re-does the discovery in a small lab on the page, then explains it in their own words. One star takes 15 to 25 minutes. A ninth star opens when all eight are lit.', 'Otte korte undersøgelser, som hver er bygget op om en virkelig opdagelse. Barnet gentager selv opdagelsen i et lille laboratorium på siden og forklarer den bagefter med sine egne ord. En stjerne tager 15 til 25 minutter. En niende stjerne åbner, når alle otte er tændt.') }),
    h('h2', { text: L('Helping without taking over', 'Hjælp uden at tage over') }),
    h('ul', { class: 'plain-list' },
      h('li', { text: L('Sit nearby for the first star, then let them drive. They can take the stars in any order.', 'Sid i nærheden ved den første stjerne, og lad så barnet styre selv. Stjernerne kan tages i vilkårlig rækkefølge.') }),
      h('li', { text: L('Predictions are meant to be wrong sometimes, and the page never marks one down. A good question afterwards: “What changed your mind?”', 'Det er meningen, at et bud nogle gange er forkert, og siden markerer aldrig et bud som forkert. Et godt spørgsmål bagefter: »Hvad fik dig til at skifte mening?«') }),
      h('li', { text: L('Nudges are part of the design. A child who takes two nudges and then gets there has done the thinking.', 'Ledetrådene er en del af idéen. Et barn, der bruger to ledetråde og så når frem, har selv gjort tænkearbejdet.') }),
      h('li', { text: L('Ask them to read their explanation aloud. If it does not make sense out loud, they will hear that themselves.', 'Bed barnet om at læse sin forklaring højt. Hvis den ikke giver mening, når den bliver læst op, kan barnet selv høre det.') }),
      h('li', { text: L('Stop while it is still fun. One star a day is plenty, and each ends with something to try away from the screen and a question for the dinner table.', 'Stop, mens det stadig er sjovt. Én stjerne om dagen er rigeligt, og hver stjerne slutter med noget, man kan prøve væk fra skærmen, og et spørgsmål til middagsbordet.') }),
      h('li', { text: L('With two explorers, let each work on their own stars and then explain one to the other. The code and loom stars include messages they can make for each other.', 'Er der to opdagere, så lad dem arbejde med hver deres stjerner og bagefter forklare en af dem for hinanden. I kodestjernen og vævestjernen kan de lave beskeder til hinanden.') })),
    h('h2', { text: L('What each star teaches', 'Hvad hver stjerne træner') }),
    h('div', { class: 'scroll-x' }, h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Star', 'Stjerne'), L('Subjects', 'Fag'), L('Big idea', 'Den store idé')].map(t => h('th', { text: t })))),
      h('tbody', null, Q.map((q, i) => h('tr', null, h('td', { text: `${i + 1}. ${q.short}` }), h('td', { text: q.skills.join(', ') }), h('td', { text: q.idea.t })))))),
    h('h2', { text: L('Answers and talking points', 'Svar og ting at tale om') }),
    h('p', { text: L('Reading these before a child has tried is like reading the last page of a mystery first.', 'At læse dem, før barnet har prøvet, er som at læse den sidste side i en krimi først.') }),
    Q.map((q, i) => h('details', { class: 'key' }, h('summary', { text: `${i + 1}. ${q.title}` }), h('p', { text: q.key }), h('ol', null, keyList(q)))),
    h('h2', { text: L('Where the history is simplified', 'Hvor historien er forenklet') }),
    h('ul', { class: 'plain-list' },
      h('li', { text: L('Numbers are rounded so the arithmetic stays within reach: 800 km for the road from Syene, 150 million km for the Sun’s distance, 300,000 km per second for light.', 'Tallene er afrundet, så regnestykkerne er til at klare: 800 km for vejen fra Syene, 150 millioner km til Solen og 300.000 km i sekundet for lyset.') }),
      h('li', { text: L('The light lab lets Earth sit anywhere on its orbit, including behind the Sun, where Jupiter cannot actually be seen. Rømer pieced his evidence together over several years.', 'I lysforsøget kan Jorden stå hvor som helst i sin bane, også bag Solen, hvor man i virkeligheden ikke kan se Jupiter. Rømer samlede sine beviser over flere år.') }),
      h('li', { text: L('The Soho map is a tidy grid with invented block totals. The pattern, the brewery, the workhouse and the Hampstead case follow John Snow’s own report.', 'Kortet over Soho er et pænt gitter med opdigtede tal for hver husblok. Mønsteret, bryggeriet, fattighuset og enken i Hampstead følger John Snows egen rapport.') }),
      h('li', { text: L('Stories that historians doubt, such as Galileo and the cathedral lamp, are told as stories and flagged on the page.', 'Historier, som historikere tvivler på, for eksempel den om Galilei og lampen i domkirken, bliver fortalt som historier og er markeret på siden.') })));

  // explorers on this device
  put(page, h('h2', { text: L('Explorers on this device', 'Opdagere på denne enhed') }),
    h('p', { text: memoryOnly ? L('This browser is not letting the page save, so progress will last only until the page is closed.', 'Browseren lader ikke siden gemme noget, så fremskridtet forsvinder, når siden lukkes.') : L('Progress is kept in this browser on this device and nowhere else. Nothing a child types is sent anywhere. Clearing the browser’s site data erases it.', 'Fremskridtet gemmes kun i denne browser på denne enhed. Intet af det, barnet skriver, bliver sendt nogen steder hen. Hvis browserens webstedsdata slettes, forsvinder det.') }));
  if (!DB.ex.length) put(page, h('p', { class: 'count', text: L('No explorers yet. Create one on the sky page.', 'Ingen opdagere endnu. Opret en på himmelsiden.') }));
  for (const e of DB.ex) {
    const rows = Q.map((q, i) => {
      const p = peek(e, q.id);
      const sum = o => Object.values(o || {}).reduce((a, b) => a + (b === true ? 1 : (b | 0)), 0);
      return h('tr', null, h('td', { text: `${i + 1}. ${q.short}` }),
        h('td', { text: !p ? L('not started', 'ikke begyndt') : p.done ? L('lit', 'tændt') + (p.doneAt ? ' ' + p.doneAt : '') : L('in progress', 'i gang') }),
        h('td', { text: p ? String(sum(p.h)) : '' }), h('td', { text: p ? String(sum(p.shown)) : '' }),
        h('td', { text: p && p.x.away ? L('yes', 'ja') : '' }), h('td', { text: p && p.x.stretch ? L('yes', 'ja') : '' }));
    });
    const code = h('textarea', { class: 'code-box', readonly: true, hidden: true, 'aria-label': L('Expedition code for ', 'Ekspeditionskode for ') + e.name });
    const zone = h('div', { class: 'confirm' });
    const idle = () => swap(zone, 
      h('button', { type: 'button', class: 'btn ghost small', text: L('Show expedition code', 'Vis ekspeditionskode'), onclick: () => {
        code.hidden = false; code.value = btoa(unescape(encodeURIComponent(JSON.stringify(e)))); code.select();
        try { navigator.clipboard.writeText(code.value).then(() => toast(L('Code copied.', 'Koden er kopieret.')), () => {}); } catch (err) {}
      } }),
      h('button', { type: 'button', class: 'btn ghost small', text: L('Remove this explorer', 'Fjern denne opdager'), onclick: () => swap(zone, 
        h('span', { text: L(`Remove ${e.name} and all their stars and writing from this device?`, `Fjern ${e.name} og alle opdagerens stjerner og tekster fra denne enhed?`) }),
        h('button', { type: 'button', class: 'btn danger small', text: L('Yes, remove', 'Ja, fjern'), onclick: () => { DB.ex = DB.ex.filter(x => x !== e); if (DB.cur === e.id) DB.cur = DB.ex[0] ? DB.ex[0].id : null; pickLang(); save(true); render(); } }),
        h('button', { type: 'button', class: 'btn ghost small', text: L('Keep', 'Behold'), onclick: idle })) }));
    idle();
    put(page, h('div', { class: 'card', style: 'display:grid;gap:.8rem' },
      h('h3', null, h('span', { class: 'dot', style: `--q:var(--h${e.hue});display:inline-block;vertical-align:-.3rem;margin-right:.5rem` }), h('span', { text: e.name })),
      h('div', { class: 'scroll-x' }, h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Star', 'Stjerne'), 'Status', L('Nudges', 'Ledetråde'), L('Shown how', 'Fik vist hvordan'), L('Tried away', 'Prøvet væk fra skærmen'), L('Stretch', 'Ekstra')].map(t => h('th', { text: t })))), h('tbody', null, rows))),
      zone, code));
  }
  // move progress between devices
  const paste = h('textarea', { class: 'code-box', id: 'import-code', placeholder: L('Paste an expedition code here', 'Indsæt en ekspeditionskode her'), 'aria-label': L('Expedition code to add', 'Ekspeditionskode, der skal tilføjes') });
  put(page, h('h2', { text: L('Move an explorer to another device', 'Flyt en opdager til en anden enhed') }),
    h('p', { text: L('Show an explorer’s expedition code on the old device, copy it, and paste it here on the new one.', 'Vis opdagerens ekspeditionskode på den gamle enhed, kopiér den, og indsæt den her på den nye.') }), paste,
    h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn ghost', text: L('Add explorer from code', 'Tilføj opdager fra kode'), onclick: () => {
      try {
        const e = cleanExplorer(JSON.parse(decodeURIComponent(escape(atob(paste.value.trim())))));
        if (DB.ex.length >= 6) { toast(L('This device already has six explorers.', 'Der er allerede seks opdagere på denne enhed.')); return; }
        e.id = newId(); DB.ex.push(e); DB.cur = e.id; pickLang(); save(true); toast(e.name + L(' has arrived.', ' er ankommet.')); render();
      } catch (err) { toast(L('That code could not be read. Copy the whole code and try again.', 'Koden kunne ikke læses. Kopiér hele koden, og prøv igen.')); }
    } })));
  put(view, page);
};
