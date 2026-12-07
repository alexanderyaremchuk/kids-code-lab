/* Views: the court (home), the notebook, grown-ups. */
/* The court is half a basketball court seen from above, baseline at the top, at 26.67 units for each metre (15 m wide, 14 m to
   the centre line). The stops stand where players might, and dashed lines join them in order, the way a coach draws passes.
   Each stop: x, y, and where its label goes (1 below, -1 above, 2 below the centre circle). The eighth, under the basket, is the child's own shot. */
const STOPS = [[220, 407, 2], [96, 318, -1], [344, 318, -1], [220, 256, 1], [93, 204, 1], [347, 204, 1], [372, 86, -1], [220, 130, 1]];
const NAME_A = () => L(['Quick', 'Quiet', 'Brave', 'Clever', 'Sunny', 'Curious', 'Patient', 'Bold'], ['Kvik', 'Stille', 'Modig', 'Klog', 'Glad', 'Nysgerrig', 'Tålmodig', 'Vaks'], ['Veloz', 'Valiente', 'Alegre', 'Audaz', 'Paciente', 'Amable', 'Genial', 'Ágil']);
const NAME_B = () => L(['Fox', 'Owl', 'Otter', 'Lynx', 'Heron', 'Badger', 'Hare', 'Falcon'], ['Ræv', 'Ugle', 'Odder', 'Los', 'Hejre', 'Grævling', 'Hare', 'Falk'], ['Zorro', 'Búho', 'Lince', 'Halcón', 'Nutria', 'Garza', 'Liebre', 'Ardilla']);
/* 'Quick Fox' in English and Danish; in Spanish the animal comes first: 'Zorro Veloz'. The Spanish describing words are the same for any animal. */
const pickName = () => { const a = NAME_A(), b = NAME_B(), x = a[Math.floor(Math.random() * a.length)], y = b[Math.floor(Math.random() * b.length)]; return LANG === 'es' ? y + ' ' + x : x + ' ' + y; };
/* 'Ada’s notebook'; in Danish 'Adas notesbog', or 'Jens’ notesbog' after s, x or z; in Spanish 'Cuaderno de Ada'. */
const bookTitle = name => L(name + '’s notebook', name + (/[sxz]$/i.test(name) ? '’' : 's') + ' notesbog', 'Cuaderno de ' + name);
const plain = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/\s+/g, ' ').trim(); };
const FOUND = () => L('★ Found', '★ Fundet', '★ Encontrada');

/* The floor and its painted lines. Also used, cut off below the arc, by the figure of the three scoring zones. */
function courtArt() {
  const planks = []; for (let x = 22; x < 440; x += 22) planks.push(line(x, 0, x, 500, 'plank'));
  return [planks,
    s('rect', { x: 154.7, y: 34, width: 130.6, height: 154.7, class: 'keyfill' }),
    PATH('M20 500V34H420V500', 'cl'), line(20, 407, 420, 407, 'cl'), C(220, 407, 48, 'cl'),
    PATH('M154.700 34V188.700H285.300V34', 'cl'), PATH('M172 188.700A48 48 0 0 0 268 188.700', 'cl'),
    PATH('M44 34V113.700A180 180 0 0 0 396 113.700V34', 'cl'), PATH('M187 76A33 33 0 0 0 253 76', 'cl'),
    line(196, 66, 244, 66, 'boardline'), line(220, 66, 220, 70, 'ringline'), C(220, 76, 6, 'ringline')];
}

function courtMap(m) {
  const found = i => { const p = peek(m, i < 7 ? QIDS[i] : 'own'); return !!(p && p.done); };
  const passes = [];
  for (let i = 1; i < STOPS.length; i++) {
    const [ax, ay] = STOPS[i - 1], [bx, by] = STOPS[i], d = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / d, uy = (by - ay) / d;
    const x2 = bx - ux * 41, y2 = by - uy * 41;
    passes.push(line(R2(ax + ux * 33), R2(ay + uy * 33), R2(x2), R2(y2), 'pass'),
      PATH(`M${R2(x2 + ux * 8)} ${R2(y2 + uy * 8)}L${R2(x2 - uy * 5)} ${R2(y2 + ux * 5)}L${R2(x2 + uy * 5)} ${R2(y2 - ux * 5)}z`, 'pass-head'));
  }
  const svg = s('svg', { viewBox: '0 0 440 496', role: 'group', 'aria-label': L('The court: seven plays joined by passes, and your own shot under the basket', 'Banen: syv træk forbundet af afleveringer og dit eget skud under kurven', 'La cancha: siete jugadas unidas por pases, y tu propio tiro bajo la canasta') },
    courtArt(), passes);
  STOPS.forEach(([x, y, side], i) => {
    const q = Q[i], id = q ? q.id : 'own';
    const g = s('g', { class: `stop qc q-${id}${found(i) ? ' found' : ''}${justFound === id ? ' just' : ''}`, transform: `translate(${x} ${y})`, 'data-stop': id },
      C(0, 0, 27, 'disc'), s('g', { transform: 'scale(1.12)' }, ICON[id]()),
      found(i) ? [C(20, 20, 9, 'badge'), PATH('M15.600 20l3.200 3.400l5.800 -6.400', 'badge-t')] : null,
      s('text', { class: 'lbl', x: 0, y: side > 1 ? 68 : side > 0 ? 46 : -35, 'text-anchor': 'middle' }, q ? `${i + 1} · ${q.short}` : L('8 · Your shot', '8 · Dit skud', '8 · Tu tiro')));
    hit(g, q ? `${i + 1}. ${q.title}${found(i) ? L(' (found)', ' (fundet)', ' (encontrada)') : ''}` : L('Play number 8: your own experiment', 'Træk nummer 8: dit eget forsøg', 'Jugada número 8: tu propio experimento') + (found(i) ? L(' (found)', ' (fundet)', ' (encontrada)') : ''), () => {
      if (!m) { askForExplorer(); return; }
      go(id);
    });
    put(svg, g);
  });
  const n = foundCount(m);
  return h('figure', { class: 'court' }, svg,
    h('figcaption', { text: !m ? L('Seven plays on the court, and one that is yours.', 'Syv træk på banen og ét, der er dit eget.', 'Siete jugadas en la cancha, y una que es tuya.')
      : n === 0 ? L('No plays found yet. Start anywhere.', 'Ingen træk er fundet endnu. Begynd, hvor du vil.', 'Aún no has encontrado ninguna jugada. Empieza por donde quieras.')
      : n < 7 ? L(`${n} of 7 plays found.`, `${n} af 7 træk er fundet.`, `${n} de 7 jugadas encontradas.`)
      : found(7) ? L('All eight plays found.', 'Alle otte træk er fundet.', 'Ya tienes las ocho jugadas.') : L('All seven found. Now take your own shot.', 'Alle syv er fundet. Nu er det dit skud.', 'Ya tienes las siete. Ahora te toca tirar a ti.') }));
}
function askForExplorer() {
  const f = $('#ex-name'); if (f) { f.focus(); f.scrollIntoView({ behavior: noMotion() ? 'auto' : 'smooth', block: 'center' }); }
  toast(L('First pick a shirt name, so your plays are saved.', 'Vælg først et navn til din trøje, så dine træk bliver gemt.', 'Primero elige un nombre para tu camiseta, para guardar tus jugadas.'));
}

function explorerCard() {
  let hue = 1 + (DB.ex.length % 8);
  const name = h('input', { id: 'ex-name', class: 'text-in', maxlength: 24, autocomplete: 'off', placeholder: L('For example ', 'For eksempel ', 'Por ejemplo, ') + pickName() });
  const msg = h('p', { class: 'count', 'aria-live': 'polite' });
  const sw = [1, 2, 3, 4, 5, 6, 7, 8].map(k => h('button', { type: 'button', class: 'swatch', style: `--q:var(--h${k})`, 'aria-label': L('Colour ', 'Farve ', 'Color ') + k, 'aria-pressed': k === hue ? 'true' : 'false',
    onclick: () => { hue = k; sw.forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === k ? 'true' : 'false')); } }));
  return h('form', { class: 'card explorer-card', id: 'explorer-form', onsubmit: e => {
    e.preventDefault();
    if (!name.value.trim()) { msg.textContent = L('Type a shirt name, or press “Suggest one”.', 'Skriv et navn, eller tryk på »Foreslå et«.', 'Escribe un nombre o toca «Proponer uno».'); name.focus(); return; }
    addExplorer(name.value, hue); wantNew = false; render();
  } },
    h('h2', { text: DB.ex.length ? L('One more player', 'En spiller mere', 'Alguien más') : L('Who is playing today?', 'Hvem spiller i dag?', '¿Quién juega hoy?') }),
    h('p', { text: L('Pick a name for your shirt. Your plays and your writing are saved under it, on this device only.', 'Vælg et navn til din trøje. Dine træk og dine tekster bliver gemt under navnet. De bliver kun gemt på den her computer, tablet eller telefon.', 'Elige un nombre para tu camiseta. Tus jugadas y lo que escribas se guardan con ese nombre, solo en este dispositivo.') }),
    h('div', { class: 'ctl' }, h('label', { for: 'ex-name', text: L('Shirt name', 'Navn på trøjen', 'Nombre de la camiseta') }),
      h('div', { class: 'row' }, name, h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'suggest', text: L('Suggest one', 'Foreslå et', 'Proponer uno'), onclick: () => { name.value = pickName(); msg.textContent = ''; } }))),
    h('div', { class: 'ctl' }, h('span', { text: L('Shirt colour', 'Trøjefarve', 'Color de la camiseta') }), h('div', { class: 'swatches', role: 'group', 'aria-label': L('Shirt colour', 'Trøjefarve', 'Color de la camiseta') }, sw)),
    h('div', { class: 'row' }, h('button', { type: 'submit', class: 'btn', 'data-act': 'begin', text: L('Start', 'Start', 'Empezar') }),
      DB.ex.length ? h('button', { type: 'button', class: 'btn ghost', text: L('Cancel', 'Annuller', 'Cancelar'), onclick: () => { wantNew = false; render(); } }) : null), msg);
}

VIEWS.court = view => {
  const m = me();
  const list = h('ol', { class: 'things' }, Q.map(q => {
    const p = peek(m, q.id), total = q.steps.length + 1;
    const state = p && p.done ? 'lit' : (p && (p.max > 0 || Object.keys(p.a).length) ? 'going' : '');
    return h('li', null, h('a', { class: `thing qc q-${q.id} ${state}`, href: '#' + q.id, 'data-thing': q.id, onclick: e => { if (!m) { e.preventDefault(); askForExplorer(); } } },
      medal(q.id, state === 'lit'),
      h('span', { class: 't' }, h('strong', { text: q.title }), h('small', { text: `${q.short} · ${q.where}` })),
      h('span', { class: 'status', text: state === 'lit' ? FOUND() : state === 'going' ? L(`Step ${Math.min(p.s + 1, total)} of ${total}`, `Trin ${Math.min(p.s + 1, total)} af ${total}`, `Paso ${Math.min(p.s + 1, total)} de ${total}`) : L('Start', 'Start', 'Empezar') })));
  }));
  const p8 = peek(m, 'own'), done8 = !!(p8 && p8.done), going8 = !!(p8 && !done8 && (ownTries(p8).some(v => v != null) || Object.keys(p8.text).length));
  const own = h('a', { class: `thing qc q-own ${done8 ? 'lit' : going8 ? 'going' : ''}`, href: '#own', 'data-thing': 'own', onclick: e => { if (!m) { e.preventDefault(); askForExplorer(); } } },
    medal('own', done8),
    h('span', { class: 't' }, h('strong', { text: OWN_TITLE() }), h('small', { text: L('Your shot · open any day', 'Dit skud · åbent hver dag', 'Tu tiro · abierto cualquier día') })),
    h('span', { class: 'status', text: done8 ? FOUND() : going8 ? L('Under way', 'I gang', 'En marcha') : L('Start', 'Start', 'Empezar') }));
  const how = (t, d) => h('div', null, h('h3', { text: t }), h('p', { text: d }));
  put(view,
    h('section', { class: 'hero' },
      h('p', { class: 'eyebrow', text: L('Seven sports puzzles · from age 9', 'Syv gåder fra sportens verden · fra 9 år', 'Siete enigmas del deporte · a partir de 9 años') }),
      h('h1', { text: TITLE() }),
      h('p', { class: 'lede', text: L('Sport is full of puzzles. Why does a ball never bounce back all the way? Why do good shooters aim high? Behind each answer is a smart play: a way of thinking that works off the court too.',
        'Sport er fuld af gåder. Hvorfor hopper en bold aldrig helt op igen? Hvorfor skyder gode spillere i en høj bue? Bag hvert svar gemmer der sig et smart træk: en måde at tænke på, som også virker uden for banen.',
        'El deporte está lleno de enigmas. ¿Por qué un balón nunca rebota hasta arriba del todo? ¿Por qué quien tira bien lanza alto? Detrás de cada respuesta hay una jugada maestra: una manera de pensar que también sirve fuera de la cancha.') })),
    h('div', { class: 'sky-grid' }, courtMap(m),
      h('div', { class: 'things' }, (!m || wantNew) ? explorerCard() : null, list, own)),
    h('section', { class: 'how', 'aria-label': L('How it works', 'Sådan foregår det', 'Cómo funciona') },
      how(L('Guess', 'Giv et bud', 'Tu idea'), L('First you guess. No guess is ever marked wrong.', 'Først giver du et bud. Du får aldrig en fejl for et bud.', 'Primero dices lo que crees. Una idea nunca se marca como error.')),
      how(L('Try', 'Prøv', 'Prueba'), L('Then you test it in a small lab on the page.', 'Så tester du det i et lille forsøg på siden.', 'Luego lo compruebas en un pequeño experimento.')),
      how(L('Tell', 'Fortæl', 'Explica'), L('Then you tell it in your own words. It goes into your notebook.', 'Så fortæller du det med dine egne ord. Det kommer i din notesbog.', 'Luego lo explicas con tus palabras. Se guarda en tu cuaderno.')),
      how(L('Move', 'Rør dig', 'Muévete'), L('Last, you try it away from the screen, with a real ball.', 'Til sidst prøver du det væk fra skærmen med en rigtig bold.', 'Al final lo pruebas lejos de la pantalla, con un balón de verdad.')),
      how(L('No clock', 'Intet ur', 'Sin reloj'), L('Take your time. Hints are free. One play a day is plenty.', 'Tag dig god tid. Ledetråde er gratis. Ét træk om dagen er rigeligt.', 'Tómate tu tiempo. Las pistas son gratis. Con una jugada al día basta.'))));
  justFound = null;
};

VIEWS.book = view => {
  const m = me();
  if (!m) { put(view, needExplorer()); return; }
  const page = h('div', { class: 'page' }, h('p', { class: 'eyebrow', text: L('My notebook', 'Min notesbog', 'Mi cuaderno') }), h('h1', { text: bookTitle(m.name) }),
    h('p', { class: 'lede', text: L('Everything you found out, in your own words. Read it aloud to someone.', 'Alt det, du har fundet ud af, med dine egne ord. Læs det højt for nogen.', 'Todo lo que has descubierto, con tus palabras. Léeselo en voz alta a alguien.') }));
  let any = false; const out = [bookTitle(m.name), ''];
  Q.forEach((q, i) => {
    const p = peek(m, q.id), text = p && typeof p.text.explain === 'string' ? p.text.explain.trim() : '';
    if (text) { any = true; out.push(`${i + 1}. ${q.title}`, text, ''); }
    put(page, h('section', { class: `entry qc q-${q.id}` }, h('div', { class: 'qtitle' }, medal(q.id, !!(p && p.done)), h('h2', { text: `${i + 1}. ${q.title}` })),
      p && p.done ? [h('p', { class: 'big-idea' }, h('strong', { text: L('The smart play: ', 'Det smarte træk: ', 'La jugada maestra: ') }), q.idea.t + '.'), threeWords(q)] : null,
      text ? h('blockquote', { text }) : h('p', { class: 'none' }, L('Nothing written yet. ', 'Der er ikke skrevet noget endnu. ', 'Aún no hay nada escrito. '), h('a', { href: '#' + q.id, text: L('Open this play', 'Gå til trækket', 'Abrir esta jugada') }), '.')));
  });
  const p8 = peek(m, 'own'), t8 = p8 && typeof p8.text.found === 'string' ? p8.text.found.trim() : '', a8 = p8 && typeof p8.text.ask === 'string' ? p8.text.ask.trim() : '';
  const n8 = p8 ? ownTries(p8).filter(v => v != null) : [];
  if (t8 || n8.length) {
    const mine = L('My own experiment', 'Mit eget forsøg', 'Mi propio experimento'), still = L('A question I still have: ', 'Et spørgsmål, jeg stadig har: ', 'Una pregunta que todavía tengo: '), nums = L('My numbers: ', 'Mine tal: ', 'Mis números: ');
    any = true; out.push('8. ' + mine, n8.length ? nums + n8.join(', ') : '', t8, a8 ? still + a8 : '');
    put(page, h('section', { class: 'entry qc q-own' }, h('div', { class: 'qtitle' }, medal('own', !!p8.done), h('h2', { text: '8. ' + mine })),
      n8.length ? h('p', { class: 'big-idea' }, h('strong', { text: nums }), n8.join(', ')) : null,
      t8 ? h('blockquote', { text: t8 }) : null,
      a8 ? h('p', { class: 'big-idea' }, h('strong', { text: still }), a8) : null));
  }
  if (any) {
    const box = h('textarea', { class: 'code-box', readonly: true, hidden: true, 'aria-label': L('Your notebook as plain text', 'Din notesbog som ren tekst', 'Tu cuaderno como texto') });
    put(page, h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn ghost', 'data-act': 'copy-book', text: L('Copy my notebook', 'Kopiér min notesbog', 'Copiar mi cuaderno'), onclick: () => {
      const text = out.filter((t, i) => t !== '' || out[i - 1] !== '').join('\n');
      const fallback = () => { box.hidden = false; box.value = text; box.select(); toast(L('Select the text and copy it.', 'Markér teksten, og kopiér den.', 'Selecciona el texto y cópialo.')); };
      try { navigator.clipboard.writeText(text).then(() => toast(L('Copied. Paste it into a message or a document.', 'Kopieret. Sæt det ind i en besked eller et dokument.', 'Copiado. Pégalo en un mensaje o en un documento.')), fallback); } catch (e) { fallback(); }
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
    else a = fmt(b.ans) + (b.unit ? ' ' + plain(b.unit) : '');
    items.push(h('li', null, plain(b.q) + ' ', h('span', { class: 'a', text: a })));
  };
  q.steps.forEach(st => (st.blocks || []).forEach(each));
  if (q.stretch) q.stretch.blocks.forEach(each);
  return items;
}

VIEWS.grownups = view => {
  const li = (en, da, es) => h('li', { text: L(en, da, es) });
  const page = h('div', { class: 'page' },
    h('p', { class: 'eyebrow', text: L('For grown-ups', 'Til de voksne', 'Para adultos') }), h('h1', { text: L('How to use this page', 'Sådan bruger I siden', 'Cómo usar esta página') }),
    h('p', { class: 'lede', text: L('Seven short investigations from sport, most of them from basketball, for a child of about nine. Each takes 10 to 15 minutes: a guess, a small lab, two or three questions and one sentence of writing. Each ends with something to try with a real ball. The eighth stop is the child’s own practice experiment, spread over several days.',
      'Syv korte undersøgelser fra sportens verden, de fleste fra basketball, for et barn på omkring ni år. Hver tager 10 til 15 minutter: et bud, et lille forsøg, to-tre spørgsmål og én sætning, barnet selv skriver. Hver slutter med noget, man kan prøve med en rigtig bold. Det ottende stop er barnets eget øveforsøg, fordelt over flere dage.',
      'Siete pequeñas investigaciones sobre el deporte, casi todas de baloncesto, para quien tenga unos nueve años. Cada una dura de 10 a 15 minutos: una idea previa, un pequeño experimento, dos o tres preguntas y una frase escrita. Cada una termina con algo que probar con un balón de verdad. La octava parada es un experimento propio sobre la práctica, repartido en varios días.') }),
    h('h2', { text: L('Helping without taking over', 'Hjælp uden at tage over', 'Ayudar sin dar la solución') }),
    h('ul', { class: 'plain-list' },
      li('The text is short on purpose. Let the child read it aloud, and help with a word only when asked.', 'Teksten er kort med vilje. Lad barnet læse den højt, og hjælp kun med et ord, når barnet beder om det.', 'El texto es corto a propósito. Deja que lo lea en voz alta y ayuda con una palabra solo si te lo pide.'),
      li('A guess is never marked wrong. The “Show the answer” button marks the correct one, before or after the lab. A good question afterwards: “What made you change your mind?”', 'Et bud bliver aldrig markeret som forkert. Knappen »Vis svaret« markerer det rigtige svar, før eller efter forsøget. Et godt spørgsmål bagefter: »Hvad fik dig til at skifte mening?«', 'Una idea previa nunca se marca como error. El botón «Ver la respuesta» marca la respuesta correcta, antes o después del experimento. Una buena pregunta después: «¿Qué te hizo cambiar de opinión?».'),
      li('Hints are part of the design. A child who takes a hint and then gets there has done the thinking.', 'Ledetrådene er en del af idéen. Et barn, der bruger en ledetråd og så når frem, har selv gjort tænkearbejdet.', 'Las pistas forman parte del diseño. Quien usa una pista y luego llega a la respuesta ha pensado por su cuenta.'),
      li('Stop while it is still fun. One play a day is plenty. Each ends with something to do away from the screen and a question for dinner.', 'Stop, mens det stadig er sjovt. Ét træk om dagen er rigeligt. Hvert træk slutter med noget, man kan gøre væk fra skærmen, og et spørgsmål til middagsbordet.', 'Es mejor parar mientras siga siendo divertido. Con una jugada al día basta. Cada una termina con algo que hacer lejos de la pantalla y una pregunta para la cena.'),
      li('The numbers a child counts are for comparing with their own earlier numbers, never with a brother, a sister or a friend.', 'De tal, barnet tæller, skal sammenlignes med barnets egne tidligere tal, aldrig med en søskendes eller en vens.', 'Los números que se cuentan sirven para compararlos con los propios números anteriores, nunca con los de otra persona.'),
      li('The heart play asks for 30 jumps. A child who is ill, or who has been told by a doctor to avoid hard exercise, can use the sample numbers instead. The pulse numbers are for curiosity. They are not a health check.', 'Trækket om hjertet beder om 30 hop. Et barn, der er sygt, eller som en læge har frarådet hård motion, kan bruge eksempeltallene i stedet. Pulstallene er til for nysgerrighedens skyld. De er ikke et helbredstjek.', 'La jugada del corazón pide 30 saltos. Quien esté enfermo, o tenga indicación médica de evitar el ejercicio intenso, puede usar los números de ejemplo. Los números del pulso son para la curiosidad. No son un control de salud.'),
      li('The page works in English, Danish and Spanish. Each player keeps their own language, and switching keeps every answer.', 'Siden findes på engelsk, dansk og spansk. Hver spiller beholder sit eget sprog, og man mister ingen svar ved at skifte.', 'La página está en inglés, danés y español. Cada persona conserva su idioma, y al cambiar no se pierde ninguna respuesta.')),
    h('h2', { text: L('What each play trains', 'Hvad hvert træk træner', 'Qué se practica en cada jugada') }),
    h('div', { class: 'scroll-x' }, h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Play', 'Træk', 'Jugada'), L('Subjects', 'Fag', 'Materias'), L('The smart play', 'Det smarte træk', 'La jugada maestra')].map(t => h('th', { text: t })))),
      h('tbody', null, Q.map((q, i) => h('tr', null, h('td', { text: `${i + 1}. ${q.short}` }), h('td', { text: q.skills.join(', ') }), h('td', { text: q.idea.t })))))),
    h('h2', { text: L('Answers', 'Svar', 'Respuestas') }),
    h('p', { text: L('Best read after the child has tried.', 'Læs dem helst, efter at barnet har prøvet.', 'Mejor leerlas después de que lo haya intentado.') }),
    Q.map((q, i) => h('details', { class: 'key' }, h('summary', { text: `${i + 1}. ${q.title}` }), h('p', { text: q.key }), h('ol', null, keyList(q)))),
    h('h2', { text: L('Where things are simplified', 'Hvor tingene er forenklet', 'Dónde se ha simplificado') }),
    h('ul', { class: 'plain-list' }, SIMPLE().map(t => h('li', { text: t }))));

  // players on this device
  put(page, h('h2', { text: L('Players on this device', 'Spillere på denne enhed', 'Quién juega en este dispositivo') }),
    h('p', { text: memoryOnly ? L('This browser is not letting the page save, so progress will last only until the page is closed.', 'Browseren lader ikke siden gemme noget, så fremskridtet forsvinder, når siden lukkes.', 'Este navegador no deja que la página guarde nada, así que el progreso solo dura hasta que se cierre la página.')
      : L('Progress is kept in this browser on this device and nowhere else. Nothing a child types is sent anywhere. Clearing the browser’s site data erases it.', 'Fremskridtet gemmes kun i denne browser på denne enhed. Intet af det, barnet skriver, bliver sendt nogen steder hen. Hvis browserens webstedsdata slettes, forsvinder det.', 'El progreso se guarda solo en este navegador y en este dispositivo. Nada de lo que se escribe se envía a ninguna parte. Si se borran los datos del navegador, se pierde.') }));
  if (!DB.ex.length) put(page, h('p', { class: 'count', text: L('No players yet. Create one on the court page.', 'Ingen spillere endnu. Opret en på siden »Banen«.', 'Todavía no hay nadie. Elige un nombre en la página de la cancha.') }));
  for (const e of DB.ex) {
    const rows = Q.map((q, i) => {
      const p = peek(e, q.id);
      const sum = o => Object.values(o || {}).reduce((a, b) => a + (b === true ? 1 : (b | 0)), 0);
      return h('tr', null, h('td', { text: `${i + 1}. ${q.short}` }),
        h('td', { text: !p ? L('not started', 'ikke begyndt', 'sin empezar') : p.done ? L('found', 'fundet', 'encontrada') + (p.doneAt ? ' ' + p.doneAt : '') : L('in progress', 'i gang', 'en marcha') }),
        h('td', { text: p ? String(sum(p.h)) : '' }), h('td', { text: p ? String(sum(p.shown)) : '' }),
        h('td', { text: p && p.x.away ? L('yes', 'ja', 'sí') : '' }), h('td', { text: p && p.x.stretch ? L('yes', 'ja', 'sí') : '' }));
    });
    const code = h('textarea', { class: 'code-box', readonly: true, hidden: true, 'aria-label': L('Notebook code for ', 'Notesbogskode for ', 'Código del cuaderno de ') + e.name });
    const zone = h('div', { class: 'confirm' });
    const idle = () => swap(zone,
      h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'show-code', text: L('Show notebook code', 'Vis notesbogskode', 'Mostrar código del cuaderno'), onclick: () => {
        code.hidden = false; code.value = btoa(unescape(encodeURIComponent(JSON.stringify(e)))); code.select();
        try { navigator.clipboard.writeText(code.value).then(() => toast(L('Code copied.', 'Koden er kopieret.', 'Código copiado.')), () => {}); } catch (err) {}
      } }),
      h('button', { type: 'button', class: 'btn ghost small', text: L('Remove this player', 'Fjern denne spiller', 'Quitar a esta persona'), onclick: () => swap(zone,
        h('span', { text: L(`Remove ${e.name} and all their plays and writing from this device?`, `Fjern ${e.name} og alle spillerens træk og tekster fra denne enhed?`, `¿Quitar a ${e.name} y todas sus jugadas y textos de este dispositivo?`) }),
        h('button', { type: 'button', class: 'btn danger small', text: L('Yes, remove', 'Ja, fjern', 'Sí, quitar'), onclick: () => { DB.ex = DB.ex.filter(x => x !== e); if (DB.cur === e.id) DB.cur = DB.ex[0] ? DB.ex[0].id : null; pickLang(); save(true); render(); } }),
        h('button', { type: 'button', class: 'btn ghost small', text: L('Keep', 'Behold', 'Conservar'), onclick: idle })) }));
    idle();
    put(page, h('div', { class: 'card', style: 'display:grid;gap:.8rem' },
      h('h3', null, h('span', { class: 'dot', style: `--q:var(--h${e.hue});display:inline-block;vertical-align:-.3rem;margin-right:.5rem` }), h('span', { text: e.name })),
      h('div', { class: 'scroll-x' }, h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Play', 'Træk', 'Jugada'), L('Status', 'Status', 'Estado'), L('Hints', 'Ledetråde', 'Pistas'), L('Shown how', 'Fik vist hvordan', 'Vio la solución'), L('Tried away', 'Prøvet væk fra skærmen', 'Lo probó fuera'), L('Extra', 'Ekstra', 'Extra')].map(t => h('th', { text: t })))), h('tbody', null, rows))),
      zone, code));
  }
  // move progress between devices
  const paste = h('textarea', { class: 'code-box', id: 'import-code', placeholder: L('Paste a notebook code here', 'Indsæt en notesbogskode her', 'Pega aquí un código de cuaderno'), 'aria-label': L('Notebook code to add', 'Notesbogskode, der skal tilføjes', 'Código de cuaderno para añadir') });
  put(page, h('h2', { text: L('Move a player to another device', 'Flyt en spiller til en anden enhed', 'Pasar a alguien a otro dispositivo') }),
    h('p', { text: L('Show the notebook code on the old device, copy it, and paste it here on the new one.', 'Vis notesbogskoden på den gamle enhed, kopiér den, og indsæt den her på den nye.', 'Muestra el código del cuaderno en el dispositivo antiguo, cópialo y pégalo aquí en el nuevo.') }), paste,
    h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn ghost', 'data-act': 'add-code', text: L('Add player from code', 'Tilføj spiller fra kode', 'Añadir desde el código'), onclick: () => {
      try {
        const e = cleanExplorer(JSON.parse(decodeURIComponent(escape(atob(paste.value.trim())))));
        if (DB.ex.length >= 6) { toast(L('This device already has six players.', 'Der er allerede seks spillere på denne enhed.', 'Este dispositivo ya tiene seis personas.')); return; }
        e.id = newId(); DB.ex.push(e); DB.cur = e.id; pickLang(); save(true); toast(e.name + L(' has arrived.', ' er ankommet.', ' ha llegado.')); render();
      } catch (err) { toast(L('That code could not be read. Copy the whole code and try again.', 'Koden kunne ikke læses. Kopiér hele koden, og prøv igen.', 'No se ha podido leer el código. Copia el código entero y prueba otra vez.')); }
    } })));
  put(view, page);
};
