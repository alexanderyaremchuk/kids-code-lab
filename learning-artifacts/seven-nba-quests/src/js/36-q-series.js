/* Play 6: a best-of-seven series and the four-round path to the NBA title. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'series', word: ['series', 'serie', 'serie'],
    short: L('Playoffs', 'Slutspil', 'Playoffs'), where: L('The NBA playoffs', 'NBA-slutspillet', 'Los playoffs de la NBA'),
    title: L('Does “best of seven” mean seven games?', 'Betyder »bedst af syv« syv kampe?', '¿«Al mejor de siete» significa siete partidos?'),
    skills: L(['Maths', 'Logic'], ['Matematik', 'Logik'], ['Matemáticas', 'Lógica']),
    steps: [
      { id: 'look', rail: R.look, title: L('One game is not enough', 'Én kamp er ikke nok', 'Un partido no basta'), blocks: [
        P(L('<p>In the NBA playoffs, two teams play a series. The first team to win four games moves on. The last series is the NBA Finals.</p><p>Oklahoma City Thunder met Indiana Pacers in the 2025 Finals.</p>',
          '<p>I NBA-slutspillet spiller to hold en serie. Det første hold, der vinder fire kampe, går videre. Den sidste serie er NBA-finalen.</p><p>Oklahoma City Thunder mødte Indiana Pacers i finalen i 2025.</p>',
          '<p>En los playoffs de la NBA, dos equipos juegan una serie. El primero que gana cuatro partidos pasa de ronda. La última serie son las Finales de la NBA.</p><p>Oklahoma City Thunder se enfrentó a Indiana Pacers en las Finales de 2025.</p>')),
        PRED('p1', L('Must every best-of-seven series use all seven games?', 'Skal en serie bedst af syv altid bruge alle syv kampe?', '¿Una serie al mejor de siete siempre necesita los siete partidos?'), [
          ['yes', L('Yes, always seven', 'Ja, altid syv', 'Sí, siempre siete')],
          ['no', L('No, it can finish earlier', 'Nej, den kan slutte før', 'No, puede terminar antes')]])
      ] },
      { id: 'try', rail: R.try, title: L('Choose the winners', 'Vælg vinderne', 'Elige a los ganadores'), blocks: [
        P(L('<p>Use the real finalists, but invent your own results. Choose who wins each game. Can you finish the series in fewer than seven?</p>',
          '<p>Brug de rigtige finalehold, men opfind dine egne resultater. Vælg vinderen af hver kamp. Kan serien slutte på under syv kampe?</p>',
          '<p>Usa a los finalistas reales, pero inventa tus resultados. Elige quién gana cada partido. ¿Puedes terminar la serie en menos de siete?</p>')),
        LAB('finals', 'seriesLab', L('Play until one team has four wins.', 'Spil, indtil ét hold har fire sejre.', 'Juega hasta que un equipo tenga cuatro victorias.')),
        SEEN('p1', 'no'),
        ASK({ id: 'fewest', q: L('What is the fewest games a series can take?', 'Hvor få kampe kan en serie vare?', '¿Cuál es el menor número de partidos que puede durar una serie?'), ans: 4,
          hints: [L('Let the same team win every game.', 'Lad det samme hold vinde hver kamp.', 'Haz que el mismo equipo gane cada partido.')],
          right: L('Four wins in four games. A 4–0 series is called a sweep.', 'Fire sejre i fire kampe. En serie på 4–0 kaldes et sweep.', 'Cuatro victorias en cuatro partidos. Ganar una serie 4–0 se llama una barrida.') })
      ] },
      { id: 'solve', rail: R.solve, title: L('The road to the title', 'Vejen til titlen', 'El camino hacia el título'), blocks: [
        ASK({ id: 'most', q: L('Both teams have three wins. How many games will the series have after the next game?', 'Begge hold har tre sejre. Hvor mange kampe vil serien have efter den næste kamp?', 'Los dos equipos tienen tres victorias. ¿Cuántos partidos tendrá la serie después del siguiente?'), ans: 7,
          hints: ['3 + 3 + 1'],
          right: L('The next winner gets its fourth win. Seven is the maximum.', 'Den næste vinder får sin fjerde sejr. Syv er det højeste antal.', 'El siguiente ganador logra su cuarta victoria. Siete es el máximo.') }),
        P(L('<p>The NBA playoffs start with 16 teams. A champion wins four series: first round, conference semifinals, conference finals and NBA Finals.</p>',
          '<p>NBA-slutspillet begynder med 16 hold. En mester vinder fire serier: første runde, konferencens semifinale, konferencens finale og NBA-finalen.</p>',
          '<p>Los playoffs de la NBA empiezan con 16 equipos. El campeón gana cuatro series: primera ronda, semifinales de conferencia, final de conferencia y Finales de la NBA.</p>')),
        ASK({ id: 'titlewins', q: L('Four wins in each of four series. How many playoff wins does the champion need?', 'Fire sejre i hver af fire serier. Hvor mange slutspilssejre skal mesteren have?', 'Cuatro victorias en cada una de cuatro series. ¿Cuántas victorias de playoffs necesita el campeón?'), ans: 16,
          hints: ['4 + 4 + 4 + 4'],
          right: L('Sixteen wins. Any losses add games, but not wins. Play-In wins are separate.', 'Seksten sejre. Nederlag giver flere kampe, men ikke flere sejre. Play-In-sejre tælles for sig.', 'Dieciséis victorias. Las derrotas añaden partidos, pero no victorias. Las victorias del Play-In van aparte.') }),
        NOTE(L('What really happened in 2025', 'Det skete i 2025', 'Lo que pasó en 2025'), L('Oklahoma City Thunder won the real Finals 4–3 against Indiana Pacers. Shai Gilgeous-Alexander was named Finals MVP: the most valuable player. That series used all seven games. Your lab results can be different.',
          'Oklahoma City Thunder vandt den rigtige finale 4–3 over Indiana Pacers. Shai Gilgeous-Alexander blev kåret til finalens MVP: den mest værdifulde spiller. Serien brugte alle syv kampe. Dine resultater i forsøget kan være anderledes.',
          'Oklahoma City Thunder ganó las Finales reales 4–3 a Indiana Pacers. Shai Gilgeous-Alexander fue elegido MVP de las Finales: el jugador más valioso. Esa serie usó los siete partidos. Tus resultados del experimento pueden ser distintos.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Explain the stopping rule', 'Forklar, hvornår man stopper', 'Explica cuándo se termina'), blocks: [
        WRITE({ id: 'explain', q: L('Why can a best-of-seven series stop after four games?', 'Hvorfor kan en serie bedst af syv slutte efter fire kampe?', '¿Por qué puede terminar una serie al mejor de siete después de cuatro partidos?'),
          starters: L(['The series stops when…', 'Even if the other team…'], ['Serien stopper, når …', 'Selv hvis det andet hold …'], ['La serie termina cuando…', 'Aunque el otro equipo…']),
          words: L(['four', 'win', 'seven'], ['fire', 'vind|sejr', 'syv'], ['cuatro', 'gan|victoria', 'siete']) })
      ] }
    ],
    idea: { t: L('Find the rule for stopping', 'Find reglen for at stoppe', 'Encuentra la regla para terminar'),
      d: L('Seven is a limit, not a promise. Once one team has four wins, the other cannot catch it within seven games. Look for the point when more play cannot change the winner.',
        'Syv er en grænse, ikke et løfte. Når ét hold har fire sejre, kan det andet ikke nå det på syv kampe. Find det tidspunkt, hvor flere kampe ikke kan ændre vinderen.',
        'Siete es un límite, no una promesa. Cuando un equipo tiene cuatro victorias, el otro no puede alcanzarlo en siete partidos. Busca el momento en que jugar más ya no puede cambiar al ganador.') },
    away: { t: L('A first-to-four challenge', 'En udfordring til fire', 'Un reto al primero a cuatro'),
      d: L('Play rock-paper-scissors with someone. First to four wins takes the series. Ties do not count. Keep a tally, then ask: could the losing player still catch up within seven counted games?',
        'Spil sten, saks, papir med en anden. Den første til fire sejre vinder serien. Uafgjorte tæller ikke. Sæt streger, og spørg: Kunne taberen stadig nå vinderen på syv talte runder?',
        'Juega a piedra, papel o tijera con alguien. Gana la serie quien llegue primero a cuatro victorias. Los empates no cuentan. Lleva la cuenta: ¿podría alcanzar al ganador quien perdió en siete rondas contadas?') },
    table: L('Would one final game or a long series be a better test of a team? What might each format miss?',
      'Ville én finalekamp eller en lang serie være den bedste prøve for et hold? Hvad kan hvert format overse?',
      '¿Un partido final o una serie larga pondría mejor a prueba a un equipo? ¿Qué podría pasar por alto cada formato?'),
    stretch: { t: L('The shortest and longest paths', 'Den korteste og længste vej', 'El camino más corto y más largo'), blocks: [
      ASK({ id: 'shortpath', q: L('A champion wins all four series 4–0. How many playoff games does it play?', 'En mester vinder alle fire serier 4–0. Hvor mange slutspilskampe spiller holdet?', 'Un campeón gana las cuatro series 4–0. ¿Cuántos partidos de playoffs juega?'), ans: 16, hints: ['4 + 4 + 4 + 4'] }),
      ASK({ id: 'longpath', q: L('A champion wins all four series 4–3. How many playoff games does it play?', 'En mester vinder alle fire serier 4–3. Hvor mange slutspilskampe spiller holdet?', 'Un campeón gana las cuatro series 4–3. ¿Cuántos partidos de playoffs juega?'), ans: 28, hints: ['7 + 7 + 7 + 7'],
        right: L('The same 16 wins, plus 12 losses. Regular-season and Play-In games are not included.', 'De samme 16 sejre og 12 nederlag. Grundspils- og Play-In-kampe er ikke medregnet.', 'Las mismas 16 victorias, más 12 derrotas. No se incluyen partidos de temporada regular ni del Play-In.') })
    ] },
    key: L('Best of seven means first to four wins. A series lasts four to seven games. The champion wins four series, so it needs 16 playoff wins. It plays 16 to 28 playoff games. In the actual 2025 Finals, Oklahoma City Thunder beat Indiana Pacers 4–3. The lab lets the learner invent a different series.',
      'Bedst af syv betyder først til fire sejre. En serie varer fire til syv kampe. Mesteren vinder fire serier og skal derfor have 16 slutspilssejre. Holdet spiller 16 til 28 slutspilskampe. I den rigtige finale i 2025 slog Oklahoma City Thunder Indiana Pacers 4–3. Barnet kan opfinde en anden serie i forsøget.',
      'Al mejor de siete significa primero a cuatro victorias. Una serie dura entre cuatro y siete partidos. El campeón gana cuatro series: necesita 16 victorias de playoffs. Juega entre 16 y 28 partidos de playoffs. En las Finales reales de 2025, Oklahoma City Thunder ganó 4–3 a Indiana Pacers. El experimento permite inventar otra serie.')
  };
});
