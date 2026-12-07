/* Play 2: the score. A scoreboard shows a number of points; the child builds it from shots worth 1, 2 and 3 and collects
   every different way. A way is how many shots of each kind, so the shots sort themselves: 2 + 1 + 1 and 1 + 2 + 1 are one way.
   Options: target, shots (an exact number of shots, optional), only (the shot values allowed). */
W.scoreBuilder = (host, api, o) => {
  const st = api.st, target = o.target, shots = o.shots || 0, vals = (o.only || [3, 2, 1]).slice().sort((a, b) => b - a);
  const ALL = [];                                   // every way, biggest shots first, written like "2 + 1 + 1"
  (function walk(i, left, acc) {
    if (i === vals.length) { if (left === 0 && (!shots || acc.length === shots)) ALL.push(acc.join(' + ')); return; }
    for (let n = Math.floor(left / vals[i]); n >= 0; n--) walk(i + 1, left - n * vals[i], acc.concat(Array(n).fill(vals[i])));
  })(0, target, []);
  st.found = (Array.isArray(st.found) ? st.found : []).filter((w, i, a) => ALL.includes(w) && a.indexOf(w) === i);
  let cur = [];                                     // the shots on the table, in the order they were added
  const sum = () => cur.reduce((a, b) => a + b, 0);
  const allFound = () => st.found.length === ALL.length;

  const lamp = h('b', { class: 'lamp', text: String(target) }), mine = h('b', { class: 'lamp' });
  const board = h('div', { class: 'sboard' }, h('div', null, h('small', { text: L('The score', 'Stillingen', 'El marcador') }), lamp),
    h('div', null, h('small', { text: L('Your shots give', 'Dine skud giver', 'Tus tiros suman') }), mine));
  const tokens = h('div', { class: 'tokens' }), foundHost = h('div', { class: 'found-ways' });
  const say = h('p', { class: 'say', 'aria-live': 'polite' });
  const tell = (m, c) => { say.className = 'say' + (c ? ' ' + c : ''); say.textContent = m; };
  const startText = () => shots ? L(`Make ${target} points with exactly ${shots} shots.`, `Lav ${target} point med præcis ${shots} skud.`, `Haz ${target} puntos con exactamente ${shots} tiros.`)
    : L(`Add shots until they give ${target} points.`, `Læg skud til, indtil de giver ${target} point.`, `Añade tiros hasta que sumen ${target} puntos.`);
  const adders = vals.slice().reverse().map(v => h('button', { type: 'button', class: 'shot v' + v, 'data-add': v, text: '+' + v,
    'aria-label': L(`Add a shot worth ${v}`, `Læg en ${v}’er til`, `Añadir un tiro de ${v}`), onclick: () => add(v) }));
  const undo = h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'undo', text: L('Take one away', 'Fjern ét', 'Quitar uno'), onclick: () => { cur.pop(); judge(); } });
  const clear = h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'clear', text: L('Clear', 'Ryd', 'Borrar todo'), onclick: () => { cur = []; judge(); } });
  const more = h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'more', text: L('Are there more ways?', 'Er der flere måder?', '¿Hay más maneras?'), onclick: () => {
    const miss = ALL.find(w => !st.found.includes(w)); if (!miss) return;
    const big = miss.split(' + ')[0];
    tell(L(`Yes, there is at least one more. Try one where the biggest shot is a ${big}.`, `Ja, der er mindst én til. Prøv en, hvor det største skud giver ${big}.`, `Sí, hay al menos una más. Prueba una donde el tiro que más vale sea de ${big}.`));
  } });

  function draw() {
    const t = sum(), sv = cur.slice().sort((a, b) => b - a);
    mine.textContent = String(t); mine.className = 'lamp' + (t === target ? ' hit' : '');
    swap(tokens, sv.length ? [sv.map((v, i) => [i ? h('span', { class: 'plus', text: '+' }) : null, h('span', { class: 'tok v' + v, text: String(v) })]), h('span', { class: 'plus', text: '= ' + t })]
      : h('span', { class: 'count', text: L('No shots yet.', 'Ingen skud endnu.', 'Aún no hay tiros.') }));
    undo.disabled = clear.disabled = !cur.length;
    more.hidden = allFound();
    swap(foundHost, h('p', { class: 'count', text: L('Ways found: ', 'Måder fundet: ', 'Maneras encontradas: ') + st.found.length }),
      st.found.length ? h('ol', { class: 'waylist' }, st.found.map(w => h('li', { text: w + ' = ' + target }))) : null);
  }
  function add(v) {
    if (shots && cur.length >= shots) { tell(L(`Only ${shots} shots this time. Take one away first.`, `Kun ${shots} skud denne gang. Fjern først ét.`, `Esta vez solo ${shots} tiros. Primero quita uno.`), 'try'); return; }
    if (sum() + v > target) { tell(L(`${sum()} + ${v} is more than ${target}. Pick a smaller shot, or take one away.`, `${sum()} + ${v} er mere end ${target}. Vælg et mindre skud, eller fjern ét.`, `${sum()} + ${v} es más que ${target}. Elige un tiro que valga menos o quita uno.`), 'try'); return; }
    cur.push(v); judge();
  }
  function judge() {
    const t = sum();
    if (t === target && (!shots || cur.length === shots)) {
      const way = cur.slice().sort((a, b) => b - a).join(' + ');
      cur = [];
      if (st.found.includes(way)) { draw(); tell(L(`You already have ${way}. Find a different way.`, `Du har allerede ${way}. Find en anden måde.`, `Ya tienes ${way}. Busca otra manera.`), 'try'); return; }
      st.found.push(way); api.save();
      if (allFound()) api.done();
      draw();
      tell(allFound() ? L(`${way} = ${target}. That is every way: ${ALL.length} in all.`, `${way} = ${target}. Nu har du alle måderne: ${ALL.length} i alt.`, `${way} = ${target}. Ya tienes todas las maneras: ${ALL.length} en total.`)
        : L(`${way} = ${target}. A new way! Are there more?`, `${way} = ${target}. En ny måde! Er der flere?`, `${way} = ${target}. ¡Una manera nueva! ¿Hay más?`), 'good');
      return;
    }
    draw();
    if (!cur.length) tell(allFound() ? L(`You have every way to make ${target}.`, `Du har alle måderne at lave ${target} på.`, `Ya tienes todas las maneras de hacer ${target}.`) : startText(), allFound() ? 'good' : '');
    else if (t === target) tell(L(`That is ${target} points, but with ${cur.length} shots. It has to be exactly ${shots}.`, `Det giver ${target} point, men med ${cur.length} skud. Det skal være præcis ${shots}.`, `Son ${target} puntos, pero con ${cur.length} tiros. Tienen que ser exactamente ${shots}.`), 'try');
    else if (shots && cur.length === shots) tell(L(`${shots} shots, but ${t} points. Change one of them.`, `${shots} skud, men ${t} point. Skift ét af dem ud.`, `${shots} tiros, pero ${t} puntos. Cambia uno.`), 'try');
    else tell(L(`${t} so far. ${target - t} to go.`, `${t} indtil nu. Der mangler ${target - t}.`, `Llevas ${t}. ${target - t === 1 ? 'Falta' : 'Faltan'} ${target - t}.`));
  }
  put(host, board, tokens, h('div', { class: 'row' }, adders, undo, clear), say, foundHost, h('div', { class: 'row' }, more));
  judge();
};
