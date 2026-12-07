/* The eighth stop, under the basket: the child's own experiment. Pick one skill, count, practise, and count again on other days.
   It is open from the start, because it needs several days. */
const OWN_TITLE = () => L('Your own experiment', 'Dit eget forsøg', 'Tu propio experimento');
const OWN_SKILL = () => [['shots', L('Shots at a basket or a bucket', 'Skyde mod en kurv eller en spand', 'Tirar a una canasta o a una caja')], ['hand', L('Dribbling with my other hand', 'Drible med den anden hånd', 'Hacer rebotar el balón con la otra mano')],
  ['wall', L('Throwing at a wall and catching', 'Kaste mod en væg og gribe', 'Lanzar contra una pared y atrapar')], ['rope', L('Skipping rope', 'Sjippe', 'Saltar la cuerda')],
  ['balance', L('Standing on one leg', 'Stå på ét ben', 'Aguantar sobre una pierna')], ['other', L('Something else', 'Noget andet', 'Otra cosa')]];
const OWN_COUNT = () => [['ten', L('How many out of 10 tries', 'Hvor mange ud af 10 forsøg', 'Cuántos de 10 intentos')], ['row', L('How many in a row', 'Hvor mange i træk', 'Cuántos seguidos')], ['secs', L('How many seconds', 'Hvor mange sekunder', 'Cuántos segundos')]];
const ownTries = p => (Array.isArray(p.a.tries) ? p.a.tries : []).slice(0, 5).map(v => (Number.isInteger(v) && v >= 0 && v <= 999 ? v : null));

VIEWS.own = view => {
  const m = me();
  if (!m) { put(view, needExplorer()); return; }
  const p = prog('own');
  const page = h('div', { class: 'page qc q-own' }, h('a', { class: 'back', href: '#court', text: L('← Back to the court', '← Tilbage til banen', '← Volver a la cancha') }),
    h('p', { class: 'eyebrow', text: L('Play number 8 · your shot', 'Træk nummer 8 · dit skud', 'Jugada número 8 · tu tiro') }), h('div', { class: 'qtitle' }, medal('own', p.done), h('h1', { text: OWN_TITLE() })));
  put(view, page);

  if (p.done) {
    const found = typeof p.text.found === 'string' ? p.text.found.trim() : '', all = foundCount(m) === 7;
    put(page, h('div', { class: 'finale' }, all ? h('div', { class: 'medals' }, [...QIDS, 'own'].map(id => medal(id, true))) : null,
      h('h2', { text: all ? L('All eight plays found', 'Alle otte træk er fundet', 'Ya tienes las ocho jugadas') : L('Your experiment is in your notebook', 'Dit forsøg står i din notesbog', 'Tu experimento ya está en tu cuaderno') }),
      all ? h('p', { text: L('Seven smart plays were waiting on the court. The eighth one you made yourself.', 'Syv smarte træk ventede på banen. Det ottende lavede du selv.', 'Siete jugadas maestras te esperaban en la cancha. La octava la has hecho tú.') }) : null,
      found ? h('blockquote', { text: found }) : null,
      h('p', { class: 'prose', text: L('Keep playing and keep asking. Now you know how to find out: guess, test, and tell.', 'Bliv ved med at spille, og bliv ved med at spørge. Nu ved du, hvordan man finder ud af ting: Giv et bud, test det, og fortæl om det.', 'Sigue jugando y sigue preguntando. Ahora ya sabes cómo averiguar las cosas: pensar una idea, comprobarla y explicarla.') }),
      h('div', { class: 'row', style: 'justify-content:center' }, h('a', { class: 'btn', href: '#book', text: L('Read my notebook', 'Læs min notesbog', 'Leer mi cuaderno') }), h('a', { class: 'btn ghost', href: '#court', text: L('See the court', 'Se banen', 'Ver la cancha') }))));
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

  /* Up to five numbers, one for each day or each go, and a small bar for each. */
  const tries = ownTries(p); while (tries.length < 5) tries.push(null);
  p.a.tries = tries;
  const bars = h('div', { class: 'bars', role: 'img' });
  const drawBars = () => {
    const top = Math.max(1, ...tries.map(v => v || 0)), given = tries.filter(v => v != null);
    bars.setAttribute('aria-label', given.length ? L('Your numbers: ', 'Dine tal: ', 'Tus números: ') + given.join(', ') : L('No numbers yet', 'Ingen tal endnu', 'Aún no hay números'));
    swap(bars, tries.map(v => h('div', { class: v == null ? 'none' : '' }, h('b', { text: v == null ? '' : String(v) }), h('i', { style: v == null ? null : `height:${Math.round(100 * v / top)}%` }))));
  };
  const inputs = tries.map((v, i) => {
    const el = h('input', { class: 'num', id: 'own-try-' + (i + 1), inputmode: 'numeric', autocomplete: 'off' });
    el.value = v == null ? '' : String(v);
    el.addEventListener('input', () => { const n = parseNum(el.value); tries[i] = Number.isNaN(n) || n < 0 || n > 999 ? null : n; save(); drawBars(); });
    return h('label', null, L('Day ', 'Dag ', 'Día ') + (i + 1), el);
  });
  drawBars();

  const msg = h('p', { class: 'count', 'aria-live': 'polite' });
  const what = L('1. What will you practise?', '1. Hvad vil du øve dig på?', '1. ¿Qué vas a practicar?'), how = L('2. How will you count?', '2. Hvordan vil du tælle?', '2. ¿Cómo vas a contar?');
  put(page,
    h('p', { class: 'lede', text: L('Does practice change your numbers? Find out with your own body. Pick one thing, count, and count again on other days.', 'Ændrer dine tal sig, når du øver dig? Find ud af det med din egen krop. Vælg én ting, tæl, og tæl igen på andre dage.', '¿Cambian tus números cuando practicas? Descúbrelo con tu propio cuerpo. Elige una cosa, cuenta y vuelve a contar otros días.') }),
    h('div', { class: 'ask' }, h('p', { class: 'qq', text: what }), chips('skill', OWN_SKILL(), what)),
    h('div', { class: 'ask' }, h('p', { class: 'qq', text: how }), chips('count', OWN_COUNT(), how)),
    h('h2', { text: L('3. Write down your numbers', '3. Skriv dine tal ned', '3. Anota tus números') }),
    h('p', { class: 'prose', text: L('One number for each day. Three days are enough. Five are better.', 'Ét tal for hver dag. Tre dage er nok. Fem er bedre.', 'Un número por cada día. Con tres días basta. Con cinco es mejor.') }),
    h('div', { class: 'tries' }, inputs), bars,
    h('aside', { class: 'note' }, h('b', { text: L('Good to know', 'Godt at vide', 'Para saber más') }), h('div', { text: L('Numbers jump up and down. That is normal. Look at the whole row, not at one day. And compare with yourself, not with anyone else.', 'Tal hopper op og ned. Det er helt normalt. Kig på hele rækken, ikke kun på én dag. Og sammenlign med dig selv, ikke med andre.', 'Los números suben y bajan. Es normal. Mira toda la fila, no un solo día. Y compárate contigo, no con nadie más.') })),
    h('h2', { text: L('4. What did you find?', '4. Hvad fandt du ud af?', '4. ¿Qué has descubierto?') }),
    field('found', L('Look at your numbers. Then write one or two sentences.', 'Kig på dine tal. Skriv så en eller to sætninger.', 'Mira tus números. Luego escribe una o dos frases.'), L('My numbers…', 'Mine tal …', 'Mis números…'), 3),
    field('ask', L('A question I still have', 'Et spørgsmål, jeg stadig har', 'Una pregunta que todavía tengo'), L('Why…?', 'Hvorfor …?', '¿Por qué…?'), 2),
    p.done ? null : h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn q', 'data-act': 'keep8', text: L('Put it in my notebook', 'Gem det i min notesbog', 'Guardarlo en mi cuaderno'), onclick: () => {
      if (tries.filter(v => v != null).length < 3) { msg.textContent = L('Write down at least three numbers first.', 'Skriv mindst tre tal ned først.', 'Primero anota al menos tres números.'); return; }
      if (words(p.text.found || '') < 4) { msg.textContent = L('Write what you found first. A few words are enough.', 'Skriv først, hvad du fandt ud af. Nogle få ord er nok.', 'Primero escribe lo que has descubierto. Bastan unas pocas palabras.'); return; }
      p.done = true; p.doneAt = today(); save(true); justFound = 'own'; render();
    } })), msg);
};
