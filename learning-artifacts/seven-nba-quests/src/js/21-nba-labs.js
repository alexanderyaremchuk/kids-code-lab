/* Historical 2024–25 NBA snapshot. The labs model rules, not player ability or future results. */
const TEAMS = [
  ['BOS','Boston Celtics','E','Atlantic','#007A33','Jayson Tatum'],
  ['BKN','Brooklyn Nets','E','Atlantic','#333333'],
  ['NYK','New York Knicks','E','Atlantic','#006BB6','Jalen Brunson'],
  ['PHI','Philadelphia 76ers','E','Atlantic','#006BB6'],
  ['TOR','Toronto Raptors','E','Atlantic','#CE1141'],
  ['CHI','Chicago Bulls','E','Central','#CE1141'],
  ['CLE','Cleveland Cavaliers','E','Central','#860038'],
  ['DET','Detroit Pistons','E','Central','#C8102E'],
  ['IND','Indiana Pacers','E','Central','#002D62','Tyrese Haliburton'],
  ['MIL','Milwaukee Bucks','E','Central','#00471B','Giannis Antetokounmpo'],
  ['ATL','Atlanta Hawks','E','Southeast','#C8102E'],
  ['CHA','Charlotte Hornets','E','Southeast','#00788C'],
  ['MIA','Miami Heat','E','Southeast','#98002E'],
  ['ORL','Orlando Magic','E','Southeast','#0077C0'],
  ['WAS','Washington Wizards','E','Southeast','#002B5C'],
  ['DEN','Denver Nuggets','W','Northwest','#0E2240','Nikola Jokić'],
  ['MIN','Minnesota Timberwolves','W','Northwest','#0C2340','Anthony Edwards'],
  ['OKC','Oklahoma City Thunder','W','Northwest','#007AC1','Shai Gilgeous-Alexander'],
  ['POR','Portland Trail Blazers','W','Northwest','#C8102E'],
  ['UTA','Utah Jazz','W','Northwest','#4E008E'],
  ['GSW','Golden State Warriors','W','Pacific','#1D428A','Stephen Curry'],
  ['LAC','LA Clippers','W','Pacific','#1D428A'],
  ['LAL','Los Angeles Lakers','W','Pacific','#552583','LeBron James'],
  ['PHX','Phoenix Suns','W','Pacific','#1D1160'],
  ['SAC','Sacramento Kings','W','Pacific','#5A2D81'],
  ['DAL','Dallas Mavericks','W','Southwest','#00538C'],
  ['HOU','Houston Rockets','W','Southwest','#CE1141'],
  ['MEM','Memphis Grizzlies','W','Southwest','#23375B'],
  ['NOP','New Orleans Pelicans','W','Southwest','#0C2340'],
  ['SAS','San Antonio Spurs','W','Southwest','#333333']
];
const nbaTeam = id => TEAMS.find(t => t[0] === id);
function teamBadge(id) { const t = nbaTeam(id); return h('span', { class: 'team-badge', style: '--team:' + t[4], 'aria-hidden': 'true', text: id }); }
function teamLabel(id, star = false) { const t = nbaTeam(id); return h('span', { class: 'team-label' }, teamBadge(id), h('span', null, h('strong', { text: t[1] }), star && t[5] ? h('small', { text: t[5] }) : null)); }
const labButton = (text, attrs = {}) => {
  const action = attrs.onclick;
  return h('button', Object.assign({ type: 'button', class: 'btn ghost small', text }, attrs, action ? { onclick: e => {
    const old = e.currentTarget, lab = old.closest('.lab'), focused = document.activeElement === old;
    const key = Object.keys(attrs).find(k => k.startsWith('data-'));
    action(e);
    if (focused && lab && !old.isConnected) {
      const replacement = (key && lab.querySelector(`[${key}="${attrs[key]}"]:not(:disabled)`)) || lab.querySelector('button:not(:disabled)');
      if (replacement) replacement.focus({ preventScroll: true });
    }
  } } : {}));
};
const practiceNote = () => h('p', { class: 'practice-label', text: L('Practice model · invented results', 'Øvemodel · opdigtede resultater', 'Modelo de práctica · resultados inventados') });
function labTable(head, rows) { return h('div', { class: 'scroll-x' }, h('table', { class: 'nb' }, h('thead', null, h('tr', null, head.map(x => h('th', { scope: 'col', text: x })))), h('tbody', null, rows.map(row => h('tr', null, row.map(x => h('td', null, x))))))); }

W.teamLab = (host, api) => {
  const st = api.st; st.seen = asObj(st.seen);
  const divisions = ['Atlantic','Central','Southeast','Northwest','Pacific','Southwest'];
  const pane = h('div', { class: 'division-pane' }), count = h('p', { class: 'readout', 'aria-live': 'polite' });
  const tabs = h('div', { class: 'division-buttons' });
  const cur = divisions.includes(st.cur) ? st.cur : 'Atlantic';
  const draw = div => {
    st.cur = div;
    swap(tabs, ['E','W'].map(conf => h('div', { class: 'conference' }, h('h3', { text: conf === 'E' ? L('Eastern Conference','Eastern Conference · øst','Conferencia Este') : L('Western Conference','Western Conference · vest','Conferencia Oeste') }),
      h('div', { class: 'seg' }, divisions.filter(d => TEAMS.find(t => t[3] === d)[2] === conf).map(d => labButton((st.seen[d] ? '✓ ' : '') + d, { 'data-division': d, 'aria-pressed': d === div ? 'true' : 'false', onclick: () => { st.seen[d] = true; draw(d); api.save(); if (divisions.every(x => st.seen[x])) api.done(); } }))))));
    swap(pane, h('h3', { text: div + ' · 5 ' + L('teams','hold','equipos') }), h('div', { class: 'team-grid' }, TEAMS.filter(t => t[3] === div).map(t => h('div', { class: 'team-card' }, teamLabel(t[0], true)))));
    count.textContent = Object.keys(st.seen).filter(x => divisions.includes(x) && st.seen[x]).length + L(' of 6 divisions explored',' af 6 divisioner undersøgt',' de 6 divisiones exploradas');
  };
  st.seen[cur] = true; api.save();
  put(host, tabs, pane, count, h('p', { class: 'count', text: L('Player names show their teams in 2024–25.', 'Spillernavnene viser deres hold i 2024–25.', 'Los nombres muestran los equipos de los jugadores en 2024–25.') })); draw(cur);
};

W.pointsLab = (host, api) => {
  const st = api.st; st.c = clamp(Number.isInteger(st.c) ? st.c : 3, 0, 8); st.j = clamp(Number.isInteger(st.j) ? st.j : 6, 0, 12);
  const score = h('div', { class: 'duel-score', 'aria-live': 'polite' }), say = h('p', { class: 'say', 'aria-live': 'polite' });
  const dotRows = [];
  const player = (id, name, key, worth, max) => {
    const n = h('output', { for: 'shots-' + key, text: st[key] }), dots = h('div', { class: 'shot-dots', 'aria-hidden': 'true' }); dotRows.push({ dots, key, worth });
    const input = h('input', { id: 'shots-' + key, type: 'range', min: 0, max, step: 1, value: st[key], oninput: e => { st[key] = Number(e.target.value); n.textContent = st[key]; api.save(); update(); } });
    return h('div', { class: 'player-card' }, playerPortrait(id === 'GSW' ? 'curry' : 'jokic', 'lab-player-picture'), teamLabel(id), h('h3', { text: name }), h('label', { for: input.id }, L('Made ', 'Ramte ', 'Tiros anotados de ') + worth + L('-point shots: ', '-pointsskud: ', ' puntos: '), n), input, dots);
  };
  const update = () => {
    swap(score, h('span', null, h('small', { text: 'Curry' }), h('strong', { text: st.c * 3 })), h('span', { class: 'versus', text: '–' }), h('span', null, h('small', { text: 'Jokić' }), h('strong', { text: st.j * 2 })));
    dotRows.forEach(({ dots, key, worth }) => swap(dots, Array.from({ length: st[key] }, () => h('span', { class: 'shot-dot', text: worth }))));
    const done = st.c < st.j && st.c * 3 > st.j * 2;
    say.className = 'say ' + (done ? 'good' : '');
    say.textContent = done ? L(`${st.c} baskets beat ${st.j} baskets: ${st.c * 3} points beat ${st.j * 2}. The value of each basket matters.`, `${st.c} scoringer slår ${st.j} scoringer: ${st.c * 3} point slår ${st.j * 2}. Værdien af hver scoring tæller.`, `${st.c} canastas ganan a ${st.j}: ${st.c * 3} puntos superan ${st.j * 2}. Importa el valor de cada canasta.`) : L('Make Curry lead with fewer made baskets. Both sliders can move.', 'Få Curry foran med færre scoringer. Du kan flytte begge skydere.', 'Haz que Curry gane con menos canastas. Puedes mover los dos controles.');
    if (done) api.done();
  };
  put(host, practiceNote(), h('div', { class: 'player-pair' }, player('GSW','Stephen Curry','c',3,8), player('DEN','Nikola Jokić','j',2,12)), score, say,
    h('details', { class: 'lab-hint' }, h('summary', { text: L('A hint','En ledetråd','Una pista') }), h('p', { text: L('Leave Jokić on 6. Try 4 threes, then 5.', 'Lad Jokić stå på 6. Prøv 4 treere, så 5.', 'Deja a Jokić en 6. Prueba 4 triples y luego 5.') })));
  update();
};

W.recordLab = (host, api) => {
  const st = api.st; const display = h('div'), say = h('p', { class: 'say', 'aria-live': 'polite' });
  const draw = () => {
    const equal = !!st.equal;
    swap(display, ['BOS','NYK'].map((id, i) => { const wins = i ? 8 : equal ? 12 : 6, games = i ? 20 : equal ? 20 : 10;
      const chips = Array.from({ length: games }, (_, j) => {
        const won = !i && equal ? j % 10 < 6 : j < wins;
        return h('span', { class: won ? 'win' : 'loss', text: won ? L('W','V','V') : L('L','T','D') });
      });
      return h('div', { class: 'record-team' }, teamLabel(id, true),
        h('p', { text: `${wins} ` + L('wins','sejre','victorias') + ` / ${games} ` + L('games','kampe','partidos') }),
        h('div', { class: 'record-chips', 'aria-hidden': 'true' }, chips));
    }));
    button.textContent = equal ? L('Show original records','Vis de oprindelige tal','Ver los datos originales') : L('Compare out of 20','Sammenlign ud af 20','Comparar de cada 20');
    button.setAttribute('aria-pressed', equal ? 'true' : 'false');
    say.textContent = equal ? L('6 out of 10 is the same fraction as 12 out of 20. This rescales the comparison; it does not predict future wins.', '6 ud af 10 er den samme andel som 12 ud af 20. Vi ændrer målestokken. Vi gætter ikke på fremtidige sejre.', '6 de 10 es la misma fracción que 12 de 20. Cambiamos la escala; no predecimos victorias futuras.') : L('The Knicks have more wins. But they have played twice as many games.', 'Knicks har flere sejre. Men de har spillet dobbelt så mange kampe.', 'Los Knicks tienen más victorias. Pero han jugado el doble de partidos.');
  };
  const button = labButton('', { 'data-act': 'equal-games', onclick: () => { st.equal = !st.equal; api.save(); draw(); if (st.equal) api.done(); } });
  put(host, practiceNote(), display, button, say, h('p', { class: 'count', text: L('W = win · L = loss. NBA standings use the share of games won; tied shares need tie-break rules.', 'V = vundet · T = tabt. NBA bruger andelen af vundne kampe; lige store andele kræver regler for lighed.', 'V = victoria · D = derrota. La clasificación usa la proporción de victorias; los empates requieren reglas de desempate.') })); draw();
};

W.clockLab = (host, api) => {
  const st = api.st; st.seen = asObj(st.seen); st.n = clamp(st.n | 0, 0, 2);
  const tabs = h('div', { class: 'seg' }), bar = h('div', { class: 'time-bars' }), total = h('p', { class: 'time-total', 'aria-live': 'polite' });
  const draw = () => {
    st.seen[st.n] = true; api.save();
    swap(tabs, [0,1,2].map(n => labButton(n + ' ' + L(n === 1 ? 'overtime' : 'overtimes', n === 1 ? 'forlængelse' : 'forlængelser', n === 1 ? 'prórroga' : 'prórrogas'), { 'data-ot': n, 'aria-pressed': st.n === n ? 'true' : 'false', onclick: () => { st.n = n; draw(); } })));
    swap(bar, Array.from({ length: 4 + st.n }, (_, i) => h('div', { class: i < 4 ? 'time-quarter' : 'time-ot', style: '--minutes:' + (i < 4 ? 12 : 5) }, h('strong', { text: i < 4 ? 12 : 5 }), h('small', { text: i < 4 ? L('Q','P','C') + (i + 1) : 'OT' + (i - 3) }))));
    total.textContent = '12 + 12 + 12 + 12' + ' + 5'.repeat(st.n) + ' = ' + (48 + 5 * st.n) + ' min';
    if ([0,1,2].every(n => st.seen[n])) api.done();
  };
  put(host, h('p', { text: L('An overtime is added only when the score is tied at the end of regulation or another overtime.', 'Der kommer kun en forlængelse, hvis stillingen er lige efter ordinær tid eller en anden forlængelse.', 'Se añade una prórroga solo si hay empate al terminar el tiempo reglamentario u otra prórroga.') }), tabs, bar, total, h('p', { class: 'count', text: L('These are game-clock minutes. Breaks and stopped clocks make the event longer.', 'Det er minutter på kampuret. Pauser og stop gør begivenheden længere.', 'Son minutos del reloj de juego. Los descansos y las paradas alargan el evento.') })); draw();
};

W.playinLab = (host, api) => {
  const st = api.st; const choices = h('div'), results = h('div'), say = h('p', { class: 'say', 'aria-live': 'polite' });
  // Only coherent paths are accepted when restoring a saved or imported notebook.
  if (!['GSW','MEM'].includes(st.a)) st.a = null;
  if (!st.a || !['SAC','DAL'].includes(st.b)) st.b = null;
  const loserA = () => st.a === 'GSW' ? 'MEM' : 'GSW';
  if (!st.a || !st.b || ![loserA(),st.b].includes(st.c)) st.c = null;
  const game = (title, ids, key) => h('section', { class: 'matchup' }, h('h3', { text: title }), h('div', { class: 'match-options' }, ids.map(id => {
    const button = labButton('', { 'data-winner': id, onclick: () => { st[key] = id; api.save(); draw(); } });
    put(button, teamLabel(id)); return button;
  })));
  const draw = () => {
    swap(choices); swap(results);
    const seed7 = L('Seed 7','Plads 7','Puesto 7'), seed8 = L('Seed 8','Plads 8','Puesto 8');
    if (!st.a) put(choices, game(L('Game 1 · 7th vs 8th','Kamp 1 · nr. 7 mod nr. 8','Partido 1 · 7.º contra 8.º'), ['GSW','MEM'], 'a'));
    if (st.a) put(results, h('div', { class: 'path-result' }, h('b', { text: seed7 }), teamLabel(st.a)), !st.c ? h('p', { text: nbaTeam(loserA())[1] + L(' still has one chance.', ' har stadig én chance.', ' aún tiene una oportunidad.') }) : null);
    if (st.b) put(results, h('p', { text: nbaTeam(st.b === 'SAC' ? 'DAL' : 'SAC')[1] + L(' are eliminated.', ' er ude.', ' queda eliminado.') }));
    if (st.c) put(results, h('p', { text: nbaTeam(st.c === loserA() ? st.b : loserA())[1] + L(' are eliminated.', ' er ude.', ' queda eliminado.') }));
    if (st.a && !st.b) put(choices, game(L('Game 2 · 9th vs 10th','Kamp 2 · nr. 9 mod nr. 10','Partido 2 · 9.º contra 10.º'), ['SAC','DAL'], 'b'));
    if (st.a && st.b && !st.c) put(choices, game(L('Game 3 · the last playoff place','Kamp 3 · den sidste slutspilsplads','Partido 3 · la última plaza'), [loserA(),st.b], 'c'));
    if (st.c) { put(results, h('div', { class: 'path-result' }, h('b', { text: seed8 }), teamLabel(st.c))); say.textContent = L('Three games. Two playoff places. The 7th and 8th teams could survive one loss.', 'Tre kampe. To slutspilspladser. Hold nr. 7 og 8 kunne tåle ét nederlag.', 'Tres partidos. Dos plazas. Los equipos 7.º y 8.º podían perder una vez.'); api.done(); }
    else say.textContent = L('Choose a winner. Watch where the other team goes.', 'Vælg en vinder. Se, hvor det andet hold ender.', 'Elige quién gana. Observa adónde va el otro equipo.');
  };
  put(host, practiceNote(), h('p', { class: 'count', text: L('Starting places: 2025 Western Conference. You choose the results.', 'Startpladser: Western Conference 2025. Du vælger resultaterne.', 'Puestos iniciales: Conferencia Oeste de 2025. Tú eliges los resultados.') }), results, choices, say, labButton(L('Try another path','Prøv en anden vej','Probar otro camino'), { 'data-act': 'reset-playin', onclick: () => { st.a = st.b = st.c = null; api.save(); draw(); } })); draw();
};

W.seriesLab = (host, api) => {
  const st = api.st; let wins = [0,0];
  st.games = (Array.isArray(st.games) ? st.games : []).filter(v => v === 'OKC' || v === 'IND').slice(0,7).filter(v => { if (Math.max(...wins) === 4) return false; wins[v === 'OKC' ? 0 : 1]++; return true; });
  const score = h('div', { class: 'series-score', 'aria-live': 'polite' }), games = h('div', { class: 'series-games' }), buttons = h('div', { class: 'match-options' }), say = h('p', { class: 'say', 'aria-live': 'polite' });
  const draw = () => {
    wins = ['OKC','IND'].map(id => st.games.filter(x => x === id).length);
    const finished = Math.max(...wins) === 4;
    swap(score, ['OKC','IND'].map((id,i) => h('div', null, teamLabel(id,true), h('div', { class: 'series-pips', 'aria-label': wins[i] + ' / 4' }, [0,1,2,3].map(n => h('span', { class: n < wins[i] ? 'filled' : '', text: n < wins[i] ? '✓' : '○' }))), h('strong', { text: wins[i] + ' / 4' }))));
    swap(games, Array.from({ length: 7 }, (_,i) => h('div', { class: 'game-cell' + (st.games[i] ? ' played' : '') }, h('small', { text: L('Game ','Kamp ','Partido ') + (i+1) }), st.games[i] ? [teamBadge(st.games[i]), h('span', { class: 'sr', text: nbaTeam(st.games[i])[1] + L(' won',' vandt',' ganó') })] : [h('span', { 'aria-hidden': 'true', text: finished ? '—' : '?' }), h('span', { class: 'sr', text: finished ? L('Not needed','Ikke nødvendig','No hace falta') : L('Not played yet','Ikke spillet endnu','Aún no jugado') })])));
    swap(buttons, ['OKC','IND'].map(id => labButton(nbaTeam(id)[1] + L(' win',' vinder',' gana'), { 'data-series-win': id, disabled: finished, onclick: () => { st.games.push(id); api.save(); draw(); } })));
    say.textContent = finished ? nbaTeam(wins[0] === 4 ? 'OKC' : 'IND')[1] + L(` win your series ${wins[0] > wins[1] ? wins[0] : wins[1]}–${Math.min(...wins)} after ${st.games.length} games. No more games are needed.`, ` vinder din serie 4–${Math.min(...wins)} efter ${st.games.length} kampe. Der skal ikke spilles flere.`, ` gana tu serie 4–${Math.min(...wins)} tras ${st.games.length} partidos. Ya no hacen falta más.`) : L('Choose who wins the next game. First to four wins the series.', 'Vælg vinderen af næste kamp. Først til fire sejre vinder serien.', 'Elige quién gana el siguiente partido. Gana la serie quien llegue a cuatro victorias.');
    if (finished) api.done();
  };
  put(host, practiceNote(), score, games, buttons, say, labButton(L('Start a new series','Start en ny serie','Empezar otra serie'), { 'data-act': 'reset-series', onclick: () => { st.games = []; api.save(); draw(); } })); draw();
};

W.groupLab = (host, api) => {
  const st = api.st; const ids = ['DEN','GSW','DAL','MEM','NOP']; st.pairs = Array.isArray(st.pairs) ? [...new Set(st.pairs.filter(v => typeof v === 'string'))] : [];
  const allPairs = ids.flatMap((id,i) => ids.slice(i+1).map(other => id + '-' + other)); st.pairs = st.pairs.filter(p => allPairs.includes(p));
  let first = null; const choices = h('div', { class: 'pair-teams' }), list = h('div', { class: 'fixture-list' }), say = h('p', { class: 'say', 'aria-live': 'polite' }), table = h('div');
  const draw = () => {
    swap(choices, ids.map(id => { const b = labButton('', { 'data-pair-team': id, 'aria-pressed': first === id ? 'true' : 'false', onclick: () => {
      if (!first) { first = id; draw(); say.textContent = L('Now choose a different team.','Vælg nu et andet hold.','Ahora elige otro equipo.'); return; }
      if (first === id) { first = null; draw(); return; }
      const key = ids.indexOf(first) < ids.indexOf(id) ? first + '-' + id : id + '-' + first;
      const exists = st.pairs.includes(key); if (!exists) st.pairs.push(key); first = null; api.save(); draw();
      if (exists) say.textContent = L('That game is already on your list. Reversing the teams does not create a new game.', 'Den kamp står allerede på listen. Omvendt rækkefølge giver ikke en ny kamp.', 'Ese partido ya está en la lista. Invertir los equipos no crea otro partido.');
    } }); put(b, teamLabel(id)); return b; }));
    swap(list, st.pairs.map((pair,i) => h('div', { class: 'fixture' }, h('small', { text: i+1 }), pair.split('-').map(id => teamBadge(id)), h('span', { class: 'sr', text: pair.split('-').map(id=>nbaTeam(id)[1]).join(' / ') }))));
    swap(table, labTable([L('Team','Hold','Equipo'), L('Games on your list','Kampe på din liste','Partidos en tu lista')], ids.map(id => [nbaTeam(id)[1], st.pairs.filter(p => p.split('-').includes(id)).length + ' / 4'])));
    say.textContent = st.pairs.length === 10 ? L('All ten games found. Every team appears four times. Each game uses two teams.', 'Alle ti kampe fundet. Hvert hold er med fire gange. Hver kamp kræver to hold.', 'Has encontrado los diez partidos. Cada equipo aparece cuatro veces. Cada partido usa dos equipos.') : st.pairs.length + L(' of 10 different games. Choose two teams to add a game.',' af 10 forskellige kampe. Vælg to hold for at tilføje en kamp.',' de 10 partidos distintos. Elige dos equipos para añadir un partido.');
    if (st.pairs.length === 10) api.done();
  };
  put(host, h('p', { class: 'practice-label', text: L('Real group · 2024 NBA Cup, West C','Rigtig gruppe · NBA Cup 2024, West C','Grupo real · NBA Cup 2024, Oeste C') }), choices, say, list, table,
    h('details', { class: 'lab-hint' }, h('summary', { text: L('A hint','En ledetråd','Una pista') }), h('p', { text: L('Pair Denver with each other team. Then Golden State with the teams left. Keep going; never repeat a pair.', 'Sæt Denver sammen med hvert andet hold. Så Golden State med dem, der er tilbage. Fortsæt uden at gentage et par.', 'Empareja Denver con cada rival. Luego Golden State con los que quedan. Sigue sin repetir parejas.') })));
  draw();
};
