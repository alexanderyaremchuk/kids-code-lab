/* The ninth star: eight keys (one small puzzle per lit star), a password, then the explorer's own question.
   Each key's answer is a number that stands for a letter (A = 1, B = 2 …). In English the eight letters make QUESTION;
   in Danish they make UNDRE SIG ("to wonder"), so three of the Danish keys have different numbers. */
const KEYS = () => L([
  { star: 'Earth', ask: ASK({ id: 'k1', q: 'On a small planet, two poles stand 100 km apart. The Sun’s rays strike them at angles that differ by 18°. How many slices of 18° fit into a full circle?', ans: 20, hints: ['A full circle is 360°. Count up in 18s, or try 10 slices first: 180°.'] }) },
  { star: 'Code', ask: ASK({ id: 'k2', q: 'The busiest letter in a long Caesar message is Z, the 26th letter of the alphabet. E is the 5th letter. What wheel setting was used?', ans: 21, hints: ['How many places along the alphabet from E to Z? Take 5 from 26.'] }) },
  { star: 'Swing', ask: ASK({ id: 'k3', q: 'A 25 cm pendulum swings in 1 second, and a 100 cm pendulum in 2 seconds. How many seconds does a 625 cm pendulum take?', ans: 5, hints: ['625 ÷ 25 = 25. Which number times itself makes 25?'] }) },
  { star: 'Light', ask: ASK({ id: 'k4', q: 'A space probe is 2,700,000 km from Earth. Radio signals travel at the speed of light, 300,000 km every second. How many seconds does a message take to reach the probe?', ans: 9, hints: ['How many lots of 300,000 fit into 2,700,000? It is the same as 27 ÷ 3.'] }) },
  { star: 'Bridges', ask: ASK({ id: 'k5', q: 'A town has five islands. The numbers of bridges touching them are 2, 4, 6, 8 and 10. Every bridge has two ends. How many bridges does the town have?', ans: 15, hints: ['Add the five numbers. Every bridge has been counted twice, once at each end.'] }) },
  { star: 'Ship', ask: ASK({ id: 'k6', q: 'The Sun is highest over a ship when the Greenwich clock reads 13:16. How many degrees west of Greenwich is the ship?', ans: 19, hints: ['One hour is 15°. Sixteen minutes is 16 ÷ 4 more degrees.'] }) },
  { star: 'Loom', ask: ASK({ id: 'k7', q: 'A card has holes in the position worth 16 and the position worth 1, and nowhere else. What number is it?', ans: 17 }) },
  { star: 'Map', ask: ASK({ id: 'k8', q: 'In a class of 28 children, exactly half ate the soup. Every child who ate the soup fell ill, and nobody else did. How many children were ill?', ans: 14 }) }
], [
  { star: 'Jorden', ask: ASK({ id: 'k1', q: 'På en lille planet står to stænger 100 km fra hinanden. Solens stråler rammer dem med en forskel på 20°. Hvor mange udsnit på 20° er der plads til i en hel cirkel?', ans: 18, hints: ['En hel cirkel er 360°. Hvor mange gange går 20 op i 360? Det er det samme som 36 : 2.'] }) },
  { star: 'Koden', ask: ASK({ id: 'k2', q: 'Det mest brugte bogstav i en lang Cæsar-besked er Z, alfabetets 26. bogstav. E er det 5. bogstav. Hvilken indstilling stod hjulet på?', ans: 21, hints: ['Hvor mange pladser er der fra E til Z? Træk 5 fra 26.'] }) },
  { star: 'Pendulet', ask: ASK({ id: 'k3', q: 'Et pendul på 25 cm er 1 sekund om et sving, og et på 100 cm er 2 sekunder om det. Hvor mange sekunder er et pendul på 625 cm om et sving?', ans: 5, hints: ['625 : 25 = 25. Hvilket tal gange sig selv giver 25?'] }) },
  { star: 'Lyset', ask: ASK({ id: 'k4', q: 'En rumsonde er 2.700.000 km fra Jorden. Radiosignaler bevæger sig med lysets fart, 300.000 km i sekundet. Hvor mange sekunder er en besked om at nå frem til sonden?', ans: 9, hints: ['Hvor mange gange går 300.000 op i 2.700.000? Det er det samme som 27 : 3.'] }) },
  { star: 'Broerne', ask: ASK({ id: 'k5', q: 'En by har fire øer. Til øerne går der 2, 2, 4 og 6 broer. Hver bro har to ender. Hvor mange broer har byen?', ans: 7, hints: ['Læg de fire tal sammen. Hver bro er blevet talt to gange, én gang i hver ende.'] }) },
  { star: 'Skibet', ask: ASK({ id: 'k6', q: 'Solen står højest over et skib, når Greenwich-uret viser 13:16. Hvor mange grader vest for Greenwich er skibet?', ans: 19, hints: ['Én time er 15°. Seksten minutter er 16 : 4 grader mere.'] }) },
  { star: 'Væven', ask: ASK({ id: 'k7', q: 'Et lille hulkort har kun to pladser til huller. Hvor mange forskellige kort kan man lave?', ans: 4, hints: ['Skriv dem op: ingen huller, kun det ene, kun det andet, begge to.'] }) },
  { star: 'Kortet', ask: ASK({ id: 'k8', q: 'I en klasse med 28 børn spiste præcis halvdelen af børnene suppe. Alle, der spiste suppe, blev syge, og ingen andre blev det. Hvor mange børn blev syge?', ans: 14 }) }
]);
const WAYS = () => [
  ['earth', L('Measure something small that is tied to it', 'Mål noget lille, som hænger sammen med det store'), 'Eratosthenes'], ['code', L('Count things and look for habits', 'Tæl ting, og led efter vaner'), 'Al-Kindi'],
  ['swing', L('Run a fair test, changing one thing at a time', 'Lav en fair test, hvor kun én ting ændres'), L('Galileo', 'Galilei')], ['light', L('Look for a mismatch and ask what it means', 'Led efter noget, der ikke passer, og spørg, hvad det betyder'), 'Rømer'],
  ['bridges', L('Find a reason that covers every case', 'Find en grund, der dækker alle tilfælde'), 'Euler'], ['ship', L('Swap it for an easier question with the same answer', 'Byt det ud med et lettere spørgsmål, der har samme svar'), 'Harrison'],
  ['loom', L('Turn it into numbers or steps', 'Lav det om til tal eller trin'), L('Jacquard and Ada', 'Jacquard og Ada')], ['map', L('Gather evidence and check the cases that do not fit', 'Saml beviser, og tjek de tilfælde, der ikke passer'), 'Snow']];
const PASS = () => L(
  ASK({ id: 'pass', kind: 'word', q: 'Rearrange the eight letters. They spell the most powerful tool a thinker has.', ans: 'QUESTION',
    hints: ['It begins with Q.', 'Every star you lit began with one.'], right: 'A question. Every one of the eight stars began with one.' }),
  ASK({ id: 'pass', kind: 'word', q: 'Byt rundt på de otte bogstaver, så de bliver til to ord. De fortæller, hvad enhver opdagelse begynder med: at … …', ans: ['UNDRE SIG', 'AT UNDRE SIG'],
    hints: ['Det første ord begynder med U.', 'Det er det, man gør, når et spørgsmål ikke vil lade én være i fred.'], right: 'At undre sig. Hver af de otte stjerner begyndte med, at nogen undrede sig.' }));

VIEWS.ninth = view => {
  const m = me();
  if (!m) { put(view, needExplorer()); return; }
  if (litCount(m) < 8) {
    put(view, h('div', { class: 'page' }, h('p', { class: 'eyebrow', text: L('The ninth star', 'Den niende stjerne') }), h('h1', { text: L('Not yet', 'Ikke endnu') }),
      h('p', { class: 'lede', text: L(`The ninth star opens when all eight are lit. You have lit ${litCount(m)}.`, `Den niende stjerne åbner, når alle otte er tændt. Du har tændt ${litCount(m)}.`) }),
      h('div', { class: 'row' }, h('a', { class: 'btn', href: '#sky', text: L('Back to the sky', 'Tilbage til himlen') }))));
    return;
  }
  const p = prog('ninth'), fake = { id: 'ninth', steps: [] }, keys = KEYS();
  const page = h('div', { class: 'page qc q-ninth' }, h('a', { class: 'back', href: '#sky', text: L('← Back to the sky', '← Tilbage til himlen') }),
    h('p', { class: 'eyebrow', text: L('The ninth star', 'Den niende stjerne') }), h('h1', { text: L('Ask your own impossible question', 'Stil dit eget umulige spørgsmål') }));
  put(view, page);

  if (p.done) {
    const q = typeof p.text.question === 'string' ? p.text.question.trim() : '';
    put(page, h('div', { class: 'finale' },
      s('svg', { viewBox: '90 30 240 470', role: 'img', 'aria-label': L('The finished constellation: a question mark', 'Det færdige stjernebillede: et spørgsmålstegn') },
        STARS.slice(0, 8).map((st, i) => line(st[0], st[1], STARS[i + 1][0], STARS[i + 1][1], 'link lit')),
        STARS.map((st, i) => s('circle', { cx: st[0], cy: st[1], r: 15, class: 'f-q s-edge w2', style: `--q:var(--h${i + 1})` }))),
      h('h2', { text: L('The constellation is complete', 'Stjernebilledet er færdigt') }),
      h('p', { text: L('Nine stars, one shape: a question mark. Now you know what the eight had in common.', 'Ni stjerner, én figur: et spørgsmålstegn. Nu ved du, hvad de otte havde til fælles.') }),
      q ? h('blockquote', { text: q }) : null,
      h('p', { class: 'prose', text: L('Eratosthenes, Al-Kindi, Galileo, Rømer, Euler, Harrison, Ada Lovelace and John Snow were not born knowing the answers. Each of them began with a question that would not leave them alone, and then worked at it patiently, sometimes for years, often while other people said it could not be done. You have a question of your own now. Keep it. Talk about it with someone. Come back to it tomorrow.',
        'Eratosthenes, Al-Kindi, Galilei, Rømer, Euler, Harrison, Ada Lovelace og John Snow blev ikke født med svarene. Hver af dem begyndte med et spørgsmål, som ikke ville lade dem være i fred, og så arbejdede de tålmodigt med det, nogle gange i årevis, og ofte mens andre sagde, at det ikke kunne lade sig gøre. Nu har du dit eget spørgsmål. Pas på det. Tal med nogen om det. Vend tilbage til det i morgen.') }),
      h('div', { class: 'row', style: 'justify-content:center' }, h('a', { class: 'btn', href: '#book', text: L('Read my book', 'Læs min bog') }), h('a', { class: 'btn ghost', href: '#sky', text: L('See the sky', 'Se himlen') }))));
  }

  // 1. eight keys
  const tiles = h('div', { class: 'tiles', 'aria-label': L('Letters found so far', 'Bogstaver, du har fundet') });
  const drawTiles = () => swap(tiles, ...keys.map(k => { const ok = !!p.ok[k.ask.id]; return h('span', { class: 'tile' + (ok ? ' on' : ''), text: ok ? AZ[k.ask.ans - 1] : '?' }); }));
  const allKeys = () => keys.every(k => p.ok[k.ask.id]);
  const after = h('div', { class: 'keys' });
  put(page, h('h2', { text: L('Eight keys', 'Otte nøgler') }),
    h('p', { class: 'prose', text: L('The ninth star is locked with eight keys. Each key is a small puzzle from a star you have already lit. Each answer is a number, and each number stands for a letter in the loom’s code: A = 1, B = 2, C = 3 and so on.',
      'Den niende stjerne er låst med otte nøgler. Hver nøgle er en lille gåde fra en stjerne, du allerede har tændt. Hvert svar er et tal, og hvert tal står for et bogstav i vævens kode: A = 1, B = 2, C = 3 og så videre.') }), tiles);
  const keyHost = h('div', { class: 'keys' });
  keys.forEach((k, i) => {
    k.ask.tag = L(`Key ${i + 1} · ${k.star}`, `Nøgle ${i + 1} · ${k.star}`);
    k.ask.right = L(`${k.ask.ans} stands for the letter <b>${AZ[k.ask.ans - 1]}</b>.`, `${k.ask.ans} står for bogstavet <b>${AZ[k.ask.ans - 1]}</b>.`);
    put(keyHost, BLOCK.ask(k.ask, { q: fake, p, open: () => { drawTiles(); if (allKeys()) part2(true); } }));
  });
  put(page, keyHost, after);
  drawTiles();

  // 2. the password, 3. your own question
  let shown2 = false;
  function part2(scroll) {
    if (shown2) return; shown2 = true;
    const own = h('div', { class: 'keys' });
    put(after, h('h2', { text: L('The password', 'Kodeordet') }), BLOCK.ask(PASS(), { q: fake, p, open: () => part3(own, true) }), own);
    if (p.ok.pass) part3(own, false);
    if (scroll) after.scrollIntoView({ behavior: noMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }
  let shown3 = false;
  function part3(own, scroll) {
    if (shown3) return; shown3 = true;
    const field = (id, label, ph, rows) => {
      const ta = h('textarea', { id: 'ninth-' + id, rows, maxlength: 600, placeholder: ph }); ta.value = typeof p.text[id] === 'string' ? p.text[id] : '';
      ta.addEventListener('input', () => { p.text[id] = ta.value; save(); });
      return h('div', { class: 'write' }, h('label', { class: 'qq', for: 'ninth-' + id, text: label }), ta);
    };
    const picked = Array.isArray(p.a.ways) ? p.a.ways : (p.a.ways = []);
    const ways = h('div', { class: 'ways', role: 'group', 'aria-label': L('Ways to begin', 'Måder at begynde på') }, WAYS().map(([id, text, who]) => h('button', { type: 'button', 'data-way': id, 'aria-pressed': picked.includes(id) ? 'true' : 'false',
      onclick: e => { const k = picked.indexOf(id); if (k >= 0) picked.splice(k, 1); else picked.push(id); save(); e.currentTarget.setAttribute('aria-pressed', k >= 0 ? 'false' : 'true'); } },
      text, ' ', h('small', { text: '(' + who + ')' }))));
    const msg = h('p', { class: 'count', 'aria-live': 'polite' });
    put(own, h('h2', { text: L('Your question', 'Dit spørgsmål') }),
      h('p', { class: 'prose', text: L('Now write a question of your own. Something you really wonder about. It can sound impossible. The eight you have just met all did.', 'Skriv nu dit eget spørgsmål. Noget, du virkelig undrer dig over. Det må gerne lyde umuligt. Det gjorde alle de otte, du lige har mødt.') }),
      field('question', L('My impossible question', 'Mit umulige spørgsmål'), L('How could anyone find out …?', 'Hvordan kan man finde ud af …?'), 3),
      h('div', { class: 'ask' }, h('p', { class: 'qq', text: L('How could someone begin to answer it? Pick any that might help.', 'Hvordan kunne man begynde at finde svaret? Vælg dem, der måske kan hjælpe.') }), ways),
      field('step', L('My first small step would be …', 'Mit første lille skridt ville være …'), L('Something you could do this week.', 'Noget, du kunne gøre i denne uge.'), 3),
      p.done ? null : h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn', 'data-act': 'light9', text: L('Light the ninth star', 'Tænd den niende stjerne'), onclick: () => {
        if (words(p.text.question || '') < 4) { msg.textContent = L('Write your question first. A few words is enough.', 'Skriv dit spørgsmål først. Nogle få ord er nok.'); return; }
        p.done = true; p.doneAt = today(); save(true); render();
      } })), msg);
    if (scroll) own.scrollIntoView({ behavior: noMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }
  if (allKeys()) part2(false);
};
