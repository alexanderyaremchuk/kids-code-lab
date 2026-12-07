/* Thing 7: punched cards and cloth. A card is five holes worth 16, 8, 4, 2 and 1. */
const VALS = [16, 8, 4, 2, 1];
const cardEl = (n, onToggle, label) => h('div', { class: 'card5', role: 'group', 'aria-label': label || L('Card', 'Kort') }, VALS.map(v =>
  h('button', { type: 'button', class: 'hole', 'data-v': v, 'aria-pressed': (n & v) ? 'true' : 'false', 'aria-label': L(`hole worth ${v}`, `hul med værdien ${v}`), disabled: !onToggle, onclick: onToggle ? () => onToggle(v) : null })));
const clothEl = (n, big) => h('div', { class: 'cloth5' + (big ? ' big' : '') }, VALS.map(v => h('span', { class: 'cell' + ((n & v) ? ' up' : '') })));
const valHead = () => h('div', { class: 'loom-row head', 'aria-hidden': 'true' }, h('b', { class: 'lead', text: '\u00a0' }), h('div', { class: 'vals' }, VALS.map(v => h('span', { text: String(v) }))), h('span'), h('span'), h('span'));
const strip = (nums, title, cls) => h('div', { class: 'strip5' + (cls ? ' ' + cls : '') }, h('small', { text: title }), nums.map(n => clothEl(n)));

W.loom = (host, api, o) => {
  const st = api.st, mode = o.mode;
  const count = mode === 'sum' ? 1 : mode === 'loop' ? 3 : mode === 'design' ? 7 : (o.target || o.nums).length;
  st.rows = Array.isArray(st.rows) && st.rows.length === count ? st.rows.map(n => clamp(n | 0, 0, 31)) : new Array(count).fill(0);
  st.task = clamp(st.task | 0, 0, (o.tasks || []).length);
  let sums = false;
  const grid = h('div', { class: 'loom' });
  const say = h('p', { class: 'say', 'aria-live': 'polite' });
  const side = h('div', { class: 'loom-side' });
  const extra = h('div', { class: 'row' });
  const want = i => mode === 'copy' ? o.target[i] : mode === 'numbers' ? o.nums[i] : mode === 'loop' ? o.target[i] : null;
  function toggle(i, v) { st.rows[i] ^= v; api.save(); draw(); }
  function draw() {
    const kids = [];
    if (mode !== 'copy') kids.push(valHead());
    st.rows.forEach((n, i) => {
      const ok = want(i) != null && n === want(i);
      const left = mode === 'numbers' ? String(o.nums[i]) : mode === 'sum' ? '' : String(i + 1);
      const right = mode === 'sum' || mode === 'design' || sums ? '= ' + n : (ok && mode === 'numbers' ? '✓' : '');
      kids.push(h('div', { class: 'loom-row' + (ok && mode === 'numbers' ? ' ok' : ''), 'data-row': i }, h('b', { class: 'lead', text: left }), cardEl(n, v => toggle(i, v), L('Card ', 'Kort ') + (i + 1)),
        h('span', { class: 'arrow', 'aria-hidden': 'true', text: '→' }), mode === 'loop' ? h('span') : clothEl(n), h('span', { class: 'tail', text: right })));
    });
    swap(grid, ...kids);
    if (mode === 'copy') {
      swap(side, strip(st.rows, L('Your cloth', 'Dit stof'), 'narrow-only'), strip(o.target, L('Pattern to weave', 'Mønsteret')));
      const done = st.rows.every((n, i) => n === o.target[i]);
      say.className = done ? 'say good' : 'say'; say.textContent = done ? L('The cloth matches. A hole lifts the thread; no hole leaves it down.', 'Stoffet passer. Et hul løfter tråden; intet hul lader den blive nede.') : L('Tap a spot on a card to punch a hole. Watch the cloth beside it.', 'Tryk på en plads på et kort for at lave et hul. Hold øje med stoffet ved siden af.');
      if (done) api.done();
    } else if (mode === 'sum') {
      const t = o.tasks[st.task];
      if (t != null && st.rows[0] === t) { st.task++; api.save(); }
      const next = o.tasks[st.task];
      swap(side, strip(st.rows, L('Cloth', 'Stof'), 'narrow-only'));
      say.className = next == null ? 'say good' : 'say';
      say.textContent = next == null ? L('All made. Every number from 0 to 31 has its own pattern of holes.', 'Alle er lavet. Hvert tal fra 0 til 31 har sit eget mønster af huller.')
        : L(`The loom master asks for card number ${next}.` + (st.task ? ' (Got the last one.)' : ''), `Vævemesteren beder om kort nummer ${next}.` + (st.task ? ' (Det forrige var rigtigt.)' : ''));
      if (next == null) api.done();
    } else if (mode === 'numbers') {
      const good = st.rows.filter((n, i) => n === o.nums[i]).length;
      swap(side, strip(st.rows, L('Your cloth', 'Dit stof'), 'narrow-only'));
      say.className = good === count ? 'say good' : 'say'; say.textContent = good === count ? L('Every card is right. Look at the cloth.', 'Alle kort er rigtige. Se på stoffet.') : L(`${good} of ${count} cards are right. The number beside each card is the total its holes must make.`, `Rigtige kort: ${good} af ${count}. Tallet ved siden af hvert kort er den sum, kortets huller skal give.`);
      swap(extra, h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'sums', text: sums ? L('Hide the totals', 'Skjul summerne') : L('Show each card’s total', 'Vis hvert korts sum'), onclick: () => { sums = !sums; draw(); } }));
      if (good === count) api.done();
    } else if (mode === 'loop') {
      const scarf = [0, 1, 2, 3].flatMap(() => st.rows);
      swap(side, strip(scarf, L('Your scarf', 'Dit tørklæde')), strip([0, 1, 2, 3].flatMap(() => o.target), L('Scarf wanted', 'Målet')));
      const done = st.rows.every((n, i) => n === o.target[i]);
      say.className = done ? 'say good' : 'say'; say.textContent = done ? L('Three cards, twelve rows. The chain went round four times.', 'Tre kort, tolv rækker. Kæden kørte rundt fire gange.') : L('The loom reads card 1, 2, 3, then card 1 again. Punch the three cards so your scarf matches.', 'Væven læser kort 1, 2, 3 og så kort 1 igen. Lav huller i de tre kort, så dit tørklæde passer med målet.');
      if (done) api.done();
    } else {
      const list = st.rows.join(', ');
      swap(side, strip(st.rows, L('Your cloth', 'Dit stof'), 'narrow-only'));
      say.className = 'say'; swap(say, L('Numbers to give your partner: ', 'Tal, du kan give din makker: '), h('b', { 'data-nums': '', text: list }));
      if (st.rows.filter(Boolean).length >= 3) api.done();
    }
  }
  put(host, h('div', { class: 'loom-wrap' }, grid, side), extra, say);
  if (mode === 'design') {
    const inp = h('input', { class: 'text-in', id: 'loom-nums', placeholder: L('For example 4, 14, 31, 4, 4, 0, 0', 'For eksempel 4, 14, 31, 4, 4, 0, 0'), autocomplete: 'off', 'aria-label': L('Seven numbers from your partner', 'Syv tal fra din makker') });
    put(host, h('div', { class: 'ctl' }, h('label', { for: 'loom-nums', text: L('Or weave a picture from your partner’s numbers', 'Eller væv et billede ud fra din makkers tal') }),
      h('div', { class: 'row' }, inp, h('button', { type: 'button', class: 'btn ghost small', text: L('Punch these cards', 'Lav hullerne'), onclick: () => {
        const nums = (inp.value.match(/\d+/g) || []).map(Number).filter(n => n <= 31).slice(0, 7);
        if (!nums.length) { toast(L('Type up to seven numbers between 0 and 31.', 'Skriv op til syv tal mellem 0 og 31.')); return; }
        st.rows = st.rows.map((_, i) => nums[i] || 0); api.save(); draw();
      } }), h('button', { type: 'button', class: 'btn ghost small', text: L('Clear', 'Ryd'), onclick: () => { st.rows = st.rows.map(() => 0); api.save(); draw(); } }))));
  }
  draw();
};

FIG.card21 = () => h('div', { class: 'loom' }, valHead(), h('div', { class: 'loom-row' }, h('b', { class: 'lead', text: '\u00a0' }), cardEl(21, null, L('A card with holes at 16, 4 and 1', 'Et kort med huller ved 16, 4 og 1')), h('span'), h('span'), h('span')));
FIG.cardWord = () => h('div', { class: 'loom' }, valHead(), [1, 4, 1].map((n, i) => h('div', { class: 'loom-row' }, h('b', { class: 'lead', text: String(i + 1) }), cardEl(n, null, L('Card ', 'Kort ') + (i + 1)), h('span'), h('span'), h('span'))));
