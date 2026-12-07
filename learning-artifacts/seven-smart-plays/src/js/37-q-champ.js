/* Play 7: the cup. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'champ', word: ['cup', 'pokal', 'copa'],
    short: L('The cup', 'Pokalen', 'La copa'), where: L('The tournament', 'Turneringen', 'El torneo'),
    title: L('How many games until there is a champion?', 'Hvor mange kampe skal der til for at finde en vinder?', '¿Cuántos partidos hacen falta para tener un equipo campeón?'),
    skills: L(['Maths', 'Logic'], ['Matematik', 'Logik'], ['Matemáticas', 'Lógica']),
    steps: [
      { id: 'look', rail: R.look, title: L('Lose once and you are out', 'Taber man én gang, er man ude', 'Quien pierde se va'), blocks: [
        P(L('<p>Eight teams play for a cup. Two teams meet. The winner goes on. The loser goes home. In the end one team is left. That team wins the cup.</p>',
          '<p>Otte hold spiller om en pokal. To hold mødes. Vinderen går videre. Taberen tager hjem. Til sidst er der ét hold tilbage. Det hold vinder pokalen.</p>',
          '<p>Ocho equipos juegan por una copa. Se enfrentan de dos en dos. El que gana sigue. El que pierde se va a casa. Al final queda un solo equipo. Ese equipo gana la copa.</p>')),
        PRED('p1', L('How many games are played in all?', 'Hvor mange kampe bliver der spillet i alt?', '¿Cuántos partidos se juegan en total?'), [
          ['g4', '4'], ['g7', '7'], ['g8', '8'], ['g16', '16']])
      ] },
      { id: 'try', rail: R.try, title: L('Play the cup', 'Spil turneringen', 'Juega el torneo'), blocks: [
        P(L('<p>You decide who wins. Tap the winner of each game. Keep an eye on the counter below the picture.</p>',
          '<p>Du bestemmer, hvem der vinder. Tryk på vinderen af hver kamp. Hold øje med tælleren under billedet.</p>',
          '<p>Tú decides quién gana. Toca al ganador de cada partido. Fíjate en el contador que hay debajo del dibujo.</p>')),
        LAB('cup8', 'cupBracket', L('Play until one team has won the cup.', 'Spil, indtil ét hold har vundet pokalen.', 'Juega hasta que un equipo gane la copa.')),
        SEEN('p1', 'g7'),
        ASK({ id: 'home', q: L('8 teams started. How many of them went home?', '8 hold begyndte. Hvor mange af dem tog hjem?', 'Han empezado 8 equipos. ¿Cuántos se han ido a casa?'), ans: 7,
          hints: [L('All of them, except the winner.', 'Alle undtagen vinderen.', 'Todos menos el ganador.')],
          right: L('Every game sends exactly one team home. Seven teams must go home, so there are seven games.', 'Hver kamp sender præcis ét hold hjem. Syv hold skal hjem, så der er syv kampe.', 'Cada partido manda a casa exactamente a un equipo. Siete equipos tienen que irse, así que hay siete partidos.') })
      ] },
      { id: 'solve', rail: R.solve, title: L('Count who goes home', 'Tæl dem, der tager hjem', 'Cuenta quién se va a casa'), blocks: [
        P(L('<p>Do not count the games. Count the teams that go home. It is the same number.</p>',
          '<p>Tæl ikke kampene. Tæl de hold, der tager hjem. Det er det samme tal.</p>',
          '<p>No cuentes los partidos. Cuenta los equipos que se van a casa. Es el mismo número.</p>')),
        ASK({ id: 'c16', q: L('16 teams play for a cup. How many games?', '16 hold spiller om en pokal. Hvor mange kampe?', '16 equipos juegan por una copa. ¿Cuántos partidos?'), ans: 15,
          hints: [L('How many teams must go home?', 'Hvor mange hold skal hjem?', '¿Cuántos equipos tienen que irse a casa?')] }),
        ASK({ id: 'c100', q: L('100 teams! How many games?', '100 hold! Hvor mange kampe?', '¡100 equipos! ¿Cuántos partidos?'), ans: 99,
          hints: [L('One team wins the cup. All the others go home.', 'Ét hold vinder pokalen. Alle de andre tager hjem.', 'Un equipo gana la copa. Todos los demás se van a casa.')],
          right: L('No drawing needed. 99 teams go home, one in each game.', 'Du behøver ikke tegne noget. 99 hold tager hjem, ét i hver kamp.', 'No hace falta dibujar nada. 99 equipos se van a casa, uno en cada partido.') }),
        P(L('<p>Does it also work with 6 teams? Then two teams get a free pass in the first round.</p>',
          '<p>Virker det også med 6 hold? Så sidder to hold over i første runde.</p>',
          '<p>¿Funciona también con 6 equipos? Entonces dos equipos pasan la primera ronda sin jugar.</p>')),
        LAB('cup6', 'cupBracket', L('Play the cup with six teams.', 'Spil turneringen med seks hold.', 'Juega el torneo con seis equipos.'), { teams: 6, tag: L('Six teams', 'Seks hold', 'Seis equipos') }),
        ASK({ id: 'c6', q: L('How many games did the six teams play?', 'Hvor mange kampe spillede de seks hold?', '¿Cuántos partidos han jugado los seis equipos?'), ans: 5,
          hints: [L('Read the counter below the picture.', 'Aflæs tælleren under billedet.', 'Lee el contador que hay debajo del dibujo.')],
          right: L('6 teams, 5 go home, 5 games. It works every time.', '6 hold, 5 tager hjem, 5 kampe. Det passer hver gang.', '6 equipos, 5 se van a casa, 5 partidos. Funciona siempre.') }),
        NOTE(L('Good to know', 'Godt at vide', 'Para saber más'), L('At Wimbledon, the famous tennis tournament, 128 players start. That takes 127 matches.',
          'I Wimbledon, den berømte tennisturnering, begynder 128 spillere. Det giver 127 kampe.',
          'En Wimbledon, el famoso torneo de tenis, empiezan 128 tenistas. Hacen falta 127 partidos.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Tell how to find the number of games without drawing the whole cup.', 'Fortæl, hvordan man finder antallet af kampe uden at tegne hele turneringen.', 'Explica cómo se averigua el número de partidos sin dibujar todo el torneo.'),
          starters: L(['Every game sends…', 'So the number of games is…'], ['Hver kamp sender …', 'Derfor er antallet af kampe …'], ['Cada partido manda…', 'Por eso el número de partidos es…']),
          words: L(['home|out', 'one', 'game'], ['hjem|ryger ud|er ude|slået ud', 'ét|én|et hold|en mindre|et mindre|1 hold|1 mindre', 'kamp'], ['casa|fuera|elimin', 'uno|un equipo|un solo|1 equipo|1 menos', 'partido|juego']) })
      ] }
    ],
    idea: { t: L('Turn the question around', 'Vend spørgsmålet om', 'Haz la pregunta al revés'),
      d: L('Counting the games was hard. Counting the teams that go home was easy, and it gives the same number. When a question is hard, look for an easier question with the same answer.',
        'Det var svært at tælle kampene. Det var let at tælle de hold, der tager hjem, og det giver det samme tal. Når et spørgsmål er svært, så led efter et lettere spørgsmål med det samme svar.',
        'Contar los partidos era difícil. Contar los equipos que se van a casa era fácil, y da el mismo número. Cuando una pregunta es difícil, busca otra más fácil que tenga la misma respuesta.') },
    away: { t: L('A cup at home', 'En turnering derhjemme', 'Un torneo en casa'),
      d: L('Hold a rock-paper-scissors cup. Family, friends and even toys can be players. Before you start, say how many games there will be. Then play and check.',
        'Hold en turnering i sten, saks, papir. Familie, venner og selv tøjdyr kan være med. Sig, hvor mange kampe der bliver, før I begynder. Spil så, og tjek.',
        'Organiza un torneo de piedra, papel o tijera. Pueden jugar la familia, tus amistades y hasta los peluches. Antes de empezar, di cuántos partidos habrá. Luego juega el torneo y compruébalo.') },
    table: L('In a cup, one bad day sends you home. In a league, everyone plays everyone. Which is fairer? Which is more exciting?',
      'I en pokalturnering ryger man ud efter én dårlig dag. I en liga møder alle hinanden. Hvad er mest retfærdigt? Hvad er mest spændende?',
      'En una copa como esta, un mal día te manda a casa. En una liga, todos juegan contra todos. ¿Qué es más justo? ¿Qué es más emocionante?'),
    stretch: { t: L('Everyone plays everyone', 'Alle møder alle', 'Todos contra todos'), blocks: [
      P(L('<p>In a league every team plays every other team once. With 4 teams that makes 6 games.</p>',
        '<p>I en liga møder hvert hold alle de andre hold én gang. Med 4 hold giver det 6 kampe.</p>',
        '<p>En una liga cada equipo juega una vez contra todos los demás. Con 4 equipos son 6 partidos.</p>')),
      FIGB('league', L('One line for each game. Four teams: six lines.', 'Én streg for hver kamp. Fire hold: seks streger.', 'Una línea por cada partido. Cuatro equipos: seis líneas.')),
      ASK({ id: 'x5', q: L('A fifth team joins. It plays each of the 4 old teams once. How many games are there now in all?', 'Et femte hold kommer med. Det møder hvert af de 4 gamle hold én gang. Hvor mange kampe er der nu i alt?', 'Llega un quinto equipo. Juega una vez contra cada uno de los 4 equipos de antes. ¿Cuántos partidos hay ahora en total?'), ans: 10,
        hints: [L('The 6 old games are still there. Add the new team’s games.', 'De 6 gamle kampe er der stadig. Læg det nye holds kampe til.', 'Los 6 partidos de antes siguen ahí. Suma los partidos del equipo nuevo.'), '6 + 4'] }),
      ASK({ id: 'x6', q: L('And with 6 teams?', 'Og med 6 hold?', '¿Y con 6 equipos?'), ans: 15, hints: ['10 + 5'] })
    ] },
    key: L('A knockout cup with 8 teams has 7 games: every game sends exactly one team home, and 7 teams must go home. 16 teams: 15 games. 100 teams: 99 games. Six teams, two of which skip the first round: 5 games. Extra: a league of 4 teams has 6 games, a league of 5 teams 10 and a league of 6 teams 15.',
      'En pokalturnering med 8 hold har 7 kampe: Hver kamp sender præcis ét hold hjem, og 7 hold skal hjem. 16 hold: 15 kampe. 100 hold: 99 kampe. Seks hold, hvor to sidder over i første runde: 5 kampe. Ekstra: En liga med 4 hold har 6 kampe, en liga med 5 hold har 10, og en liga med 6 hold har 15.',
      'Un torneo de eliminación directa con 8 equipos tiene 7 partidos: cada partido manda a casa exactamente a un equipo, y 7 equipos tienen que irse. 16 equipos: 15 partidos. 100 equipos: 99 partidos. Seis equipos, de los que dos no juegan la primera ronda: 5 partidos. Extra: una liga de 4 equipos tiene 6 partidos, una de 5 equipos tiene 10 y una de 6 equipos tiene 15.')
  };
});
