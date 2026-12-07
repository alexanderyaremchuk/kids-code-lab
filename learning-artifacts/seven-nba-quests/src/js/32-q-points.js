/* Quest 2: real 2024–25 player-team pairings, invented made-shot totals. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'points', word: ['point', 'point', 'punto'],
    short: L('Points', 'Point', 'Puntos'), where: L('The scoreboard', 'Måltavlen', 'El marcador'),
    title: L('Can fewer baskets mean more points?', 'Kan færre scoringer give flere point?', '¿Menos canastas pueden dar más puntos?'),
    skills: L(['Maths', 'Logic'], ['Matematik', 'Logik'], ['Matemáticas', 'Lógica']),
    steps: [
      { id: 'look', rail: R.look, title: L('Two players, two shot values', 'To spillere, to slags skud', 'Dos jugadores, dos valores'), blocks: [
        P(L('<p>In 2024–25, Stephen Curry played for the Golden State Warriors. Nikola Jokić played for the Denver Nuggets. Let’s give them an invented shooting challenge.</p><p>Curry makes only 3-point shots here. Jokić makes only 2-point shots. We leave out free throws.</p>',
          '<p>I 2024–25 spillede Stephen Curry for Golden State Warriors. Nikola Jokić spillede for Denver Nuggets. Vi giver dem en opdigtet skydeudfordring.</p><p>Her rammer Curry kun trepointsskud. Jokić rammer kun topointsskud. Vi tager ikke straffekast med.</p>',
          '<p>En 2024–25, Stephen Curry jugó en Golden State Warriors. Nikola Jokić jugó en Denver Nuggets. Vamos a inventarles un reto de tiros.</p><p>Aquí Curry solo mete triples. Jokić solo mete tiros de 2 puntos. No contamos tiros libres.</p>')),
        PRED('p1', L('Can Curry make fewer baskets but score more points?', 'Kan Curry ramme færre skud, men score flere point?', '¿Puede Curry meter menos canastas y hacer más puntos?'), [
          ['yes', L('Yes', 'Ja', 'Sí')], ['no', L('No', 'Nej', 'No')]])
      ] },
      { id: 'try', rail: R.try, title: L('Try a scoring puzzle', 'Prøv en pointgåde', 'Prueba el reto de puntos'), blocks: [
        P(L('<p>Change how many baskets each player makes. Find a result where Curry makes fewer baskets and scores more points.</p>',
          '<p>Skift antallet af scoringer for hver spiller. Find et resultat, hvor Curry har færre scoringer og flere point.</p>',
          '<p>Cambia cuántas canastas mete cada jugador. Busca un resultado en el que Curry meta menos canastas y haga más puntos.</p>')),
        LAB('shots', 'pointsLab', L('Give Curry more points from fewer made baskets.', 'Giv Curry flere point med færre scoringer.', 'Haz que Curry consiga más puntos con menos canastas.')),
        SEEN('p1', 'yes'),
        NOTE(L('Our model', 'Vores model', 'Nuestro modelo'), L('These are made-up totals, not a real game. Both players can make 2-point shots, 3-point shots and free throws in real basketball.',
          'Tallene er opdigtede og kommer ikke fra en rigtig kamp. Begge spillere kan score 2 point, 3 point og straffekast i rigtig basketball.',
          'Estos totales son inventados, no son de un partido real. En baloncesto real, los dos jugadores pueden anotar tiros de 2, triples y tiros libres.'))
      ] },
      { id: 'solve', rail: R.solve, title: L('Count points, not just baskets', 'Tæl point og scoringer', 'Cuenta canastas y puntos'), blocks: [
        ASK({ id: 'curry', q: L('Curry makes 5 shots worth 3 points each. How many points?', 'Curry rammer 5 skud, der hver giver 3 point. Hvor mange point?', 'Curry mete 5 tiros de 3 puntos. ¿Cuántos puntos son?'), ans: 15,
          hints: [L('Add five threes.', 'Læg fem treere sammen.', 'Suma cinco treses.'), '3 + 3 + 3 + 3 + 3'] }),
        ASK({ id: 'jokic', q: L('Jokić makes 6 shots worth 2 points each. How many points?', 'Jokić rammer 6 skud, der hver giver 2 point. Hvor mange point?', 'Jokić mete 6 tiros de 2 puntos. ¿Cuántos puntos son?'), ans: 12,
          hints: [L('Double 6.', 'Gang 6 med 2.', 'Cuenta el doble de 6.')] }),
        ASK({ id: 'gap', q: L('How many more points does Curry have in this example?', 'Hvor mange flere point har Curry i dette eksempel?', '¿Cuántos puntos más tiene Curry en este ejemplo?'), ans: 3,
          hints: [L('Find the gap between 12 and 15.', 'Find forskellen mellem 12 og 15.', 'Busca la diferencia entre 12 y 15.')],
          right: L('15 − 12 = 3. Five made baskets can beat six on points.', '15 − 12 = 3. Fem scoringer kan give flere point end seks.', '15 − 12 = 3. Cinco canastas pueden dar más puntos que seis.') }),
        ASK({ id: 'eight', q: L('Now Jokić makes 8 two-point shots. How many points?', 'Nu rammer Jokić 8 topointsskud. Hvor mange point?', 'Ahora Jokić mete 8 tiros de 2 puntos. ¿Cuántos puntos son?'), ans: 16,
          hints: [L('Double 8.', 'Gang 8 med 2.', 'Cuenta el doble de 8.')],
          right: L('16 beats 15. Three-point shots do not always give the higher total.', '16 er mere end 15. Trepointsskud giver ikke altid det højeste samlede tal.', '16 supera a 15. Los triples no siempre dan el total más alto.') })
      ] },
      { id: 'tell', rail: R.tell, title: L('Explain your discovery', 'Forklar din opdagelse', 'Explica tu descubrimiento'), blocks: [
        WRITE({ id: 'explain', q: L('Explain how fewer baskets can give more points. Use an example.', 'Forklar, hvordan færre scoringer kan give flere point. Brug et eksempel.', 'Explica cómo menos canastas pueden dar más puntos. Usa un ejemplo.'),
          starters: L(['Five shots worth…', 'The number of baskets does not tell us…'], ['Fem skud, der hver giver …', 'Antallet af scoringer fortæller ikke …'], ['Cinco tiros de…', 'El número de canastas no nos dice…']),
          words: L(['three|3', 'two|2', 'point'], ['tre|3', 'to|2', 'point'], ['tres|3', 'dos|2', 'punto']) })
      ] }
    ],
    idea: { t: L('Check what each thing is worth', 'Tjek, hvad hver ting er værd', 'Comprueba cuánto vale cada cosa'),
      d: L('Counting objects is not always enough. Baskets can have different values. Work out each total before you compare.',
        'Det er ikke altid nok at tælle tingene. Scoringer kan have forskellig værdi. Regn hvert samlet pointtal ud, før du sammenligner.',
        'Contar objetos no siempre basta. Las canastas pueden tener valores distintos. Calcula cada total antes de compararlos.') },
    away: { t: L('Two-point and three-point cards', 'Kort med to og tre point', 'Tarjetas de dos y tres puntos'),
      d: L('Write 2 and 3 on scraps of paper. Build two piles. Can the smaller pile have the bigger total? Try a different example from the page.',
        'Skriv 2 og 3 på små stykker papir. Lav to bunker. Kan bunken med færrest kort give flest point? Find et andet eksempel end sidens.',
        'Escribe 2 y 3 en trozos de papel. Forma dos montones. ¿Puede el montón con menos tarjetas sumar más puntos? Busca otro ejemplo distinto al de la página.') },
    table: L('Does this puzzle prove that every player should always shoot threes? What else would you need to know about their shots?',
      'Beviser gåden, at alle spillere altid bør skyde treere? Hvad mere skal man vide om deres skud?',
      '¿Demuestra este reto que todo el mundo debería tirar siempre triples? ¿Qué más necesitarías saber sobre sus tiros?'),
    stretch: { t: L('Bring back free throws', 'Tag straffekastene med', 'Añade tiros libres'), blocks: [
      P(L('<p>A made free throw adds 1 point.</p>', '<p>Et ramt straffekast giver 1 point.</p>', '<p>Un tiro libre anotado suma 1 punto.</p>')),
      ASK({ id: 'free', q: L('Jokić has 16 points, then makes 4 free throws. What is his total?', 'Jokić har 16 point og rammer så 4 straffekast. Hvor mange point har han nu?', 'Jokić tiene 16 puntos y después mete 4 tiros libres. ¿Cuál es su total?'), ans: 20,
        hints: ['16 + 1 + 1 + 1 + 1'],
        right: L('20 points. Always include every kind of scoring when checking a real total.', '20 point. Husk alle slags scoringer, når du tjekker et rigtigt pointtal.', '20 puntos. Al comprobar un total real, cuenta todas las formas de anotar.') })
    ] },
    key: L('Yes: 5 threes give Curry 15 points; 6 twos give Jokić 12. Curry has one fewer made basket and 3 more points. Eight twos give 16, which beats 15. Extra: 16 plus 4 made free throws gives 20. The numbers are invented, and this is not a comparison of the players’ real ability or shooting efficiency.',
      'Ja: 5 treere giver Curry 15 point; 6 toere giver Jokić 12. Curry har én scoring mindre og 3 point mere. Otte toere giver 16, som er mere end 15. Ekstra: 16 plus 4 ramte straffekast giver 20. Tallene er opdigtede og sammenligner ikke spillernes virkelige evner eller træfsikkerhed.',
      'Sí: 5 triples dan 15 puntos a Curry; 6 tiros de 2 dan 12 a Jokić. Curry tiene una canasta menos y 3 puntos más. Ocho tiros de 2 dan 16, más que 15. Extra: 16 más 4 tiros libres anotados da 20. Los números son inventados y no comparan la habilidad ni la eficacia real de los jugadores.')
  };
});
