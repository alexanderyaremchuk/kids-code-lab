/* Thing 8: a simplified map of Soho in 1854, three awkward cases, and choosing evidence. */
const SOHO = [[1, 3, 5, 7, 2, 0], [2, 7, 24, 19, 6, 1], [2, 8, 21, 0, 5, 1], [1, 3, 8, 6, 2, 0]];   // cases per block, invented for the lab; the pattern follows Snow's map
const PUMPS = [
  { id: 'A', name: 'Marlborough Street', x: 56, y: 73 }, { id: 'B', name: 'Dean Street', x: 362, y: 73 }, { id: 'C', name: 'Broad Street', x: 209, y: 141 },
  { id: 'D', name: 'Warwick Street', x: 56, y: 209 }, { id: 'E', name: 'Rupert Street', x: 362, y: 209 }];
const zoneOf = (c, r) => c === 2 || c === 3 ? 'C' : c < 2 ? (r < 2 ? 'A' : 'D') : (r < 2 ? 'B' : 'E');
const zoneSum = id => SOHO.reduce((a, row, r) => a + row.reduce((b, n, c) => b + (zoneOf(c, r) === id ? n : 0), 0), 0);

W.snowMap = (host, api) => {
  const st = api.st; st.seen = asObj(st.seen); st.sums = asObj(st.sums);
  if (!PUMPS.some(p => p.id === st.sel)) st.sel = null;
  const svg = stage(420, 292, L('A simplified street map of Soho with five water pumps', 'Et forenklet gadekort over Soho med fem vandpumper'));
  svg.setAttribute('role', 'group');
  const say = h('p', { class: 'say', 'aria-live': 'polite' });
  const panel = h('div', { class: 'controls' });
  const seenCount = () => Object.keys(st.seen).filter(k => st.seen[k]).length;
  const allSeen = () => seenCount() >= 24;
  function draw() {
    const kids = [];
    SOHO.forEach((row, r) => row.forEach((n, c) => {
      const key = c + '-' + r, seen = !!st.seen[key], x = 10 + c * 68, y = 10 + r * 68, place = (c === 2 && r === 0) ? 'workhouse' : (c === 3 && r === 2) ? 'brewery' : '';
      const where = place === 'workhouse' ? L(' (the workhouse)', ' (fattighuset)') : place === 'brewery' ? L(' (the brewery)', ' (bryggeriet)') : '';
      const inZone = allSeen() && st.sel && zoneOf(c, r) === st.sel, strong = n / 24;
      const g = s('g', { 'data-block': key },
        s('rect', { x, y, width: 58, height: 58, rx: 7, class: 'f-card2 s-line w15' }),
        seen && n ? s('rect', { x, y, width: 58, height: 58, rx: 7, class: 'f-q', style: `opacity:${R2(.22 + .78 * strong)}` }) : null,
        inZone ? s('rect', { x: x + 1.5, y: y + 1.5, width: 55, height: 55, rx: 6, class: 'f-none s-gold w4' }) : null,
        s('text', { x: x + 29, y: y + 37, class: 'mid tl ' + (seen ? (strong > .45 ? 'tb tink' : 'tb') : 'tfaint') }, seen ? String(n) : '?'),
        place === 'workhouse' ? s('path', { d: `M${x + 6} ${y + 13}l6-6 6 6v7h-12z`, class: 'f-paper s-ink w15', 'stroke-linejoin': 'round' }) : null,
        place === 'brewery' ? s('g', null, s('path', { d: `M${x + 8} ${y + 6}h8q3 6.5 0 13h-8q-3-6.5 0-13z`, class: 'f-wood s-ink w15', 'stroke-linejoin': 'round' }),
          s('path', { d: `M${x + 6.9} ${y + 10.3}h10.2M${x + 6.9} ${y + 14.7}h10.2`, class: 'f-none s-ink w1' })) : null);
      if (!seen) hit(g, L(`Block ${c + 1}, row ${r + 1}${where}: knock on the doors`, `Husblok ${c + 1}, række ${r + 1}${where}: bank på dørene`), () => { st.seen[key] = true; api.save(); step(); });
      kids.push(g);
    }));
    for (const p of PUMPS) {
      const g = s('g', { 'data-pump': p.id }, s('circle', { cx: p.x, cy: p.y, r: st.sel === p.id ? 12 : 10, class: 'f-water ' + (st.sel === p.id ? 's-gold w4' : 's-fg w2') }),
        s('text', { x: p.x, y: p.y + 4.5, class: 'mid tb ts', style: 'fill:#fff' }, p.id));
      if (allSeen()) hit(g, L(`${p.name} pump`, `Pumpen i ${p.name}`), () => pick(p.id));
      kids.push(g);
    }
    swap(svg, ...kids);
  }
  function pick(id) { st.sel = id; api.save(); draw(); tally(); }
  function tally() {
    const p = PUMPS.find(x => x.id === st.sel);
    const bars = h('div', { class: 'bars' }, PUMPS.filter(x => st.sums[x.id]).map(x => h('div', { class: 'bar' }, h('span', { text: x.name }), h('i', { style: `width:${Math.max(4, zoneSum(x.id) / 90 * 100)}%` }), h('b', { text: String(zoneSum(x.id)) }))));
    const seg = h('div', { class: 'seg', role: 'group', 'aria-label': L('Pump', 'Pumpe') }, PUMPS.map(x => h('button', { type: 'button', 'data-set': 'pump' + x.id, 'aria-pressed': x.id === st.sel ? 'true' : 'false', text: (st.sums[x.id] ? '✓ ' : '') + x.id + ' · ' + x.name, onclick: () => pick(x.id) })));
    swap(panel, h('div', { class: 'ctl' }, h('span', { text: L('Choose a pump. The gold outlines show the blocks that are nearest to it.', 'Vælg en pumpe. De gyldne rammer viser de husblokke, der ligger nærmest den.') }), seg));
    if (p && !st.sums[p.id]) {
      const input = h('input', { class: 'num', id: 'map-sum', inputmode: 'numeric', autocomplete: 'off', 'aria-label': L('Total cases', 'Antal syge i alt') });
      const check = () => {
        const v = parseNum(input.value);
        if (Number.isNaN(v)) { tell(L('Type the total.', 'Skriv summen.'), 'try'); return; }
        if (v === zoneSum(p.id)) { st.sums[p.id] = true; api.save(); tell(L(`${v} cases nearest the ${p.name} pump.`, `${v} syge nærmest pumpen i ${p.name}.`), 'good'); tally(); if (PUMPS.every(x => st.sums[x.id])) api.done(); }
        else tell(p.id === 'C' ? L('Not yet. There are eight outlined blocks. Start with the big ones: 24 + 19 + 21 = 64, then add 5, 7, 8 and 6.', 'Ikke endnu. Der er otte indrammede husblokke. Begynd med de store: 24 + 19 + 21 = 64, og læg så 5, 7, 8 og 6 til.') : L('Not yet. Add the numbers in the four outlined blocks again.', 'Ikke endnu. Læg tallene i de fire indrammede husblokke sammen en gang til.'), 'try');
      };
      input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
      put(panel, h('div', { class: 'ask-row' }, h('label', { for: 'map-sum', text: L(`Cases nearest ${p.name}:`, `Syge nærmest ${p.name}:`) }), input, h('button', { type: 'button', class: 'btn q small', 'data-act': 'sum', text: L('Check', 'Tjek'), onclick: check })));
    }
    put(panel, bars);
  }
  const tell = (msg, cls) => { say.className = 'say' + (cls ? ' ' + cls : ''); say.textContent = msg; };
  function step() {
    draw();
    if (!allSeen()) {
      const n = seenCount();
      swap(panel, n >= 10 ? h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'helpers', text: L('Send helpers to knock on the rest', 'Send hjælpere ud for at banke på resten'), onclick: () => {
        SOHO.forEach((row, r) => row.forEach((_, c) => { st.seen[c + '-' + r] = true; })); api.save(); step();
      } })) : '');
      tell(n ? L(`${n} of 24 blocks visited. Each number is how many people in that block have fallen ill.`, `${n} af 24 husblokke besøgt. Hvert tal viser, hvor mange i den husblok der er blevet syge.`) : L('Tap a block to knock on its doors and count the cases.', 'Tryk på en husblok for at banke på dørene og tælle de syge.'));
    } else { tally(); if (!say.textContent || !PUMPS.some(x => st.sums[x.id])) tell(L('Every block is counted. Now total the cases around each pump.', 'Alle husblokke er talt. Tæl nu sammen, hvor mange syge der er omkring hver pumpe.')); }
  }
  put(host, svg, h('p', { class: 'cap', text: L('Blue circles A to E are water pumps. The small house is the workhouse, and the barrel is the brewery.', 'De blå cirkler A til E er vandpumper. Det lille hus er fattighuset, og tønden er bryggeriet.') }), panel, say);
  step();
};

const CASES = () => [
  { t: L('The brewery', 'Bryggeriet'), text: L('The brewery stands a few steps from the Broad Street pump. More than 70 men work there. Not one of them has died.', 'Bryggeriet ligger få skridt fra pumpen i Broad Street. Der arbejder mere end 70 mænd. Ikke én af dem er død.'),
    qs: [[L('What colour is the building?', 'Hvilken farve har bygningen?'), L('Brown brick, like its neighbours. That does not help.', 'Brune mursten ligesom nabohusene. Det hjælper ikke.')],
      [L('What do the men drink?', 'Hvad drikker mændene?'), L('The owner, Mr Huggins, says the men are given beer, and the brewery has its own deep well. They never use the pump.', 'Ejeren, hr. Huggins, fortæller, at mændene får øl, og at bryggeriet har sin egen dybe brønd. De bruger aldrig pumpen.'), true],
      [L('How old are the workers?', 'Hvor gamle er arbejderne?'), L('All ages, like the people in the streets around them. That does not explain it.', 'I alle aldre, ligesom folk i gaderne omkring dem. Det forklarer ingenting.')]],
    why: L('The brewery men breathed the same air as everyone in Broad Street. They did not drink the same water. Bad air cannot explain why they stayed well. Water can.', 'Mændene på bryggeriet indåndede den samme luft som alle andre i Broad Street. Men de drak ikke det samme vand. Dårlig luft kan ikke forklare, at de ikke blev syge. Det kan vandet.') },
  { t: L('The workhouse', 'Fattighuset'), text: L('535 people live in the workhouse around the corner. Only 5 have died. Snow worked out that if it had been struck like the streets around it, more than 100 would have died.', 'Der bor 535 mennesker i fattighuset rundt om hjørnet. Kun 5 er døde. Snow regnede ud, at mere end 100 ville være døde, hvis fattighuset var blevet ramt lige så hårdt som gaderne omkring det.'),
    qs: [[L('Do the people there work hard?', 'Arbejder de hårdt dér?'), L('They do. So do their neighbours. That does not explain it.', 'Ja. Det gør deres naboer også. Det forklarer ingenting.')],
      [L('Is the workhouse on a hill?', 'Ligger fattighuset på en bakke?'), L('No. It stands on the same low ground and shares the same air as the streets around it.', 'Nej. Det ligger lige så lavt som gaderne omkring det og har den samme luft.')],
      [L('Where does the workhouse get its water?', 'Hvor får fattighuset sit vand fra?'), L('It has its own well in the yard. Nobody there is sent to the Broad Street pump.', 'Det har sin egen brønd i gården. Ingen derfra bliver sendt hen til pumpen i Broad Street.'), true]],
    why: L('Same streets, same air, different water. Five deaths where there should have been more than a hundred.', 'Samme gader, samme luft, men andet vand. Fem døde, hvor der burde have været over hundrede.') },
  { t: L('The widow in Hampstead', 'Enken i Hampstead'), text: L('A widow has died of cholera in Hampstead, a village miles away on a hill, where nobody else is ill.', 'En enke er død af kolera i Hampstead, en landsby flere kilometer væk oppe på en bakke, hvor ingen andre er syge.'),
    qs: [[L('Did anything from Soho reach her?', 'Kom der noget fra Soho ud til hende?'), L('Yes. She used to live in Broad Street and loved the taste of its water. A cart brought her a large bottle from the pump every day. Her niece drank it too, and also died.', 'Ja. Hun havde engang boet i Broad Street og var så glad for smagen af vandet dér, at en vogn hver dag kom med en stor flaske fra pumpen. Hendes niece drak også af det og døde også.'), true],
      [L('Had she visited Soho lately?', 'Havde hun været i Soho for nylig?'), L('No. She had not been there for months.', 'Nej. Hun havde ikke været der i månedsvis.')],
      [L('Was the weather bad in Hampstead?', 'Var vejret dårligt i Hampstead?'), L('No worse than anywhere else in London.', 'Ikke værre end alle andre steder i London.')]],
    why: L('She breathed clean hill air, far from Soho. The only thing that tied her to the outbreak was the water. Snow thought hers the most convincing case of all.', 'Hun indåndede ren luft oppe på bakken, langt fra Soho. Det eneste, der forbandt hende med udbruddet, var vandet. Snow mente, at hendes tilfælde var det mest overbevisende af dem alle.') }];

W.snowCases = (host, api) => {
  const st = api.st; st.done = clamp(st.done | 0, 0, 3); st.asked = asObj(st.asked);
  function draw() {
    swap(host, );
    CASES().forEach((c, i) => {
      if (i > st.done) return;
      const box = h('div', { class: 'case', 'data-case': i }, h('h3', { text: L(`Case ${i + 1}: ${c.t}`, `Sag ${i + 1}: ${c.t}`) }), h('p', { text: c.text }));
      if (i < st.done) { put(box, h('p', { class: 'say good', text: c.why })); put(host, box); return; }
      const ans = h('div', { class: 'nudges' });
      const verdict = h('div', { class: 'row' });
      const say = h('p', { class: 'say', 'aria-live': 'polite', hidden: true });
      const asked = asObj(st.asked[i]); st.asked[i] = asked;
      const showVerdict = () => {
        if (verdict.childElementCount) return;
        put(verdict, h('span', { class: 'unit', text: L('So this case …', 'Så den her sag …') }),
          h('button', { type: 'button', class: 'btn q small', 'data-verdict': 'fits', text: L('fits the water idea', 'passer med vand-idéen'), onclick: () => { st.done = i + 1; api.save(); draw(); if (st.done === 3) api.done(); } }),
          h('button', { type: 'button', class: 'btn ghost small', 'data-verdict': 'against', text: L('goes against the water idea', 'taler imod vand-idéen'), onclick: () => { say.hidden = false; say.className = 'say try'; say.textContent = L('Read the answer again. Did these people drink Broad Street water, or not? What happened to them?', 'Læs svaret en gang til. Drak de vand fra Broad Street eller ej? Og hvordan gik det dem?'); } }));
      };
      const reveal = k => { const [q, a, good] = c.qs[k]; put(ans, h('div', { class: 'nudge qa' }, h('b', { text: L('You ask: ', 'Du spørger: ') + q }), h('span', { text: a }))); if (good) showVerdict(); };
      const qrow = h('div', { class: 'opts' }, c.qs.map(([q], k) => h('button', { type: 'button', class: 'opt', 'data-k': 'abc'[k], 'data-q': k, text: q, disabled: !!asked[k], onclick: e => { asked[k] = true; api.save(); e.currentTarget.disabled = true; reveal(k); } })));
      c.qs.forEach((_, k) => { if (asked[k]) reveal(k); });
      put(box, h('p', { class: 'qq', text: L('What would you ask?', 'Hvad ville du spørge om?') }), qrow, ans, verdict, say);
      put(host, box);
    });
    if (st.done === 3) put(host, h('p', { class: 'say good', text: L('Three cases that looked like exceptions. Each one fits the water idea, and none fits the bad-air idea.', 'Tre sager, der lignede undtagelser. Alle tre passer med vand-idéen, og ingen af dem passer med idéen om dårlig luft.') }));
  }
  draw();
};

const EVIDENCE = () => [
  ['map', L('Most of the deaths are crowded around the Broad Street pump.', 'De fleste dødsfald ligger tæt omkring pumpen i Broad Street.'), true],
  ['old', L('The Broad Street pump is quite old.', 'Pumpen i Broad Street er temmelig gammel.'), false, L('Being old does not make a pump dangerous. Plenty of old pumps had no cholera near them.', 'En pumpe bliver ikke farlig af at være gammel. Der var masser af gamle pumper uden kolera i nærheden.')],
  ['brewery', L('The brewery men, who never drink from the pump, have all survived.', 'Mændene på bryggeriet, som aldrig drikker af pumpen, har alle overlevet.'), true],
  ['smell', L('Soho smells terrible in summer.', 'Soho lugter forfærdeligt om sommeren.'), false, L('True, but it smells terrible near the brewery and the workhouse too, and they were spared. A smell cannot tell the two ideas apart.', 'Det er rigtigt, men der lugter lige så slemt ved bryggeriet og fattighuset, og de gik fri. En lugt kan ikke skelne mellem de to idéer.')],
  ['widow', L('A widow miles away died after drinking Broad Street water.', 'En enke langt derfra døde efter at have drukket vand fra Broad Street.'), true],
  ['doctor', L('I am a doctor, so I must be right.', 'Jeg er læge, så jeg må have ret.'), false, L('Who you are is not evidence. The board needs facts it can check.', 'Hvem man er, er ikke et bevis. Sognerådet har brug for fakta, som det selv kan tjekke.')]];

W.evidence = (host, api) => {
  const st = api.st; st.pick = asObj(st.pick);
  const EV = EVIDENCE();
  const say = h('p', { class: 'say', 'aria-live': 'polite', text: L('Choose exactly three.', 'Vælg præcis tre.') });
  const btns = EV.map(([id, text], i) => h('button', { type: 'button', class: 'opt', 'data-k': 'abcdef'[i], 'data-ev': id, text, onclick: () => { if (api.isDone()) return; st.pick[id] = !st.pick[id]; api.save(); paint(); } }));
  function paint() { btns.forEach((b, i) => { const on = !!st.pick[EV[i][0]]; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
  const check = h('button', { type: 'button', class: 'btn q small', 'data-act': 'check-ev', text: L('These are my three', 'Det er mine tre'), onclick: () => {
    const chosen = EV.filter(e => st.pick[e[0]]);
    if (chosen.length !== 3) { say.className = 'say try'; say.textContent = L(`You have chosen ${chosen.length}. Choose exactly three.`, `Du har valgt ${chosen.length}. Vælg præcis tre.`); return; }
    const weak = chosen.find(e => !e[2]);
    if (weak) { say.className = 'say try'; say.textContent = weak[3]; return; }
    say.className = 'say good'; say.textContent = L('Three facts the board can check for themselves. Each one points at the water, and bad air cannot explain any of them.', 'Tre fakta, som sognerådet selv kan tjekke. Alle tre peger på vandet, og dårlig luft kan ikke forklare nogen af dem.');
    check.hidden = true; api.done();
  } });
  put(host, h('div', { class: 'opts', role: 'group', 'aria-label': L('Pieces of evidence', 'Beviser') }, btns), h('div', { class: 'row' }, check), say);
  paint();
  if (api.isDone()) { check.hidden = true; say.className = 'say good'; say.textContent = L('Your three strongest pieces of evidence are chosen.', 'Dine tre stærkeste beviser er valgt.'); }
};
