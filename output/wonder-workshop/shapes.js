(() => {
  'use strict';
  const puzzles = [
    { w: 3, h: 3, pieces: [[[0,0],[1,0],[2,0]], [[0,0],[0,1],[1,1]], [[0,0],[0,1],[1,1]]] },
    { w: 4, h: 3, pieces: [[[0,0],[1,0],[0,1],[1,1]], [[0,0],[0,1],[0,2],[1,2]], [[0,0],[0,1],[0,2],[1,2]]] },
    { w: 4, h: 4, pieces: Array.from({length: 4}, () => [[0,0],[1,0],[2,0],[1,1]]) }
  ];
  const colours = ['#89d9be', '#f4a48f', '#f3cf75', '#a8b8ec'];
  const labels = ['A', 'B', 'C', 'D'];
  const messages = {
    start: ['Choose a piece. Put its white dot on the board.', 'Vælg en brik. Sæt dens hvide prik på brættet.', 'Elige una pieza. Coloca su punto blanco en el tablero.'],
    selected: ['Put the white dot on an empty board square.', 'Sæt den hvide prik på et tomt felt.', 'Coloca el punto blanco en una casilla vacía.'],
    outside: ['That reaches outside. Try turning it or moving its dot.', 'Den rager udenfor. Drej den, eller flyt prikken.', 'Sobresale del tablero. Gírala o mueve su punto.'],
    overlap: ['Two pieces overlap. Try another place or turn.', 'Brikkerne overlapper. Prøv et andet sted, eller drej.', 'Las piezas se superponen. Prueba otro lugar o gírala.'],
    pick: ['Choose a piece from the tray first.', 'Vælg først en brik fra bakken.', 'Primero elige una pieza de la bandeja.'],
    placed: ['It fits. Choose your next piece.', 'Den passer. Vælg den næste brik.', 'Encaja. Elige la siguiente pieza.'],
    returned: ['Piece returned. Turn it, or try a new position.', 'Brikken er tilbage. Drej den, eller prøv et nyt sted.', 'Pieza recuperada. Gírala o prueba otra posición.'],
    rotated: ['A quarter-turn. Where could its white dot go?', 'En kvart omgang. Hvor kan den hvide prik være?', 'Un cuarto de vuelta. ¿Dónde puede ir su punto blanco?'],
    complete: ['Every square covered! Show how your pieces fit together.', 'Alle felter dækket! Vis, hvordan dine brikker passer sammen.', '¡Todo cubierto! Explica cómo encajan tus piezas.']
  };
  function cells(base, turns) {
    let result = base.map(([x,y]) => [x,y]);
    for (let i=0; i<turns%4; i++) result = result.map(([x,y]) => [-y,x]);
    const minX = Math.min(...result.map(p => p[0]));
    const minY = Math.min(...result.map(p => p[1]));
    return result.map(([x,y]) => [x-minX,y-minY]).sort((a,b) => a[1]-b[1] || a[0]-b[0]);
  }
  function tilePicture(shape, colour, anchor) {
    const width = Math.max(...shape.map(p => p[0])) + 1;
    const height = Math.max(...shape.map(p => p[1])) + 1;
    const unit = 22;
    return `<svg viewBox="0 0 ${width*unit+4} ${height*unit+4}" aria-hidden="true">${shape.map(([x,y]) => `<rect x="${x*unit+2}" y="${y*unit+2}" width="${unit-2}" height="${unit-2}" rx="4" fill="${colour}" stroke="#193b45" stroke-width="1.3"/>`).join('')}${anchor?`<circle cx="${shape[0][0]*unit+12}" cy="${shape[0][1]*unit+12}" r="4.5" fill="#fff" stroke="#193b45" stroke-width="1.5"/>`:''}</svg>`;
  }
  LABS.shapes = {
    title: ['Shape maker', 'Formværkstedet', 'Taller de formas'],
    tag: ['Space · rotation · reasoning', 'Rum · drejning · logik', 'Espacio · giros · lógica'],
    description: ['Turn little pieces into one whole.', 'Lav små brikker til én helhed.', 'Une piezas pequeñas en una figura completa.'],
    goals: [
      ['Cover nine squares with three pieces.', 'Dæk ni felter med tre brikker.', 'Cubre nueve casillas con tres piezas.'],
      ['Fit every piece inside this rectangle.', 'Få alle brikker ind i rektanglet.', 'Encaja todas las piezas en este rectángulo.'],
      ['Four matching shapes. One square. Can you fit them?', 'Fire ens former. Ét kvadrat. Kan du få dem ind?', 'Cuatro formas iguales. Un cuadrado. ¿Caben todas?']
    ],
    hints: [
      ['Try the long piece along an edge. Then turn an L.', 'Prøv den lange brik langs kanten. Drej derefter et L.', 'Prueba la pieza larga junto al borde. Después gira una L.'],
      ['The square can sit in a corner. Turn the L pieces.', 'Kvadratet kan ligge i et hjørne. Drej L-brikkerne.', 'El cuadrado puede ir en una esquina. Gira las piezas L.'],
      ['Let each T touch a different outer edge. Leave room inside.', 'Lad hvert T røre sin egen yderkant. Giv plads i midten.', 'Coloca cada T junto a un borde distinto. Deja espacio dentro.']
    ],
    why: [
      'Turning changes a piece’s direction, not its area. A successful packing must cover every square exactly once. Equal total area helps, but does not guarantee a fit.',
      'En drejning ændrer brikkens retning, ikke dens areal. Hvert felt skal dækkes præcis én gang. Det rigtige samlede areal hjælper, men garanterer ikke, at brikkerne passer.',
      'Girar cambia la orientación, no el área. Hay que cubrir cada casilla exactamente una vez. Tener el área total correcta ayuda, pero no garantiza que las piezas encajen.'
    ],
    real: [
      'Cut your own pieces from squared paper. Make a puzzle, then swap with someone. Keep one complete solution to show it is possible.',
      'Klip brikker af ternet papir. Lav en gåde, og byt med en anden. Gem én løsning, der viser, at gåden kan løses.',
      'Recorta piezas de papel cuadriculado. Inventa un puzle e intercámbialo. Guarda una solución completa que muestre que es posible.'
    ],
    icon: '<rect x="18" y="18" width="27" height="27" rx="6" fill="#89d9be" stroke="#193b45" stroke-width="2"/><rect x="18" y="48" width="27" height="27" rx="6" fill="#89d9be" stroke="#193b45" stroke-width="2"/><rect x="48" y="48" width="27" height="27" rx="6" fill="#89d9be" stroke="#193b45" stroke-width="2"/><rect x="50" y="16" width="27" height="27" rx="6" fill="#f4a48f" stroke="#193b45" stroke-width="2"/><rect x="80" y="16" width="27" height="27" rx="6" fill="#f4a48f" stroke="#193b45" stroke-width="2"/><rect x="80" y="46" width="27" height="27" rx="6" fill="#f4a48f" stroke="#193b45" stroke-width="2"/><circle cx="31.5" cy="31.5" r="5" fill="#fff" stroke="#193b45" stroke-width="1.5"/>',
    mount(host, {lang, level, state, onWin}) {
      const puzzle = puzzles[level];
      const tr = a => T(a,lang);
      if (!Array.isArray(state.placed) || state.placed.length !== puzzle.pieces.length) state.placed = puzzle.pieces.map(() => null);
      if (!Array.isArray(state.turns) || state.turns.length !== puzzle.pieces.length) state.turns = puzzle.pieces.map(() => 0);
      if (!('selected' in state)) state.selected = null;
      if (!messages[state.message]) state.message = 'start';
      host.innerHTML = `<style>
        .shape-lab{max-width:520px;margin:0 auto;color:#193b45;--shape-line:#193b45}
        .shape-lab *{box-sizing:border-box}
        .shape-lab .shape-board{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:5px;width:min(100%,360px);margin:0 auto 18px;padding:10px;background:#dcece8;border:2px solid #193b45;border-radius:20px;box-shadow:0 6px 0 #b5cfc7}
        .shape-lab .shape-cell{appearance:none;display:grid;place-items:center;min-height:44px;min-width:0;padding:0;aspect-ratio:1;border:1.5px solid #aec8c0;border-radius:9px;background:#f8fcf9;color:#78958c;font:700 18px/1 system-ui;cursor:pointer;touch-action:manipulation;box-shadow:none}
        .shape-lab .shape-cell.filled{background:var(--piece-colour);border-color:#193b45;color:#193b45;box-shadow:inset 0 -3px 0 #193b451c}
        .shape-lab .shape-cell:hover{border-color:#193b45}
        .shape-lab .shape-cell[data-preview="yes"]{background:var(--preview-colour);border:2px dashed #193b45;color:#193b45;opacity:.72}
        .shape-lab .shape-cell[data-preview="blocked"]{border:3px dashed #a13d34}
        .shape-lab .shape-cell.shape-anchor::after{content:'';position:absolute;width:12px;height:12px;border:2px solid #193b45;border-radius:50%;background:#fff}
        .shape-lab .shape-cell.shape-anchor{position:relative}
        .shape-lab .shape-cell:focus-visible,.shape-lab .shape-piece:focus-visible,.shape-lab .shape-turn:focus-visible{outline:3px solid #176697;outline-offset:3px}
        .shape-lab .shape-tray{display:grid;grid-template-columns:repeat(var(--pieces),minmax(0,1fr));gap:9px;max-width:430px;margin:0 auto}
        .shape-lab .shape-piece{appearance:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-width:0;min-height:112px;padding:9px 5px;border:2px solid #c1d5ce;border-radius:15px;background:#fff;color:#193b45;font:700 15px/1 system-ui;cursor:pointer;touch-action:manipulation;box-shadow:0 3px 0 #dcece8}
        .shape-lab .shape-piece[aria-pressed="true"]{border-color:#193b45;box-shadow:0 3px 0 #193b45;background:#f1faf6}
        .shape-lab .shape-piece:disabled{opacity:.35;cursor:default;box-shadow:none}
        .shape-lab .shape-piece svg{display:block;width:100%;height:66px;max-width:82px}
        .shape-lab .shape-tools{display:flex;justify-content:center;align-items:center;gap:12px;margin:15px 0 0}
        .shape-lab .shape-turn{appearance:none;min-height:46px;padding:10px 18px;border:2px solid #193b45;border-radius:12px;background:#193b45;color:#fff;font:700 16px/1.2 system-ui;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;gap:9px}
        .shape-lab .shape-turn:disabled{opacity:.38;cursor:default}
        .shape-lab .shape-turn svg{width:24px;height:24px}
        .shape-lab .shape-feedback{font:600 15px/1.4 system-ui;text-align:center;min-height:22px;margin:14px 0 0}
        .shape-lab .shape-return{font:500 13px/1.4 system-ui;color:#47675e;text-align:center;margin:3px 0 0}
        .shape-lab .shape-win .shape-cell.filled{border-color:#126445;box-shadow:inset 0 -3px 0 #193b451c}
        @media(min-width:600px){.shape-lab{max-width:570px}.shape-lab .shape-stage{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);grid-template-rows:1fr auto;column-gap:24px;row-gap:12px;align-items:center}.shape-lab .shape-board{grid-column:1;grid-row:1/3;max-width:280px;margin:0 auto}.shape-lab .shape-tray{grid-column:2;grid-row:1;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%;margin:0}.shape-lab .shape-piece{min-height:94px;padding:7px 4px;gap:4px}.shape-lab .shape-piece svg{height:56px}.shape-lab .shape-tools{grid-column:2;grid-row:2;margin:0}.shape-lab .shape-feedback{margin-top:16px}}
        @media(max-width:380px){.shape-lab .shape-board{gap:4px;padding:7px}.shape-lab .shape-tray{gap:6px}.shape-lab .shape-piece{min-height:103px;padding:7px 3px}.shape-lab .shape-piece svg{height:60px}.shape-lab .shape-feedback{font-size:14px}}
      </style><div class="shape-lab"><div class="shape-stage"></div><p class="shape-feedback" aria-live="polite" aria-atomic="true"></p><p class="shape-return">${E(tr(['Tap a placed piece to move it.', 'Tryk på en lagt brik for at flytte den.', 'Pulsa una pieza colocada para moverla.']))}</p></div>`;
      const root = host.querySelector('.shape-lab');
      const stage = root.querySelector('.shape-stage');
      const feedback = root.querySelector('.shape-feedback');
      let notifiedComplete = null;
      function occupied() {
        const map = Array(puzzle.w*puzzle.h).fill(null);
        state.placed.forEach((p,i) => {if(p) cells(puzzle.pieces[i],p.turn).forEach(([x,y]) => {map[(p.y+y)*puzzle.w+p.x+x]=i;});});
        return map;
      }
      function selectedShape() {return state.selected === null ? null : cells(puzzle.pieces[state.selected],state.turns[state.selected]);}
      function targetPlacement(index) {
        const shape=selectedShape();
        if(!shape) return null;
        const x=index%puzzle.w-shape[0][0],y=Math.floor(index/puzzle.w)-shape[0][1];
        const covered=shape.map(([dx,dy]) => [x+dx,y+dy]);
        const out=covered.some(([px,py]) => px<0 || py<0 || px>=puzzle.w || py>=puzzle.h);
        const map=occupied();
        const overlap=covered.some(([px,py]) => px>=0 && py>=0 && px<puzzle.w && py<puzzle.h && map[py*puzzle.w+px]!==null);
        return {x,y,covered,out,overlap};
      }
      function clearPreview() {stage.querySelectorAll('[data-preview]').forEach(el => {el.removeAttribute('data-preview');el.style.removeProperty('--preview-colour');});}
      function preview(index) {
        clearPreview();
        if(state.selected === null || occupied()[index]!==null) return;
        const p=targetPlacement(index);
        p.covered.forEach(([x,y]) => {
          if(x<0||y<0||x>=puzzle.w||y>=puzzle.h) return;
          const el=stage.querySelector(`[data-cell="${y*puzzle.w+x}"]`);
          el.dataset.preview=p.out||p.overlap?'blocked':'yes';
          el.style.setProperty('--preview-colour',colours[state.selected]);
        });
      }
      function draw(focus) {
        const map=occupied();
        const complete=map.every(v=>v!==null);
        const anchors=state.placed.map((p,i)=>p?{x:p.x+cells(puzzle.pieces[i],p.turn)[0][0],y:p.y+cells(puzzle.pieces[i],p.turn)[0][1]}:null);
        stage.innerHTML=`<div class="shape-board ${complete?'shape-win':''}" style="--cols:${puzzle.w}" role="group" aria-label="${E(tr(['Packing board','Bræt til brikker','Tablero para encajar']))}">${map.map((id,index)=>{
          const x=index%puzzle.w,y=Math.floor(index/puzzle.w);
          const part=id===null?tr(['empty','tomt','vacía']):tr(['piece','brik','pieza'])+' '+labels[id];
          const isAnchor=id!==null&&anchors[id].x===x&&anchors[id].y===y;
          return `<button type="button" class="shape-cell ${id!==null?'filled':''} ${isAnchor?'shape-anchor':''}" data-cell="${index}" ${id!==null?`style="--piece-colour:${colours[id]}"`:''} aria-label="${E(tr(['Row','Række','Fila']))} ${y+1}, ${E(tr(['column','kolonne','columna']))} ${x+1}: ${E(part)}${id!==null?'. '+E(tr(['Return to tray','Tilbage til bakken','Devolver a la bandeja'])):''}">${id===null?'·':isAnchor?'':labels[id]}</button>`;
        }).join('')}</div><div class="shape-tray" style="--pieces:${puzzle.pieces.length}" role="group" aria-label="${E(tr(['Choose a piece','Vælg en brik','Elige una pieza']))}">${puzzle.pieces.map((base,i)=>`<button type="button" class="shape-piece" data-piece="${i}" aria-pressed="${state.selected===i}" aria-label="${E(tr(['Piece','Brik','Pieza']))} ${labels[i]}${state.placed[i]?', '+E(tr(['on the board','på brættet','en el tablero'])):''}" ${state.placed[i]?'disabled':''}>${tilePicture(cells(base,state.turns[i]),colours[i],!state.placed[i])}<span>${labels[i]}</span></button>`).join('')}</div><div class="shape-tools"><button type="button" class="shape-turn" data-turn ${state.selected===null?'disabled':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.5 8A7.5 7.5 0 1 0 19 16M18.5 8V2.5M18.5 8H13" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>${E(tr(['Turn','Drej','Girar']))}</button></div>`;
        feedback.textContent=tr(messages[complete?'complete':state.message]);
        if(focus) stage.querySelector(focus)?.focus({preventScroll:true});
        if(complete!==notifiedComplete){notifiedComplete=complete;onWin(complete);}
      }
      function click(e) {
        const piece=e.target.closest('[data-piece]');
        const cell=e.target.closest('[data-cell]');
        const turn=e.target.closest('[data-turn]');
        if(piece&&!piece.disabled){state.selected=Number(piece.dataset.piece);state.message='selected';draw(`[data-piece="${state.selected}"]`);return;}
        if(turn&&state.selected!==null){state.turns[state.selected]=(state.turns[state.selected]+1)%4;state.message='rotated';draw('[data-turn]');return;}
        if(!cell) return;
        const index=Number(cell.dataset.cell),pieceId=occupied()[index];
        if(pieceId!==null){state.placed[pieceId]=null;state.selected=pieceId;state.message='returned';draw(`[data-cell="${index}"]`);return;}
        if(state.selected===null){state.message='pick';feedback.textContent=tr(messages.pick);return;}
        const p=targetPlacement(index);
        if(p.out||p.overlap){state.message=p.out?'outside':'overlap';feedback.textContent=tr(messages[state.message]);preview(index);return;}
        state.placed[state.selected]={x:p.x,y:p.y,turn:state.turns[state.selected]};
        state.selected=null;state.message='placed';
        draw(`[data-cell="${index}"]`);
      }
      function hover(e){if(e.pointerType==='touch')return;const cell=e.target.closest('[data-cell]');if(cell)preview(Number(cell.dataset.cell));}
      function leave(e){if(!e.relatedTarget||!stage.contains(e.relatedTarget)||!e.relatedTarget.closest('[data-cell]'))clearPreview();}
      function focus(e){const cell=e.target.closest('[data-cell]');if(cell)preview(Number(cell.dataset.cell));else clearPreview();}
      root.addEventListener('click',click);
      root.addEventListener('pointerover',hover);
      root.addEventListener('pointerout',leave);
      root.addEventListener('focusin',focus);
      draw();
      return () => {root.removeEventListener('click',click);root.removeEventListener('pointerover',hover);root.removeEventListener('pointerout',leave);root.removeEventListener('focusin',focus);};
    }
  };
})();
