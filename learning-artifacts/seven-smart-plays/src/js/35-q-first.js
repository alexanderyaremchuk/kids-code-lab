/* Play 5: the first game. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'first', word: ['basket', 'kurv', 'canasta'],
    short: L('First game', 'Første kamp', 'Primer partido'), where: L('Year 1891', 'År 1891', 'Año 1891'),
    title: L('Who invented basketball, and why?', 'Hvem opfandt basketball, og hvorfor?', '¿Quién inventó el baloncesto y por qué?'),
    skills: L(['History', 'Maths'], ['Historie', 'Matematik'], ['Historia', 'Matemáticas']),
    steps: [
      { id: 'look', rail: R.look, title: L('A winter problem', 'Et vinterproblem', 'Un problema de invierno'), blocks: [
        P(L('<p>December 1891, in the town of Springfield in America. It is cold and snowy. A class of eighteen young men is bored: they cannot play outside. Their teacher, James Naismith, has to invent a new game for indoors.</p>',
          '<p>December 1891 i byen Springfield i USA. Det er koldt, og der ligger sne. En klasse med atten unge mænd keder sig: De kan ikke spille udenfor. Deres lærer, James Naismith, skal finde på et nyt spil, der kan spilles indendørs.</p>',
          '<p>Diciembre de 1891, en la ciudad de Springfield, en Estados Unidos. Hace frío y hay nieve. Una clase de dieciocho jóvenes se aburre: no pueden jugar fuera. Su profesor, James Naismith, tiene que inventar un juego nuevo para jugar dentro.</p>')),
        P(L('<p>He hangs two peach baskets on the balcony rail, 305 cm above the floor. He writes 13 rules. The ball is a football.</p>',
          '<p>Han hænger to ferskenkurve op på balkonens rækværk, 305 cm over gulvet. Han skriver 13 regler. Bolden er en fodbold.</p>',
          '<p>Cuelga dos cestas de fruta en la baranda de la galería, a 305 cm del suelo. Escribe 13 reglas. El balón es uno de fútbol.</p>')),
        FIGB('gym1891', L('The gym in 1891, as we imagine it.', 'Gymnastiksalen i 1891, som vi forestiller os den.', 'El gimnasio en 1891, tal como lo imaginamos.')),
        PRED('p1', L('Someone scores. What happens to the ball?', 'Nogen scorer. Hvad sker der med bolden?', 'Alguien encesta. ¿Qué pasa con el balón?'), [
          ['falls', L('It falls out through the bottom', 'Den falder ud gennem bunden', 'Cae por el fondo')],
          ['stays', L('It stays in the basket', 'Den bliver liggende i kurven', 'Se queda dentro de la cesta')],
          ['back', L('It bounces back out', 'Den hopper ud igen', 'Rebota y vuelve a salir')]])
      ] },
      { id: 'try', rail: R.try, title: L('Fix the game', 'Gør spillet bedre', 'Arregla el juego'), blocks: [
        P(L('<p>The new game was fun. But it had problems. What would you change? Pick a fix. Then read what people really did.</p>',
          '<p>Det nye spil var sjovt. Men det havde problemer. Hvad ville du ændre? Vælg en løsning. Læs så, hvad man gjorde i virkeligheden.</p>',
          '<p>El juego nuevo era divertido. Pero tenía problemas. ¿Qué cambiarías tú? Elige una solución. Luego lee lo que se hizo de verdad.</p>')),
        LAB('fix', 'inventLab', L('Go through all four problems.', 'Gå alle fire problemer igennem.', 'Repasa los cuatro problemas.'), { tag: L('You decide', 'Du bestemmer', 'Tú decides') }),
        SEEN('p1', 'stays', { yes: L('Right. The basket still had its bottom, so the ball stayed inside.', 'Rigtigt. Kurven havde stadig sin bund, så bolden blev liggende.', 'Correcto. La cesta todavía tenía fondo, así que el balón se quedaba dentro.'),
          no: L('In 1891 the basket still had its bottom. The ball stayed inside until someone took it out.', 'I 1891 havde kurven stadig sin bund. Bolden blev liggende, indtil nogen tog den op.', 'En 1891 la cesta todavía tenía fondo. El balón se quedaba dentro hasta que alguien lo sacaba.') })
      ] },
      { id: 'solve', rail: R.solve, title: L('Numbers from the first games', 'Tal fra de første kampe', 'Números de los primeros partidos'), blocks: [
        ASK({ id: 'teams', q: L('The 18 players made two teams of the same size. How many players were on each team?', 'De 18 spillere blev delt i to lige store hold. Hvor mange spillere var der på hvert hold?', 'Los 18 jugadores formaron dos equipos iguales. ¿Cuántos jugadores había en cada equipo?'), ans: 9, hints: [L('18 ÷ 2', '18 : 2', '18 ÷ 2')] }),
        ASK({ id: 'fives', q: L('Today a team has 5 players on the court. How many whole teams of 5 can 18 players make?', 'I dag har et hold 5 spillere på banen. Hvor mange hele hold på 5 kan 18 spillere danne?', 'Hoy un equipo tiene 5 jugadores en la cancha. ¿Cuántos equipos completos de 5 se pueden formar con 18 jugadores?'), ans: 3,
          hints: [L('5, 10, 15… The next step is too many.', '5, 10, 15 … Det næste tal er for stort.', '5, 10, 15… El siguiente paso ya es demasiado.')],
          right: L('3 teams. And 3 players are left over. They can come on later.', '3 hold. Og der er 3 spillere til overs. De kan komme ind senere.', '3 equipos. Y sobran 3 jugadores. Pueden entrar más tarde.') }),
        ASK({ id: 'reach', q: L('The basket hung 305 cm up. A tall player could reach 240 cm with his hand. How far above his hand was the basket?', 'Kurven hang 305 cm oppe. En høj spiller kunne nå 240 cm op med hånden. Hvor langt over hans hånd var kurven?', 'La cesta estaba a 305 cm. Un jugador alto llegaba con la mano hasta 240 cm. ¿Cuántos centímetros le faltaban para tocar la cesta?'), ans: 65, unit: 'cm', hints: ['305 − 240'] }),
        ASK({ id: 'years', q: L('The first game was in 1891. The 24-second clock came in 1954. How many years lay between them?', 'Den første kamp blev spillet i 1891. Uret på 24 sekunder kom i 1954. Hvor mange år gik der imellem?', 'El primer partido fue en 1891. El reloj de 24 segundos llegó en 1954. ¿Cuántos años pasaron entre los dos?'), ans: 63, unit: L('years', 'år', 'años'),
          hints: [L('From 1891 to 1900 is 9 years. From 1900 to 1954 is 54 years.', 'Fra 1891 til 1900 er der 9 år. Fra 1900 til 1954 er der 54 år.', 'De 1891 a 1900 van 9 años. De 1900 a 1954 van 54 años.')] }),
        NOTE(L('Good to know', 'Godt at vide', 'Para saber más'), L('The basket still hangs 305 cm up today. That was simply the height of the balcony rail in Springfield.',
          'Kurven hænger stadig 305 cm oppe i dag. Det var simpelthen højden på balkonens rækværk i Springfield.',
          'Hoy la canasta sigue estando a 305 cm. Era, sencillamente, la altura de la baranda de la galería de Springfield.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Pick one problem from the first games. Tell how it was fixed.', 'Vælg ét problem fra de første kampe. Fortæl, hvordan det blev løst.', 'Elige un problema de los primeros partidos. Explica cómo se arregló.'),
          starters: L(['The problem was that…', 'It was fixed by…'], ['Problemet var, at …', 'Man løste det ved at …'], ['El problema era que…', 'Se arregló…']),
          words: L(['problem', 'basket|ball|player|team|clock|board', 'change|fix'], ['problem', 'kurv|bold|spiller|hold|uret|plade', 'ændre|ændring|løs|lave om|lavede|lavet'], ['problema', 'cesta|canasta|balón|balon|pelota|jugador|equipo|reloj|tablero', 'cambiar|cambi|arregl|soluci']) })
      ] }
    ],
    idea: { t: L('Change one thing, then test it', 'Lav én ting om, og prøv det af', 'Cambia una cosa y pruébala'),
      d: L('Basketball was not finished on its first day. People played, saw a problem, changed one thing and played again. That is how games get better. Most other things get better that way too.',
        'Basketball var ikke færdigt den første dag. Folk spillede, fandt et problem, lavede én ting om og spillede igen. Sådan bliver spil bedre. Det gør de fleste andre ting også.',
        'El baloncesto no estaba terminado el primer día. La gente jugaba, veía un problema, cambiaba una cosa y volvía a jugar. Así mejoran los juegos. Y casi todo lo demás también.') },
    away: { t: L('Invent a rule', 'Find på en regel', 'Inventa una regla'),
      d: L('Take a game you know well. Change one rule. Play it the old way and the new way. Which is more fun, and why?',
        'Tag et spil, du kender godt. Lav én regel om. Spil det på den gamle måde og på den nye. Hvad er sjovest, og hvorfor?',
        'Elige un juego que conozcas bien. Cambia una regla. Juega a la manera antigua y a la nueva. ¿Cuál es más divertida, y por qué?') },
    table: L('Which rule in your favourite sport would you change? What could go wrong with your new rule?',
      'Hvilken regel i din yndlingssport ville du lave om? Hvad kunne gå galt med din nye regel?',
      '¿Qué regla de tu deporte favorito cambiarías? ¿Qué podría salir mal con tu regla nueva?'),
    stretch: { t: L('The 24-second clock', 'Uret på 24 sekunder', 'El reloj de 24 segundos'), blocks: [
      P(L('<p>A team has 24 seconds to shoot.</p>', '<p>Et hold har 24 sekunder til at skyde.</p>', '<p>Un equipo tiene 24 segundos para tirar.</p>')),
      ASK({ id: 'xatt', q: L('The last 2 minutes of a game are 120 seconds. Every attack takes the full 24 seconds. How many attacks fit in?', 'De sidste 2 minutter af en kamp er 120 sekunder. Hvert angreb tager alle 24 sekunder. Hvor mange angreb er der tid til?', 'Los últimos 2 minutos de un partido son 120 segundos. Cada ataque dura los 24 segundos enteros. ¿Cuántos ataques caben?'), ans: 5,
        hints: [L('24 + 24 = 48. Keep adding 24 until you reach 120.', '24 + 24 = 48. Bliv ved med at lægge 24 til, indtil du når 120.', '24 + 24 = 48. Sigue sumando 24 hasta llegar a 120.')], right: L('24 × 5 = 120', '24 · 5 = 120', '24 × 5 = 120') }),
      ASK({ id: 'xmin', q: L('A game has 4 quarters. Each quarter lasts 10 minutes. How many minutes of play is that?', 'En kamp har 4 perioder. Hver periode varer 10 minutter. Hvor mange minutters spil er det?', 'Un partido tiene 4 cuartos. Cada cuarto dura 10 minutos. ¿Cuántos minutos de juego son?'), ans: 40, unit: L('minutes', 'minutter', 'minutos') })
    ] },
    key: L('James Naismith invented basketball in Springfield in December 1891. The ball stayed in the peach basket, because the basket still had its bottom. In the lab every choice is accepted. What really happened: an open net, a board behind the basket, five players a side and a 24-second clock. 18 ÷ 2 = 9. 18 players make 3 teams of 5, with 3 left over. 305 − 240 = 65 cm. 1954 − 1891 = 63 years. Extra: 120 ÷ 24 = 5 attacks, and 4 × 10 = 40 minutes.',
      'James Naismith opfandt basketball i Springfield i december 1891. Bolden blev liggende i ferskenkurven, fordi kurven stadig havde sin bund. I forsøget er alle valg i orden. I virkeligheden kom der et åbent net, en plade bag kurven, fem spillere på hvert hold og et ur på 24 sekunder. 18 : 2 = 9. 18 spillere giver 3 hold på 5 og 3 til overs. 305 − 240 = 65 cm. 1954 − 1891 = 63 år. Ekstra: 120 : 24 = 5 angreb, og 4 · 10 = 40 minutter.',
      'James Naismith inventó el baloncesto en Springfield en diciembre de 1891. El balón se quedaba en la cesta de fruta porque todavía tenía fondo. En el experimento vale cualquier elección. Lo que pasó de verdad: una red abierta, un tablero detrás de la canasta, cinco jugadores por equipo y un reloj de 24 segundos. 18 ÷ 2 = 9. Con 18 jugadores salen 3 equipos de 5 y sobran 3. 305 − 240 = 65 cm. 1954 − 1891 = 63 años. Extra: 120 ÷ 24 = 5 ataques, y 4 × 10 = 40 minutos.')
  };
});
