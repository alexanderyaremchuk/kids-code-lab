/* The eighth stop: the child goes outside and finds a secret of their own. */
const OWN_TITLE = () => L('Find your own wild secret', 'Find din egen vilde hemmelighed', 'Encuentra tu propio secreto salvaje');
const OWN_WHERE = () => [['garden', L('In a garden', 'I en have', 'En un jardín')], ['park', L('In a park', 'I en park', 'En un parque')], ['forest', L('In a forest', 'I en skov', 'En un bosque')],
  ['water', L('By the water', 'Ved vandet', 'Junto al agua')], ['window', L('From a window', 'Fra et vindue', 'Desde una ventana')]];
const OWN_WHAT = () => [['pattern', L('A pattern', 'Et mønster', 'Un dibujo que se repite')], ['track', L('A track', 'Et spor', 'Una huella')], ['count', L('Something to count', 'Noget at tælle', 'Algo que contar')],
  ['change', L('Something that changes', 'Noget, der ændrer sig', 'Algo que cambia')], ['signal', L('An animal sending a message', 'Et dyr, der sender en besked', 'Un animal que envía un mensaje')]];

VIEWS.own = view => {
  const m = me();
  if (!m) { put(view, needExplorer()); return; }
  const n = foundCount(m);
  if (n < 7) {
    put(view, h('div', { class: 'page' }, h('p', { class: 'eyebrow', text: L('Secret number 8', 'Hemmelighed nummer 8', 'Secreto número 8') }), h('h1', { text: L('Not yet', 'Ikke endnu', 'Todavía no') }),
      h('p', { class: 'lede', text: L(`Secret number 8 opens when you have found all seven. You have found ${n}.`, `Hemmelighed nummer 8 åbner, når du har fundet alle syv. Du har fundet ${n}.`, `El secreto número 8 se abre cuando encuentres los siete. Llevas ${n}.`) }),
      h('div', { class: 'row' }, h('a', { class: 'btn', href: '#trail', text: L('Back to the trail', 'Tilbage til stien', 'Volver al sendero') }))));
    return;
  }
  const p = prog('own');
  const page = h('div', { class: 'page qc q-own' }, h('a', { class: 'back', href: '#trail', text: L('← Back to the trail', '← Tilbage til stien', '← Volver al sendero') }),
    h('p', { class: 'eyebrow', text: L('Secret number 8', 'Hemmelighed nummer 8', 'Secreto número 8') }), h('div', { class: 'qtitle' }, medal('own', p.done), h('h1', { text: OWN_TITLE() })));
  put(view, page);

  if (p.done) {
    const found = typeof p.text.found === 'string' ? p.text.found.trim() : '';
    put(page, h('div', { class: 'finale' }, h('div', { class: 'medals' }, [...QIDS, 'own'].map(id => medal(id, true))),
      h('h2', { text: L('All eight secrets found', 'Alle otte hemmeligheder er fundet', 'Ya tienes los ocho secretos') }),
      h('p', { text: L('Seven secrets were waiting on the trail. The eighth one you found yourself.', 'Syv hemmeligheder ventede på stien. Den ottende fandt du selv.', 'Siete secretos te esperaban en el sendero. El octavo lo has encontrado tú.') }),
      found ? h('blockquote', { text: found }) : null,
      h('p', { class: 'prose', text: L('Keep looking. Nature has plenty more secrets, and now you know how to find them: guess, test, and tell.', 'Bliv ved med at kigge. Naturen har masser af hemmeligheder endnu. Nu ved du, hvordan man finder dem: Giv et bud, test det, og fortæl om det.', 'Sigue mirando. La naturaleza guarda muchos secretos más, y ahora ya sabes cómo encontrarlos: pensar una idea, comprobarla y explicarla.') }),
      h('div', { class: 'row', style: 'justify-content:center' }, h('a', { class: 'btn', href: '#book', text: L('Read my notebook', 'Læs min notesbog', 'Leer mi cuaderno') }), h('a', { class: 'btn ghost', href: '#trail', text: L('See the trail', 'Se stien', 'Ver el sendero') }))));
  }

  const chips = (key, list, label) => {
    const picked = Array.isArray(p.a[key]) ? p.a[key] : (p.a[key] = []);
    return h('div', { class: 'ways', role: 'group', 'aria-label': label }, list.map(([id, text]) => h('button', { type: 'button', 'data-pick': key + '-' + id, 'aria-pressed': picked.includes(id) ? 'true' : 'false',
      onclick: e => { const k = picked.indexOf(id); if (k >= 0) picked.splice(k, 1); else picked.push(id); save(); e.currentTarget.setAttribute('aria-pressed', k >= 0 ? 'false' : 'true'); } }, text)));
  };
  const field = (id, label, ph, rows) => {
    const ta = h('textarea', { id: 'own-' + id, rows, maxlength: 600, placeholder: ph }); ta.value = typeof p.text[id] === 'string' ? p.text[id] : '';
    ta.addEventListener('input', () => { p.text[id] = ta.value; save(); });
    return h('div', { class: 'write' }, h('label', { class: 'qq', for: 'own-' + id, text: label }), ta);
  };
  const msg = h('p', { class: 'count', 'aria-live': 'polite' });
  const where = L('1. Where will you look?', '1. Hvor vil du kigge?', '1. ¿Dónde vas a mirar?'), what = L('2. What will you look for?', '2. Hvad vil du kigge efter?', '2. ¿Qué vas a buscar?');
  put(page,
    h('p', { class: 'lede', text: L('You have found seven secrets. Nature has many more. Go outside and find one.', 'Du har fundet syv hemmeligheder. Naturen har mange flere. Gå ud, og find én.', 'Has encontrado siete secretos. La naturaleza tiene muchos más. Sal a buscar uno.') }),
    h('div', { class: 'ask' }, h('p', { class: 'qq', text: where }), chips('where', OWN_WHERE(), where)),
    h('div', { class: 'ask' }, h('p', { class: 'qq', text: what }), chips('what', OWN_WHAT(), what)),
    h('h2', { text: L('3. What did you find?', '3. Hvad fandt du?', '3. ¿Qué has encontrado?') }),
    field('found', L('Go and look first. Then write one or two sentences.', 'Gå ud og kig først. Skriv så en eller to sætninger.', 'Primero sal a mirar. Luego escribe una o dos frases.'), L('I saw…', 'Jeg så …', 'Vi…'), 3),
    field('ask', L('A question I still have', 'Et spørgsmål, jeg stadig har', 'Una pregunta que todavía tengo'), L('Why…?', 'Hvorfor …?', '¿Por qué…?'), 2),
    p.done ? null : h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn q', 'data-act': 'keep8', text: L('Put it in my notebook', 'Gem den i min notesbog', 'Guardarlo en mi cuaderno'), onclick: () => {
      if (words(p.text.found || '') < 4) { msg.textContent = L('Write what you found first. A few words are enough.', 'Skriv først, hvad du fandt. Nogle få ord er nok.', 'Primero escribe lo que has encontrado. Bastan unas pocas palabras.'); return; }
      p.done = true; p.doneAt = today(); save(true); justFound = 'own'; render();
    } })), msg);
};
