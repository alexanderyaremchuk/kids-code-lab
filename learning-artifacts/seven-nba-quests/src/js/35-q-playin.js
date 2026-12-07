/* Play 5: the 2025 Western Play-In places, with invented results chosen by the learner. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'playin', word: ['chance', 'chance', 'oportunidad'],
    short: L('Play-In', 'Play-In', 'Play-In'), where: L('The Play-In', 'Play-In', 'El Play-In'),
    title: L('Can you lose and still get in?', 'Kan man tabe og stadig komme med?', '¿Puedes perder y aun así entrar?'),
    skills: L(['Logic', 'Maths'], ['Logik', 'Matematik'], ['Lógica', 'Matemáticas']),
    steps: [
      { id: 'look', rail: R.look, title: L('Four teams. Two places.', 'Fire hold. To pladser.', 'Cuatro equipos. Dos plazas.'), blocks: [
        P(L('<p>NBA teams finish the season in an order. In each conference, places 1 to 6 reach the playoffs directly. Places 7 to 10 enter the Play-In. They compete for the last two places.</p>',
          '<p>NBA-holdene slutter sæsonen i en rækkefølge. I hver konference går nummer 1 til 6 direkte i slutspillet. Nummer 7 til 10 spiller Play-In. De kæmper om de sidste to pladser.</p>',
          '<p>Los equipos de la NBA terminan la temporada en un orden. En cada conferencia, los puestos 1 al 6 pasan directamente a los playoffs. Los puestos 7 al 10 juegan el Play-In. Buscan las dos últimas plazas.</p>')),
        PRED('p1', L('Can the seventh-place team lose a Play-In game and still qualify?', 'Kan holdet på syvendepladsen tabe en Play-In-kamp og stadig komme med?', '¿Puede el séptimo perder un partido del Play-In y aun así clasificarse?'), [
          ['yes', L('Yes, it gets another chance', 'Ja, det får en chance til', 'Sí, tiene otra oportunidad')],
          ['no', L('No, one loss always means out', 'Nej, ét nederlag betyder altid, at man er ude', 'No, una derrota siempre lo elimina')]])
      ] },
      { id: 'try', rail: R.try, title: L('Follow the second chance', 'Følg den ekstra chance', 'Sigue la segunda oportunidad'), blocks: [
        P(L('<p>These are the real Western Play-In teams from 2025. Your results are invented. Tap a winner in each game. Watch where the losing team goes.</p>',
          '<p>Det her er de rigtige Play-In-hold fra vest i 2025. Dine resultater er opdigtede. Tryk på en vinder i hver kamp. Se, hvor taberen går hen.</p>',
          '<p>Estos son los equipos reales del Play-In del Oeste de 2025. Tus resultados son inventados. Elige un ganador en cada partido. Mira adónde va el equipo que pierde.</p>')),
        LAB('entry', 'playinLab', L('Finish all three Play-In games.', 'Spil alle tre Play-In-kampe.', 'Termina los tres partidos del Play-In.')),
        SEEN('p1', 'yes'),
        NOTE(L('Two different paths', 'To forskellige veje', 'Dos caminos distintos'), L('Number 7 plays number 8. The winner takes playoff place 7. The loser gets one more game. Number 9 plays number 10. That loser is out. The two remaining teams play for playoff place 8.',
          'Nummer 7 møder nummer 8. Vinderen får plads 7 i slutspillet. Taberen får en kamp mere. Nummer 9 møder nummer 10. Her er taberen ude. De to hold, der er tilbage, spiller om plads 8 i slutspillet.',
          'El 7 juega contra el 8. El ganador obtiene la plaza 7 de los playoffs. El perdedor tiene otro partido. El 9 juega contra el 10. Ese perdedor queda eliminado. Los dos equipos restantes juegan por la plaza 8.')),
        ASK({ id: 'places', q: L('Four teams entered. How many reach the playoffs?', 'Fire hold var med. Hvor mange kommer i slutspillet?', 'Han entrado cuatro equipos. ¿Cuántos pasan a los playoffs?'), ans: 2,
          hints: [L('One takes place 7. Another takes place 8.', 'Ét får plads 7. Et andet får plads 8.', 'Uno obtiene la plaza 7. Otro obtiene la plaza 8.')] })
      ] },
      { id: 'solve', rail: R.solve, title: L('Trace the paths', 'Følg vejene', 'Sigue los caminos'), blocks: [
        ASK({ id: 'games', q: L('How many Play-In games happen in one conference?', 'Hvor mange Play-In-kampe er der i én konference?', '¿Cuántos partidos del Play-In hay en una conferencia?'), ans: 3,
          hints: [L('Two opening games. Then one last-chance game.', 'To kampe først. Så én kamp om den sidste plads.', 'Dos partidos iniciales. Después, uno por la última plaza.')],
          right: '2 + 1 = 3.' }),
        ASK({ id: 'ninth', kind: 'choice', q: L('Can the ninth-place team lose a Play-In game and still qualify?', 'Kan holdet på niendepladsen tabe en Play-In-kamp og stadig komme med?', '¿Puede el noveno perder un partido del Play-In y aun así clasificarse?'), ans: 'no', opts: [
          ['yes', L('Yes', 'Ja', 'Sí'), L('Follow number 9. It must win its first game, then win again.', 'Følg nummer 9. Det skal vinde den første kamp og så vinde igen.', 'Sigue al número 9. Debe ganar su primer partido y después volver a ganar.')],
          ['no', L('No', 'Nej', 'No')]],
          right: L('Numbers 9 and 10 need two wins without a loss. Numbers 7 and 8 need one win and have up to two chances.', 'Nummer 9 og 10 skal vinde to kampe uden at tabe. Nummer 7 og 8 skal vinde én og har op til to chancer.', 'Los puestos 9 y 10 necesitan dos victorias sin perder. Los puestos 7 y 8 necesitan una victoria y tienen hasta dos oportunidades.') }),
        NOTE(L('Why finish higher?', 'Hvorfor slutte højere?', '¿Por qué quedar más arriba?'), L('A higher finish earns an easier path. It does not promise a win. Try making number 7 lose twice in the lab.',
          'En højere placering giver en lettere vej. Den lover ikke en sejr. Prøv at lade nummer 7 tabe to gange i forsøget.',
          'Quedar más arriba da un camino más fácil. No garantiza una victoria. Prueba a hacer que el número 7 pierda dos veces.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Explain the advantage', 'Forklar fordelen', 'Explica la ventaja'), blocks: [
        WRITE({ id: 'explain', q: L('Why is seventh place better than ninth in the Play-In?', 'Hvorfor er syvendepladsen bedre end niendepladsen i Play-In?', '¿Por qué es mejor quedar séptimo que noveno en el Play-In?'),
          starters: L(['The seventh-place team can…', 'The ninth-place team must…'], ['Holdet på syvendepladsen kan …', 'Holdet på niendepladsen skal …'], ['El séptimo puede…', 'El noveno tiene que…']),
          words: L(['chance', 'win', 'lose|loss'], ['chance', 'vind|sejr', 'tab|nederlag'], ['oportunidad', 'gan|victoria', 'perd|derrota']) })
      ] }
    ],
    idea: { t: L('Follow every possible path', 'Følg alle mulige veje', 'Sigue todos los caminos posibles'),
      d: L('One result does not tell the whole story. Trace what happens after a win and after a loss. A diagram helps you spot the extra chance.',
        'Ét resultat fortæller ikke det hele. Følg, hvad der sker efter en sejr og efter et nederlag. En tegning hjælper dig med at finde den ekstra chance.',
        'Un resultado no cuenta toda la historia. Sigue lo que pasa al ganar y al perder. Un dibujo te ayuda a encontrar la oportunidad extra.') },
    away: { t: L('Make a paper Play-In', 'Lav Play-In på papir', 'Haz un Play-In de papel'),
      d: L('Write the four team names on paper slips. Move them through a Play-In on the floor. Flip a coin for each result. Explain why one losing team gets another game.',
        'Skriv de fire holdnavne på papirlapper. Flyt dem gennem Play-In på gulvet. Slå plat eller krone om hvert resultat. Forklar, hvorfor én taber får en kamp mere.',
        'Escribe los cuatro equipos en papelitos. Muévelos por un Play-In en el suelo. Lanza una moneda para cada resultado. Explica por qué un equipo que pierde tiene otro partido.') },
    table: L('Should a strong season earn a second chance? What would change if every loss meant elimination?',
      'Bør en god sæson give en ekstra chance? Hvad ville ændre sig, hvis hvert nederlag betød, at man var ude?',
      '¿Debe una buena temporada dar una segunda oportunidad? ¿Qué cambiaría si cada derrota eliminara a un equipo?'),
    stretch: { t: L('Both conferences', 'Begge konferencer', 'Las dos conferencias'), blocks: [
      ASK({ id: 'both', q: L('The East uses the same format as the West. How many Play-In games are there in all?', 'Øst bruger samme format som vest. Hvor mange Play-In-kampe er der i alt?', 'El Este usa el mismo formato que el Oeste. ¿Cuántos partidos del Play-In hay en total?'), ans: 6, hints: ['3 + 3'] }),
      ASK({ id: 'allplaces', q: L('Six teams qualify directly in each conference. The Play-In adds two per conference. How many teams start the playoffs?', 'Seks hold i hver konference går direkte videre. Play-In giver to mere i hver. Hvor mange hold begynder i slutspillet?', 'Seis equipos de cada conferencia pasan directamente. El Play-In añade dos por conferencia. ¿Cuántos equipos empiezan los playoffs?'), ans: 16,
        hints: [L('8 in the East and 8 in the West.', '8 i øst og 8 i vest.', '8 en el Este y 8 en el Oeste.')] })
    ] },
    key: L('One conference has four Play-In teams, three games and two playoff places. Number 7 or 8 can lose its first game and win the next. Number 9 or 10 must win twice. Both conferences together play six games. The playoffs begin with 16 teams. The lab uses the actual 2025 Western entrants but invented results.',
      'Én konference har fire Play-In-hold, tre kampe og to slutspilspladser. Nummer 7 eller 8 kan tabe først og vinde bagefter. Nummer 9 eller 10 skal vinde to gange. Begge konferencer spiller tilsammen seks kampe. Slutspillet begynder med 16 hold. Forsøget bruger de rigtige vestlige hold fra 2025, men opdigtede resultater.',
      'Una conferencia tiene cuatro equipos en el Play-In, tres partidos y dos plazas. El 7 o el 8 puede perder primero y ganar después. El 9 o el 10 debe ganar dos veces. Las dos conferencias juegan seis partidos en total. Los playoffs empiezan con 16 equipos. El experimento usa los participantes reales del Oeste de 2025, pero resultados inventados.')
  };
});
