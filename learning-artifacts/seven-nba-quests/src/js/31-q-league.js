/* Quest 1: the NBA's 2024–25 teams, conferences and divisions. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'league', word: ['team', 'hold', 'equipo'],
    short: L('League', 'Ligaen', 'La liga'), where: L('The team directory', 'Holdoversigten', 'Los equipos'),
    title: L('How do 30 teams fit into one league?', 'Hvordan er 30 hold fordelt i én liga?', '¿Cómo se organizan 30 equipos en una liga?'),
    skills: L(['Maths', 'Geography'], ['Matematik', 'Geografi'], ['Matemáticas', 'Geografía']),
    steps: [
      { id: 'look', rail: R.look, title: L('Meet the NBA', 'Mød NBA', 'Conoce la NBA'), blocks: [
        P(L('<p>Let’s explore the NBA in the 2024–25 season. Its 30 teams belong to two conferences: East and West. Each conference has three smaller groups called divisions.</p>',
          '<p>Vi undersøger NBA i sæsonen 2024–25. De 30 hold tilhører to konferencer: Øst og Vest. Hver konference har tre mindre grupper, som hedder divisioner.</p>',
          '<p>Vamos a explorar la NBA de la temporada 2024–25. Sus 30 equipos pertenecen a dos conferencias: Este y Oeste. Cada conferencia tiene tres grupos más pequeños llamados divisiones.</p>')),
        PRED('p1', L('The two conferences have equal numbers of teams. How many in each?', 'De to konferencer har lige mange hold. Hvor mange er der i hver?', 'Las dos conferencias tienen el mismo número de equipos. ¿Cuántos hay en cada una?'), [
          ['ten', '10'], ['fifteen', '15'], ['twenty', '20'], ['thirty', '30']])
      ] },
      { id: 'try', rail: R.try, title: L('Find your teams', 'Find dine hold', 'Encuentra tus equipos'), blocks: [
        P(L('<p>Open each division. Find the Boston Celtics and Golden State Warriors. Are they in the same conference?</p>',
          '<p>Åbn hver division. Find Boston Celtics og Golden State Warriors. Er de i samme konference?</p>',
          '<p>Abre cada división. Busca a Boston Celtics y Golden State Warriors. ¿Están en la misma conferencia?</p>')),
        LAB('teams', 'teamLab', L('Open all six divisions.', 'Åbn alle seks divisioner.', 'Abre las seis divisiones.')),
        SEEN('p1', 'fifteen'),
        ASK({ id: 'conference', q: L('One conference has 3 divisions, each with 5 teams. How many teams?', 'Én konference har 3 divisioner med 5 hold i hver. Hvor mange hold?', 'Una conferencia tiene 3 divisiones de 5 equipos. ¿Cuántos equipos son?'), ans: 15,
          hints: [L('Count five teams three times.', 'Tæl fem hold tre gange.', 'Cuenta cinco equipos tres veces.'), '5 + 5 + 5'],
          right: L('15 in the East and 15 in the West.', '15 i Øst og 15 i Vest.', '15 en el Este y 15 en el Oeste.') })
      ] },
      { id: 'solve', rail: R.solve, title: L('Groups make counting easier', 'Grupper gør det lettere at tælle', 'Contar por grupos'), blocks: [
        ASK({ id: 'all', q: L('The whole NBA has 6 divisions of 5 teams. How many teams altogether?', 'Hele NBA har 6 divisioner med 5 hold. Hvor mange hold er der i alt?', 'Toda la NBA tiene 6 divisiones de 5 equipos. ¿Cuántos equipos hay en total?'), ans: 30,
          hints: [L('You can add six fives, or double one conference.', 'Du kan lægge seks femmere sammen eller fordoble én konference.', 'Puedes sumar seis cincos o contar dos veces una conferencia.')],
          right: L('6 × 5 = 30. Also, 15 + 15 = 30. Two methods agree.', '6 · 5 = 30. Også 15 + 15 = 30. To metoder giver samme svar.', '6 × 5 = 30. También 15 + 15 = 30. Los dos métodos coinciden.') }),
        P(L('<p>Each team has 82 regular-season games. After that come the games to decide the champion. NBA games cannot finish tied.</p>',
          '<p>Hvert hold har 82 kampe i grundspillet. Derefter kommer kampene om mesterskabet. NBA-kampe kan ikke slutte uafgjort.</p>',
          '<p>Cada equipo tiene 82 partidos de temporada regular. Después vienen los partidos para decidir el campeón. Los partidos de la NBA no pueden terminar empatados.</p>')),
        ASK({ id: 'losses', q: L('Imagine a team wins 50 of its 82 regular-season games. How many does it lose?', 'Forestil dig et hold, der vinder 50 af sine 82 kampe i grundspillet. Hvor mange taber det?', 'Imagina que un equipo gana 50 de sus 82 partidos de temporada regular. ¿Cuántos pierde?'), ans: 32,
          hints: [L('Wins and losses must add up to 82.', 'Sejre og nederlag skal tilsammen give 82.', 'Las victorias y las derrotas deben sumar 82.'), '50 + ? = 82'],
          right: L('50 + 32 = 82. The 50 wins are an invented example.', '50 + 32 = 82. De 50 sejre er et opdigtet eksempel.', '50 + 32 = 82. Las 50 victorias son un ejemplo inventado.') })
      ] },
      { id: 'tell', rail: R.tell, title: L('Explain the league', 'Forklar ligaen', 'Explica la liga'), blocks: [
        WRITE({ id: 'explain', q: L('Explain how the conferences and divisions help you count all 30 teams.', 'Forklar, hvordan konferencer og divisioner hjælper dig med at tælle alle 30 hold.', 'Explica cómo las conferencias y las divisiones te ayudan a contar los 30 equipos.'),
          starters: L(['Each division has…', 'I can count the teams by…'], ['Hver division har …', 'Jeg kan tælle holdene ved at …'], ['Cada división tiene…', 'Puedo contar los equipos…']),
          words: L(['group|division', 'five|5', 'thirty|30'], ['gruppe|division', 'fem|5', 'tredive|30'], ['grupo|división|division', 'cinco|5', 'treinta|30']) })
      ] }
    ],
    idea: { t: L('Count in equal groups', 'Tæl i lige store grupper', 'Cuenta en grupos iguales'),
      d: L('A big collection becomes easier to understand in smaller groups. Check your total with a second method: six groups of five, or two groups of fifteen.',
        'En stor samling bliver lettere at forstå i mindre grupper. Tjek dit resultat med en anden metode: seks grupper med fem eller to grupper med femten.',
        'Es más fácil entender una colección grande en grupos pequeños. Comprueba el total de otra manera: seis grupos de cinco o dos grupos de quince.') },
    away: { t: L('Build a league on the floor', 'Byg en liga på gulvet', 'Forma una liga en el suelo'),
      d: L('Gather 30 blocks or counters. Make six groups of five. Move three groups to each side. Point to a division, a conference and the whole league.',
        'Find 30 klodser eller brikker. Lav seks grupper med fem. Flyt tre grupper til hver side. Peg på en division, en konference og hele ligaen.',
        'Reúne 30 bloques o fichas. Forma seis grupos de cinco. Pon tres grupos a cada lado. Señala una división, una conferencia y toda la liga.') },
    table: L('The Toronto Raptors play in Canada. Find Toronto on a map. Which NBA city would you like to locate next?',
      'Toronto Raptors spiller i Canada. Find Toronto på et kort. Hvilken NBA-by vil du finde bagefter?',
      'Toronto Raptors juega en Canadá. Busca Toronto en un mapa. ¿Qué ciudad de la NBA te gustaría encontrar después?'),
    stretch: { t: L('Count every game once', 'Tæl hver kamp én gang', 'Cuenta cada partido una vez'), blocks: [
      P(L('<p>30 teams each play 82 regular-season games. Multiplying gives 2460 team appearances. But every game has TWO teams. We have counted each game twice!</p>',
        '<p>30 hold spiller hver 82 kampe i grundspillet. Det giver 2460 deltagelser. Men hver kamp har TO hold. Vi har talt hver kamp to gange!</p>',
        '<p>30 equipos juegan 82 partidos cada uno. Al multiplicar salen 2460 participaciones de equipos. Pero cada partido tiene DOS equipos. ¡Hemos contado cada partido dos veces!</p>')),
      ASK({ id: 'season', q: L('Half of 2460: how many regular-season games are there?', 'Halvdelen af 2460: Hvor mange kampe er der i grundspillet?', 'La mitad de 2460: ¿cuántos partidos hay en la temporada regular?'), ans: 1230,
        hints: [L('Half of 2400 is 1200. Now halve the remaining 60.', 'Halvdelen af 2400 er 1200. Halver nu de sidste 60.', 'La mitad de 2400 es 1200. Ahora divide por la mitad los 60 restantes.')],
        right: L('1230 games. The NBA Cup final and postseason games are separate from this total.', '1230 kampe. NBA Cup-finalen og kampene efter grundspillet er ikke med i dette tal.', '1230 partidos. La final de la NBA Cup y los partidos de postemporada no se incluyen en este total.') })
    ] },
    key: L('There are 15 teams in each conference: 3 × 5. All six divisions give 30 teams: 6 × 5. A team with 50 wins in an 82-game regular season has 32 losses. Extra: 30 × 82 counts both teams in each game, so 2460 ÷ 2 = 1230 regular-season games. Team alignment is the 2024–25 snapshot; the 50-win record is invented.',
      'Hver konference har 15 hold: 3 · 5. Alle seks divisioner giver 30 hold: 6 · 5. Et hold med 50 sejre i et grundspil på 82 kampe har 32 nederlag. Ekstra: 30 · 82 tæller begge hold i hver kamp, så 2460 : 2 = 1230 kampe i grundspillet. Holdenes placering er fra 2024–25; resultatet med 50 sejre er opdigtet.',
      'Cada conferencia tiene 15 equipos: 3 × 5. Las seis divisiones suman 30 equipos: 6 × 5. Un equipo con 50 victorias en 82 partidos de temporada regular tiene 32 derrotas. Extra: 30 × 82 cuenta los dos equipos de cada partido, así que 2460 ÷ 2 = 1230 partidos de temporada regular. La organización es la de 2024–25; el registro de 50 victorias es inventado.')
  };
});
