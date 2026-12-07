/* Original puzzles. Reflection reference, checked 2026-11-30:
   https://lipa.physics.oregonstate.edu/sec_reflection.html
   Screen coordinates: +x right, +y down. / maps (dx,dy) to (-dy,-dx);
   backslash maps (dx,dy) to (dy,dx). Mirrors reflect from either side. */
(() => {
  'use strict';

  const PUZZLES = [
    { cols: 7, rows: 5, sourceRow: 3, mirrors: [[3, 3]], initial: [1], target: [3, -1] },
    { cols: 7, rows: 5, sourceRow: 3, mirrors: [[2, 3], [2, 1], [5, 1]], initial: [1, 1, 0], target: [5, 5] },
    { cols: 7, rows: 6, sourceRow: 4, mirrors: [[1, 4], [1, 1], [5, 1], [5, 4], [3, 4]], initial: [1, 1, 0, 1, 0], target: [3, -1] }
  ];

  function trace(puzzle, mirrors) {
    let x = -1, y = puzzle.sourceRow, dx = 1, dy = 0;
    const points = [[x, y]], seen = new Set(), touched = new Set();
    for (let step = 0; step < 256; step++) {
      x += dx;
      y += dy;
      if (x < 0 || y < 0 || x >= puzzle.cols || y >= puzzle.rows) {
        points.push([x, y]);
        return { points, touched, win: x === puzzle.target[0] && y === puzzle.target[1], loop: false };
      }
      const signature = `${x},${y},${dx},${dy}`;
      if (seen.has(signature)) {
        points.push([x, y]);
        return { points, touched, win: false, loop: true };
      }
      seen.add(signature);
      const i = puzzle.mirrors.findIndex(([mx, my]) => mx === x && my === y);
      if (i !== -1) {
        points.push([x, y]);
        touched.add(i);
        [dx, dy] = mirrors[i] === 0 ? [-dy, -dx] : [dy, dx];
      }
    }
    return { points, touched, win: false, loop: true };
  }

  LABS.mirrors = {
    title: ['Bend the light', 'Bøj lyset', 'Desvía la luz'],
    tag: ['Light · reflection', 'Lys · spejling', 'Luz · reflexión'],
    description: ['Turn mirrors. Light up the target.', 'Drej spejlene. Tænd målet.', 'Gira espejos. Ilumina la diana.'],
    goals: [
      ['Light the top target with one mirror.', 'Tænd målet øverst med ét spejl.', 'Ilumina la diana de arriba con un espejo.'],
      ['Guide the light through three turns.', 'Før lyset gennem tre sving.', 'Guía la luz a través de tres giros.'],
      ['Can you light the target after five reflections?', 'Kan du tænde målet efter fem spejlinger?', '¿Puedes iluminar la diana tras cinco reflexiones?']
    ],
    hints: [
      ['Try the other tilt. Where does the light go?', 'Prøv den anden hældning. Hvor går lyset hen?', 'Prueba la otra inclinación. ¿Adónde va la luz?'],
      ['Follow the beam. Change the first mirror sending it away.', 'Følg strålen. Drej det første spejl, der sender den forkert.', 'Sigue el rayo. Gira el primer espejo que lo desvía.'],
      ['Work forward from the lamp, one reflection at a time.', 'Begynd ved lampen, og følg én spejling ad gangen.', 'Empieza por la lámpara, una reflexión cada vez.']
    ],
    why: [
      'Light reflects at equal angles to a line perpendicular to the mirror; these diagonal mirrors turn horizontal rays vertical, and vertical rays horizontal.',
      'Lys spejles med lige store vinkler til en linje vinkelret på spejlet; de skrå spejle sender vandrette stråler lodret og lodrette stråler vandret.',
      'La luz se refleja con ángulos iguales respecto a una línea perpendicular al espejo; estos espejos diagonales convierten rayos horizontales en verticales y viceversa.'
    ],
    real: [
      'With an adult, bounce torchlight off a mirror onto paper. Turn the mirror. Keep light away from eyes; use no sunlight.',
      'Spejl lommelygtelys på papir sammen med en voksen. Drej spejlet. Hold lyset væk fra øjnene; brug ikke sollys.',
      'Con un adulto, refleja una linterna sobre papel. Gira el espejo. No apuntes a los ojos ni uses luz solar.'
    ],
    icon: '<path d="M8 36h22V11" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="m18 48 24-24" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="9" r="5" fill="currentColor"/>',

    mount(host, { lang, level, state, onWin }) {
      const p = PUZZLES[Math.min(2, Math.max(0, level))];
      if (state.mirrors === undefined) state.mirrors = p.initial.slice();
      const tr = a => T(a, lang);
      const px = x => x < 0 ? 24 : x >= p.cols ? 656 : 80 + x * 520 / (p.cols - 1);
      const py = y => y < 0 ? 26 : y >= p.rows ? 314 : 65 + y * 210 / (p.rows - 1);
      const point = ([x, y]) => `${px(x)},${py(y)}`;
      const targetX = px(p.target[0]), targetY = py(p.target[1]);
      const sourceY = py(p.sourceRow);
      const mirrorLabel = i => `${tr(['Mirror', 'Spejl', 'Espejo'])} ${i + 1}. ${tr(['Tap to turn.', 'Tryk for at dreje.', 'Pulsa para girar.'])}`;
      const grid = Array.from({ length: p.rows }, (_, y) =>
        Array.from({ length: p.cols }, (_, x) => `<circle cx="${px(x)}" cy="${py(y)}" r="2"/>`).join('')
      ).join('');

      host.innerHTML = `
        <style>
          .ww-mirrors{width:100%;max-width:680px;margin-inline:auto}
          .ww-mirrors .ww-m-scene{position:relative;width:100%;height:340px;overflow:hidden;border-radius:22px;background:#102e3a;isolation:isolate}
          .ww-mirrors .ww-m-scene>svg{position:absolute;inset:0;display:block;width:100%;height:100%;overflow:visible}
          .ww-mirrors .ww-m-grid{fill:#4a6a73}
          .ww-mirrors .ww-m-halo{fill:none;stroke:#ffd76b;stroke-width:11;stroke-opacity:.13;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
          .ww-mirrors .ww-m-ray{fill:none;stroke:#ffe28d;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
          .ww-mirrors .ww-m-end{fill:#ffe28d;vector-effect:non-scaling-stroke}
          .ww-mirrors .ww-m-control{position:absolute;width:48px;height:48px;min-width:48px;min-height:48px;transform:translate(-50%,-50%);border:1px solid #6d8a96;border-radius:12px;padding:0;background:#173d49;box-shadow:none;z-index:2;cursor:pointer;touch-action:manipulation}
          .ww-mirrors .ww-m-control:hover{background:#214d59;border-color:#def8ff}
          .ww-mirrors .ww-m-control:focus-visible{outline:3px solid #ffffff;outline-offset:3px}
          .ww-mirrors .ww-m-control.ww-m-hit{border-color:#e4c56f}
          .ww-mirrors .ww-m-bar{position:absolute;left:5px;right:5px;top:21px;height:5px;background:#d9f6ff;border-radius:3px;box-shadow:0 3px 0 #628c9c;transform:rotate(var(--tilt));transition:transform .16s ease;pointer-events:none}
          .ww-mirrors .ww-m-control::after{content:'';position:absolute;left:21px;top:21px;width:4px;height:4px;border-radius:50%;background:#102e3a;pointer-events:none}
          .ww-mirrors .ww-m-lamp,.ww-mirrors .ww-m-target{position:absolute;transform:translate(-50%,-50%);display:grid;place-items:center;pointer-events:none;z-index:1}
          .ww-mirrors .ww-m-lamp{width:24px;height:34px;border-radius:7px;background:#ffd76b;border:3px solid #fff3bd;box-shadow:4px 0 0 #9c7d31}
          .ww-mirrors .ww-m-lamp::after{content:'';width:5px;height:17px;border-radius:2px;background:#8b6b26}
          .ww-mirrors .ww-m-target{width:34px;height:34px;border:3px solid #79d8d1;border-radius:50%;background:#173d49;box-shadow:0 0 0 5px #204a54}
          .ww-mirrors .ww-m-target::before{content:'';position:absolute;inset:7px;border:2px solid #79d8d1;border-radius:50%}
          .ww-mirrors .ww-m-target.ww-m-lit{background:#ffe28d;border-color:#fff1b8;box-shadow:0 0 0 5px #345e59,0 0 24px #ffd76b55}
          .ww-mirrors .ww-m-target.ww-m-lit::before{border-color:#735a21}
          .ww-mirrors .ww-m-feedback{margin:.65rem 0 0;text-align:center;min-height:1.55em;font-size:1rem;font-weight:600;color:inherit}
          @media(max-width:520px){.ww-mirrors .ww-m-scene{height:280px;border-radius:16px}.ww-mirrors .ww-m-control{width:44px;height:44px;min-width:44px;min-height:44px}.ww-mirrors .ww-m-bar{left:4px;right:4px;top:19px}.ww-mirrors .ww-m-control::after{left:19px;top:19px}.ww-mirrors .ww-m-lamp{width:17px;height:28px}.ww-mirrors .ww-m-target{width:29px;height:29px}}
          @media(prefers-reduced-motion:reduce){.ww-mirrors .ww-m-bar{transition:none}}
        </style>
        <div class="ww-mirrors">
          <div class="ww-m-scene" role="group" aria-label="${E(tr(['Light-ray model: rotate mirrors to reach the round target.', 'Model af en lysstråle: Drej spejlene for at ramme det runde mål.', 'Modelo de rayos de luz: gira los espejos para alcanzar la diana circular.']))}">
            <svg viewBox="0 0 680 340" preserveAspectRatio="none" role="img" aria-label="${E(tr(['The beam travels from the lamp through the mirrors.', 'Strålen går fra lampen via spejlene.', 'El rayo viaja desde la lámpara por los espejos.']))}">
              <g class="ww-m-grid">${grid}</g>
              <polyline class="ww-m-halo" points=""/>
              <polyline class="ww-m-ray" points=""/>
              <circle class="ww-m-end" r="4" cx="0" cy="0"/>
            </svg>
            <span class="ww-m-lamp" role="img" aria-label="${E(tr(['Lamp', 'Lampe', 'Lámpara']))}" style="left:${24 / 6.8}%;top:${sourceY / 3.4}%"></span>
            <span class="ww-m-target" role="img" aria-label="${E(tr(['Target, not lit', 'Mål, ikke tændt', 'Diana, apagada']))}" style="left:${targetX / 6.8}%;top:${targetY / 3.4}%"></span>
            ${p.mirrors.map(([x, y], i) => `<button type="button" class="ww-m-control" data-mirror="${i}" style="left:${px(x) / 6.8}%;top:${py(y) / 3.4}%;--tilt:${state.mirrors[i] === 0 ? -45 : 45}deg" aria-label="${E(mirrorLabel(i))}"><span class="ww-m-bar" aria-hidden="true"></span></button>`).join('')}
          </div>
          <p class="ww-m-feedback" role="status" aria-live="polite"></p>
        </div>`;

      const wrapper = host.querySelector('.ww-mirrors');
      const beam = wrapper.querySelector('.ww-m-ray');
      const halo = wrapper.querySelector('.ww-m-halo');
      const endpoint = wrapper.querySelector('.ww-m-end');
      const target = wrapper.querySelector('.ww-m-target');
      const status = wrapper.querySelector('.ww-m-feedback');
      const buttons = [...wrapper.querySelectorAll('button[data-mirror]')];
      let previousWin;

      function draw() {
        const result = trace(p, state.mirrors);
        const path = result.points.map(point).join(' ');
        beam.setAttribute('points', path);
        halo.setAttribute('points', path);
        const last = result.points[result.points.length - 1];
        endpoint.setAttribute('cx', px(last[0]));
        endpoint.setAttribute('cy', py(last[1]));
        buttons.forEach((button, i) => {
          button.style.setProperty('--tilt', `${state.mirrors[i] === 0 ? -45 : 45}deg`);
          button.classList.toggle('ww-m-hit', result.touched.has(i));
          button.setAttribute('aria-label', `${mirrorLabel(i)} ${tr(['Tilt:', 'Hældning:', 'Inclinación:'])} ${state.mirrors[i] === 0 ? '/' : '\\'}`);
        });
        target.classList.toggle('ww-m-lit', result.win);
        target.setAttribute('aria-label', tr(result.win ? ['Target lit', 'Målet er tændt', 'Diana iluminada'] : ['Target, not lit', 'Mål, ikke tændt', 'Diana, apagada']));
        status.textContent = tr(result.win ? ['Target lit! Can you trace every turn?', 'Målet lyser! Kan du følge alle svingene?', '¡Diana iluminada! ¿Puedes seguir cada giro?'] : result.loop ? ['A loop! Turn a mirror to release the light.', 'En løkke! Drej et spejl, og slip lyset fri.', '¡Un bucle! Gira un espejo para liberar la luz.'] : ['Tap a mirror. Follow the light.', 'Tryk på et spejl. Følg lyset.', 'Pulsa un espejo. Sigue la luz.']);
        if (previousWin !== result.win) {
          previousWin = result.win;
          onWin(result.win);
        }
      }

      function rotate(event) {
        const button = event.target.closest('button[data-mirror]');
        if (!button || !wrapper.contains(button)) return;
        const i = Number(button.dataset.mirror);
        state.mirrors[i] = 1 - state.mirrors[i];
        draw();
      }
      wrapper.addEventListener('click', rotate);
      draw();
      return () => wrapper.removeEventListener('click', rotate);
    }
  };
})();
