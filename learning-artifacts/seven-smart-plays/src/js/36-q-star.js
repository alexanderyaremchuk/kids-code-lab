/* Play 6: the star. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'star', word: ['pass', 'aflevering', 'pase'],
    short: L('The star', 'Stjernen', 'La estrella'), where: L('The team', 'Holdet', 'El equipo'),
    title: L('Does everyone get the ball?', 'Får alle bolden?', '¿Reciben todos el balón?'),
    skills: L(['Maths', 'PE'], ['Matematik', 'Idræt'], ['Matemáticas', 'Educación Física']),
    steps: [
      { id: 'look', rail: R.look, title: L('A passing game', 'En afleveringsleg', 'Un juego de pases'), blocks: [
        P(L('<p>Five players stand in a ring. The rule: never pass to your neighbour. Always pass to the player 2 places along.</p>',
          '<p>Fem spillere står i en rundkreds. Reglen er: Aflevér aldrig til din nabo. Aflevér altid til den spiller, der står 2 pladser længere henne.</p>',
          '<p>Cinco jugadores forman un círculo. La regla: nunca pases a quien tienes al lado. Pasa siempre a quien está 2 puestos más allá.</p>')),
        P(L('<p>This is a real warm-up. Coaches call it the star.</p>', '<p>Det er en rigtig opvarmningsøvelse. Trænere kalder den stjernen.</p>', '<p>Es un calentamiento de verdad. En los entrenamientos lo llaman la estrella.</p>')),
        PRED('p1', L('Player 1 starts. They pass until the ball is back with player 1. Does everyone get the ball?', 'Spiller 1 begynder. De afleverer, indtil bolden er tilbage hos spiller 1. Får alle bolden?', 'Empieza el jugador 1. Se pasan el balón hasta que vuelve al jugador 1. ¿Reciben todos el balón?'), [
          ['all', L('Yes, all five', 'Ja, alle fem', 'Sí, los cinco')],
          ['three', L('No, only three', 'Nej, kun tre', 'No, solo tres')],
          ['two', L('No, only two', 'Nej, kun to', 'No, solo dos')]])
      ] },
      { id: 'try', rail: R.try, title: L('Pass and watch', 'Aflevér, og kig', 'Pasa y mira'), blocks: [
        P(L('<p>Press “Pass” until the ball is back at the start. Then change the number of players and try again.</p>',
          '<p>Tryk på »Aflevér«, indtil bolden er tilbage ved start. Skift så antallet af spillere, og prøv igen.</p>',
          '<p>Toca «Pasar» hasta que el balón vuelva al principio. Luego cambia el número de jugadores y prueba otra vez.</p>')),
        LAB('ring', 'passRing', L('Finish 5 players and 6 players with 2 places. Then try two more set-ups.', 'Gør 5 spillere og 6 spillere med 2 pladser færdige. Prøv så to opstillinger mere.', 'Termina el experimento con 5 y con 6 jugadores (2 puestos). Luego prueba dos combinaciones más.')),
        SEEN('p1', 'all'),
        ASK({ id: 'six', q: L('With 6 players and 2 places, how many players never got the ball?', 'Med 6 spillere og 2 pladser: Hvor mange spillere fik aldrig bolden?', 'Con 6 jugadores y 2 puestos, ¿cuántos jugadores no han recibido nunca el balón?'), ans: 3,
          hints: [L('Look at the last column of your table.', 'Kig i den sidste kolonne i din tabel.', 'Mira la última columna de tu tabla.')] })
      ] },
      { id: 'solve', rail: R.solve, title: L('Who is left out?', 'Hvem får aldrig bolden?', '¿Quién se queda sin balón?'), blocks: [
        P(L('<p>Here is the pattern. Are both numbers in the same times table? Then someone is left out. (The 1 times table does not count.)</p><div class="rules"><span><b>6 players, 2 places:</b> both numbers are in the 2 times table. Three players are left out.</span><span><b>5 players, 2 places:</b> no times table has both numbers. Everyone gets the ball.</span></div>',
          '<p>Her er mønstret. Er begge tal med i den samme gangetabel? Så er der nogen, der aldrig får bolden. (1-tabellen tæller ikke.)</p><div class="rules"><span><b>6 spillere, 2 pladser:</b> Begge tal er med i 2-tabellen. Tre spillere får aldrig bolden.</span><span><b>5 spillere, 2 pladser:</b> Ingen gangetabel har begge tal. Alle får bolden.</span></div>',
          '<p>Este es el patrón. ¿Están los dos números en la misma tabla de multiplicar? Entonces alguien se queda sin balón. (La tabla del 1 no cuenta.)</p><div class="rules"><span><b>6 jugadores, 2 puestos:</b> los dos números están en la tabla del 2. Tres jugadores se quedan sin balón.</span><span><b>5 jugadores, 2 puestos:</b> ninguna tabla tiene los dos números. Todos reciben el balón.</span></div>')),
        ASK({ id: 'e8', kind: 'choice', q: L('8 players, 2 places. Does everyone get the ball?', '8 spillere, 2 pladser. Får alle bolden?', '8 jugadores, 2 puestos. ¿Reciben todos el balón?'), ans: 'no', opts: [
          ['yes', L('Yes', 'Ja', 'Sí'), L('8 and 2 are both in the 2 times table.', '8 og 2 er begge med i 2-tabellen.', 'El 8 y el 2 están los dos en la tabla del 2.')],
          ['no', L('No', 'Nej', 'No')]],
          right: L('Only players 1, 3, 5 and 7 get it. Four players are left out.', 'Kun spiller 1, 3, 5 og 7 får den. Fire spillere får den aldrig.', 'Solo lo reciben los jugadores 1, 3, 5 y 7. Cuatro jugadores se quedan sin balón.') }),
        ASK({ id: 'n9', q: L('9 players, 3 places. How many players get the ball?', '9 spillere, 3 pladser. Hvor mange spillere får bolden?', '9 jugadores, 3 puestos. ¿Cuántos jugadores reciben el balón?'), ans: 3,
          hints: [L('Follow the ball: 1 → 4 → 7 → back to 1.', 'Følg bolden: 1 → 4 → 7 → tilbage til 1.', 'Sigue el balón: 1 → 4 → 7 → vuelve al 1.')] }),
        ASK({ id: 'p7', kind: 'choice', q: L('7 players. Which pass gets the ball to everyone?', '7 spillere. Hvilken aflevering giver bolden til alle?', '7 jugadores. ¿Con qué pase reciben todos el balón?'), ans: 'both', opts: [
          ['two', L('Only 2 places', 'Kun 2 pladser', 'Solo con 2 puestos'), L('2 places works. But check 3 places as well.', '2 pladser virker. Men tjek også 3 pladser.', 'Con 2 puestos funciona. Pero comprueba también con 3.')],
          ['three', L('Only 3 places', 'Kun 3 pladser', 'Solo con 3 puestos'), L('3 places works. But check 2 places as well.', '3 pladser virker. Men tjek også 2 pladser.', 'Con 3 puestos funciona. Pero comprueba también con 2.')],
          ['both', L('Both 2 and 3 places', 'Både 2 og 3 pladser', 'Tanto con 2 como con 3 puestos')]],
          right: L('7 is only in its own times table. So with 7 players every pass works. Numbers like 7 are called prime numbers.', '7 er kun med i sin egen tabel. Derfor virker alle afleveringer med 7 spillere. Tal som 7 kaldes primtal.', 'El 7 solo está en su propia tabla. Por eso, con 7 jugadores funcionan todos los pases. Los números como el 7 se llaman números primos.') }),
        ASK({ id: 'n10', q: L('10 players, 5 places. How many players get the ball?', '10 spillere, 5 pladser. Hvor mange spillere får bolden?', '10 jugadores, 5 puestos. ¿Cuántos jugadores reciben el balón?'), ans: 2,
          hints: [L('Player 1 passes to player 6. Where does player 6 pass?', 'Spiller 1 afleverer til spiller 6. Hvem afleverer spiller 6 til?', 'El jugador 1 pasa al jugador 6. ¿A quién pasa el jugador 6?')],
          right: L('Only two! The ball just goes back and forth.', 'Kun to! Bolden går bare frem og tilbage.', '¡Solo dos! El balón va y vuelve.') })
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Tell when someone is left out in the passing game.', 'Fortæl, hvornår der er nogen, der aldrig får bolden i afleveringslegen.', 'Explica cuándo alguien se queda sin balón en el juego de pases.'),
          starters: L(['Someone is left out when…', 'Everyone gets the ball when…'], ['Nogen får aldrig bolden, når …', 'Alle får bolden, når …'], ['Alguien se queda sin balón cuando…', 'Todos reciben el balón cuando…']),
          words: L(['times table|table', 'players|player', 'places|place'], ['tabel|gangetabel', 'spillere|spiller', 'pladser|plads'], ['tabla|múltiplo|multiplo', 'jugadores|jugador', 'puestos|puesto|lugar']) })
      ] }
    ],
    idea: { t: L('Start small, then look for the pattern', 'Begynd i det små, og led efter mønstret', 'Empieza por lo pequeño y busca el patrón'),
      d: L('You did not begin with 100 players. You tried 5 and 6, wrote down what happened, and the pattern showed itself. Small cases first: mathematicians start that way too.',
        'Du begyndte ikke med 100 spillere. Du prøvede med 5 og 6, skrev ned, hvad der skete, og så viste mønstret sig. Små eksempler først: Sådan begynder matematikere også.',
        'No has empezado con 100 jugadores. Has probado con 5 y con 6, has anotado lo que pasaba, y el patrón ha aparecido solo. Primero los casos pequeños: así se empieza también en matemáticas.') },
    away: { t: L('Try the star', 'Prøv stjernen', 'Prueba la estrella'),
      d: L('Stand in a ring with five people and a ball. Always pass 2 places along. Then try with six. No five people? Draw the dots on paper and join them with lines.',
        'Stil jer fem i en rundkreds med en bold. Aflevér altid 2 pladser videre. Prøv så med seks. Er I ikke fem? Tegn prikkerne på papir, og forbind dem med streger.',
        'Forma un círculo de cinco personas con un balón. El balón se pasa siempre 2 puestos más allá. Luego prueba con seis. ¿No hay cinco personas? Dibuja los puntos en un papel y únelos con líneas.') },
    table: L('Draw seven dots in a ring. Join every second dot until you are back at the start. Then begin again and join every third dot. Are the two stars the same?',
      'Tegn syv prikker i en cirkel. Forbind hver anden prik, indtil du er tilbage ved start. Begynd så forfra, og forbind hver tredje prik. Er de to stjerner ens?',
      'Dibuja siete puntos en círculo. Únelos saltando de dos en dos hasta volver al principio. Luego empieza otra vez y únelos saltando de tres en tres. ¿Son iguales las dos estrellas?'),
    stretch: { t: L('Jumping round the clock', 'Hop rundt på uret', 'Saltos por el reloj'), blocks: [
      P(L('<p>A clock face is a ring of 12 numbers. Start at 12 and jump.</p>', '<p>En urskive er en ring med 12 tal. Begynd ved 12, og hop.</p>', '<p>En un reloj, los 12 números forman un círculo. Empieza en el 12 y salta.</p>')),
      ASK({ id: 'x4', q: L('You jump 4 hours each time: 12 → 4 → 8 → … How many different numbers do you visit in all?', 'Du hopper 4 timer hver gang: 12 → 4 → 8 → … Hvor mange forskellige tal lander du på i alt?', 'Saltas 4 horas cada vez: 12 → 4 → 8 → … ¿Cuántos números distintos visitas en total?'), ans: 3,
        hints: [L('12, 4, 8, and then you are back at 12.', '12, 4, 8, og så er du tilbage ved 12.', '12, 4, 8, y ya estás otra vez en el 12.')] }),
      ASK({ id: 'x5', q: L('Now you jump 5 hours each time. How many different numbers do you visit?', 'Nu hopper du 5 timer hver gang. Hvor mange forskellige tal lander du på?', 'Ahora saltas 5 horas cada vez. ¿Cuántos números distintos visitas?'), ans: 12,
        hints: ['12 → 5 → 10 → 3 → 8 → 1 → …', L('Are 5 and 12 in the same times table?', 'Er 5 og 12 med i den samme gangetabel?', '¿Están el 5 y el 12 en la misma tabla?')],
        right: L('All 12. No times table has both 5 and 12, so no number is left out.', 'Alle 12. Ingen tabel har både 5 og 12, så intet tal bliver sprunget over.', 'Los 12. Ninguna tabla tiene a la vez el 5 y el 12, así que no se queda ningún número fuera.') })
    ] },
    key: L('5 players passing 2 places along: everyone gets the ball, and the passes draw a star. 6 players and 2 places: only 3 get it, and 3 are left out. Someone is left out exactly when the two numbers share a times table other than the 1 times table. 8 and 2: no, only 4 players get it. 9 and 3: 3 players. 7 players: every pass works, because 7 is a prime number. 10 and 5: 2 players. Extra: jumping 4 on a clock visits 3 numbers, and jumping 5 visits all 12.',
      '5 spillere, der afleverer 2 pladser videre: Alle får bolden, og afleveringerne tegner en stjerne. 6 spillere og 2 pladser: Kun 3 får den, og 3 får den aldrig. Der er nogen, der aldrig får bolden, præcis når de to tal er med i den samme gangetabel (ud over 1-tabellen). 8 og 2: Nej, kun 4 spillere får den. 9 og 3: 3 spillere. 7 spillere: Alle afleveringer virker, fordi 7 er et primtal. 10 og 5: 2 spillere. Ekstra: Med hop på 4 på et ur lander man på 3 tal, og med hop på 5 på alle 12.',
      '5 jugadores que pasan 2 puestos más allá: todos reciben el balón, y los pases dibujan una estrella. 6 jugadores y 2 puestos: solo lo reciben 3, y 3 se quedan sin balón. Alguien se queda sin balón justo cuando los dos números comparten una tabla de multiplicar que no sea la del 1. 8 y 2: no, solo lo reciben 4 jugadores. 9 y 3: 3 jugadores. 7 jugadores: funcionan todos los pases, porque 7 es un número primo. 10 y 5: 2 jugadores. Extra: con saltos de 4 en un reloj se visitan 3 números, y con saltos de 5 se visitan los 12.')
  };
});
