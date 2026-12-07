/* Play 7: the champion. A knockout cup: lose once and you are out. The child taps the winner of each game, so the cup is
   theirs, and a counter shows the one thing that never changes: every game sends exactly one team home.
   Slots are named "round-index". A game fills slot (r+1, i) from slots (r, 2i) and (r, 2i+1).
   With six teams, A and B wait in round two, so two first-round games are missing. */
W.cupBracket = (host, api, o) => {
  const st = api.st, six = o.teams === 6;
  st.w = asObj(st.w);                                  // winners so far: slot -> team letter
  const LEAVES = six ? [null, null, 'C', 'D', 'E', 'F', null, null] : ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const PRE = six ? { '1-0': 'A', '1-3': 'B' } : {};
  const NT = six ? 6 : 8, XS = [10, 116, 222, 328], SW = 64, ROW = 34;
  const team = (r, i) => (r === 0 ? LEAVES[i] : PRE[r + '-' + i] || st.w[r + '-' + i]) || null;
  const exists = (r, i) => r > 0 || LEAVES[i] != null;
  const hasGame = (r, i) => r > 0 && !PRE[r + '-' + i] && exists(r - 1, 2 * i) && exists(r - 1, 2 * i + 1);    // is slot (r, i) filled by a game?
  const yOf = (r, i) => r === 0 ? 30 + ROW * i : (yOf(r - 1, 2 * i) + yOf(r - 1, 2 * i + 1)) / 2;
  const games = []; for (let r = 1; r <= 3; r++) for (let i = 0; i < 8 >> r; i++) if (hasGame(r, i)) games.push([r, i]);
  const played = () => games.filter(([r, i]) => st.w[r + '-' + i]).length;
  /* Drop winners that no longer follow from the games before them (a saved state from an older version, or a hand-edited code). */
  for (const [r, i] of games) { const w = st.w[r + '-' + i]; if (w && w !== team(r - 1, 2 * i) && w !== team(r - 1, 2 * i + 1)) delete st.w[r + '-' + i]; }

  const pic = s('svg', { viewBox: '0 0 420 296', class: 'stage bracket', role: 'group' });
  const read = h('p', { class: 'readout', 'aria-live': 'polite' }), say = h('p', { class: 'say' });
  const tell = (m, c) => { say.className = 'say' + (c ? ' ' + c : ''); say.textContent = m; };
  function win(r, i, t) {
    st.w[r + '-' + i] = t; api.save();
    const g = played(), all = g === games.length;
    if (all) api.done();
    draw();
    try { const next = pic.querySelector('.slot.play'); if (next) next.focus({ preventScroll: true }); } catch (e) {}      // keep a keyboard user inside the bracket
  }
  function draw() {
    const g = played(), all = g === games.length, kids = [];
    pic.setAttribute('aria-label', L(`A cup with ${NT} teams. Games played: ${g}.`, `En turnering med ${NT} hold. Kampe spillet: ${g}.`, `Un torneo con ${NT} equipos. Partidos jugados: ${g}.`));
    for (const [r, i] of games) {                       // the lines of the bracket
      const x0 = XS[r - 1] + SW, x1 = XS[r], mx = (x0 + x1) / 2, ya = yOf(r - 1, 2 * i), yb = yOf(r - 1, 2 * i + 1), ym = yOf(r, i);
      kids.push(PATH(`M${x0} ${ya}H${mx}V${yb}H${x0}M${mx} ${ym}H${x1}`, 'bline'));
    }
    for (let r = 0; r <= 3; r++) for (let i = 0; i < 8 >> r; i++) {
      if (!exists(r, i)) continue;
      const t = team(r, i), up = r < 3 ? (r + 1) + '-' + (i >> 1) : null, sib = r < 3 ? team(r, i ^ 1) : null;
      const decided = up && !PRE[up] && st.w[up], canPlay = !!(t && sib && up && !PRE[up] && !st.w[up] && hasGame(r + 1, i >> 1));
      const lost = decided && decided !== t, x = XS[r], y = R2(yOf(r, i));
      const grp = s('g', { transform: `translate(${x} ${y - 14})`, class: 'slot' + (t ? '' : ' empty') + (lost ? ' lost' : '') + (canPlay ? ' play' : '') + (r === 3 ? ' cup' : ''), 'data-slot': r + '-' + i },
        s('rect', { x: 0, y: 0, width: SW, height: 28, rx: 10, class: 'slotbox' }),
        t ? [C(15, 14, 10, 'team t' + t), txt(15, 18.6, t, 'tb mid tink'), lost ? PATH('M40 8l10 12M50 8l-10 12', 'cross') : null] : null,
        r === 3 ? s('g', { transform: 'translate(46 14) scale(.8)', class: 'cupicon' }, ICON.champ()) : null);
      if (canPlay) hit(grp, L(`Team ${t} wins this game`, `Hold ${t} vinder kampen`, `Gana el equipo ${t}`), () => win(r + 1, i >> 1, t));
      kids.push(grp);
    }
    swap(pic, kids);
    read.innerHTML = L(`Games played: <b>${g}</b>. Teams sent home: <b>${g}</b>. Teams still in: <b>${NT - g}</b>.`, `Kampe spillet: <b>${g}</b>. Hold sendt hjem: <b>${g}</b>. Hold tilbage: <b>${NT - g}</b>.`, `Partidos jugados: <b>${g}</b>. Equipos que se han ido a casa: <b>${g}</b>. Equipos que siguen: <b>${NT - g}</b>.`);
    if (all) tell(L(`Team ${team(3, 0)} wins the cup! ${g} games, and ${g} teams went home.`, `Hold ${team(3, 0)} vinder turneringen! ${g} kampe, og ${g} hold tog hjem.`, `¡El equipo ${team(3, 0)} gana el torneo! ${g} partidos, y ${g} equipos se han ido a casa.`), 'good');
    else tell(g ? L('Tap the winner of the next game.', 'Tryk på vinderen af den næste kamp.', 'Toca al ganador del siguiente partido.') : L('You decide. Tap the team that wins each game.', 'Du bestemmer. Tryk på det hold, der vinder hver kamp.', 'Tú decides. Toca al equipo que gana cada partido.'));
    again.hidden = !g;
  }
  const again = h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'cup-again', text: L('Play the cup again', 'Spil turneringen igen', 'Jugar el torneo otra vez'), onclick: () => { st.w = {}; api.save(); draw(); } });
  put(host, pic, read, say, h('div', { class: 'row' }, again));
  draw();
};
