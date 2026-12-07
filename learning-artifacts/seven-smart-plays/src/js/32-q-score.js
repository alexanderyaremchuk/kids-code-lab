/* Play 2: the score. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'score', word: ['shot', 'skud', 'tiro'],
    short: L('Score', 'Point', 'Puntos'), where: L('The scoreboard', 'Måltavlen', 'El marcador'),
    title: L('How many ways can you score 4 points?', 'På hvor mange måder kan man score 4 point?', '¿De cuántas maneras se pueden hacer 4 puntos?'),
    skills: L(['Maths', 'Logic'], ['Matematik', 'Logik'], ['Matemáticas', 'Lógica']),
    steps: [
      { id: 'look', rail: R.look, title: L('One, two, three', 'En, to, tre', 'Uno, dos, tres'), blocks: [
        P(L('<p>In basketball, shots are worth different points. A free throw gives 1. A basket from inside the long curved line gives 2. A basket from outside that line gives 3.</p>',
          '<p>I basketball giver et skud 1, 2 eller 3 point. Et straffekast giver 1. En scoring inden for den lange buede linje giver 2. En scoring uden for linjen giver 3.</p>',
          '<p>En baloncesto no todos los tiros valen lo mismo. Un tiro libre vale 1. Una canasta desde dentro de la línea curva larga vale 2. Una canasta desde fuera de esa línea vale 3.</p>')),
        FIGB('zones', L('Where you shoot from decides the points.', 'Hvor du skyder fra, afgør pointene.', 'El lugar desde donde tiras decide los puntos.')),
        P(L('<p>The scoreboard shows 4 points. Nobody saw the shots.</p>', '<p>Måltavlen viser 4 point. Ingen så skuddene.</p>', '<p>El marcador muestra 4 puntos. Nadie ha visto los tiros.</p>')),
        PRED('p1', L('How many different ways are there to make 4 points?', 'På hvor mange forskellige måder kan man lave 4 point?', '¿De cuántas maneras distintas se pueden hacer 4 puntos?'), [
          ['two', '2'], ['three', '3'], ['four', '4'], ['more', L('More than 4', 'Flere end 4', 'Más de 4')]])
      ] },
      { id: 'try', rail: R.try, title: L('Build the score', 'Byg pointene', 'Consigue el marcador'), blocks: [
        P(L('<p>Build 4 points from shots. Find every way. The order does not count: 3 + 1 and 1 + 3 are the same way.</p>',
          '<p>Byg 4 point af skud. Find alle måderne. Rækkefølgen tæller ikke: 3 + 1 og 1 + 3 er den samme måde.</p>',
          '<p>Suma 4 puntos con tiros. Encuentra todas las maneras. El orden no cuenta: 3 + 1 y 1 + 3 son la misma manera.</p>')),
        LAB('four', 'scoreBuilder', L('Find every way to make 4 points.', 'Find alle måder at lave 4 point på.', 'Encuentra todas las maneras de hacer 4 puntos.'), { target: 4 }),
        SEEN('p1', 'four'),
        P(L('<p>How can you be sure that none is missing? Put the ways in order. Start with the biggest shot.</p><div class="rules"><span><b>With a 3:</b> 3 + 1</span><span><b>With two 2s:</b> 2 + 2</span><span><b>With one 2:</b> 2 + 1 + 1</span><span><b>Only 1s:</b> 1 + 1 + 1 + 1</span></div>',
          '<p>Hvordan kan du være sikker på, at der ikke mangler nogen? Sæt måderne i rækkefølge. Begynd med det største skud.</p><div class="rules"><span><b>Med en 3’er:</b> 3 + 1</span><span><b>Med to 2’ere:</b> 2 + 2</span><span><b>Med én 2’er:</b> 2 + 1 + 1</span><span><b>Kun 1’ere:</b> 1 + 1 + 1 + 1</span></div>',
          '<p>¿Cómo puedes saber que no falta ninguna? Pon las maneras en orden. Empieza por el tiro que más vale.</p><div class="rules"><span><b>Con un 3:</b> 3 + 1</span><span><b>Con dos 2:</b> 2 + 2</span><span><b>Con un 2:</b> 2 + 1 + 1</span><span><b>Solo tiros de 1:</b> 1 + 1 + 1 + 1</span></div>'))
      ] },
      { id: 'solve', rail: R.solve, title: L('List in order', 'Skriv dem i rækkefølge', 'Haz la lista en orden'), blocks: [
        ASK({ id: 'w3', q: L('How many ways are there to make 3 points?', 'På hvor mange måder kan man lave 3 point?', '¿De cuántas maneras se pueden hacer 3 puntos?'), ans: 3,
          hints: [L('One way with a 3. One with a 2. One with only 1s.', 'Én måde med en 3’er. Én med en 2’er. Én kun med 1’ere.', 'Una manera con un 3. Una con un 2. Una solo con tiros de 1.')],
          right: '3<br>2 + 1<br>1 + 1 + 1' }),
        ASK({ id: 'w5', q: L('And 5 points? Put the ways in order before you count.', 'Og 5 point? Sæt måderne i rækkefølge, før du tæller.', '¿Y 5 puntos? Pon las maneras en orden antes de contar.'), ans: 5,
          hints: [L('With a 3 there are two ways: 3 + 2 and 3 + 1 + 1. Now find the ways without a 3.', 'Med en 3’er er der to måder: 3 + 2 og 3 + 1 + 1. Find nu måderne uden en 3’er.', 'Con un 3 hay dos maneras: 3 + 2 y 3 + 1 + 1. Ahora busca las maneras sin ningún 3.'),
            L('Without a 3: two 2s, one 2, or no 2 at all.', 'Uden en 3’er: to 2’ere, én 2’er eller slet ingen 2’ere.', 'Sin ningún 3: con dos 2, con un 2 o sin ningún 2.')],
          right: '3 + 2<br>3 + 1 + 1<br>2 + 2 + 1<br>2 + 1 + 1 + 1<br>1 + 1 + 1 + 1 + 1' }),
        P(L('<p>Now a harder scoreboard: 7 points, and only 3 shots.</p>', '<p>Nu en sværere måltavle: 7 point og kun 3 skud.</p>', '<p>Ahora un marcador más difícil: 7 puntos y solo 3 tiros.</p>')),
        LAB('seven', 'scoreBuilder', L('Find both ways to make 7 points with 3 shots.', 'Find begge måder at lave 7 point på med 3 skud.', 'Encuentra las dos maneras de hacer 7 puntos con 3 tiros.'), { target: 7, shots: 3, tag: L('Exactly 3 shots', 'Præcis 3 skud', 'Exactamente 3 tiros') }),
        ASK({ id: 'few', q: L('A team wants 10 points with as few shots as possible. How many shots does it need?', 'Et hold vil have 10 point med så få skud som muligt. Hvor mange skud skal det bruge?', 'Un equipo quiere 10 puntos con el menor número de tiros posible. ¿Cuántos tiros necesita?'), ans: 4,
          hints: [L('Use the biggest shot as often as you can.', 'Brug det største skud så mange gange, du kan.', 'Usa el tiro que más vale todas las veces que puedas.'), '3 + 3 + 3 + 1'],
          right: L('Three 3s make 9. One more shot is needed for the last point.', 'Tre 3’ere giver 9. Der skal ét skud mere til det sidste point.', 'Tres tiros de 3 son 9. Hace falta un tiro más para el último punto.') }),
        NOTE(L('Good to know', 'Godt at vide', 'Para saber más'), L('The 3-point shot is younger than the game. The biggest league in America added it in 1979.',
          'Trepointsskuddet er yngre end selve spillet. Den største liga i USA indførte det i 1979.',
          'El triple, el tiro de 3 puntos, es más joven que el juego. La liga más grande de Estados Unidos lo añadió en 1979.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Tell how you can be sure that you have found every way.', 'Fortæl, hvordan du kan være sikker på, at du har fundet alle måderne.', 'Explica cómo puedes saber que has encontrado todas las maneras.'),
          starters: L(['First I look for the ways with…', 'Then I…'], ['Først finder jeg måderne med …', 'Så …'], ['Primero busco las maneras con…', 'Luego…']),
          words: L(['order', 'biggest|big', 'list'], ['rækkefølge|orden', 'størst|større|stor', 'liste'], ['orden', 'grande|mayor|más vale|mas vale', 'lista']) })
      ] }
    ],
    idea: { t: L('Make an ordered list', 'Lav en liste i rækkefølge', 'Haz una lista ordenada'),
      d: L('A list in a fixed order loses nothing and counts nothing twice. Start with the biggest and work your way down.',
        'En liste i fast rækkefølge mister ingenting og tæller ingenting to gange. Begynd med det største, og arbejd dig nedad.',
        'Una lista en un orden fijo no pierde nada y no cuenta nada dos veces. Empieza por lo más grande y ve bajando.') },
    away: { t: L('Exactly eleven', 'Præcis elleve', 'Exactamente once'),
      d: L('Roll up some socks and find a bucket. Mark three lines: the nearest gives 1 point, the middle one 2, the farthest 3. Can you land on exactly 11? Which shots did you use?',
        'Rul nogle sokker sammen, og find en spand. Lav tre streger: Den nærmeste giver 1 point, den midterste 2 og den fjerneste 3. Kan du ramme præcis 11? Hvilke skud brugte du?',
        'Haz bolas con unos calcetines y busca una caja. Marca tres líneas: la más cercana vale 1 punto, la del medio 2 y la más lejana 3. ¿Puedes llegar justo a 11? ¿Qué tiros has usado?') },
    table: L('In football every goal counts 1. In basketball a basket can be 1, 2 or 3. Which other sports give more than 1 point at a time? Why do you think they do that?',
      'I fodbold tæller hvert mål 1. I basketball kan en scoring give 1, 2 eller 3. Hvilke andre sportsgrene giver flere point ad gangen? Hvorfor mon de gør det?',
      'En fútbol cada gol vale 1. En baloncesto una canasta puede valer 1, 2 o 3. ¿Qué otros deportes dan más de 1 punto de una vez? ¿Por qué crees que lo hacen?'),
    stretch: { t: L('Only 2s and 3s', 'Kun 2’ere og 3’ere', 'Solo doses y treses'), blocks: [
      P(L('<p>Take away the free throws. Now there are only 2s and 3s.</p>', '<p>Fjern straffekastene. Nu er der kun 2’ere og 3’ere.</p>', '<p>Quita los tiros libres. Ahora solo hay tiros de 2 y de 3.</p>')),
      LAB('six', 'scoreBuilder', L('Find both ways to make 6 points.', 'Find begge måder at lave 6 point på.', 'Encuentra las dos maneras de hacer 6 puntos.'), { target: 6, only: [3, 2], tag: L('Only 2s and 3s', 'Kun 2’ere og 3’ere', 'Solo doses y treses') }),
      ASK({ id: 'xnever', kind: 'choice', q: L('Which score can never be made with only 2s and 3s?', 'Hvilket antal point kan man aldrig lave med kun 2’ere og 3’ere?', '¿Qué puntuación no se puede hacer nunca solo con tiros de 2 y de 3?'), ans: 'one', opts: [
        ['one', '1'], ['five', '5', '3 + 2 = 5'], ['seven', '7', '3 + 2 + 2 = 7']],
        right: L('Only 1 is impossible. Every bigger number can be built from 2s and 3s.', 'Kun 1 er umuligt. Alle større tal kan bygges af 2’ere og 3’ere.', 'Solo el 1 es imposible. Todos los números mayores se pueden formar con doses y treses.') })
    ] },
    key: L('4 points can be made in 4 ways: 3 + 1, 2 + 2, 2 + 1 + 1 and 1 + 1 + 1 + 1. The order of the shots does not count. 3 points: 3 ways. 5 points: 5 ways. 7 points with three shots: 3 + 3 + 1 and 3 + 2 + 2. 10 points need at least 4 shots: 3 + 3 + 3 + 1. Extra: 6 = 3 + 3 = 2 + 2 + 2, and only 1 cannot be made from 2s and 3s.',
      '4 point kan laves på 4 måder: 3 + 1, 2 + 2, 2 + 1 + 1 og 1 + 1 + 1 + 1. Skuddenes rækkefølge tæller ikke. 3 point: 3 måder. 5 point: 5 måder. 7 point med tre skud: 3 + 3 + 1 og 3 + 2 + 2. 10 point kræver mindst 4 skud: 3 + 3 + 3 + 1. Ekstra: 6 = 3 + 3 = 2 + 2 + 2, og kun 1 kan ikke laves af 2’ere og 3’ere.',
      '4 puntos se pueden hacer de 4 maneras: 3 + 1, 2 + 2, 2 + 1 + 1 y 1 + 1 + 1 + 1. El orden de los tiros no cuenta. 3 puntos: 3 maneras. 5 puntos: 5 maneras. 7 puntos con tres tiros: 3 + 3 + 1 y 3 + 2 + 2. Para 10 puntos hacen falta al menos 4 tiros: 3 + 3 + 3 + 1. Extra: 6 = 3 + 3 = 2 + 2 + 2, y solo el 1 no se puede formar con tiros de 2 y de 3.')
  };
});
