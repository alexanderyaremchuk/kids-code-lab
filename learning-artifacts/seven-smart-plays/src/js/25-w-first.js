/* Play 5: the first game. The gym of December 1891, and four things that went wrong in the early years. For each problem the
   child picks a fix (no pick is marked wrong), then reads what people really did, and the picture changes with it. */
function gymScene(f) {
  const pawn = (x, y, cls) => s('g', { transform: `translate(${R2(x)} ${y})` }, PATH('M-5 -12h10l2.500 12h-15z', cls), C(0, -17, 5, cls));
  const posts = []; for (let x = 150; x <= 420; x += 27) posts.push(line(x, 34, x, 62, 'railing'));
  const crowd = x => [PATH(`M${x - 10} 60v-20a10 10 0 0 1 20 0v20z`, 'crowd'), C(x, 22, 8, 'crowd')];
  const players = f.five ? Array.from({ length: 10 }, (_, i) => pawn(60 + i * 33, 224 - (i % 2) * 10, i % 2 ? 'teamB' : 'teamA'))
    : Array.from({ length: 18 }, (_, i) => pawn(28 + i * 21.5, 226 - (i % 3) * 9, i % 2 ? 'teamB' : 'teamA'));
  return stage(420, 240, f.clock ? L('The gym after four changes: an open net, a board, five players on each team and a clock', 'Salen efter fire ændringer: et åbent net, en plade, fem spillere på hvert hold og et ur', 'El gimnasio después de cuatro cambios: una red abierta, un tablero, cinco jugadores por equipo y un reloj')
    : L('A gym with a balcony. A basket hangs from the balcony rail, and people watch from above.', 'En gymnastiksal med en balkon. En kurv hænger på balkonens rækværk, og folk kigger på oppefra.', 'Un gimnasio con una galería. Una cesta cuelga de la baranda y hay gente mirando desde arriba.'),
    s('rect', { x: 0, y: 0, width: 420, height: 180, class: 'f-wall' }), s('rect', { x: 0, y: 180, width: 420, height: 60, class: 'f-floor' }), line(0, 180, 420, 180, 'floorline'),
    crowd(244), crowd(306), crowd(352), crowd(398),
    f.board ? s('rect', { x: 221, y: 27, width: 46, height: 44, rx: 3, class: 'bboard' }) : PATH('M252 42Q270 56 257 72', 'reach'),
    line(150, 34, 420, 34, 'railing'), posts, s('rect', { x: 150, y: 62, width: 270, height: 10, class: 'balc' }),
    f.net ? [line(229, 76, 259, 76, 'rimline'), PATH('M231 78l5 22M257 78l-5 22M240 78l1 22M248 78l-1 22M236 100h16', 'net')]
      : [PATH('M229 74h30l-4 26h-22z', 'wicker'), PATH('M230.500 83h27M232 92h24', 'wickerline'), E(244, 74, 15, 3.6, 'wickerline')],
    f.clock ? [s('rect', { x: 22, y: 22, width: 64, height: 42, rx: 8, class: 'f-panel' }), txt(54, 53, '24', 'td mid tlamp big')] : null,
    f.clock ? s('g', { transform: 'translate(196 132)' }, ballArt(9)) : s('g', { transform: 'translate(196 132)' }, C(0, 0, 9, 'oldball'), PATH('M0 -4l3.800 2.800l-1.500 4.400h-4.600l-1.500 -4.400z', 'f-ink')),
    players);
}
FIG.gym1891 = () => gymScene({});

const FIXES = () => [
  { id: 'net', real: 'hole',
    q: L('Someone scores. The ball stays in the basket! A man on the balcony has to take it out every time.', 'Nogen scorer. Bolden bliver liggende i kurven! En mand på balkonen skal tage den op hver gang.', 'Alguien encesta. ¡El balón se queda dentro de la cesta! Un hombre tiene que sacarlo desde la galería cada vez.'),
    opts: [['hole', L('Cut the bottom out of the basket', 'Skær bunden ud af kurven', 'Quitar el fondo de la cesta')], ['stick', L('Poke the ball out with a long stick', 'Skub bolden ud med en lang stok', 'Empujar el balón con un palo largo')], ['pile', L('Keep a pile of extra balls', 'Hav en bunke ekstra bolde klar', 'Tener un montón de balones de sobra')]],
    did: L('Later the bottoms were cut out. Today the basket is a ring with an open net. The ball falls straight through.', 'Senere blev bunden skåret ud. I dag er kurven en ring med et åbent net. Bolden falder lige igennem.', 'Más tarde se quitó el fondo. Hoy la canasta es un aro con una red abierta. El balón pasa por el aro y cae.'),
    name: L('The ball stays in the basket', 'Bolden bliver i kurven', 'El balón se queda en la cesta'), fix: L('An open net', 'Et åbent net', 'Una red abierta') },
  { id: 'board', real: 'board',
    q: L('People watch from the balcony. Some reach out and touch the ball on its way to the basket.', 'Folk kigger på fra balkonen. Nogle rækker ud og rører bolden på vej mod kurven.', 'La gente mira desde la galería. Algunos estiran el brazo y tocan el balón cuando va hacia la cesta.'),
    opts: [['board', L('Put a board behind the basket', 'Sæt en plade op bag kurven', 'Poner un tablero detrás de la cesta')], ['home', L('Send the people home', 'Send tilskuerne hjem', 'Mandar al público a casa')], ['low', L('Hang the basket lower', 'Hæng kurven længere ned', 'Colgar la cesta más abajo')]],
    did: L('A screen went up behind the basket, and later a board. Today players bounce the ball off the board on purpose.', 'Der kom et gitter op bag kurven og senere en plade. I dag lader spillerne bolden ramme pladen med vilje.', 'Se puso una rejilla detrás de la cesta y más tarde un tablero. Hoy se hace rebotar el balón en el tablero a propósito.'),
    name: L('Hands from the balcony', 'Hænder fra balkonen', 'Manos desde la galería'), fix: L('A board behind the basket', 'En plade bag kurven', 'Un tablero detrás de la canasta') },
  { id: 'five', real: 'fewer',
    q: L('Nine players on each team. The floor is so full that nobody can move.', 'Ni spillere på hvert hold. Gulvet er så fyldt, at ingen kan komme frem.', 'Nueve jugadores por equipo. La cancha está tan llena que nadie puede moverse.'),
    opts: [['fewer', L('Fewer players on each team', 'Færre spillere på hvert hold', 'Menos jugadores en cada equipo')], ['gym', L('Build a much bigger gym', 'Byg en meget større sal', 'Construir un gimnasio mucho más grande')], ['still', L('Everyone must stand still', 'Alle skal stå stille', 'Que nadie se mueva de su lugar')]],
    did: L('The teams got smaller. Within a few years it was five against five, and it still is.', 'Holdene blev mindre. Efter få år var det fem mod fem, og sådan er det stadig.', 'Los equipos se hicieron más pequeños. A los pocos años ya eran cinco contra cinco, y así sigue siendo.'),
    name: L('Too many players', 'For mange spillere', 'Demasiados jugadores'), fix: L('Five on each team', 'Fem på hvert hold', 'Cinco por equipo') },
  { id: 'clock', real: 'clock',
    q: L('A team that is ahead just keeps the ball and never shoots. Nothing happens!', 'Et hold, der er foran, beholder bare bolden og skyder aldrig. Der sker ingenting!', 'El equipo que va ganando se queda con el balón y nunca tira. ¡No ocurre nada!'),
    opts: [['clock', L('A clock: shoot in time, or the other team gets the ball', 'Et ur: Skyd i tide, ellers får det andet hold bolden', 'Un reloj: hay que tirar a tiempo o el balón pasa al otro equipo')], ['ten', L('After 10 passes the other team gets the ball', 'Efter 10 afleveringer får det andet hold bolden', 'Después de 10 pases el balón pasa al otro equipo')], ['boo', L('The crowd may shout “Shoot!”', 'Tilskuerne må råbe »Skyd!«', 'El público puede gritar «¡Tira!»')]],
    did: L('In 1954 the biggest league in America added a clock. Today a team must shoot within 24 seconds.', 'I 1954 indførte den største liga i USA et ur. I dag skal et hold skyde inden for 24 sekunder.', 'En 1954 la liga más grande de Estados Unidos añadió un reloj. Hoy un equipo tiene 24 segundos para tirar.'),
    name: L('A team never shoots', 'Et hold skyder aldrig', 'Un equipo nunca tira'), fix: L('A 24-second clock', 'Et ur på 24 sekunder', 'Un reloj de 24 segundos') }];

W.inventLab = (host, api) => {
  const st = api.st, LIST = FIXES();
  st.pick = asObj(st.pick);
  let k = LIST.findIndex(x => !st.pick[x.id]); if (k < 0) k = LIST.length;
  const pic = h('div'), card = h('div', { class: 'fixcard' }), tableHost = h('div', { class: 'scroll-x' });
  function draw() {
    const fixed = {}; for (const x of LIST) if (st.pick[x.id]) fixed[x.id] = true;      // the picture changes as soon as the answer is read
    swap(pic, gymScene(fixed));
    swap(card, );
    if (k < LIST.length) {
      const x = LIST[k], picked = st.pick[x.id];
      put(card, h('span', { class: 'tag', text: L(`Problem ${k + 1} of ${LIST.length}`, `Problem ${k + 1} af ${LIST.length}`, `Problema ${k + 1} de ${LIST.length}`) }), h('p', { class: 'qq', text: x.q }),
        h('p', { class: 'count', text: picked ? '' : L('What would you change? There is no wrong answer here.', 'Hvad ville du ændre? Her er ingen svar forkerte.', '¿Qué cambiarías tú? Aquí no hay respuestas equivocadas.') }),
        h('div', { class: 'opts', role: 'group' }, x.opts.map(([id, label], i) => h('button', { type: 'button', class: 'opt' + (picked === id ? ' sel' : ''), 'data-k': 'abc'[i], 'data-fix': id, disabled: !!picked, 'aria-pressed': picked === id ? 'true' : 'false', text: label,
          onclick: () => { st.pick[x.id] = id; api.save(); draw(); } }))));
      if (picked) put(card, h('div', { class: 'fb ' + (picked === x.real ? 'good' : 'info') },
        h('b', { text: picked === x.real ? L('That is what people did.', 'Det var det, man gjorde.', 'Eso es lo que se hizo.') : L('A fair idea! People chose something else.', 'En fin idé! Man valgte noget andet.', '¡Buena idea! Pero se eligió otra cosa.') }), h('div', { text: x.did })),
        h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn q small', 'data-act': 'next-fix', text: k === LIST.length - 1 ? L('See the game today', 'Se spillet i dag', 'Ver el juego de hoy') : L('Next problem', 'Næste problem', 'Siguiente problema'),
          onclick: () => { k++; if (k >= LIST.length) api.done(); draw(); pic.scrollIntoView({ behavior: noMotion() ? 'auto' : 'smooth', block: 'nearest' }); } })));
    } else {
      put(card, h('p', { class: 'say good', text: L('Four problems, four changes. The picture now shows the game as it is played today.', 'Fire problemer, fire ændringer. Nu viser billedet spillet, som det spilles i dag.', 'Cuatro problemas, cuatro cambios. Ahora el dibujo muestra el juego tal como se juega hoy.') }),
        h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'fix-again', text: L('Go through them again', 'Gå dem igennem igen', 'Repasarlos otra vez'), onclick: () => { st.pick = {}; k = 0; api.save(); draw(); } })));
    }
    const shown = LIST.filter((x, i) => i < k);
    swap(tableHost, shown.length ? h('table', { class: 'nb' }, h('thead', null, h('tr', null, [L('Problem', 'Problem', 'Problema'), L('What changed', 'Hvad der blev ændret', 'Lo que cambió')].map(t => h('th', { text: t })))),
      h('tbody', null, shown.map(x => h('tr', null, h('td', { text: x.name }), h('td', { text: x.fix }))))) : null);
  }
  put(host, pic, card, tableHost);
  draw();
};
