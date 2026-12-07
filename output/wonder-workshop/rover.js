(function () {
  const maps = [
    { cols: 5, rows: 5, start: [0, 4], direction: 1, goal: [3, 2], rocks: [[1, 3], [2, 3], [4, 4]], solution: 'FFFLFF' },
    { cols: 5, rows: 5, start: [0, 4], direction: 1, goal: [4, 0], path: [[0, 4], [1, 4], [2, 4], [2, 3], [2, 2], [3, 2], [4, 2], [4, 1], [4, 0]], solution: 'FFLFFRFFLFF' },
    { cols: 6, rows: 5, start: [0, 4], direction: 0, goal: [5, 0], path: [[0, 4], [0, 3], [0, 2], [1, 2], [2, 2], [3, 2], [3, 1], [3, 0], [4, 0], [5, 0]], solution: 'FFRFFFLFFRFF' }
  ];
  const arrow = {
    F: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27V6m-8 8 8-8 8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    L: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M24 26v-9a7 7 0 0 0-7-7H6m7-7-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    R: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 26v-9a7 7 0 0 1 7-7h11m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const rockSVG = '<svg viewBox="0 0 80 80" aria-hidden="true"><ellipse cx="41" cy="61" rx="25" ry="6" fill="#23494c" opacity=".1"/><path d="m15 50 9-27 28-7 17 20-7 25-32 3Z" fill="#738b91"/><path d="m24 23 14 17 14-24 17 20-18 17-13-13-23 10Z" fill="#98aab0"/><path d="m38 40 13 13 11 8-32 3-15-14Z" fill="#5b747c"/></svg>';
  const goalSVG = '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="29" fill="#ffd58a"/><circle cx="40" cy="40" r="22" fill="#ffe8b5"/><path d="M40 56V35" stroke="#236650" stroke-width="4" stroke-linecap="round"/><path d="M39 44C21 42 21 29 24 24c12 0 19 8 15 20Z" fill="#32a47c"/><path d="M41 38c0-15 9-21 20-20 1 12-6 21-20 20Z" fill="#238263"/><path d="m13 12 3 6 6 3-6 3-3 6-3-6-6-3 6-3Z" fill="#e6a650"/></svg>';
  const roverSVG = '<svg viewBox="0 0 80 80" aria-hidden="true"><ellipse cx="40" cy="55" rx="23" ry="13" fill="#173e48" opacity=".16"/><rect x="16" y="27" width="10" height="18" rx="4" fill="#214954"/><rect x="54" y="27" width="10" height="18" rx="4" fill="#214954"/><rect x="16" y="49" width="10" height="16" rx="4" fill="#214954"/><rect x="54" y="49" width="10" height="16" rx="4" fill="#214954"/><rect x="24" y="22" width="32" height="43" rx="12" fill="#9de3c7" stroke="#1c5f55" stroke-width="2.5"/><path d="m40 8 10 14H30Z" fill="#ea705a"/><rect x="29" y="30" width="22" height="14" rx="6" fill="#214954"/><circle cx="35" cy="37" r="2.4" fill="#e4fff5"/><circle cx="45" cy="37" r="2.4" fill="#e4fff5"/><path d="M34 53h12" stroke="#438c77" stroke-width="3" stroke-linecap="round"/></svg>';
  const labels = {
    F: ['Forward', 'Frem', 'Avanzar'],
    L: ['Turn left', 'Drej venstre', 'Girar izquierda'],
    R: ['Turn right', 'Drej højre', 'Girar derecha'],
    run: ['Run', 'Kør', 'Ejecutar'],
    undo: ['Undo', 'Fortryd', 'Deshacer'],
    undoLabel: ['Remove the last command', 'Fjern den sidste kommando', 'Quitar la última orden'],
    clear: ['Clear', 'Ryd', 'Borrar'],
    clearLabel: ['Clear all commands', 'Fjern alle kommandoer', 'Borrar todas las órdenes'],
    empty: ['Add commands to make a plan.', 'Tilføj kommandoer, og lav en plan.', 'Añade órdenes para crear un plan.'],
    plan: ['Your plan', 'Din plan', 'Tu plan'],
    limit: ['12 commands maximum', 'Højst 12 kommandoer', 'Máximo 12 órdenes'],
    initialEast: ['Facing right. Plan a route to the seed.', 'Vender mod højre. Planlæg en rute til frøet.', 'Mira a la derecha. Planea una ruta hasta la semilla.'],
    initialNorth: ['Facing up. Plan a route to the seed.', 'Vender opad. Planlæg en rute til frøet.', 'Mira hacia arriba. Planea una ruta hasta la semilla.'],
    ready: ['Ready to test your plan?', 'Klar til at afprøve din plan?', '¿Listo para probar tu plan?'],
    running: ['Following your commands…', 'Følger dine kommandoer…', 'Siguiendo tus órdenes…'],
    wall: ['Rock ahead! Change your plan and try again.', 'En sten! Ret din plan, og prøv igen.', '¡Una roca! Cambia tu plan y vuelve a probar.'],
    edge: ['Edge ahead! Change your plan and try again.', 'Kanten! Ret din plan, og prøv igen.', '¡El borde! Cambia tu plan y vuelve a probar.'],
    short: ['Not at the seed yet. What should change?', 'Ikke ved frøet endnu. Hvad skal ændres?', 'Aún no llegaste. ¿Qué cambiarías?'],
    won: ['Seed reached! Your plan worked.', 'Frøet er nået! Din plan virkede.', '¡Semilla alcanzada! Tu plan funcionó.'],
    full: ['Plan full. Undo a command to change it.', 'Planen er fuld. Fortryd en kommando for at ændre den.', 'Plan completo. Deshaz una orden para cambiarlo.'],
    legendStart: ['Start', 'Start', 'Inicio'],
    legendGoal: ['Seed', 'Frø', 'Semilla'],
    legendRock: ['Rock', 'Sten', 'Roca'],
    directions: [['up', 'right', 'down', 'left'], ['opad', 'mod højre', 'nedad', 'mod venstre'], ['arriba', 'a la derecha', 'abajo', 'a la izquierda']]
  };
  function coordinateText(map, x, y, d, rocks, lang) {
    const direction = labels.directions[lang === 'da' ? 1 : lang === 'es' ? 2 : 0][d];
    const stones = rocks.map(p => `${p[1] + 1},${p[0] + 1}`).join('; ');
    return T([
      `${map.rows} rows, ${map.cols} columns. Count rows from top and columns from left. Rover row ${y + 1}, column ${x + 1}, facing ${direction}. Seed row ${map.goal[1] + 1}, column ${map.goal[0] + 1}. Rocks at row,column: ${stones}.`,
      `${map.rows} rækker, ${map.cols} kolonner. Tæl rækker fra toppen og kolonner fra venstre. Rover i række ${y + 1}, kolonne ${x + 1}, vender ${direction}. Frø i række ${map.goal[1] + 1}, kolonne ${map.goal[0] + 1}. Sten ved række,kolonne: ${stones}.`,
      `${map.rows} filas, ${map.cols} columnas. Cuenta filas desde arriba y columnas desde la izquierda. Rover en fila ${y + 1}, columna ${x + 1}, mirando ${direction}. Semilla en fila ${map.goal[1] + 1}, columna ${map.goal[0] + 1}. Rocas en fila,columna: ${stones}.`
    ], lang);
  }
  LABS.rover = {
    title: ['The garden rover', 'Haverobotten', 'El robot del jardín'],
    tag: ['Coding', 'Kodning', 'Programación'],
    description: ['Make a plan. Test it. Fix the bumps.', 'Lav en plan. Afprøv den. Ret fejlene.', 'Planea una ruta. Pruébala. Corrige los tropiezos.'],
    goals: [
      ['Guide the rover to the seed.', 'Før robotten hen til frøet.', 'Guía al robot hasta la semilla.'],
      ['Plan your turns around the rocks.', 'Planlæg dine sving rundt om stenene.', 'Planea los giros para rodear las rocas.'],
      ['Reach the seed with at most 12 commands.', 'Nå frøet med højst 12 kommandoer.', 'Llega a la semilla con un máximo de 12 órdenes.']
    ],
    hints: [
      ['Forward means the way its coral nose points.', 'Frem er den vej, den koralfarvede næse peger.', 'Avanzar sigue la dirección de la nariz color coral.'],
      ['A turn changes direction without moving a square.', 'Et drej ændrer retning uden at flytte en rude.', 'Girar cambia la dirección sin cambiar de casilla.'],
      ['Trace the clear path. Count moves between turns.', 'Følg den frie sti. Tæl skridt mellem svingene.', 'Sigue el camino libre. Cuenta pasos entre giros.']
    ],
    why: [
      'A program is an ordered set of instructions. Testing shows where your plan and the result disagree. Change a command, then test again.',
      'Et program er instruktioner i en bestemt rækkefølge. Forsøget viser, hvor planen og resultatet er forskellige. Ret en kommando, og prøv igen.',
      'Un programa tiene instrucciones en un orden concreto. Al probarlo ves dónde el resultado difiere del plan. Cambia una orden y vuelve a probar.'
    ],
    real: [
      'Draw a floor grid. Guide a partner using only forward, left and right. Swap roles; explain one fix.',
      'Tegn et gitter på gulvet. Styr en makker med frem, venstre og højre. Byt roller, og forklar én rettelse.',
      'Dibuja una cuadrícula en el suelo. Guía a alguien con avanzar, izquierda y derecha. Intercambiad papeles y explicad una corrección.'
    ],
    icon: '<rect x="7" y="9" width="18" height="19" rx="6" fill="currentColor" opacity=".2"/><path d="m16 2 5 7H11Z" fill="currentColor"/><rect x="9" y="11" width="14" height="16" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 13v5m22-5v5M5 22v5m22-5v5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="13" cy="16" r="1.5" fill="currentColor"/><circle cx="19" cy="16" r="1.5" fill="currentColor"/>',
    mount(host, { lang, level, state, onWin }) {
      const map = maps[Math.max(0, Math.min(2, level))];
      const openSet = map.path && new Set(map.path.map(p => p.join(',')));
      const rocks = map.rocks ? map.rocks.slice() : [];
      if (openSet) {
        for (let y = 0; y < map.rows; y++) {
          for (let x = 0; x < map.cols; x++) {
            if (!openSet.has(`${x},${y}`)) rocks.push([x, y]);
          }
        }
      }
      const blocked = new Set(rocks.map(p => p.join(',')));
      state.roverCommands = Array.isArray(state.roverCommands)
        ? state.roverCommands.filter(c => c === 'F' || c === 'L' || c === 'R').slice(0, 12)
        : [];
      const commands = state.roverCommands;
      let disposed = false;
      let running = false;
      let x = map.start[0], y = map.start[1], d = map.direction, angle = d * 90;
      let active = -1;
      const timers = new Set();
      const listeners = new AbortController();
      const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      const stepDelay = reduced ? 130 : 520;
      const tr = key => T(labels[key], lang);
      const later = (fn, delay) => {
        const timer = setTimeout(() => { timers.delete(timer); if (!disposed) fn(); }, delay);
        timers.add(timer);
      };
      host.innerHTML = `
        <style>
          .rover-lab{--rv-ink:#214954;--rv-mint:#d8f1e4;--rv-coral:#ea705a;color:var(--rv-ink);width:100%;max-width:620px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:20px;align-items:center}
          .rover-lab *{box-sizing:border-box}
          .rover-lab .rv-map-side{width:100%;max-width:340px;min-width:0;margin:0 auto}
          .rover-lab .rv-controls-side{min-width:0}
          .rover-lab .rv-board{position:relative;width:100%;aspect-ratio:var(--cols)/var(--rows);border-radius:24px;overflow:hidden;background:#d8eee4;isolation:isolate}
          .rover-lab .rv-grid{position:absolute;inset:0;display:grid;grid-template-columns:repeat(var(--cols),1fr);grid-template-rows:repeat(var(--rows),1fr)}
          .rover-lab .rv-cell{position:relative;background:#e6f4eb;border-right:1px solid #cfe4d8;border-bottom:1px solid #cfe4d8}
          .rover-lab .rv-cell.rv-shade{background:#dceee2}
          .rover-lab .rv-cell.rv-rock{background:#c9ddd5}
          .rover-lab .rv-cell svg{display:block;width:100%;height:100%}
          .rover-lab .rv-start:after{content:'';position:absolute;inset:20%;border:2px dashed #7ba995;border-radius:50%}
          .rover-lab .rv-hit:after{content:'';position:absolute;inset:3px;border:3px solid #d45e4e;border-radius:9px}
          .rover-lab .rv-board.rv-edge{box-shadow:inset 0 0 0 4px #d45e4e}
          .rover-lab .rv-piece{position:absolute;left:0;top:0;width:calc(100% / var(--cols));height:calc(100% / var(--rows));transform:translate(calc(var(--x) * 100%),calc(var(--y) * 100%));transition:transform .36s ease;z-index:2;pointer-events:none}
          .rover-lab .rv-piece-inner{height:100%;width:100%;transform:rotate(var(--angle));transition:transform .3s ease}
          .rover-lab .rv-piece svg{display:block;width:100%;height:100%}
          .rover-lab .rv-board.rv-home .rv-piece,.rover-lab .rv-board.rv-home .rv-piece-inner{transition:none}
          .rover-lab .rv-legend{display:flex;justify-content:center;flex-wrap:wrap;gap:14px;margin:9px 0 0;font-size:.875rem}
          .rover-lab .rv-legend span{display:inline-flex;align-items:center;gap:5px}
          .rover-lab .rv-legend svg{height:21px;width:21px}
          .rover-lab .rv-start-mark{display:inline-block;width:16px;height:16px;border:2px dashed #67947f;border-radius:50%}
          .rover-lab .rv-add{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
          .rover-lab button{font:inherit;line-height:1.2;color:var(--rv-ink);background:#fff;border:1px solid #bbd5cd;border-radius:14px;min-height:48px;cursor:pointer;touch-action:manipulation}
          .rover-lab button:hover:not(:disabled){background:#e5f4ed}
          .rover-lab button:focus-visible{outline:3px solid #ee816d;outline-offset:3px}
          .rover-lab button:disabled{opacity:.48;cursor:default}
          .rover-lab .rv-command{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;padding:7px 4px;min-height:68px;font-size:.875rem;font-weight:600;overflow-wrap:anywhere}
          .rover-lab .rv-command svg{width:24px;height:24px}
          .rover-lab .rv-plan-label{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:15px 0 7px;font-size:.875rem}
          .rover-lab .rv-counter{font-variant-numeric:tabular-nums;color:#4b6e72}
          .rover-lab .rv-plan{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-height:54px;padding:8px;border-radius:15px;background:#edf5f2;border:1px solid #c9ded5}
          .rover-lab .rv-empty{margin:0 4px;font-size:.9rem;color:#486b70}
          .rover-lab .rv-token{display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:9px;background:#fff;color:#2c625c;border:1px solid #d1e4da}
          .rover-lab .rv-token svg{height:23px;width:23px}
          .rover-lab .rv-token.rv-active{background:#ffd8ad;border-color:#db8e50;color:#69421f}
          .rover-lab .rv-actions{display:grid;grid-template-columns:1fr 1fr 1.4fr;gap:8px;margin-top:10px}
          .rover-lab .rv-actions button{padding:10px 6px;font-size:.9rem}
          .rover-lab button.rv-run{background:#245d56;color:white;border-color:#245d56;font-weight:600}
          .rover-lab button.rv-run:hover:not(:disabled){background:#174d46}
          .rover-lab .rv-feedback{margin:12px 0 0;min-height:2.5em;text-align:center;line-height:1.4;font-size:1rem}
          .rover-lab .rv-feedback.rv-success{color:#216e4e;font-weight:600}
          @media(prefers-reduced-motion:reduce){.rover-lab .rv-piece,.rover-lab .rv-piece-inner{transition:none}}
          @media(max-width:660px){.rover-lab{grid-template-columns:minmax(0,1fr);max-width:340px;gap:12px}.rover-lab .rv-map-side{max-width:280px}.rover-lab .rv-command{min-height:62px}.rover-lab .rv-plan-label{margin-top:11px}.rover-lab .rv-feedback{margin-top:9px}}
          @media(max-width:380px){.rover-lab .rv-board{border-radius:18px}.rover-lab .rv-command{font-size:.8rem}.rover-lab .rv-legend{gap:10px}.rover-lab .rv-add,.rover-lab .rv-actions{gap:6px}}
        </style>
        <div class="rover-lab">
          <div class="rv-map-side">
          <div class="rv-board rv-home" role="img" style="--cols:${map.cols};--rows:${map.rows}">
            <div class="rv-grid" aria-hidden="true"></div>
            <div class="rv-piece" style="--x:${x};--y:${y};--angle:${angle}deg" aria-hidden="true"><div class="rv-piece-inner">${roverSVG}</div></div>
          </div>
          <div class="rv-legend" aria-hidden="true"><span><i class="rv-start-mark"></i>${E(tr('legendStart'))}</span><span>${goalSVG}${E(tr('legendGoal'))}</span><span>${rockSVG}${E(tr('legendRock'))}</span></div>
          </div>
          <div class="rv-controls-side">
          <div class="rv-add">${['F', 'L', 'R'].map(c => `<button type="button" class="rv-command" data-command="${c}">${arrow[c]}<span>${E(tr(c))}</span></button>`).join('')}</div>
          <div class="rv-plan-label"><span>${E(tr('plan'))}</span><span class="rv-counter" aria-label="${E(tr('limit'))}"></span></div>
          <div class="rv-plan" role="list" aria-label="${E(tr('plan'))}"></div>
          <div class="rv-actions"><button type="button" class="rv-undo" aria-label="${E(tr('undoLabel'))}">${E(tr('undo'))}</button><button type="button" class="rv-clear" aria-label="${E(tr('clearLabel'))}">${E(tr('clear'))}</button><button type="button" class="rv-run">${E(tr('run'))}</button></div>
          <p class="rv-feedback" role="status" aria-live="polite" aria-atomic="true"></p>
          </div>
        </div>`;
      const board = host.querySelector('.rv-board');
      const grid = host.querySelector('.rv-grid');
      const piece = host.querySelector('.rv-piece');
      const plan = host.querySelector('.rv-plan');
      const counter = host.querySelector('.rv-counter');
      const feedback = host.querySelector('.rv-feedback');
      const undo = host.querySelector('.rv-undo');
      const clear = host.querySelector('.rv-clear');
      const run = host.querySelector('.rv-run');
      const addButtons = [...host.querySelectorAll('[data-command]')];
      let cellHTML = '';
      for (let cy = 0; cy < map.rows; cy++) {
        for (let cx = 0; cx < map.cols; cx++) {
          const stone = blocked.has(`${cx},${cy}`);
          const isGoal = cx === map.goal[0] && cy === map.goal[1];
          const isStart = cx === map.start[0] && cy === map.start[1];
          cellHTML += `<div class="rv-cell${(cx + cy) % 2 ? ' rv-shade' : ''}${stone ? ' rv-rock' : ''}${isStart ? ' rv-start' : ''}">${stone ? rockSVG : isGoal ? goalSVG : ''}</div>`;
        }
      }
      grid.innerHTML = cellHTML;
      function updatePosition() {
        piece.style.setProperty('--x', x);
        piece.style.setProperty('--y', y);
        piece.style.setProperty('--angle', `${angle}deg`);
        board.setAttribute('aria-label', coordinateText(map, x, y, d, rocks, lang));
      }
      function setFeedback(key, success = false) {
        feedback.textContent = tr(key);
        feedback.classList.toggle('rv-success', success);
      }
      function drawPlan() {
        plan.innerHTML = commands.length
          ? commands.map((c, i) => `<span role="listitem" class="rv-token${active === i ? ' rv-active' : ''}" aria-label="${i + 1}: ${E(tr(c))}">${arrow[c]}</span>`).join('')
          : `<span class="rv-empty">${E(tr('empty'))}</span>`;
        counter.textContent = `${commands.length} / 12`;
        for (const button of addButtons) button.disabled = running || commands.length >= 12;
        undo.disabled = running || !commands.length;
        clear.disabled = running || !commands.length;
        run.disabled = running || !commands.length;
      }
      function resetPose() {
        board.classList.add('rv-home');
        board.classList.remove('rv-edge');
        for (const cell of grid.querySelectorAll('.rv-hit')) cell.classList.remove('rv-hit');
        x = map.start[0]; y = map.start[1]; d = map.direction; angle = d * 90;
        updatePosition();
      }
      function edited() {
        const wasWon = !!state.roverWin;
        state.roverWin = false;
        state.roverPose = null;
        active = -1;
        resetPose();
        drawPlan();
        setFeedback(commands.length >= 12 ? 'full' : commands.length ? 'ready' : map.direction === 1 ? 'initialEast' : 'initialNorth');
        if (wasWon) onWin(false);
      }
      function finish(key, won) {
        running = false;
        if (key !== 'wall' && key !== 'edge') active = -1;
        state.roverWin = won;
        state.roverPose = won ? [x, y, d, angle] : null;
        drawPlan();
        setFeedback(key, won);
        onWin(won);
      }
      function step(i) {
        if (i >= commands.length) {
          const won = x === map.goal[0] && y === map.goal[1];
          finish(won ? 'won' : 'short', won);
          return;
        }
        active = i;
        drawPlan();
        const command = commands[i];
        if (command === 'L' || command === 'R') {
          const change = command === 'L' ? -1 : 1;
          d = (d + change + 4) % 4;
          angle += change * 90;
          updatePosition();
          later(() => step(i + 1), stepDelay);
          return;
        }
        const dx = [0, 1, 0, -1][d], dy = [-1, 0, 1, 0][d];
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || nx >= map.cols || ny < 0 || ny >= map.rows) {
          board.classList.add('rv-edge');
          later(() => finish('edge', false), stepDelay);
          return;
        }
        if (blocked.has(`${nx},${ny}`)) {
          grid.children[ny * map.cols + nx].classList.add('rv-hit');
          later(() => finish('wall', false), stepDelay);
          return;
        }
        x = nx; y = ny;
        updatePosition();
        later(() => step(i + 1), stepDelay);
      }
      for (const button of addButtons) button.addEventListener('click', () => {
        if (running || commands.length >= 12) return;
        commands.push(button.dataset.command);
        edited();
      }, { signal: listeners.signal });
      undo.addEventListener('click', () => {
        if (running || !commands.length) return;
        commands.pop(); edited();
      }, { signal: listeners.signal });
      clear.addEventListener('click', () => {
        if (running || !commands.length) return;
        commands.length = 0; edited();
      }, { signal: listeners.signal });
      run.addEventListener('click', () => {
        if (running || !commands.length) return;
        running = true;
        state.roverWin = false;
        state.roverPose = null;
        active = -1;
        resetPose();
        drawPlan();
        setFeedback('running');
        onWin(false);
        later(() => {
          board.classList.remove('rv-home');
          later(() => step(0), reduced ? 40 : 100);
        }, 40);
      }, { signal: listeners.signal });
      if (state.roverWin && Array.isArray(state.roverPose) && state.roverPose.length === 4) {
        [x, y, d, angle] = state.roverPose;
        setFeedback('won', true);
      } else {
        setFeedback(commands.length ? 'ready' : map.direction === 1 ? 'initialEast' : 'initialNorth');
      }
      updatePosition();
      drawPlan();
      onWin(!!state.roverWin);
      return () => {
        disposed = true;
        listeners.abort();
        for (const timer of timers) clearTimeout(timer);
        timers.clear();
      };
    }
  };
})();
