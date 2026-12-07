/* Secret 2: how ants find the shortest way. */
DEFS.push(() => {
  const R = RAIL();
  const path = n => L('Path ' + n, 'Vej ' + n, 'Camino ' + n);
  return {
    id: 'ants', word: ['ant', 'myre', 'hormiga'],
    short: L('Ants', 'Myrer', 'Hormigas'), season: L('Summer', 'Sommer', 'Verano'),
    title: L('How do ants find the shortest way?', 'Hvordan finder myrer den korteste vej?', '¿Cómo encuentran las hormigas el camino más corto?'),
    skills: L(['Maths', 'Science', 'Computing'], ['Matematik', 'Natur/teknologi', 'Kodning'], ['Matemáticas', 'Ciencias', 'Informática']),
    steps: [
      { id: 'look', rail: R.look, title: L('No map, no boss', 'Intet kort, ingen chef', 'Sin mapa y sin jefe'), blocks: [
        P(L('<p>An ant is tiny. She cannot see the whole garden. Nobody tells her where to go.</p>',
          '<p>En myre er bitte lille. Hun kan ikke se hele haven. Ingen fortæller hende, hvor hun skal gå hen.</p>',
          '<p>Una hormiga es muy pequeña. No puede ver todo el jardín. Nadie le dice adónde ir.</p>')),
        PRED('p1', L('Two paths lead to a piece of apple. One is short and one is long. After a while, which path do most ants use?', 'To veje fører hen til et stykke æble. Den ene er kort, og den anden er lang. Hvilken vej bruger de fleste myrer efter et stykke tid?', 'Dos caminos llevan a un trozo de manzana. Uno es corto y el otro es largo. Después de un rato, ¿qué camino usan casi todas las hormigas?'), [
          ['short', L('The short path', 'Den korte vej', 'El camino corto')],
          ['long', L('The long path', 'Den lange vej', 'El camino largo')],
          ['both', L('Half and half', 'Halvdelen på hver vej', 'Mitad y mitad')]])
      ] },
      { id: 'try', rail: R.try, title: L('Follow the smell', 'Følg duften', 'Sigue el olor'), blocks: [
        P(L('<p>As they walk, these ants leave a smell on the ground. Other ants like to follow the strongest smell. Send out the ants and watch.</p>',
          '<p>Når de her myrer går, lægger de et duftspor på jorden. Andre myrer følger helst den stærkeste duft. Send myrerne ud, og se, hvad der sker.</p>',
          '<p>Al caminar, estas hormigas dejan un olor en el suelo. A las demás les gusta seguir el olor más fuerte. Envía a las hormigas y observa.</p>')),
        LAB('trails', 'antTrails', L('Send out the ants five times.', 'Send myrerne ud fem gange.', 'Envía a las hormigas cinco veces.')),
        SEEN('p1', 'short'),
        ASK({ id: 'why', kind: 'choice', q: L('Why does the short path get the strongest smell?', 'Hvorfor får den korte vej den stærkeste duft?', '¿Por qué el camino corto tiene al final el olor más fuerte?'), ans: 'faster', opts: [
          ['queen', L('The queen tells the ants to use it.', 'Dronningen siger, at de skal bruge den.', 'La reina les dice que lo usen.'), L('No ant gives orders. Think about who gets back to the nest first.', 'Ingen myre giver ordrer. Tænk på, hvem der kommer først hjem til boet.', 'Ninguna hormiga da órdenes. Piensa en quién vuelve antes al hormiguero.')],
          ['faster', L('Ants on it are back sooner, so they walk it more often.', 'Myrerne på den er hurtigere tilbage, så de går den flere gange.', 'Las hormigas que van por él vuelven antes, así que lo recorren más veces.')],
          ['see', L('Ants can see that it is shorter.', 'Myrerne kan se, at den er kortere.', 'Las hormigas ven que es más corto.'), L('An ant is too small to see both paths. Think about the smell.', 'En myre er for lille til at se begge veje. Tænk på duften.', 'Una hormiga es demasiado pequeña para ver los dos caminos. Piensa en el olor.')]],
          right: L('More trips, more smell. More smell, more ants. The short path wins all by itself.', 'Flere ture giver mere duft. Mere duft giver flere myrer. Den korte vej vinder helt af sig selv.', 'Más viajes, más olor. Más olor, más hormigas. El camino corto gana él solo.') })
      ] },
      { id: 'solve', rail: R.solve, title: L('Be the ant', 'Nu er du myren', 'Ahora la hormiga eres tú'), blocks: [
        P(L('<p>Here is a bigger garden. The numbers show how many steps each piece of path takes. Add up each path.</p>',
          '<p>Her er en større have. Tallene viser, hvor mange skridt hvert stykke vej er. Læg tallene sammen for hver vej.</p>',
          '<p>Este jardín es más grande. Los números dicen cuántos pasos tiene cada tramo. Suma los pasos de cada camino.</p>')),
        FIGB('antMap'),
        ASK({ id: 'sums', kind: 'fields', q: L('How many steps is each path, from the nest to the apple?', 'Hvor mange skridt er der på hver vej fra boet til æblet?', '¿Cuántos pasos tiene cada camino, del hormiguero a la manzana?'), fields: [['a', path(1), 9], ['b', path(2), 8], ['c', path(3), 10]] }),
        ASK({ id: 'best', kind: 'choice', q: L('Which path is the shortest?', 'Hvilken vej er den korteste?', '¿Qué camino es el más corto?'), ans: 'p2', opts: [
          ['p1', path(1), L('Path 1 is 9 steps. One path is shorter.', 'Vej 1 er 9 skridt. Én vej er kortere.', 'El camino 1 tiene 9 pasos. Hay uno más corto.')],
          ['p2', path(2)],
          ['p3', path(3), L('Path 3 is 10 steps. That is the longest.', 'Vej 3 er 10 skridt. Det er den længste.', 'El camino 3 tiene 10 pasos. Es el más largo.')]],
          right: L('Path 2 has the most pieces, but it is the shortest: only 8 steps.', 'Vej 2 har flest stykker, men den er den korteste: kun 8 skridt.', 'El camino 2 tiene más tramos, pero es el más corto: solo 8 pasos.') }),
        ASK({ id: 'stone', kind: 'choice', q: L('A stone falls on Path 2. What do the ants do?', 'En sten falder ned på vej 2. Hvad gør myrerne?', 'Cae una piedra en el camino 2. ¿Qué hacen las hormigas?'), ans: 'new', opts: [
          ['stop', L('They give up.', 'De giver op.', 'Se rinden.'), L('Ants do not give up so fast. A few always try other paths.', 'Myrer giver ikke op så hurtigt. Nogle få prøver altid andre veje.', 'Las hormigas no se rinden tan pronto. Siempre hay algunas que prueban otros caminos.')],
          ['new', L('A few try other paths. Soon Path 1 has the strongest smell.', 'Nogle få prøver andre veje. Snart har vej 1 den stærkeste duft.', 'Unas pocas prueban otros caminos. Pronto el camino 1 tiene el olor más fuerte.')],
          ['dig', L('They dig a tunnel through the stone.', 'De graver en tunnel gennem stenen.', 'Cavan un túnel a través de la piedra.'), L('Stone is much too hard for an ant.', 'Sten er alt for hård for en myre.', 'La piedra es demasiado dura para una hormiga.')]],
          right: L('Path 1 is the next shortest: 9 steps. The smell trick finds it.', 'Vej 1 er den næstkorteste: 9 skridt. Tricket med duften finder den.', 'El camino 1 es el segundo más corto: 9 pasos. El truco del olor lo encuentra.') }),
        NOTE(L('People copy the ants', 'Mennesker gør som myrerne', 'Las personas copian a las hormigas'), L('Some computer programs use the ants’ trick. They plan the routes for delivery vans.', 'Nogle computerprogrammer bruger myrernes trick. De finder de korteste ruter til varebiler.', 'Algunos programas informáticos usan el truco de las hormigas. Buscan la mejor ruta para repartir paquetes.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Tell how ants find the shortest way without a map.', 'Fortæl, hvordan myrer finder den korteste vej uden et kort.', 'Explica cómo encuentran las hormigas el camino más corto sin mapa.'),
          starters: L(['The ants leave…', 'On the short path…'], ['Myrerne lægger …', 'På den korte vej …'], ['Las hormigas dejan…', 'En el camino corto…']),
          words: L(['smell', 'short', 'follow'], ['duft', 'korteste|korte|kort', 'følger|følge'], ['olor', 'corto', 'siguen|sigue|seguir|siguiendo']) })
      ] }
    ],
    idea: { t: L('Small rules, big result', 'Små regler, stort resultat', 'Reglas pequeñas, gran resultado'),
      d: L('No ant knows the way. Each one follows one simple rule: follow the strongest smell. Together they solve the puzzle.', 'Ingen myre kender vejen. Hver myre følger én enkel regel: Følg den stærkeste duft. Sammen løser de gåden.', 'Ninguna hormiga conoce el camino. Cada una sigue una regla sencilla: seguir el olor más fuerte. Juntas resuelven el problema.') },
    away: { t: L('Ant watch', 'Hold øje med myrerne', 'Observa a las hormigas'),
      d: L('Find some ants outside. Put a crumb near them. Watch for ten minutes. Do they make a line? (In winter the ants stay in the nest. Try in spring.)', 'Find nogle myrer udenfor. Læg en krumme i nærheden. Kig i ti minutter. Går de på række? (Om vinteren bliver myrerne i boet. Prøv til foråret.)', 'Busca hormigas al aire libre. Pon un pedacito de pan cerca. Observa diez minutos. ¿Forman una fila? (En invierno las hormigas se quedan en el hormiguero. Prueba en primavera.)') },
    table: L('When is it smart to follow the others? When is it better to try a new way?', 'Hvornår er det klogt at følge de andre? Hvornår er det bedre at prøve en ny vej?', '¿Cuándo es buena idea seguir a los demás? ¿Cuándo es mejor probar un camino nuevo?'),
    stretch: { t: L('A web of paths', 'Et net af veje', 'Una red de caminos'), blocks: [
      FIGB('antWeb'),
      ASK({ id: 'xweb', q: L('In this garden the paths cross. How many steps is the shortest way from the nest to the apple?', 'I denne have krydser vejene hinanden. Hvor mange skridt er den korteste vej fra boet til æblet?', 'En este jardín los caminos se cruzan. ¿Cuántos pasos tiene el camino más corto del hormiguero a la manzana?'), ans: 6,
        hints: [L('There are three ways. One of them goes through both P and Q.', 'Der er tre veje. En af dem går gennem både P og Q.', 'Hay tres caminos. Uno de ellos pasa por P y por Q.'),
          L('Nest to P is 2. P to Q is 1. Q to the apple is 3.', 'Fra boet til P er der 2. Fra P til Q er der 1. Fra Q til æblet er der 3.', 'Del hormiguero a P hay 2. De P a Q hay 1. De Q a la manzana hay 3.')],
        right: L('2 + 1 + 3 = 6. The shortest way has three pieces!', '2 + 1 + 3 = 6. Den korteste vej har tre stykker!', '2 + 1 + 3 = 6. ¡El camino más corto tiene tres tramos!') })
    ] },
    key: L('Most ants end up on the short path. In the lab the rounds go 5 and 5, 7 and 3, 8 and 2, 8 and 2, 9 and 1. The reason: ants on the short path are back sooner, so that path gets more smell, and more smell draws more ants. The three paths are 9, 8 and 10 steps, so Path 2 is the shortest. If it is blocked, Path 1 takes over. Extra: nest, P, Q, apple is 2 + 1 + 3 = 6 steps.',
      'De fleste myrer ender på den korte vej. I forsøget går runderne 5 og 5, 7 og 3, 8 og 2, 8 og 2, 9 og 1. Grunden: Myrerne på den korte vej er hurtigere tilbage, så den vej får mere duft, og mere duft lokker flere myrer til. De tre veje er 9, 8 og 10 skridt, så vej 2 er den korteste. Hvis den bliver spærret, tager vej 1 over. Ekstra: Bo, P, Q, æble er 2 + 1 + 3 = 6 skridt.',
      'Casi todas las hormigas acaban en el camino corto. En el experimento las rondas son 5 y 5, 7 y 3, 8 y 2, 8 y 2, 9 y 1. La razón: las hormigas del camino corto vuelven antes, así que ese camino recibe más olor, y más olor atrae a más hormigas. Los tres caminos tienen 9, 8 y 10 pasos, así que el camino 2 es el más corto. Si se bloquea, el camino 1 ocupa su lugar. Extra: hormiguero, P, Q, manzana son 2 + 1 + 3 = 6 pasos.')
  };
});
