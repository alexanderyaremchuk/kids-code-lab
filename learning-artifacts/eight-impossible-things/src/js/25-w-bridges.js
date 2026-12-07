/* Thing 5: walking over bridges. One board component drives Königsberg, the five tiny towns and the mayor's rebuilt city. */
function bridgeBoard(G, opts) {
  const svg = stage(opts.w, opts.h, opts.label);
  if (!opts.fixed) svg.setAttribute('role', 'group');
  const walk = { at: null, used: [], won: false, stuck: false };
  let counts = !!opts.counts;
  const node = id => G.nodes.find(n => n.id === id);
  const touching = id => G.edges.filter(e => e.a === id || e.b === id);
  const freeAt = id => touching(id).filter(e => !walk.used.includes(e.id));
  const pathOf = e => e.cx != null ? `M${e.x1} ${e.y1} Q${e.cx} ${e.cy} ${e.x2} ${e.y2}` : `M${e.x1} ${e.y1} L${e.x2} ${e.y2}`;
  const midOf = e => e.cx != null ? [.25 * e.x1 + .5 * e.cx + .25 * e.x2, .25 * e.y1 + .5 * e.cy + .25 * e.y2] : [(e.x1 + e.x2) / 2, (e.y1 + e.y2) / 2];
  function changed(kind) {
    walk.won = G.edges.length > 0 && walk.used.length === G.edges.length;
    walk.stuck = !walk.won && walk.at != null && walk.used.length > 0 && freeAt(walk.at).length === 0;
    draw(); if (opts.onChange) opts.onChange(walk, kind);
  }
  function stand(id) {
    if (opts.fixed) return;
    if (walk.used.length) { opts.say(L('You have already set off. Use “Start again” to begin somewhere else.', 'Du er allerede gået i gang. Brug »Start forfra« for at begynde et andet sted.'), 'try'); return; }
    walk.at = id; changed('start');
  }
  function cross(e) {
    if (opts.fixed || walk.won) return;
    if (walk.at == null) { opts.say(L('First tap the place where you want to start.', 'Tryk først på det sted, hvor du vil starte.'), 'try'); return; }
    if (walk.used.includes(e.id)) { opts.say(L('You have already crossed that bridge.', 'Den bro er du allerede gået over.'), 'try'); return; }
    if (e.a !== walk.at && e.b !== walk.at) { opts.say(L('That bridge does not touch the place where you are standing.', 'Den bro går ikke fra det sted, hvor du står.'), 'try'); return; }
    walk.used.push(e.id); walk.at = e.a === walk.at ? e.b : e.a; changed('cross');
  }
  function draw() {
    swap(svg, );
    if (opts.backdrop) put(svg, opts.backdrop());
    for (const e of G.edges) {
      const n = walk.used.indexOf(e.id), here = !opts.fixed && n < 0 && !walk.won && walk.at != null && (e.a === walk.at || e.b === walk.at), m = midOf(e);
      const g = s('g', { 'data-edge': e.id }, s('path', { d: pathOf(e), class: 'br-out' + (here ? ' here' : '') }), s('path', { d: pathOf(e), class: 'br' + (n >= 0 ? ' used' : '') }),
        n >= 0 ? [s('circle', { cx: R2(m[0]), cy: R2(m[1]), r: 10, class: 'f-ink' }), s('text', { x: R2(m[0]), y: R2(m[1] + 4.5), class: 'mid tb ts', style: 'fill:var(--q)' }, String(n + 1))] : null,
        opts.labels && n < 0 ? [s('circle', { cx: R2(m[0]), cy: R2(m[1]), r: 9, class: 'f-card s-ink w1' }), txt(R2(m[0]), R2(m[1] + 4.5), e.tag || '', 'mid tb ts')] : null,
        s('path', { d: pathOf(e), class: 'br-hit' }));
      if (!opts.fixed) hit(g, L(`Bridge between ${node(e.a).name} and ${node(e.b).name}` + (n >= 0 ? ', crossed' : ''), `Bro mellem ${node(e.a).name} og ${node(e.b).name}` + (n >= 0 ? ', krydset' : '')), () => cross(e));
      put(svg, g);
    }
    for (const e of opts.ghosts || []) put(svg, s('path', { d: pathOf(e), class: 'br-ghost' }), txt(R2(midOf(e)[0] + (e.lx || 0)), R2(midOf(e)[1] + 4.5 + (e.ly || 0)), e.tag, 'mid tb ts'));
    for (const n of G.nodes) {
      const here = walk.at === n.id, d = touching(n.id).length;
      const g = s('g', { 'data-node': n.id }, s('circle', { cx: n.x, cy: n.y, r: 16, class: 'nd' + (here ? ' here' : '') }),
        s('text', { x: n.x, y: n.y + 5.5, class: 'mid tb' + (here ? ' tink' : '') }, counts ? String(d) : (here ? '★' : n.tag)));
      if (!opts.fixed) hit(g, L(`${n.name}${counts ? ', ' + d + (d === 1 ? ' bridge' : ' bridges') : ''}${here ? ', you are here' : ''}`, `${n.name}${counts ? ', ' + d + (d === 1 ? ' bro' : ' broer') : ''}${here ? ', her står du' : ''}`), () => stand(n.id));
      put(svg, g);
      if (n.lx != null) put(svg, txt(n.lx, n.ly, n.label || n.name, 'ts tb tink' + (n.la ? ' ' + n.la : '')));
    }
  }
  draw();
  return { svg, walk, node, touching,
    undo() {
      if (walk.used.length) { const id = walk.used.pop(), e = G.edges.find(x => x.id === id); walk.at = e.a === walk.at ? e.b : e.a; } else walk.at = null;
      changed('undo');
    },
    reset() { walk.at = null; walk.used = []; changed('reset'); },
    setCounts(v) { counts = v; draw(); },
    oddCount: () => G.nodes.filter(n => touching(n.id).length % 2).length };
}

/* ---- Königsberg ---- */
const KB_NODES = () => [
  { id: 'N', tag: 'N', x: 262, y: 36, name: L('North bank', 'Nordbredden'), lx: 20, ly: 42 }, { id: 'K', tag: 'K', x: 160, y: 143, name: L('Kneiphof island', 'øen Kneiphof'), label: 'Kneiphof', lx: 160, ly: 180, la: 'mid' },
  { id: 'L', tag: 'L', x: 365, y: 143, name: L('Lomse island', 'øen Lomse'), label: 'Lomse', lx: 365, ly: 180, la: 'mid' }, { id: 'S', tag: 'S', x: 262, y: 264, name: L('South bank', 'Sydbredden'), lx: 20, ly: 270 }];
const KB_EDGES = [
  { id: 'b1', tag: '1', a: 'N', b: 'K', x1: 122, y1: 66, x2: 122, y2: 116 }, { id: 'b2', tag: '2', a: 'N', b: 'K', x1: 198, y1: 66, x2: 198, y2: 116 },
  { id: 'b3', tag: '3', a: 'S', b: 'K', x1: 122, y1: 184, x2: 122, y2: 234 }, { id: 'b4', tag: '4', a: 'S', b: 'K', x1: 198, y1: 184, x2: 198, y2: 234 },
  { id: 'b5', tag: '5', a: 'K', b: 'L', x1: 224, y1: 132, x2: 306, y2: 132 }, { id: 'b6', tag: '6', a: 'N', b: 'L', x1: 328, y1: 66, x2: 328, y2: 116 },
  { id: 'b7', tag: '7', a: 'S', b: 'L', x1: 328, y1: 184, x2: 328, y2: 234 }];
const KB_NEW = [
  { id: 'A', tag: 'A', a: 'N', b: 'L', x1: 400, y1: 66, x2: 400, y2: 116, lx: -15 }, { id: 'B', tag: 'B', a: 'S', b: 'L', x1: 400, y1: 184, x2: 400, y2: 234, lx: -15 },
  { id: 'C', tag: 'C', a: 'K', b: 'L', x1: 224, y1: 166, x2: 306, y2: 166, ly: 15 }];
const kbBackdrop = () => s('g', null,
  s('rect', { x: 0, y: 0, width: 420, height: 300, class: 'f-water' }),
  s('rect', { x: -10, y: -10, width: 440, height: 80, rx: 14, class: 'f-land' }), s('rect', { x: -10, y: 230, width: 440, height: 80, rx: 14, class: 'f-land' }),
  s('rect', { x: 90, y: 112, width: 138, height: 76, rx: 30, class: 'f-land' }), s('rect', { x: 302, y: 112, width: 150, height: 76, rx: 30, class: 'f-land' }),
  txt(8, 154, L('River Pregel', 'Floden Pregel'), 'ts tink o6'));

FIG.konigsberg = () => bridgeBoard({ nodes: KB_NODES(), edges: KB_EDGES }, { w: 420, h: 300, label: L('Map of Königsberg: two river banks, two islands and seven numbered bridges', 'Kort over Königsberg: to flodbredder, to øer og syv nummererede broer'), backdrop: kbBackdrop, fixed: true, labels: true }).svg;

W.konigsberg = (host, api, o) => {
  const st = api.st, mayor = o.mode === 'mayor';
  st.tries = st.tries | 0;
  const say = h('p', { class: 'say', 'aria-live': 'polite' });
  const tell = (msg, cls) => { say.className = 'say' + (cls ? ' ' + cls : ''); say.textContent = msg; };
  const boardHost = h('div'), planHost = h('div', { class: 'ctl' }), tools = h('div', { class: 'row' });
  let board = null, counted = false;
  function graph() {
    let edges = KB_EDGES.slice();
    if (mayor && st.plan) { if (st.plan.close) edges = edges.filter(e => e.id !== st.plan.close); if (st.plan.build) edges.push(KB_NEW.find(e => e.id === st.plan.build)); }
    return { nodes: KB_NODES(), edges: edges.filter(Boolean) };
  }
  function build() {
    const G = graph(), planning = mayor && !st.plan;
    counted = false;
    board = bridgeBoard(G, { w: 420, h: 300, label: L('Königsberg. Tap a place to start, then tap bridges to cross them.', 'Königsberg. Tryk på et sted for at starte, og tryk så på broerne for at gå over dem.'), backdrop: kbBackdrop, say: tell, fixed: planning, labels: planning || mayor,
      ghosts: planning ? KB_NEW : null, counts: mayor && !!st.plan,
      onChange(w, kind) {
        if (w.won) { tell(mayor ? L('Every bridge crossed exactly once. The Sunday walk works in your city.', 'Hver bro er krydset præcis én gang. Søndagsturen kan lade sig gøre i din by.') : L('You crossed all seven. (That should not be possible. Tell a grown-up!)', 'Du kom over alle syv. (Det burde ikke kunne lade sig gøre. Sig det til en voksen!)'), 'good'); if (mayor) api.done(); return; }
        if (w.stuck) {
          const left = G.edges.length - w.used.length;
          if (!counted) { counted = true; st.tries++; api.save(); }
          tell(L(`Stuck at ${board.node(w.at).name}, with ${left} ${left === 1 ? 'bridge' : 'bridges'} still uncrossed.` + (mayor ? ' Two places have an odd number of bridges. Where should a walk start?' : ` That is attempt ${st.tries}.`),
            `Du sidder fast på ${board.node(w.at).name}, og der er ${left} ${left === 1 ? 'bro' : 'broer'}, du ikke har krydset.` + (mayor ? ' To steder har et ulige antal broer. Hvor skal en tur begynde?' : ` Det var forsøg nummer ${st.tries}.`)), 'try');
          if (!mayor && st.tries >= 3) api.done();
        } else if (kind === 'start') tell(L(`You are standing on ${board.node(w.at).name}. Tap a bridge that touches it.`, `Du står på ${board.node(w.at).name}. Tryk på en bro, der går derfra.`));
        else if (kind === 'cross') tell(L(`${w.used.length} of ${G.edges.length} bridges crossed.`, `${w.used.length} af ${G.edges.length} broer krydset.`));
        else if (kind === 'reset') { counted = false; tell(L('Tap the place where you want to start.', 'Tryk på det sted, hvor du vil starte.')); }
      } });
    swap(boardHost, board.svg);
    swap(planHost, );
    swap(tools, );
    if (planning) {
      tell(L('Choose one change. The numbers on the places will show how many bridges touch each one.', 'Vælg én ændring. Bagefter viser tallene på stederne, hvor mange broer der går til hvert sted.'));
      put(planHost, h('span', { text: L('Close one bridge', 'Luk én bro') }), h('div', { class: 'seg' }, KB_EDGES.map(e => h('button', { type: 'button', 'data-plan': 'close-' + e.id, text: e.tag, onclick: () => { st.plan = { close: e.id }; api.save(); build(); } }))),
        h('span', { text: L('Or build a new one', 'Eller byg en ny') }), h('div', { class: 'seg' }, KB_NEW.map(e => h('button', { type: 'button', 'data-plan': 'build-' + e.id, text: L('Bridge ', 'Bro ') + e.tag, onclick: () => { st.plan = { build: e.id }; api.save(); build(); } }))));
    } else {
      put(tools, h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'undo', text: L('Undo a step', 'Fortryd et skridt'), onclick: () => board.undo() }),
        h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'again', text: L('Start again', 'Start forfra'), onclick: () => board.reset() }),
        mayor ? h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'replan', text: L('Change my plan', 'Skift plan'), onclick: () => { st.plan = null; api.save(); build(); } }) : null);
      tell(mayor ? L('Your city is ready. The numbers show how many bridges touch each place. Tap a place to start.', 'Din by er klar. Tallene viser, hvor mange broer der går til hvert sted. Tryk på et sted for at starte.') : L('Tap the place where you want to start. Then tap a bridge to cross it.', 'Tryk på det sted, hvor du vil starte. Tryk derefter på en bro for at gå over den.'));
    }
  }
  put(host, boardHost, planHost, tools, say);
  build();
  if (!mayor && st.tries) tell(L(`Attempts so far: ${st.tries}. Tap a place to start.`, `Forsøg indtil nu: ${st.tries}. Tryk på et sted for at starte.`));
};

/* ---- five tiny towns ---- */
const TOWNS = [
  { id: 'A', name: ['Three Isles', 'Treøerne'], can: true, nodes: [['a', 150, 45], ['b', 60, 185], ['c', 240, 185]], edges: ['a-b', 'b-c', 'c-a'] },
  { id: 'B', name: ['Long Reach', 'Langstræk'], can: true, nodes: [['a', 50, 115], ['b', 150, 115], ['c', 250, 115]], edges: ['a-b', 'b-c'] },
  { id: 'C', name: ['Starfish Quay', 'Søstjernekajen'], can: false, nodes: [['o', 150, 125], ['a', 150, 35], ['b', 60, 195], ['c', 240, 195]], edges: ['o-a', 'o-b', 'o-c'] },
  { id: 'D', name: ['House Rock', 'Husklippen'], can: true, nodes: [['p', 80, 195], ['q', 220, 195], ['r', 80, 110], ['t', 220, 110], ['u', 150, 38]], edges: ['p-q', 'p-r', 'q-t', 'r-t', 'r-u', 't-u', 'p-t', 'q-r~'] },
  { id: 'E', name: ['Crossways', 'Krydsvejen'], can: false, nodes: [['a', 75, 45], ['b', 225, 45], ['c', 75, 195], ['d', 225, 195]], edges: ['a-b', 'b-d', 'd-c', 'c-a', 'a-d', 'b-c~'] }];
function townGraph(t) {
  const nodes = t.nodes.map(([id, x, y], i) => ({ id, x, y, tag: 'ABCDE'[i], name: L('place ', 'sted ') + 'ABCDE'[i] }));
  const at = id => nodes.find(n => n.id === id);
  const edges = t.edges.map((code, i) => {
    const bend = code.endsWith('~'), [a, b] = code.replace('~', '').split('-'), A = at(a), B = at(b);
    const e = { id: 'e' + i, a, b, x1: A.x, y1: A.y, x2: B.x, y2: B.y };
    if (bend) { e.cx = (A.x + B.x) / 2 + 34; e.cy = (A.y + B.y) / 2 + 30; }   // a bowed bridge, so two crossing bridges read as separate
    return e;
  });
  return { nodes, edges };
}

W.towns = (host, api) => {
  const st = api.st; st.t = asObj(st.t);
  const towns = TOWNS.map(t => Object.assign({}, t, { name: L(t.name[0], t.name[1]) }));
  if (!towns.some(t => t.id === st.cur)) st.cur = 'A';
  const rec = id => (st.t[id] = asObj(st.t[id]));
  const say = h('p', { class: 'say', 'aria-live': 'polite' });
  const tell = (msg, cls) => { say.className = 'say' + (cls ? ' ' + cls : ''); say.textContent = msg; };
  const tabs = h('div', { class: 'seg', role: 'group', 'aria-label': L('Town', 'By') });
  const boardHost = h('div'), oddHost = h('div', { class: 'ctl' }), tools = h('div', { class: 'row' }), tableHost = h('div', { class: 'scroll-x' });
  let board, counted = false, counting = false;
  const settled = id => { const r = rec(id); return r.odd && (r.can || r.cant); };
  function table() {
    swap(tableHost, h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Town', 'By'), L('Odd places', 'Ulige steder'), L('Whole walk?', 'Hele turen?')].map(c => h('th', { text: c })))),
      h('tbody', null, towns.map(t => { const r = rec(t.id);
        return h('tr', { class: t.id === st.cur ? 'new' : null }, [t.name, r.odd ? String(bridgeOdd(t)) : '?', r.can ? L('yes', 'ja') : r.cant ? L('no', 'nej') : '?'].map(c => h('td', { text: c }))); }))));
    [...tabs.children].forEach((b, i) => { b.setAttribute('aria-pressed', towns[i].id === st.cur ? 'true' : 'false'); b.textContent = (settled(towns[i].id) ? '✓ ' : '') + towns[i].name; });
    if (towns.every(t => settled(t.id))) api.done();
  }
  function bridgeOdd(t) { const G = townGraph(t); return G.nodes.filter(n => G.edges.filter(e => e.a === n.id || e.b === n.id).length % 2).length; }
  function open(id) {
    st.cur = id; api.save();
    const t = towns.find(x => x.id === id), G = townGraph(t), r = rec(id);
    counted = false; counting = false;
    board = bridgeBoard(G, { w: 300, h: 230, label: L(`${t.name}: ${G.nodes.length} places joined by ${G.edges.length} bridges`, `${t.name}: ${G.nodes.length} steder forbundet af ${G.edges.length} broer`), say: tell,
      onChange(w, kind) {
        if (w.won) { r.can = true; api.save(); tell(L(`Every bridge crossed once. ${t.name} can be done.`, `Hver bro er krydset én gang. Turen i ${t.name} kan lade sig gøre.`), 'good'); table(); return; }
        if (w.stuck) { if (!counted) { counted = true; r.stuck = (r.stuck | 0) + 1; api.save(); } tell(L('Stuck, with bridges left over. Try starting somewhere else, or decide it cannot be done.', 'Du sidder fast, og der er broer tilbage. Prøv at starte et andet sted, eller beslut, at det ikke kan lade sig gøre.'), 'try'); drawTools(); }
        else if (kind === 'start') tell(L('Now tap a bridge that touches the gold place.', 'Tryk nu på en bro, der går fra det gyldne sted.'));
        else if (kind === 'reset') { counted = false; tell(L('Tap a place to start.', 'Tryk på et sted for at starte.')); }
      } });
    swap(boardHost, board.svg);
    const drawOdd = () => swap(oddHost, h('span', { text: L('How many places here have an odd number of bridges?', 'Hvor mange steder her har et ulige antal broer?') }),
      h('div', { class: 'seg' }, [0, 1, 2, 3, 4].map(n => h('button', { type: 'button', 'data-odd': n, text: String(n), disabled: r.odd && n !== bridgeOdd(t), 'aria-pressed': r.odd && n === bridgeOdd(t) ? 'true' : 'false', onclick: e => {
        if (r.odd) return;
        if (n === bridgeOdd(t)) { r.odd = true; api.save(); tell(L(`Right: ${n} odd ${n === 1 ? 'place' : 'places'}.`, `Rigtigt: ${n} ${n === 1 ? 'ulige sted' : 'ulige steder'}.`), 'good'); drawOdd(); table(); }
        else { tell(L('Not quite. Turn on the bridge counts and look at each place: 1 and 3 are odd, 2 and 4 are even.', 'Ikke helt. Tryk på »Vis brotallene«, og kig på hvert sted: 1 og 3 er ulige, 2 og 4 er lige.'), 'try'); e.currentTarget.disabled = true; }
      } }))));
    drawOdd();
    function drawTools() {
      swap(tools, 
        h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'undo', text: L('Undo a step', 'Fortryd et skridt'), onclick: () => board.undo() }),
        h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'again', text: L('Start again', 'Start forfra'), onclick: () => board.reset() }),
        h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'counts', text: counting ? L('Hide bridge counts', 'Skjul brotallene') : L('Show bridge counts', 'Vis brotallene'), onclick: () => { counting = !counting; board.setCounts(counting); drawTools(); } }),
        !r.can && !r.cant ? h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'cant', text: L('I think it cannot be done', 'Jeg tror ikke, det kan lade sig gøre'), onclick: () => {
          if ((r.stuck | 0) < 1) { tell(L('Try it at least once before you decide.', 'Prøv mindst én gang, før du beslutter dig.'), 'try'); return; }
          if (t.can) tell(L('This one can be done. Try starting from a different place.', 'Den her kan godt lade sig gøre. Prøv at starte et andet sted.'), 'try');
          else { r.cant = true; api.save(); tell(L('Agreed. However you start, a bridge is always left over.', 'Enig. Uanset hvor du starter, bliver der altid en bro tilovers.'), 'good'); table(); drawTools(); }
        } }) : null);
    }
    drawTools(); table();
    tell(settled(id) ? L(`${t.name} is in your notebook. Pick another town.`, `${t.name} står i din forsøgsbog. Vælg en anden by.`) : L('Tap a place to start, then tap bridges to cross them.', 'Tryk på et sted for at starte, og tryk så på broerne for at gå over dem.'));
  }
  put(tabs, ...towns.map(t => h('button', { type: 'button', 'data-town': t.id, onclick: () => open(t.id) })));
  put(host, h('div', { class: 'ctl' }, h('span', { text: L('Town', 'By') }), tabs), boardHost,
    h('p', { class: 'cap', text: L('Where two bridges cross, one passes over the other. You cannot swap bridges there.', 'Hvor to broer krydser hinanden, går den ene hen over den anden. Man kan ikke skifte bro dér.') }), tools, oddHost, say, tableHost);
  open(st.cur);
};

FIG.oneLineStar = () => {
  const pts = [0, 1, 2, 3, 4].map(i => [R2(210 + 82 * Math.sin(i * 72 * DEG)), R2(102 - 82 * Math.cos(i * 72 * DEG))]);
  const kids = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) kids.push(line(pts[i][0], pts[i][1], pts[j][0], pts[j][1], 's-q w3 rc'));
  pts.forEach(p => kids.push(s('circle', { cx: p[0], cy: p[1], r: 6, class: 'f-fg' })));
  return stage(420, 200, L('A five-pointed star drawn inside a pentagon. Four lines meet at every corner.', 'En femtakket stjerne tegnet inde i en femkant. Fire streger mødes i hvert hjørne.'), kids);
};
FIG.oneLineWindow = () => stage(420, 200, L('A square window divided into four panes', 'Et firkantet vindue delt i fire ruder'),
  s('rect', { x: 130, y: 20, width: 160, height: 160, class: 'f-none s-q w3' }), line(210, 20, 210, 180, 's-q w3'), line(130, 100, 290, 100, 's-q w3'),
  [[130, 20], [210, 20], [290, 20], [130, 100], [210, 100], [290, 100], [130, 180], [210, 180], [290, 180]].map(p => s('circle', { cx: p[0], cy: p[1], r: 6, class: 'f-fg' })));
