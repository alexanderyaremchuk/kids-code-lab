/* Secret 6: tracks in the snow. Prints are drawn in a 100 by 100 box. */
const TRACK_PICS = {
  deer: () => [PATH('M46 18C34 34 32 62 41 82L46 82Z', 'f-print'), PATH('M54 18C66 34 68 62 59 82L54 82Z', 'f-print')],
  duck: () => [PATH('M50 86L20 34Q36 46 50 28Q64 46 80 34Z', 'f-print'), PATH('M50 86L20 34M50 86V28M50 86L80 34', 'f-none s-flake w2 rc')],
  fox: () => [PATH('M50 56C63 56 70 69 63 80C56 85 44 85 37 80C30 69 37 56 50 56Z', 'f-print'), E(29, 49, 7, 10, 'f-print', -25), E(42, 34, 7, 11, 'f-print', -8), E(58, 34, 7, 11, 'f-print', 8), E(71, 49, 7, 10, 'f-print', 25),
    C(23, 34, 2.4, 'f-print'), C(39.5, 18, 2.4, 'f-print'), C(60.5, 18, 2.4, 'f-print'), C(77, 34, 2.4, 'f-print')],
  cat: () => [E(50, 68, 16, 12, 'f-print'), C(29, 50, 8, 'f-print'), C(42, 36, 8, 'f-print'), C(58, 36, 8, 'f-print'), C(71, 50, 8, 'f-print')]
};
const trackNames = () => ({ deer: L('deer', 'rådyr', 'ciervo'), duck: L('duck', 'and', 'pato'), fox: L('fox', 'ræv', 'zorro'), cat: L('cat', 'kat', 'gato') });
/* The key: three yes-or-no questions. Each animal is the list of its answers. */
const TRACK_ORDER = ['fox', 'deer', 'cat', 'duck'];
const TRACK_ANS = { deer: [true], duck: [false, true], fox: [false, false, true], cat: [false, false, false] };
const trackKeyText = () => ({
  q: [L('Does the print have two halves with a gap down the middle?', 'Har aftrykket to halvdele med en sprække ned gennem midten?', '¿La huella tiene dos mitades con un hueco en el centro?'),
    L('Is there skin between the toes, like a paddle?', 'Er der hud mellem tæerne, som på en svømmefod?', '¿Hay piel entre los dedos, como en una aleta?'),
    L('Can you see small claw marks in front of the toes?', 'Kan du se små mærker efter kløer foran tæerne?', '¿Ves pequeñas marcas de garras delante de los dedos?')],
  short: [L('Two halves?', 'To halvdele?', '¿Dos mitades?'), L('Skin between the toes?', 'Hud mellem tæerne?', '¿Piel entre los dedos?'), L('Claw marks?', 'Mærker efter kløer?', '¿Marcas de garras?')],
  /* what to say when the child answers yes but the print says no, and the other way round */
  notYes: [L('Look again. Two halves would have a clear gap from top to bottom.', 'Kig igen. To halvdele ville have en tydelig sprække fra top til bund.', 'Mira otra vez. Dos mitades tendrían un hueco claro de arriba abajo.'),
    L('Look again. With skin between the toes, the print would be one big shape.', 'Kig igen. Med hud mellem tæerne ville aftrykket være én stor form.', 'Mira otra vez. Con piel entre los dedos, la huella sería una sola forma grande.'),
    L('Look again. Are there any small dots in front of the toes?', 'Kig igen. Er der nogen små prikker foran tæerne?', 'Mira otra vez. ¿Hay puntitos delante de los dedos?')],
  notNo: [L('Look again. Can you see the gap running down the middle?', 'Kig igen. Kan du se sprækken ned gennem midten?', 'Mira otra vez. ¿Ves el hueco que baja por el centro?'),
    L('Look again. The three toes are joined into one shape.', 'Kig igen. De tre tæer hænger sammen i én form.', 'Mira otra vez. Los tres dedos están unidos en una sola forma.'),
    L('Look again. There is a small dot in front of each toe.', 'Kig igen. Der er en lille prik foran hver tå.', 'Mira otra vez. Hay un puntito delante de cada dedo.')],
  found: { deer: L('A deer! Its hoof is split in two.', 'Et rådyr! Kloven er delt i to.', '¡Un ciervo! Su pezuña está partida en dos.'),
    duck: L('A duck! The skin between its toes helps it swim.', 'En and! Huden mellem tæerne hjælper den med at svømme.', '¡Un pato! La piel entre los dedos le ayuda a nadar.'),
    fox: L('A fox! Like a dog, it walks with its claws out.', 'En ræv! Ligesom en hund går den med kløerne fremme.', '¡Un zorro! Como un perro, camina sin esconder las garras.'),
    cat: L('A cat! It pulls its claws in when it walks.', 'En kat! Den trækker kløerne ind, når den går.', '¡Un gato! Esconde las garras al caminar.') }
});

W.trackKey = (host, api) => {
  const st = api.st, T = trackKeyText(), names = trackNames(), N = TRACK_ORDER.length;
  st.i = clamp(st.i | 0, 0, N); st.step = clamp(st.step | 0, 0, 3);
  const print = s('g', { transform: 'translate(10 10) scale(1.8)' });
  const svg = s('svg', { viewBox: '0 0 200 200', class: 'stage trackbox', role: 'img' }, s('rect', { x: 0, y: 0, width: 200, height: 200, class: 'f-snow' }),
    [[30, 34], [168, 52], [150, 170], [40, 160], [100, 20]].map(p => C(p[0], p[1], 2, 'f-snow2')), print);
  const card = h('div', { class: 'keyq' }), say = h('p', { class: 'say', 'aria-live': 'polite' }), after = h('div');
  const tell = (m, c) => { say.className = 'say' + (c ? ' ' + c : ''); say.textContent = m; say.hidden = !m; };
  function answer(yes) {
    const kind = TRACK_ORDER[st.i], truth = TRACK_ANS[kind][st.step];
    if (yes !== truth) { tell(yes ? T.notYes[st.step] : T.notNo[st.step], 'try'); return; }
    st.step++; api.save(); tell('');
    draw();
  }
  function draw() {
    const i = st.i;
    if (i >= N) {
      swap(print, TRACK_PICS[TRACK_ORDER[N - 1]]());
      svg.setAttribute('aria-label', names[TRACK_ORDER[N - 1]]);
      swap(card, h('p', { class: 'qq', text: L('All four tracks have a name.', 'Alle fire spor har fået et navn.', 'Las cuatro huellas ya tienen nombre.') }),
        h('div', { class: 'keylist' }, h('span', null, T.short[0] + ' ', h('b', { text: L('Yes: ', 'Ja: ', 'Sí: ') + names.deer })), h('span', null, T.short[1] + ' ', h('b', { text: L('Yes: ', 'Ja: ', 'Sí: ') + names.duck })),
          h('span', null, T.short[2] + ' ', h('b', { text: L('Yes: ', 'Ja: ', 'Sí: ') + names.fox + L('. No: ', '. Nej: ', '. No: ') + names.cat }))));
      return;
    }
    const kind = TRACK_ORDER[i], ans = TRACK_ANS[kind], known = st.step >= ans.length;
    swap(print, TRACK_PICS[kind]());
    svg.setAttribute('aria-label', L(`Track ${i + 1}: a footprint in the snow`, `Spor ${i + 1}: et aftryk i sneen`, `Huella ${i + 1}: una pisada en la nieve`));
    const path = h('div', { class: 'keypath' }, ans.slice(0, st.step).map((a, k) => h('span', { text: T.short[k] + ' ' + (a ? L('Yes.', 'Ja.', 'Sí.') : L('No.', 'Nej.', 'No.')) })));
    if (known) {
      swap(card, h('span', { class: 'eyebrow', text: L(`Track ${i + 1} of ${N}`, `Spor ${i + 1} af ${N}`, `Huella ${i + 1} de ${N}`) }), path, h('p', { class: 'qq', text: T.found[kind] }),
        h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn q small', 'data-act': 'next-track', text: i === N - 1 ? L('Done', 'Færdig', 'Listo') : L('Next track', 'Næste spor', 'Siguiente huella'),
          onclick: () => { st.i++; st.step = 0; api.save(); if (st.i >= N) api.done(); draw(); } })));
    } else {
      swap(card, h('span', { class: 'eyebrow', text: L(`Track ${i + 1} of ${N}`, `Spor ${i + 1} af ${N}`, `Huella ${i + 1} de ${N}`) }), path, h('p', { class: 'qq', text: T.q[st.step] }),
        h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn q small', 'data-ans': 'yes', text: L('Yes', 'Ja', 'Sí'), onclick: () => answer(true) }),
          h('button', { type: 'button', class: 'btn ghost small', 'data-ans': 'no', text: L('No', 'Nej', 'No'), onclick: () => answer(false) })));
    }
  }
  tell('');
  put(host, h('div', { class: 'duo-lab' }, svg, card), say, after);
  draw();
};

/* One night in the snow: a rabbit hops along, a fox joins its trail, the rabbit runs for its hole. */
FIG.snowStory = () => {
  const Y = 150;
  const hop = (x, y) => [E(x + 8, y - 5, 7, 3, 'f-print'), E(x + 8, y + 5, 7, 3, 'f-print'), C(x - 6, y - 1, 2.6, 'f-print'), C(x - 13, y + 2, 2.6, 'f-print')];
  const paw = (x, y) => E(x, y, 4, 5, 'f-fox');
  const letter = (x, y, t) => s('g', null, C(x, y, 12, 'f-flake s-print w2'), txt(x, y + 5, t, 'tb mid tsnow'));
  const foxIn = [[118, 22], [128, 40], [138, 58], [148, 76], [158, 94], [168, 112], [178, 130]];
  const foxAlong = [[206, 166], [236, 164], [266, 166], [296, 164], [326, 166], [354, 166]];
  const foxOut = [[362, 186], [346, 202], [326, 214], [304, 224], [282, 232]];
  return s('svg', { viewBox: '0 0 440 268', class: 'stage', role: 'img', 'aria-label': L('Tracks in the snow. Rabbit prints hop from the left, close together. At B a fox trail joins from above and a fox print lies on top of a rabbit print. After B the rabbit prints are far apart. At C they end at a hole under a bush, and the fox prints walk away.', 'Spor i sneen. Kaninaftryk hopper ind fra venstre og står tæt. Ved B kommer et rævespor ind fra oven, og et ræveaftryk ligger oven på et kaninaftryk. Efter B står kaninens aftryk langt fra hinanden. Ved C ender de ved et hul under en busk, og rævens aftryk går væk igen.', 'Huellas en la nieve. Las del conejo llegan saltando desde la izquierda, muy juntas. En B se une desde arriba el rastro de un zorro, y una huella de zorro queda encima de una de conejo. Después de B, las huellas del conejo están muy separadas. En C acaban en un agujero bajo un arbusto, y las del zorro se alejan.') },
    s('rect', { x: 0, y: 0, width: 440, height: 268, class: 'f-snow' }),
    [[26, 38], [70, 26], [250, 30], [300, 44], [340, 24]].map(([x, y]) => PATH(`M${x} ${y + 22}l12 -30l12 30z`, 'f-fir')),
    PATH('M378 150q-4 -30 22 -34q26 4 26 34z', 'f-fir'), E(402, 150, 13, 8, 'f-print'),
    [30, 62, 94, 126, 158, 190].map(x => hop(x, Y)), [250, 310, 366].map(x => hop(x, Y)),
    foxIn.map(p => paw(p[0], p[1])), s('ellipse', { cx: 203, cy: 143, rx: 5, ry: 6.2, class: 'f-fox s-flake w15' }), foxAlong.map(p => paw(p[0], p[1])), foxOut.map(p => paw(p[0], p[1])),
    letter(80, 116, 'A'), letter(206, 112, 'B'), letter(402, 96, 'C'),
    s('g', { transform: 'translate(14 236)' }, s('rect', { x: 0, y: 0, width: 214, height: 24, rx: 8, class: 'f-flake s-print w1' }),
      s('g', { transform: 'translate(22 12) scale(.62)' }, hop(0, 0)), txt(38, 17, L('rabbit', 'kanin', 'conejo'), 'ts tb tsnow'), paw(122, 12), txt(132, 17, L('fox', 'ræv', 'zorro'), 'ts tb tsnow')));
};
