/* Views: the court (home), the notebook, grown-ups. */
/* A stylised court navigation diagram, not a scale drawing of an NBA court. */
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
    return h('li', null, h('a', { class: `thing has-player-art qc q-${q.id} ${state}`, href: '#' + q.id, 'data-thing': q.id, onclick: e => { if (!m) { e.preventDefault(); askForExplorer(); } } },
      questPortrait(q, state === 'lit'),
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
      h('p', { class: 'eyebrow', text: L('Real teams. Big questions. Your ideas.', 'Rigtige hold. Store spørgsmål. Dine idéer.', 'Equipos reales. Grandes preguntas. Tus ideas.') }),
      h('h1', { text: TITLE() }),
      h('p', { class: 'lede', text: L('Can Curry score more with fewer baskets? Can a team lose and still reach the playoffs? Step inside the NBA. Try the puzzles and find out.',
        'Kan Curry score flere point med færre scoringer? Kan et hold tabe og stadig nå slutspillet? Gå på opdagelse i NBA. Prøv gåderne, og find svarene.',
        '¿Puede Curry sumar más puntos con menos canastas? ¿Puede un equipo perder y llegar a los playoffs? Explora la NBA. Prueba los retos y descúbrelo.') }),
      h('div', { class: 'season-strip' }, h('span', { class: 'season-label', text: L('2024–25 NBA snapshot', 'NBA i 2024–25', 'La NBA en 2024–25') }),
        h('span', null, h('b', { text: '30' }), L('teams', 'hold', 'equipos')),
        h('span', null, h('b', { text: '2' }), L('conferences', 'konferencer', 'conferencias')),
        h('span', null, h('b', { text: '7' }), L('quests', 'gåder', 'retos'))),
      h('p', { class: 'season-note', text: L('Real names and rules from that season. Practice scores are made up and labelled. No timer. Start anywhere.',
        'Rigtige navne og regler fra den sæson. Øvetal er opdigtede og mærket som øvetal. Intet tidspres. Begynd, hvor du vil.',
        'Nombres y reglas reales de esa temporada. Los datos de práctica son inventados y están marcados. Sin cronómetro. Empieza por donde quieras.') })),
    playerGallery(m),
    h('div', { class: 'sky-grid' }, courtMap(m),
      h('div', { class: 'things' }, (!m || wantNew) ? explorerCard() : null, list, own)),
    h('section', { class: 'how', 'aria-label': L('How it works', 'Sådan foregår det', 'Cómo funciona') },
      how(L('Guess', 'Giv et bud', 'Tu idea'), L('First you guess. No guess is ever marked wrong.', 'Først giver du et bud. Du får aldrig en fejl for et bud.', 'Primero dices lo que crees. Una idea nunca se marca como error.')),
      how(L('Try', 'Prøv', 'Prueba'), L('Then you test it in a small lab on the page.', 'Så tester du det i et lille forsøg på siden.', 'Luego lo compruebas en un pequeño experimento.')),
      how(L('Tell', 'Fortæl', 'Explica'), L('Then you tell it in your own words. It goes into your notebook.', 'Så fortæller du det med dine egne ord. Det kommer i din notesbog.', 'Luego lo explicas con tus palabras. Se guarda en tu cuaderno.')),
      how(L('Move', 'Rør dig', 'Muévete'), L('Take an idea off screen: use cards, a ball, or a friend.', 'Prøv idéen væk fra skærmen: med kort, en bold eller en ven.', 'Prueba una idea fuera de la pantalla: con tarjetas, un balón o alguien más.')),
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
    h('p', { class: 'eyebrow', text: L('For grown-ups', 'Til de voksne', 'Para adultos') }),
    h('h1', { text: L('A small NBA learning lab', 'Et lille NBA-læringsværksted', 'Un pequeño laboratorio NBA') }),
    h('p', { class: 'lede', text: L('Seven short investigations for curious children from about nine. Allow roughly 10–15 minutes for one quest, with help as needed. Each starts with a guess, offers a model to explore, and ends with an explanation in the child’s own words. The eighth stop is an optional real-life practice experiment.',
      'Syv korte undersøgelser for nysgerrige børn fra omkring ni år. Sæt cirka 10–15 minutter af til én gåde, og hjælp efter behov. Hver gåde starter med et bud, giver en model at undersøge og slutter med barnets egen forklaring. Det ottende stop er et valgfrit øveforsøg væk fra skærmen.',
      'Siete investigaciones breves para niños curiosos desde unos nueve años. Calcula unos 10–15 minutos por reto, con ayuda cuando haga falta. Cada reto empieza con una idea, ofrece un modelo para explorar y termina con una explicación propia. La octava parada es un experimento opcional de práctica real.') }),
    h('h2', { text: L('Helping without taking over', 'Hjælp uden at tage over', 'Ayudar sin dar la solución') }),
    h('ul', { class: 'plain-list' },
      li('Ask what they notice before asking for a number. Welcome a picture, counters, or another valid method.', 'Spørg, hvad barnet lægger mærke til, før du beder om et tal. Brug gerne en tegning, brikker eller en anden gyldig metode.', 'Pregunta qué observa antes de pedir un número. Acepta dibujos, fichas u otro método válido.'),
      li('Guesses can change. “Show the answer” is available after a guess. Hints and explanations are part of learning.', 'Man må ændre sit bud. »Vis svaret« er tilgængelig efter et bud. Ledetråde og forklaringer er en del af læringen.', 'Las ideas pueden cambiar. «Ver la respuesta» está disponible después de elegir. Las pistas y explicaciones forman parte del aprendizaje.'),
      li('One quest is enough. Stop at a good point, and leave time for movement, friends, and free play.', 'Én gåde er nok. Stop et godt sted, og giv plads til bevægelse, venner og fri leg.', 'Un reto es suficiente. Para en un buen momento y deja tiempo para moverse, ver amigos y jugar libremente.'),
      li('Praise careful checking, useful questions, and revision. Never compare siblings or use speed as a measure of worth.', 'Ros omhyggelig kontrol, gode spørgsmål og rettelser. Sammenlign ikke søskende, og brug ikke fart som mål for værdi.', 'Valora comprobar, preguntar y revisar. No compares hermanos ni uses la rapidez para medir su valor.'),
      li('English, Danish and Spanish are available. Switching language keeps the player’s work.', 'Siden findes på engelsk, dansk og spansk. Sprogskift bevarer spillerens arbejde.', 'Disponible en inglés, danés y español. Cambiar de idioma conserva el trabajo.')),
    h('h2', { text: L('What each quest trains', 'Hvad hver gåde træner', 'Qué practica cada reto') }),
    labTable([L('Quest','Gåde','Reto'), L('Subjects','Fag','Materias'), L('Thinking habit','Tænkevane','Forma de pensar')], Q.map((q,i) => [i+1 + '. ' + q.short, q.skills.join(', '), q.idea.t])),
    h('h2', { text: L('Answers', 'Svar', 'Respuestas') }),
    h('p', { text: L('Open after the child has tried, or when an explanation would help.', 'Åbn, når barnet har prøvet, eller når en forklaring vil hjælpe.', 'Abre después de que lo intente, o cuando una explicación ayude.') }),
    Q.map((q,i) => h('details', { class: 'key' }, h('summary', { text: i+1 + '. ' + q.title }), h('p', { text: q.key }), h('ol', null, keyList(q)))),
    h('h2', { text: L('Real facts and practice models', 'Rigtige fakta og øvemodeller', 'Datos reales y modelos de práctica') }),
    h('p', { text: L('This is a fixed 2024–25 snapshot, including the 2024 NBA Cup and 2025 postseason. It is not a live roster or standings service. Our models and questions are original educational activities; this is not an official NBA resource.',
      'Dette er et fast billede af 2024–25 med NBA Cup 2024 og slutspillet i 2025. Det er ikke en liveoversigt over spillere eller stillinger. Modeller og spørgsmål er vores egne læringsaktiviteter; siden er ikke en officiel NBA-ressource.',
      'Es una imagen fija de 2024–25, con la NBA Cup de 2024 y la postemporada de 2025. No ofrece plantillas ni clasificaciones en directo. Los modelos y preguntas son actividades educativas originales; no es un recurso oficial de la NBA.') }),
    h('p', { text: L('The four player pictures are original AI-generated illustrations, not photographs of real games. Names and teams follow the 2024–25 snapshot; the artwork is not an NBA or player endorsement.', 'De fire spillerbilleder er originale AI-genererede illustrationer, ikke fotografier fra rigtige kampe. Navne og hold følger 2024–25. Billederne er ikke en anbefaling fra NBA eller spillerne.', 'Las cuatro imágenes son ilustraciones originales generadas con IA, no fotografías de partidos reales. Los nombres y equipos corresponden a 2024–25. Las imágenes no implican respaldo de la NBA ni de los jugadores.') }),
    h('ul', { class: 'plain-list' }, SIMPLE().map(t => h('li', { text: t }))),
    h('h2', { text: L('NBA sources', 'NBA-kilder', 'Fuentes de la NBA') }),
    h('p', { text: L('Official sources checked on 7 December 2026. Links open online; the learning activities work offline.', 'Officielle kilder tjekket den 7. december 2026. Links åbner på nettet; aktiviteterne virker offline.', 'Fuentes oficiales comprobadas el 7 de diciembre de 2026. Los enlaces requieren internet; las actividades funcionan sin conexión.') }),
    h('ul', { class: 'plain-list source-list' }, NBA_SOURCES().map(([name,url,note]) => h('li', null, h('a', { href: url, target: '_blank', rel: 'noopener noreferrer', text: name }), ' — ', note))));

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
