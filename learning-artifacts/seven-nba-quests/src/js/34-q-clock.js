/* Quest 4: NBA game-clock minutes, not elapsed time or individual playing time. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'clock', word: ['minute', 'minut', 'minuto'],
    short: L('Overtime', 'Forlængelse', 'Prórroga'), where: L('The game clock', 'Kampuret', 'El reloj del partido'),
    title: L('Can an NBA game last 53 minutes?', 'Kan en NBA-kamp vare 53 minutter?', '¿Puede un partido de la NBA durar 53 minutos?'),
    skills: L(['Maths', 'Time'], ['Matematik', 'Tid'], ['Matemáticas', 'Tiempo']),
    steps: [
      { id: 'look', rail: R.look, title: L('When the score is tied', 'Når stillingen er lige', 'Cuando hay empate'), blocks: [
        P(L('<p>In 2024–25, Jalen Brunson played for the New York Knicks. Imagine watching a Knicks game. The score is tied after four quarters.</p><p>Each NBA quarter has 12 minutes on the game clock. A tie means overtime: another 5 minutes.</p>',
          '<p>I 2024–25 spillede Jalen Brunson for New York Knicks. Forestil dig, at du ser en Knicks-kamp. Stillingen er lige efter fire perioder.</p><p>Hver NBA-periode har 12 minutter på kampuret. Ved uafgjort spiller man 5 minutters forlænget spilletid.</p>',
          '<p>En 2024–25, Jalen Brunson jugó en New York Knicks. Imagina que ves un partido de los Knicks. Hay empate tras cuatro cuartos.</p><p>Cada cuarto de la NBA tiene 12 minutos en el reloj. Un empate lleva a una prórroga: otros 5 minutos.</p>')),
        PRED('p1', L('Can one NBA game use 53 minutes of game-clock time?', 'Kan én NBA-kamp have 53 minutter på kampuret?', '¿Puede un partido de la NBA sumar 53 minutos en el reloj?'), [
          ['yes', L('Yes', 'Ja', 'Sí')], ['no', L('No, never', 'Nej, aldrig', 'No, nunca')]])
      ] },
      { id: 'try', rail: R.try, title: L('Build the game’s minutes', 'Byg kampens minutter', 'Suma los minutos del partido'), blocks: [
        P(L('<p>Try no overtime, one overtime and two overtimes. Watch the blocks of minutes join up. If the score is still tied, another overtime is needed.</p>',
          '<p>Prøv uden forlænget spilletid, med én og med to ekstra perioder. Se, hvordan minutterne bliver lagt sammen. Er stillingen stadig lige, skal der endnu en ekstra periode til.</p>',
          '<p>Prueba sin prórroga, con una y con dos. Mira cómo se juntan los bloques de minutos. Si sigue el empate, hace falta otra prórroga.</p>')),
        LAB('minutes', 'clockLab', L('Inspect the game with 0, 1 and 2 overtimes.', 'Se kampen med 0, 1 og 2 ekstra perioder.', 'Mira el partido con 0, 1 y 2 prórrogas.')),
        SEEN('p1', 'yes'),
        NOTE(L('Two kinds of time', 'To slags tid', 'Dos tipos de tiempo'), L('These are game-clock minutes. Breaks and stoppages make the real event longer. A player does not have to play every minute.',
          'Det er minutter på kampuret. Pauser og afbrydelser gør selve begivenheden længere. En spiller behøver ikke spille hvert minut.',
          'Son minutos del reloj de juego. Los descansos y las interrupciones alargan el evento real. Un jugador no tiene que jugar todos los minutos.'))
      ] },
      { id: 'solve', rail: R.solve, title: L('Add one block at a time', 'Læg én blok til ad gangen', 'Añade un bloque cada vez'), blocks: [
        ASK({ id: 'regular', q: L('Four quarters of 12 minutes. How many game-clock minutes?', 'Fire perioder med 12 minutter. Hvor mange minutter på kampuret?', 'Cuatro cuartos de 12 minutos. ¿Cuántos minutos de juego suman?'), ans: 48,
          hints: [L('Two quarters make 24 minutes. Double that.', 'To perioder giver 24 minutter. Fordobl det.', 'Dos cuartos suman 24 minutos. Cuenta el doble.'), '12 + 12 + 12 + 12'] }),
        ASK({ id: 'one', q: L('Add one overtime of 5 minutes. What is the total now?', 'Læg én ekstra periode på 5 minutter til. Hvad er det samlede antal nu?', 'Añade una prórroga de 5 minutos. ¿Cuál es el total ahora?'), ans: 53,
          hints: ['48 + 5'],
          right: L('53 minutes on the game clock. Our opening guess is settled.', '53 minutter på kampuret. Nu har vi svaret på vores første bud.', '53 minutos en el reloj de juego. Ya sabemos la respuesta a nuestra idea inicial.') }),
        ASK({ id: 'two', q: L('The game needs a second overtime. How many game-clock minutes in all?', 'Kampen skal have endnu en ekstra periode. Hvor mange minutter er der i alt på kampuret?', 'El partido necesita una segunda prórroga. ¿Cuántos minutos de juego hay en total?'), ans: 58,
          hints: [L('Add another 5 minutes to 53.', 'Læg 5 minutter mere til 53.', 'Añade otros 5 minutos a 53.')],
          right: L('58. Each overtime adds the same amount: 5 minutes.', '58. Hver ekstra periode lægger det samme til: 5 minutter.', '58. Cada prórroga añade lo mismo: 5 minutos.') })
      ] },
      { id: 'tell', rail: R.tell, title: L('Explain the two clocks', 'Forklar de to slags tid', 'Explica los dos tiempos'), blocks: [
        WRITE({ id: 'explain', q: L('Explain how a game can have 53 game-clock minutes, but take longer to watch.', 'Forklar, hvordan en kamp kan have 53 minutter på kampuret, men tage længere tid at se.', 'Explica cómo un partido puede sumar 53 minutos de juego y tardar más en terminar.'),
          starters: L(['The four quarters take…', 'The time to watch is longer because…'], ['De fire perioder tager …', 'Det tager længere tid at se kampen, fordi …'], ['Los cuatro cuartos suman…', 'Ver el partido lleva más tiempo porque…']),
          words: L(['overtime|five|5', 'minute', 'break|stop|pause'], ['ekstra|forlænget|fem|5', 'minut', 'pause|stop|afbryd'], ['prórroga|prorroga|cinco|5', 'minuto', 'descanso|interrup|pausa']) })
      ] }
    ],
    idea: { t: L('Be clear about what you measure', 'Vær præcis om, hvad du måler', 'Aclara qué estás midiendo'),
      d: L('“How long?” needs a careful answer. Time on a game clock and time spent watching are different measurements. Name the one you mean.',
        '»Hvor længe?« kræver et præcist svar. Tid på kampuret og tid brugt på at se kampen er forskellige mål. Sig, hvilket du mener.',
        '«¿Cuánto dura?» necesita una respuesta cuidadosa. El tiempo del reloj y el tiempo que pasas mirando son medidas distintas. Di a cuál te refieres.') },
    away: { t: L('Make a paper timeline', 'Lav en tidslinje af papir', 'Haz una línea de tiempo'),
      d: L('Make four paper strips for the quarters. Write 12 on each. Add a smaller strip marked 5 for overtime. Put gaps between the strips for breaks. Which parts does the game clock count?',
        'Lav fire papirstrimler til perioderne. Skriv 12 på hver. Tilføj en mindre strimmel med 5 til forlænget spilletid. Lav mellemrum til pauser. Hvilke dele tæller kampuret?',
        'Haz cuatro tiras de papel para los cuartos. Escribe 12 en cada una. Añade una tira más pequeña con un 5 para la prórroga. Deja huecos para los descansos. ¿Qué partes cuenta el reloj de juego?') },
    table: L('Can two games with 48 game-clock minutes take different amounts of real time? What could cause that?',
      'Kan to kampe med 48 minutter på kampuret tage forskellig tid i virkeligheden? Hvad kan være grunden?',
      '¿Pueden dos partidos con 48 minutos de juego tardar distinto tiempo real? ¿Qué podría causarlo?'),
    stretch: { t: L('One more overtime', 'Endnu en ekstra periode', 'Una prórroga más'), blocks: [
      ASK({ id: 'three', q: L('A game needs 3 overtimes. How many game-clock minutes?', 'En kamp får 3 ekstra perioder. Hvor mange minutter er der på kampuret?', 'Un partido necesita 3 prórrogas. ¿Cuántos minutos de juego son?'), ans: 63,
        hints: [L('Start at 48. Add three groups of 5.', 'Begynd ved 48. Læg tre grupper med 5 til.', 'Empieza en 48. Añade tres grupos de 5.'), '48 + 5 + 5 + 5'],
        right: L('63. The rule is 48 minutes, plus 5 for each overtime.', '63. Reglen er 48 minutter plus 5 for hver ekstra periode.', '63. La regla es 48 minutos más 5 por cada prórroga.') })
    ] },
    key: L('Yes. Four 12-minute quarters make 48 game-clock minutes. One 5-minute overtime gives 53; two give 58; three give 63. Overtimes continue if the score remains tied. These totals exclude breaks and stoppages, so they are not the time needed to watch the event or an individual player’s minutes. The imagined Knicks game is not a reported result.',
      'Ja. Fire perioder på 12 minutter giver 48 minutter på kampuret. Én ekstra periode på 5 minutter giver 53; to giver 58; tre giver 63. Der spilles flere ekstra perioder, hvis stillingen stadig er lige. Tallene er uden pauser og afbrydelser og er derfor ikke den tid, det tager at se kampen, eller en enkelt spillers minutter. Den tænkte Knicks-kamp er ikke et virkeligt kampresultat.',
      'Sí. Cuatro cuartos de 12 minutos suman 48 minutos de juego. Una prórroga de 5 minutos da 53; dos dan 58; tres dan 63. Se juegan más prórrogas si sigue el empate. Estos totales excluyen descansos e interrupciones: no son el tiempo para ver el evento ni los minutos de un jugador concreto. El partido imaginario de los Knicks no es un resultado real.')
  };
});
