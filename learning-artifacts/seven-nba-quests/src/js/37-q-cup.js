/* Play 7: real 2024 NBA Cup groups, pairing counts, and the separate Cup title. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'cup', word: ['pair', 'par', 'pareja'],
    short: L('NBA Cup', 'NBA Cup', 'NBA Cup'), where: L('Groups and knockouts', 'Grupper og knockout', 'Grupos y eliminatorias'),
    title: L('Five teams. How many games?', 'Fem hold. Hvor mange kampe?', 'Cinco equipos. ¿Cuántos partidos?'),
    skills: L(['Maths', 'Logic'], ['Matematik', 'Logik'], ['Matemáticas', 'Lógica']),
    steps: [
      { id: 'look', rail: R.look, title: L('Another trophy to chase', 'Endnu en pokal at gå efter', 'Otra copa por ganar'), blocks: [
        P(L('<p>The NBA Cup is a separate tournament during the season. It starts with six groups of five teams. Each team plays the other four teams in its group once.</p><p>This is West Group C from the 2024 Cup.</p>',
          '<p>NBA Cup er en særskilt turnering i løbet af sæsonen. Den begynder med seks grupper på fem hold. Hvert hold møder de andre fire i sin gruppe én gang.</p><p>Det her er vestlig gruppe C fra turneringen i 2024.</p>',
          '<p>La NBA Cup es un torneo aparte durante la temporada. Empieza con seis grupos de cinco equipos. Cada equipo juega una vez contra los otros cuatro de su grupo.</p><p>Este es el grupo C del Oeste de la copa de 2024.</p>')),
        PRED('p1', L('How many games are there in one five-team group?', 'Hvor mange kampe er der i én gruppe med fem hold?', '¿Cuántos partidos hay en un grupo de cinco equipos?'), [
          ['five', '5'], ['ten', '10'], ['twenty', '20']])
      ] },
      { id: 'try', rail: R.try, title: L('Find every pair', 'Find alle par', 'Encuentra todas las parejas'), blocks: [
        P(L('<p>Pick two teams to make a game. Find every pair. Warriors against Nuggets is the same game as Nuggets against Warriors.</p>',
          '<p>Vælg to hold til en kamp. Find alle par. Warriors mod Nuggets er samme kamp som Nuggets mod Warriors.</p>',
          '<p>Elige dos equipos para un partido. Encuentra todas las parejas. Warriors contra Nuggets es el mismo partido que Nuggets contra Warriors.</p>')),
        LAB('group', 'groupLab', L('Find all ten different pairs.', 'Find alle ti forskellige par.', 'Encuentra las diez parejas distintas.')),
        SEEN('p1', 'ten'),
        ASK({ id: 'perteam', q: L('How many group games do the Golden State Warriors play?', 'Hvor mange gruppekampe spiller Golden State Warriors?', '¿Cuántos partidos de grupo juegan los Golden State Warriors?'), ans: 4,
          hints: [L('It plays every other team, but never itself.', 'Holdet møder alle de andre, men aldrig sig selv.', 'Juega contra todos los demás equipos, pero nunca contra sí mismo.')] })
      ] },
      { id: 'solve', rail: R.solve, title: L('Count a game only once', 'Tæl hver kamp én gang', 'Cuenta cada partido una sola vez'), blocks: [
        P(L('<p>Five teams each play four games. That gives 20 team appearances. But every game uses two teams. Share 20 into pairs: 10 games.</p>',
          '<p>Fem hold spiller fire kampe hver. Det giver 20 holdoptrædener. Men hver kamp bruger to hold. Del de 20 i par: 10 kampe.</p>',
          '<p>Cinco equipos juegan cuatro partidos cada uno. Son 20 participaciones de equipos. Pero cada partido usa dos equipos. Agrupa las 20 participaciones por parejas: 10 partidos.</p>')),
        ASK({ id: 'unique', q: L('There are 20 team appearances. How many different group games?', 'Der er 20 holdoptrædener. Hvor mange forskellige gruppekampe?', 'Hay 20 participaciones de equipos. ¿Cuántos partidos de grupo distintos son?'), ans: 10,
          hints: [L('20 ÷ 2', '20 : 2', '20 ÷ 2')] }),
        NOTE(L('Who goes through?', 'Hvem går videre?', '¿Quién pasa?'), L('The six group winners advance. Two more teams earn wildcard places: the best remaining team in each conference. Those eight teams enter single-game knockouts.',
          'De seks gruppevindere går videre. To ekstra hold får wildcardpladser: det bedste af de øvrige hold i hver konference. De otte hold spiller knockoutkampe, hvor én sejr sender dem videre.',
          'Pasan los seis ganadores de grupo. Hay dos plazas adicionales: una para el mejor equipo restante de cada conferencia. Esos ocho equipos juegan eliminatorias a un solo partido.')),
        ASK({ id: 'advance', q: L('Six group winners and two wildcards. How many teams advance?', 'Seks gruppevindere og to wildcards. Hvor mange hold går videre?', 'Seis ganadores de grupo y dos plazas extra. ¿Cuántos equipos pasan?'), ans: 8, hints: ['6 + 2'] }),
        P(L('<p>The knockout rounds are quarterfinal, semifinal and final. Lose one of these games and you are out of the Cup.</p>',
          '<p>Knockoutrunderne er kvartfinale, semifinale og finale. Taber man en af de kampe, er man ude af NBA Cup.</p>',
          '<p>Las eliminatorias son cuartos de final, semifinal y final. Perder uno de estos partidos te elimina de la copa.</p>')),
        ASK({ id: 'knockoutwins', q: L('After the groups, how many knockout wins does the Cup champion need?', 'Efter grupperne: Hvor mange knockoutsejre skal vinderen have?', 'Después de los grupos, ¿cuántas victorias de eliminación directa necesita el campeón de copa?'), ans: 3,
          hints: [L('One quarterfinal. One semifinal. One final.', 'Én kvartfinale. Én semifinale. Én finale.', 'Un cuarto de final. Una semifinal. Una final.')] }),
        NOTE(L('Cup title or NBA title?', 'Cup-titel eller NBA-titel?', '¿Título de copa o de la NBA?'), L('They are different prizes. The NBA Cup uses groups, then single-game knockouts. The NBA playoffs use best-of-seven series to decide the NBA champion.',
          'Det er to forskellige titler. NBA Cup har grupper og derefter enkelte knockoutkampe. NBA-slutspillet bruger serier bedst af syv til at finde NBA-mesteren.',
          'Son premios distintos. La NBA Cup usa grupos y después eliminatorias a un partido. Los playoffs usan series al mejor de siete para decidir al campeón de la NBA.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Explain the double count', 'Forklar, hvorfor vi talte dobbelt', 'Explica la cuenta doble'), blocks: [
        WRITE({ id: 'explain', q: L('Why do five teams playing four games each make only ten games?', 'Hvorfor giver fem hold med fire kampe hver kun ti kampe?', '¿Por qué cinco equipos con cuatro partidos cada uno hacen solo diez partidos?'),
          starters: L(['Every game has…', 'When we count each team…'], ['Hver kamp har …', 'Når vi tæller hvert hold …'], ['Cada partido tiene…', 'Cuando contamos cada equipo…']),
          words: L(['two', 'team', 'count|twice'], ['to', 'hold', 'tæl|dobbelt'], ['dos', 'equipo', 'cont|doble|veces']) })
      ] }
    ],
    idea: { t: L('Check for double counting', 'Tjek, om du tæller dobbelt', 'Comprueba si has contado dos veces'),
      d: L('A game belongs to both teams. Counting each team’s games counts every game twice. Before trusting a total, ask whether the same thing appears more than once.',
        'En kamp tilhører begge hold. Tæller vi hvert holds kampe, tæller vi hver kamp to gange. Før du stoler på en sum, så spørg, om det samme er talt flere gange.',
        'Un partido pertenece a los dos equipos. Contar los partidos de cada equipo cuenta cada partido dos veces. Antes de confiar en un total, pregunta si algo aparece más de una vez.') },
    away: { t: L('A circle of passes', 'En rundkreds af afleveringer', 'Un círculo de pases'),
      d: L('Set out five toys as teams. Pass a soft ball between every pair once. Keep a list so no pair repeats. Predict how many passes you need, then check.',
        'Stil fem stykker legetøj op som hold. Tril en blød bold mellem hvert par én gang. Skriv parrene ned, så ingen gentages. Gæt antallet af afleveringer, og tjek.',
        'Coloca cinco juguetes como equipos. Pasa un balón blando entre cada pareja una vez. Anota las parejas para no repetir ninguna. Predice cuántos pases necesitas y compruébalo.') },
    table: L('When two friends shake hands, is that one handshake or two? Where else might we accidentally count something twice?',
      'Når to venner giver hånd, er det så ét håndtryk eller to? Hvor kan vi ellers komme til at tælle noget to gange?',
      'Cuando dos amigos se dan la mano, ¿es un apretón o dos? ¿Dónde más podríamos contar algo dos veces sin querer?'),
    stretch: { t: L('The whole Cup', 'Hele NBA Cup', 'Toda la copa'), blocks: [
      ASK({ id: 'allgroups', q: L('Six groups have ten games each. How many group games are there?', 'Seks grupper har ti kampe hver. Hvor mange gruppekampe er der?', 'Seis grupos tienen diez partidos cada uno. ¿Cuántos partidos de grupo hay?'), ans: 60, hints: [L('6 × 10', '6 · 10', '6 × 10')] }),
      ASK({ id: 'wholecup', q: L('Add four quarterfinals, two semifinals and one final. How many Cup games in all?', 'Læg fire kvartfinaler, to semifinaler og én finale til. Hvor mange Cup-kampe er der i alt?', 'Suma cuatro cuartos de final, dos semifinales y una final. ¿Cuántos partidos de copa hay en total?'), ans: 67, hints: ['60 + 4 + 2 + 1'] }),
      NOTE(L('Games can count twice in different contests', 'Kampe kan tælle i to turneringer', 'Un partido puede contar para dos competiciones'), L('Every NBA Cup game except the final also counts in the regular-season standings. The final does not. So teams do not add 67 games to their regular schedule.',
        'Alle NBA Cup-kampe undtagen finalen tæller også i grundspillet. Finalen gør ikke. Holdene lægger derfor ikke 67 kampe oven i deres normale program.',
        'Todos los partidos de la NBA Cup salvo la final también cuentan para la clasificación de la temporada regular. La final no cuenta. Por eso los equipos no añaden 67 partidos a su calendario habitual.'))
    ] },
    key: L('A five-team group has ten distinct games, four per team. Five times four counts each game twice, so divide 20 by two. Six group winners plus two wildcards make eight knockout teams. A knockout champion wins three games. The full Cup has 60 group games and seven knockout games: 67. All except the final also count in regular-season standings. The Cup and NBA championship are separate titles.',
      'En gruppe med fem hold har ti forskellige kampe, fire pr. hold. Fem gange fire tæller hver kamp to gange, så del 20 med to. Seks gruppevindere og to wildcards giver otte knockouthold. Vinderen vinder tre knockoutkampe. Hele NBA Cup har 60 gruppekampe og syv knockoutkampe: 67. Alle undtagen finalen tæller også i grundspillet. Cup-titlen og NBA-mesterskabet er forskellige titler.',
      'Un grupo de cinco equipos tiene diez partidos distintos, cuatro por equipo. Cinco por cuatro cuenta cada partido dos veces: divide 20 entre dos. Seis ganadores de grupo y dos plazas extra dan ocho equipos en eliminatorias. El campeón gana tres eliminatorias. Toda la copa tiene 60 partidos de grupo y siete de eliminación directa: 67. Todos salvo la final también cuentan en la temporada regular. La copa y el campeonato de la NBA son títulos distintos.')
  };
});
