/* Views: the trail (home), the notebook, grown-ups. */
const STOPS = [ // x, y, colour zone, side of the label (1 right, -1 left)
  [118, 92, 1, 1], [316, 226, 2, -1], [140, 286, 2, 1], [300, 386, 3, -1], [128, 470, 4, 1], [318, 520, 4, -1], [150, 572, 4, 1], [312, 624, 1, -1]];
const NAME_A = () => L(['Quick', 'Quiet', 'Brave', 'Clever', 'Sunny', 'Curious', 'Patient', 'Bold'], ['Kvik', 'Stille', 'Modig', 'Klog', 'Glad', 'Nysgerrig', 'Tålmodig', 'Vaks'], ['Veloz', 'Valiente', 'Alegre', 'Audaz', 'Paciente', 'Amable', 'Genial', 'Ágil']);
const NAME_B = () => L(['Fox', 'Owl', 'Otter', 'Lynx', 'Heron', 'Badger', 'Hare', 'Falcon'], ['Ræv', 'Ugle', 'Odder', 'Los', 'Hejre', 'Grævling', 'Hare', 'Falk'], ['Zorro', 'Búho', 'Lince', 'Halcón', 'Nutria', 'Garza', 'Liebre', 'Ardilla']);
/* 'Quick Fox' in English and Danish; in Spanish the animal comes first: 'Zorro Veloz'. The Spanish describing words are the same for any animal. */
const pickName = () => { const a = NAME_A(), b = NAME_B(), x = a[Math.floor(Math.random() * a.length)], y = b[Math.floor(Math.random() * b.length)]; return LANG === 'es' ? y + ' ' + x : x + ' ' + y; };
/* 'Ada’s notebook'; in Danish 'Adas notesbog', or 'Jens’ notesbog' after s, x or z; in Spanish 'Cuaderno de Ada'. */
const bookTitle = name => L(name + '’s notebook', name + (/[sxz]$/i.test(name) ? '’' : 's') + ' notesbog', 'Cuaderno de ' + name);
const plain = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/\s+/g, ' ').trim(); };
const FOUND = () => L('★ Found', '★ Fundet', '★ Encontrado');

function trailMap(m) {
  const found = i => { const p = peek(m, i < 7 ? QIDS[i] : 'own'); return !!(p && p.done); };
  const wave = y => `M0 ${y}Q110 ${y - 18} 220 ${y}T440 ${y}V660H0Z`;
  let d = `M${STOPS[0][0]} ${STOPS[0][1]}`;
  for (let i = 1; i < STOPS.length; i++) { const [x0, y0] = STOPS[i - 1], [x1, y1] = STOPS[i], my = (y0 + y1) / 2; d += `C${x0} ${my} ${x1} ${my} ${x1} ${y1}`; }
  const tuft = (x, y) => PATH(`M${x} ${y}q-2 -8 -6 -11M${x} ${y}v-13M${x} ${y}q2 -8 6 -11`, 'deco');
  const fir = (x, y) => PATH(`M${x} ${y}l10 -26l10 26z`, 'decof');
  const leaf = (x, y, r) => s('ellipse', { cx: x, cy: y, rx: 7, ry: 3.4, class: 'decof', transform: `rotate(${r} ${x} ${y})` });
  const svg = s('svg', { viewBox: '0 0 440 660', role: 'group', 'aria-label': L('The trail: seven stops through a year, and one more', 'Stien: syv stop gennem et år og ét stop mere', 'El sendero: siete paradas a lo largo de un año, y una más') },
    s('rect', { x: 0, y: 0, width: 440, height: 660, class: 'zone1' }), PATH(wave(185), 'zone2'), PATH(wave(330), 'zone3'), PATH(wave(440), 'zone4'), PATH(wave(604), 'zone1'),
    flowerPic(250, 58, 0), flowerPic(292, 112, 2), flowerPic(52, 150, 3), flowerPic(380, 70, 1), tuft(196, 132), tuft(404, 150),
    tuft(40, 246), tuft(388, 292), tuft(56, 316),s('g', { transform: 'translate(396 216)' }, [0, 45, 90, 135, 180, 225, 270, 315].map(a => line(R2(13 * Math.cos(a * DEG)), R2(13 * Math.sin(a * DEG)), R2(18 * Math.cos(a * DEG)), R2(18 * Math.sin(a * DEG)), 'deco')), C(0, 0, 9, 'decof')),
    leaf(60, 398, -30), leaf(96, 356, 40), leaf(392, 418, 20), leaf(186, 424, -55), leaf(404, 352, -20),
    fir(30, 560), fir(56, 548), fir(396, 512), fir(278, 484),[[70, 500], [378, 566], [262, 566], [414, 548], [352, 590], [30, 598], [226, 606], [96, 536]].map(p => C(p[0], p[1], 2.2, 'f-flake')),
    flowerPic(72, 636, 2), flowerPic(214, 644, 0), tuft(396, 648),
    txt(424, 30, L('Spring', 'Forår', 'Primavera'), 'season end'), txt(18, 214, L('Summer', 'Sommer', 'Verano'), 'season'), txt(18, 362, L('Autumn', 'Efterår', 'Otoño'), 'season'), txt(424, 462, L('Winter', 'Vinter', 'Invierno'), 'season end'),
    PATH(d, 'path'));
  STOPS.forEach(([x, y, zone, side], i) => {
    const q = Q[i], id = q ? q.id : 'own';
    const locked = !q && foundCount(m) < 7;
    const g = s('g', { class: `stop qc q-${id}${found(i) ? ' found' : ''}${locked ? ' locked' : ''}${justFound === id ? ' just' : ''}`, transform: `translate(${x} ${y})`, style: `--zc:var(--z${zone})`, 'data-stop': id },
      C(0, 0, 27, 'disc'), s('g', { transform: 'scale(1.12)' }, ICON[id]()),
      found(i) ? [C(20, 20, 9, 'badge'), PATH('M15.6 20l3.2 3.4l5.8 -6.4', 'badge-t')] : null,
      s('text', { class: 'lbl', x: side * 38, y: 5, 'text-anchor': side > 0 ? 'start' : 'end' }, q ? `${i + 1} · ${q.short}` : L('8 · Yours', '8 · Din egen', '8 · El tuyo')));
    hit(g, q ? `${i + 1}. ${q.title}${found(i) ? L(' (found)', ' (fundet)', ' (encontrado)') : ''}` : L('Secret number 8: your own', 'Hemmelighed nummer 8: din egen', 'Secreto número 8: el tuyo') + (locked ? L(' (opens when you have found all seven)', ' (åbner, når du har fundet alle syv)', ' (se abre cuando encuentres los siete)') : ''), () => {
      if (!m) { askForExplorer(); return; }
      if (locked) { toast(L('Secret number 8 opens when you have found all seven.', 'Hemmelighed nummer 8 åbner, når du har fundet alle syv.', 'El secreto número 8 se abre cuando encuentres los siete.')); return; }
      go(id);
    });
    put(svg, g);
  });
  const n = foundCount(m);
  return h('figure', { class: 'trail' }, svg,
    h('figcaption', { text: !m ? L('Seven stops through a year, and one more.', 'Syv stop gennem et år og ét stop mere.', 'Siete paradas a lo largo de un año, y una más.')
      : n === 0 ? L('No secrets found yet. Start anywhere.', 'Ingen hemmeligheder er fundet endnu. Begynd, hvor du vil.', 'Aún no has encontrado ningún secreto. Empieza por donde quieras.')
      : n < 7 ? L(`${n} of 7 secrets found.`, `${n} af 7 hemmeligheder er fundet.`, `${n} de 7 secretos encontrados.`)
      : found(7) ? L('All eight secrets found.', 'Alle otte hemmeligheder er fundet.', 'Ya tienes los ocho secretos.') : L('All seven found. One more is waiting, and it is yours.', 'Alle syv er fundet. Der venter én til, og den er din.', 'Ya tienes los siete. Queda uno más, y es tuyo.') }));
}
function askForExplorer() {
  const f = $('#ex-name'); if (f) { f.focus(); f.scrollIntoView({ behavior: noMotion() ? 'auto' : 'smooth', block: 'center' }); }
  toast(L('First pick a codename, so your secrets are saved.', 'Vælg først et kodenavn, så dine hemmeligheder bliver gemt.', 'Primero elige un nombre en clave, para guardar tus secretos.'));
}

function explorerCard() {
  let hue = 1 + (DB.ex.length % 8);
  const name = h('input', { id: 'ex-name', class: 'text-in', maxlength: 24, autocomplete: 'off', placeholder: L('For example ', 'For eksempel ', 'Por ejemplo, ') + pickName() });
  const msg = h('p', { class: 'count', 'aria-live': 'polite' });
  const sw = [1, 2, 3, 4, 5, 6, 7, 8].map(k => h('button', { type: 'button', class: 'swatch', style: `--q:var(--h${k})`, 'aria-label': L('Colour ', 'Farve ', 'Color ') + k, 'aria-pressed': k === hue ? 'true' : 'false',
    onclick: () => { hue = k; sw.forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === k ? 'true' : 'false')); } }));
  return h('form', { class: 'card explorer-card', id: 'explorer-form', onsubmit: e => {
    e.preventDefault();
    if (!name.value.trim()) { msg.textContent = L('Type a codename, or press “Suggest one”.', 'Skriv et kodenavn, eller tryk på »Foreslå et«.', 'Escribe un nombre en clave o toca «Proponer uno».'); name.focus(); return; }
    addExplorer(name.value, hue); wantNew = false; render();
  } },
    h('h2', { text: DB.ex.length ? L('One more explorer', 'En opdager mere', 'Alguien más') : L('Who is on the trail today?', 'Hvem er på tur i dag?', '¿Quién sale hoy al sendero?') }),
    h('p', { text: L('Pick a codename. Your secrets and your writing are saved under it, on this device only.', 'Vælg et kodenavn. Dine hemmeligheder og dine tekster bliver gemt under navnet. De bliver kun gemt på den her computer, tablet eller telefon.', 'Elige un nombre en clave. Tus secretos y lo que escribas se guardan con ese nombre, solo en este dispositivo.') }),
    h('div', { class: 'ctl' }, h('label', { for: 'ex-name', text: L('Codename', 'Kodenavn', 'Nombre en clave') }),
      h('div', { class: 'row' }, name, h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'suggest', text: L('Suggest one', 'Foreslå et', 'Proponer uno'), onclick: () => { name.value = pickName(); msg.textContent = ''; } }))),
    h('div', { class: 'ctl' }, h('span', { text: L('Colour', 'Farve', 'Color') }), h('div', { class: 'swatches', role: 'group', 'aria-label': L('Colour', 'Farve', 'Color') }, sw)),
    h('div', { class: 'row' }, h('button', { type: 'submit', class: 'btn', 'data-act': 'begin', text: L('Start', 'Start', 'Empezar') }),
      DB.ex.length ? h('button', { type: 'button', class: 'btn ghost', text: L('Cancel', 'Annuller', 'Cancelar'), onclick: () => { wantNew = false; render(); } }) : null), msg);
}

VIEWS.trail = view => {
  const m = me();
  const list = h('ol', { class: 'things' }, Q.map(q => {
    const p = peek(m, q.id), total = q.steps.length + 1;
    const state = p && p.done ? 'lit' : (p && (p.max > 0 || Object.keys(p.a).length) ? 'going' : '');
    return h('li', null, h('a', { class: `thing qc q-${q.id} ${state}`, href: '#' + q.id, 'data-thing': q.id, onclick: e => { if (!m) { e.preventDefault(); askForExplorer(); } } },
      medal(q.id, state === 'lit'),
      h('span', { class: 't' }, h('strong', { text: q.title }), h('small', { text: `${q.short} · ${q.season}` })),
      h('span', { class: 'status', text: state === 'lit' ? FOUND() : state === 'going' ? L(`Step ${Math.min(p.s + 1, total)} of ${total}`, `Trin ${Math.min(p.s + 1, total)} af ${total}`, `Paso ${Math.min(p.s + 1, total)} de ${total}`) : L('Start', 'Start', 'Empezar') })));
  }));
  const p8 = peek(m, 'own'), open8 = m && foundCount(m) === 7, done8 = !!(p8 && p8.done);
  const own = h(open8 ? 'a' : 'div', { class: `thing qc q-own ${done8 ? 'lit' : ''} ${open8 ? '' : 'locked'}`, href: open8 ? '#own' : null, 'data-thing': 'own' },
    medal('own', done8),
    h('span', { class: 't' }, h('strong', { text: OWN_TITLE() }), h('small', { text: open8 ? L('You · outdoors', 'Dig · udenfor', 'Tú · al aire libre') : L('Opens when all seven are found', 'Åbner, når alle syv er fundet', 'Se abre cuando encuentres los siete') })),
    h('span', { class: 'status', text: done8 ? FOUND() : open8 ? L('Open', 'Åben', 'Abierto') : L('Locked', 'Låst', 'Cerrado') }));
  put(view,
    h('section', { class: 'hero' },
      h('p', { class: 'eyebrow', text: L('Seven nature mysteries · from age 9', 'Syv gåder fra naturen · fra 9 år', 'Siete misterios de la naturaleza · a partir de 9 años') }),
      h('h1', { text: TITLE() }),
      h('p', { class: 'lede', text: L('Animals and plants keep secrets. A bee can give directions. A cricket can tell the temperature. Can you find out how?', 'Dyr og planter har hemmeligheder. En bi kan vise vej. En fårekylling kan fortælle, hvor varmt det er. Kan du finde ud af hvordan?', 'Los animales y las plantas guardan secretos. Una abeja puede indicar el camino. Un grillo puede decir la temperatura. ¿Descubres cómo?') })),
    h('div', { class: 'sky-grid' }, trailMap(m),
      h('div', { class: 'things' }, (!m || wantNew) ? explorerCard() : null, list, own)),
    h('section', { class: 'how', 'aria-label': L('How it works', 'Sådan foregår det', 'Cómo funciona') },
      h('div', null, h('h3', { text: L('Guess', 'Giv et bud', 'Tu idea') }), h('p', { text: L('First you guess. No guess is ever marked wrong.', 'Først giver du et bud. Du får aldrig en fejl for et bud.', 'Primero dices lo que crees. Una idea nunca se marca como error.') })),
      h('div', null, h('h3', { text: L('Try', 'Prøv', 'Prueba') }), h('p', { text: L('Then you test it in a small lab on the page.', 'Så tester du det i et lille forsøg på siden.', 'Luego lo compruebas en un pequeño experimento.') })),
      h('div', null, h('h3', { text: L('Tell', 'Fortæl', 'Explica') }), h('p', { text: L('Last, you tell it in your own words. It goes into your notebook.', 'Til sidst fortæller du det med dine egne ord. Det kommer i din notesbog.', 'Al final lo explicas con tus palabras. Se guarda en tu cuaderno.') })),
      h('div', null, h('h3', { text: L('No clock', 'Intet ur', 'Sin reloj') }), h('p', { text: L('Take your time. Hints are free. One secret a day is plenty.', 'Tag dig god tid. Ledetråde er gratis. Én hemmelighed om dagen er rigeligt.', 'Tómate tu tiempo. Las pistas son gratis. Con un secreto al día basta.') }))));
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
      p && p.done ? [h('p', { class: 'big-idea' }, h('strong', { text: L('The secret: ', 'Hemmeligheden: ', 'El secreto: ') }), q.idea.t + '.'), threeWords(q)] : null,
      text ? h('blockquote', { text }) : h('p', { class: 'none' }, L('Nothing written yet. ', 'Der er ikke skrevet noget endnu. ', 'Aún no hay nada escrito. '), h('a', { href: '#' + q.id, text: L('Open this secret', 'Gå til hemmeligheden', 'Abrir este secreto') }), '.')));
  });
  const p8 = peek(m, 'own'), t8 = p8 && typeof p8.text.found === 'string' ? p8.text.found.trim() : '', a8 = p8 && typeof p8.text.ask === 'string' ? p8.text.ask.trim() : '';
  if (t8) {
    const mine = L('My own wild secret', 'Min egen vilde hemmelighed', 'Mi propio secreto salvaje'), still = L('A question I still have: ', 'Et spørgsmål, jeg stadig har: ', 'Una pregunta que todavía tengo: ');
    any = true; out.push('8. ' + mine, t8, a8 ? still + a8 : '');
    put(page, h('section', { class: 'entry qc q-own' }, h('div', { class: 'qtitle' }, medal('own', !!p8.done), h('h2', { text: '8. ' + mine })), h('blockquote', { text: t8 }),
      a8 ? h('p', { class: 'big-idea' }, h('strong', { text: still }), a8) : null));
  }
  if (any) {
    const box = h('textarea', { class: 'code-box', readonly: true, hidden: true, 'aria-label': L('Your notebook as plain text', 'Din notesbog som ren tekst', 'Tu cuaderno como texto') });
    put(page, h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn ghost', 'data-act': 'copy-book', text: L('Copy my notebook', 'Kopiér min notesbog', 'Copiar mi cuaderno'), onclick: () => {
      const text = out.join('\n');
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
    h('p', { class: 'eyebrow', text: L('For grown-ups', 'Til de voksne', 'Para adultos') }), h('h1', { text: L('How to use this trail', 'Sådan bruger I stien', 'Cómo usar este sendero') }),
    h('p', { class: 'lede', text: L('Seven short nature investigations for a child of about nine. Each takes 10 to 15 minutes: a guess, a small lab, two or three questions and one sentence of writing. An eighth stop sends the child outdoors.',
      'Syv korte undersøgelser af naturen for et barn på omkring ni år. Hver tager 10 til 15 minutter: et bud, et lille forsøg, to-tre spørgsmål og én sætning, barnet selv skriver. Et ottende stop sender barnet udenfor.',
      'Siete pequeñas investigaciones sobre la naturaleza para quien tenga unos nueve años. Cada una dura de 10 a 15 minutos: una idea previa, un pequeño experimento, dos o tres preguntas y una frase escrita. Una octava parada invita a salir al aire libre.') }),
    h('h2', { text: L('Helping without taking over', 'Hjælp uden at tage over', 'Ayudar sin dar la solución') }),
    h('ul', { class: 'plain-list' },
      li('The text is short on purpose. Let the child read it aloud, and help with a word only when asked.', 'Teksten er kort med vilje. Lad barnet læse den højt, og hjælp kun med et ord, når barnet beder om det.', 'El texto es corto a propósito. Deja que lo lea en voz alta y ayuda con una palabra solo si te lo pide.'),
      li('A guess is never marked wrong. A good question afterwards: “What made you change your mind?”', 'Et bud bliver aldrig markeret som forkert. Et godt spørgsmål bagefter: »Hvad fik dig til at skifte mening?«', 'Una idea previa nunca se marca como error. Una buena pregunta después: «¿Qué te hizo cambiar de opinión?»'),
      li('Hints are part of the design. A child who takes a hint and then gets there has done the thinking.', 'Ledetrådene er en del af idéen. Et barn, der bruger en ledetråd og så når frem, har selv gjort tænkearbejdet.', 'Las pistas forman parte del diseño. Quien usa una pista y luego llega a la respuesta ha pensado por su cuenta.'),
      li('Stop while it is still fun. One secret a day is plenty. Each ends with something to do away from the screen and a question for dinner.', 'Stop, mens det stadig er sjovt. Én hemmelighed om dagen er rigeligt. Hver slutter med noget, man kan gøre væk fra skærmen, og et spørgsmål til middagsbordet.', 'Es mejor parar mientras siga siendo divertido. Con un secreto al día basta. Cada uno termina con algo que hacer lejos de la pantalla y una pregunta para la cena.'),
      li('The page works in English, Danish and Spanish. Each explorer keeps their own language, and switching keeps every answer.', 'Siden findes på engelsk, dansk og spansk. Hver opdager beholder sit eget sprog, og man mister ingen svar ved at skifte.', 'La página está en inglés, danés y español. Cada persona conserva su idioma, y al cambiar no se pierde ninguna respuesta.')),
    h('h2', { text: L('What each secret trains', 'Hvad hver hemmelighed træner', 'Qué se practica en cada secreto') }),
    h('div', { class: 'scroll-x' }, h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Secret', 'Hemmelighed', 'Secreto'), L('Subjects', 'Fag', 'Materias'), L('The idea', 'Idéen', 'Idea principal')].map(t => h('th', { text: t })))),
      h('tbody', null, Q.map((q, i) => h('tr', null, h('td', { text: `${i + 1}. ${q.short}` }), h('td', { text: q.skills.join(', ') }), h('td', { text: q.idea.t })))))),
    h('h2', { text: L('Answers', 'Svar', 'Respuestas') }),
    h('p', { text: L('Best read after the child has tried.', 'Læs dem helst, efter at barnet har prøvet.', 'Mejor leerlas después de que lo haya intentado.') }),
    Q.map((q, i) => h('details', { class: 'key' }, h('summary', { text: `${i + 1}. ${q.title}` }), h('p', { text: q.key }), h('ol', null, keyList(q)))),
    h('h2', { text: L('Where things are simplified', 'Hvor tingene er forenklet', 'Dónde se ha simplificado') }),
    h('ul', { class: 'plain-list' },
      li('Bees: one second of wiggling is treated as 1 km. For real bees it is nearer 700 m, and it differs between kinds of bee. The dance can also show directions between the four used here. Karl von Frisch shared his Nobel Prize with two other researchers.', 'Bier: Ét sekunds vrikken regnes her som 1 km. Hos rigtige bier er det nærmere 700 m, og det er forskelligt fra den ene slags bi til den anden. Dansen kan også vise retninger mellem de fire, der bruges her. Karl von Frisch delte sin nobelpris med to andre forskere.', 'Abejas: un segundo de meneo cuenta aquí como 1 km. En las abejas de verdad se acerca más a 700 m, y cambia de una clase de abeja a otra. El baile también puede indicar direcciones intermedias entre las cuatro que se usan aquí. Karl von Frisch compartió su Premio Nobel con otros dos investigadores.'),
      li('Ants: the numbers in the lab come from a simple model with ten ants. Real colonies are messier, and not every kind of ant lays a scent trail. Where they do, the short path wins for the same reason.', 'Myrer: Tallene i forsøget kommer fra en enkel model med ti myrer. I virkeligheden går det mere rodet til, og ikke alle slags myrer lægger duftspor. Hos dem, der gør, vinder den korte vej af samme grund.', 'Hormigas: los números del experimento salen de un modelo sencillo con diez hormigas. Las colonias de verdad son más desordenadas, y no todas las clases de hormigas dejan un rastro de olor. Donde lo hacen, el camino corto gana por la misma razón.'),
      li('Crickets: “chirps in 8 seconds plus 5” is a rounded form of Dolbear’s rule of 1897. Dolbear named no species. The rule was later matched to the snowy tree cricket of North America, and even there it can read a degree or two high. The page says the rule is not exact.', 'Fårekyllinger: »Pip på 8 sekunder plus 5« er en afrundet udgave af Dolbears regel fra 1897. Dolbear nævnte ingen art. Reglen er senere blevet knyttet til en nordamerikansk træfårekylling (på engelsk »snowy tree cricket«), og selv dér kan den vise en grad eller to for meget. På siden står der, at reglen ikke er helt præcis.', 'Grillos: «chirridos en 8 segundos más 5» es una versión redondeada de la regla de Dolbear, de 1897. Dolbear no nombró ninguna especie. Después se relacionó la regla con un grillo arborícola de Norteamérica (en inglés, «snowy tree cricket»), y aun en ese caso puede marcar uno o dos grados de más. La página dice que la regla no es exacta.'),
      li('Trees: the pine and its ring widths are invented; the dry summer of 2018 is real. The Viking ship is Skuldelev 2, built of oak felled near Dublin in 1042 and later sunk on purpose to block the way to Roskilde. The year comes from its keelson, the long timber along the bottom, which the page calls a plank. The bar pattern in the lab is invented.', 'Træer: Fyrretræet og bredden af dets årringe er opdigtet; den tørre sommer i 2018 fandt faktisk sted. Vikingeskibet er Skuldelev 2, bygget af egetræ, der blev fældet ved Dublin i 1042, og senere sænket med vilje for at spærre sejlrenden ind til Roskilde. Årstallet kommer fra kølsvinet, den lange bjælke i bunden af skibet. Her på siden kaldes den en planke. Mønsteret af søjler i forsøget er opdigtet.', 'Árboles: el pino y la anchura de sus anillos son inventados; el verano seco de 2018 es real. El barco vikingo es el Skuldelev 2, construido con roble talado cerca de Dublín en 1042 y hundido más tarde a propósito para cerrar el paso hacia Roskilde. El año sale de su sobrequilla, la viga larga del fondo, que la página llama tablón. El dibujo de barras del experimento es inventado.'),
      li('Birds: the five looks are invented. Writing down the highest number seen at one time is the real rule of garden bird counts. The British count is the RSPB Big Garden Birdwatch. The worldwide one, four days each February, is the Great Backyard Bird Count; a grown-up sends in the list.', 'Fugle: De fem kig er opdigtet. At skrive det største antal, man ser på én gang, er den regel, der faktisk bruges ved fugletællinger i haver. Den britiske tælling hedder RSPB Big Garden Birdwatch. Den, der dækker hele verden fire dage i februar, hedder Great Backyard Bird Count; en voksen sender listen ind.', 'Pájaros: los cinco vistazos son inventados. Anotar el mayor número visto a la vez es la regla real de los recuentos de aves de jardín. El recuento británico es el Big Garden Birdwatch de la RSPB. El mundial, cuatro días cada febrero, es el Great Backyard Bird Count; una persona adulta envía la lista.'),
      li('Tracks and snowflakes: the prints and the snow star are drawn tidily. Real prints are less clear. Most real snowflakes are small lumps or needles. Wilson Bentley’s photo of 1885 was not the very first: Johann Flögel in Germany took one in 1879.', 'Spor og snefnug: Aftrykkene og snestjernen er tegnet pænt. Rigtige aftryk er mindre tydelige. De fleste rigtige snefnug er små klumper eller nåle. Wilson Bentleys foto fra 1885 var ikke det allerførste: Johann Flögel i Tyskland tog et i 1879.', 'Huellas y copos: las huellas y la estrella de nieve están dibujadas con limpieza. Las huellas de verdad son menos claras. La mayoría de los copos de verdad son bolitas o agujas. La foto de Wilson Bentley de 1885 no fue la primera: Johann Flögel tomó una en Alemania en 1879.')));

  // explorers on this device
  put(page, h('h2', { text: L('Explorers on this device', 'Opdagere på denne enhed', 'Quién explora en este dispositivo') }),
    h('p', { text: memoryOnly ? L('This browser is not letting the page save, so progress will last only until the page is closed.', 'Browseren lader ikke siden gemme noget, så fremskridtet forsvinder, når siden lukkes.', 'Este navegador no deja que la página guarde nada, así que el progreso solo dura hasta que se cierre la página.')
      : L('Progress is kept in this browser on this device and nowhere else. Nothing a child types is sent anywhere. Clearing the browser’s site data erases it.', 'Fremskridtet gemmes kun i denne browser på denne enhed. Intet af det, barnet skriver, bliver sendt nogen steder hen. Hvis browserens webstedsdata slettes, forsvinder det.', 'El progreso se guarda solo en este navegador y en este dispositivo. Nada de lo que se escribe se envía a ningún sitio. Si se borran los datos del navegador, se pierde.') }));
  if (!DB.ex.length) put(page, h('p', { class: 'count', text: L('No explorers yet. Create one on the trail page.', 'Ingen opdagere endnu. Opret en på siden »Stien«.', 'Todavía no hay nadie. Crea un nombre en clave en la página del sendero.') }));
  for (const e of DB.ex) {
    const rows = Q.map((q, i) => {
      const p = peek(e, q.id);
      const sum = o => Object.values(o || {}).reduce((a, b) => a + (b === true ? 1 : (b | 0)), 0);
      return h('tr', null, h('td', { text: `${i + 1}. ${q.short}` }),
        h('td', { text: !p ? L('not started', 'ikke begyndt', 'sin empezar') : p.done ? L('found', 'fundet', 'encontrado') + (p.doneAt ? ' ' + p.doneAt : '') : L('in progress', 'i gang', 'en marcha') }),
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
      h('button', { type: 'button', class: 'btn ghost small', text: L('Remove this explorer', 'Fjern denne opdager', 'Quitar a esta persona'), onclick: () => swap(zone,
        h('span', { text: L(`Remove ${e.name} and all their secrets and writing from this device?`, `Fjern ${e.name} og alle opdagerens hemmeligheder og tekster fra denne enhed?`, `¿Quitar a ${e.name} y todos sus secretos y textos de este dispositivo?`) }),
        h('button', { type: 'button', class: 'btn danger small', text: L('Yes, remove', 'Ja, fjern', 'Sí, quitar'), onclick: () => { DB.ex = DB.ex.filter(x => x !== e); if (DB.cur === e.id) DB.cur = DB.ex[0] ? DB.ex[0].id : null; pickLang(); save(true); render(); } }),
        h('button', { type: 'button', class: 'btn ghost small', text: L('Keep', 'Behold', 'Conservar'), onclick: idle })) }));
    idle();
    put(page, h('div', { class: 'card', style: 'display:grid;gap:.8rem' },
      h('h3', null, h('span', { class: 'dot', style: `--q:var(--h${e.hue});display:inline-block;vertical-align:-.3rem;margin-right:.5rem` }), h('span', { text: e.name })),
      h('div', { class: 'scroll-x' }, h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Secret', 'Hemmelighed', 'Secreto'), L('Status', 'Status', 'Estado'), L('Hints', 'Ledetråde', 'Pistas'), L('Shown how', 'Fik vist hvordan', 'Vio la solución'), L('Tried away', 'Prøvet væk fra skærmen', 'Lo probó fuera'), L('Extra', 'Ekstra', 'Extra')].map(t => h('th', { text: t })))), h('tbody', null, rows))),
      zone, code));
  }
  // move progress between devices
  const paste = h('textarea', { class: 'code-box', id: 'import-code', placeholder: L('Paste a notebook code here', 'Indsæt en notesbogskode her', 'Pega aquí un código de cuaderno'), 'aria-label': L('Notebook code to add', 'Notesbogskode, der skal tilføjes', 'Código de cuaderno para añadir') });
  put(page, h('h2', { text: L('Move an explorer to another device', 'Flyt en opdager til en anden enhed', 'Pasar a alguien a otro dispositivo') }),
    h('p', { text: L('Show the notebook code on the old device, copy it, and paste it here on the new one.', 'Vis notesbogskoden på den gamle enhed, kopiér den, og indsæt den her på den nye.', 'Muestra el código del cuaderno en el dispositivo antiguo, cópialo y pégalo aquí en el nuevo.') }), paste,
    h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn ghost', 'data-act': 'add-code', text: L('Add explorer from code', 'Tilføj opdager fra kode', 'Añadir desde el código'), onclick: () => {
      try {
        const e = cleanExplorer(JSON.parse(decodeURIComponent(escape(atob(paste.value.trim())))));
        if (DB.ex.length >= 6) { toast(L('This device already has six explorers.', 'Der er allerede seks opdagere på denne enhed.', 'Este dispositivo ya tiene seis personas.')); return; }
        e.id = newId(); DB.ex.push(e); DB.cur = e.id; pickLang(); save(true); toast(e.name + L(' has arrived.', ' er ankommet.', ' ha llegado.')); render();
      } catch (err) { toast(L('That code could not be read. Copy the whole code and try again.', 'Koden kunne ikke læses. Kopiér hele koden, og prøv igen.', 'No se ha podido leer el código. Copia el código entero y prueba otra vez.')); }
    } })));
  put(view, page);
};
