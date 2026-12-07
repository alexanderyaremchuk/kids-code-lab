/* Play 1: the bounce. */
DEFS.push(() => {
  const R = RAIL();
  const tbl = L('Look at your table again. Compare each height with the one before it.', 'Kig i din tabel igen. Sammenlign hver højde med den før.', 'Mira otra vez tu tabla. Compara cada altura con la anterior.');
  return {
    id: 'bounce', word: ['bounce', 'hop', 'rebote'],
    short: L('Bounce', 'Hop', 'Rebote'), where: L('The ball', 'Bolden', 'El balón'),
    title: L('Why does a ball never bounce all the way back?', 'Hvorfor hopper en bold aldrig helt op igen?', '¿Por qué un balón nunca rebota hasta arriba del todo?'),
    skills: L(['Science', 'Maths'], ['Natur/teknologi', 'Matematik'], ['Ciencias', 'Matemáticas']),
    steps: [
      { id: 'look', rail: R.look, title: L('Let go and watch', 'Slip, og kig', 'Suelta y mira'), blocks: [
        P(L('<p>Hold a basketball 160 cm above the floor. Open your hands. Do not push. The ball falls, hits the floor and comes back up.</p>',
          '<p>Hold en basketball 160 cm over gulvet. Åbn hænderne. Du må ikke skubbe. Bolden falder, rammer gulvet og hopper op igen.</p>',
          '<p>Sujeta un balón de baloncesto a 160 cm del suelo. Abre las manos. No lo empujes. El balón cae, toca el suelo y vuelve a subir.</p>')),
        PRED('p1', L('How high does it come back?', 'Hvor højt kommer den op igen?', '¿Hasta dónde vuelve a subir?'), [
          ['all', L('All the way up to 160 cm', 'Helt op til 160 cm', 'Hasta arriba, a 160 cm')],
          ['half', L('About half way', 'Cirka halvvejs', 'Más o menos hasta la mitad')],
          ['none', L('It stays on the floor', 'Den bliver liggende på gulvet', 'Se queda en el suelo')]])
      ] },
      { id: 'try', rail: R.try, title: L('Measure the bounce', 'Mål hoppet', 'Mide el rebote'), blocks: [
        P(L('<p>Here is a ball and a measuring pole. Drop the ball from three heights. Each time, read the first bounce on the pole.</p>',
          '<p>Her er en bold og en målestok. Slip bolden fra tre højder. Aflæs hver gang det første hop på målestokken.</p>',
          '<p>Aquí tienes un balón y una vara de medir. Suelta el balón desde tres alturas. Cada vez, lee el primer rebote en la vara.</p>')),
        LAB('drop', 'dropLab', L('Drop the ball from all three heights.', 'Slip bolden fra alle tre højder.', 'Suelta el balón desde las tres alturas.')),
        SEEN('p1', 'half'),
        ASK({ id: 'rule', kind: 'choice', q: L('Look at your table. What happens at every bounce?', 'Kig i din tabel. Hvad sker der ved hvert hop?', 'Mira tu tabla. ¿Qué pasa en cada rebote?'), ans: 'half', opts: [
          ['ten', L('The ball loses 10 cm', 'Bolden mister 10 cm', 'El balón pierde 10 cm'), tbl],
          ['half', L('The height is cut in half', 'Højden bliver halveret', 'La altura se reduce a la mitad')],
          ['same', L('The height stays the same', 'Højden er den samme', 'La altura sigue igual'), tbl]],
          right: L('160, 80, 40, 20. Each bounce is half as high as the one before.', '160, 80, 40, 20. Hvert hop er halvt så højt som det før.', '160, 80, 40, 20. Cada rebote sube la mitad que el anterior.') })
      ] },
      { id: 'solve', rail: R.solve, title: L('The halving rule', 'Halveringsreglen', 'La regla de la mitad'), blocks: [
        ASK({ id: 'b100', q: L('A ball is dropped from 100 cm. How high is the first bounce?', 'En bold slippes fra 100 cm. Hvor højt er det første hop?', 'Se suelta un balón desde 100 cm. ¿Qué altura tiene el primer rebote?'), ans: 50, unit: 'cm',
          hints: [L('Half of 100.', 'Det halve af 100.', 'La mitad de 100.')] }),
        ASK({ id: 'b200', q: L('A ball is dropped from 200 cm. How high is the third bounce?', 'En bold slippes fra 200 cm. Hvor højt er det tredje hop?', 'Se suelta un balón desde 200 cm. ¿Qué altura tiene el tercer rebote?'), ans: 25, unit: 'cm',
          hints: [L('The first bounce is 100 cm. Halve again, and again.', 'Det første hop er 100 cm. Halvér igen. Og igen.', 'El primer rebote es de 100 cm. Calcula la mitad otra vez, y otra vez.')],
          right: '200 → 100 → 50 → 25.',
          wrong: v => (v === 100 || v === 50 ? L('That is an earlier bounce. Keep halving until the third one.', 'Det er et tidligere hop. Bliv ved med at halvere, til du når det tredje.', 'Ese es un rebote anterior. Sigue calculando la mitad hasta el tercero.') : '') }),
        ASK({ id: 'back', q: L('The first bounce was 70 cm high. From what height was the ball dropped?', 'Det første hop var 70 cm højt. Hvilken højde blev bolden sluppet fra?', 'El primer rebote llegó a 70 cm. ¿Desde qué altura se soltó el balón?'), ans: 140, unit: 'cm',
          hints: [L('Go backwards: double 70.', 'Gå baglæns: Find det dobbelte af 70.', 'Hazlo al revés: calcula el doble de 70.')],
          right: L('Backwards, halving turns into doubling.', 'Baglæns bliver en halvering til en fordobling.', 'Al revés, la mitad se convierte en el doble.') }),
        NOTE(L('Where did the height go?', 'Hvor blev højden af?', '¿Adónde se ha ido la altura?'), L('When the ball hits the floor, it is squashed for a moment. That warms the ball a tiny bit and makes the sound you hear. The height that is missing has turned into warmth and sound.',
          'Når bolden rammer gulvet, bliver den trykket sammen et øjeblik. Det varmer bolden en lille smule og laver den lyd, du hører. Den højde, der mangler, er blevet til varme og lyd.',
          'Cuando el balón toca el suelo, se aplasta un instante. Eso calienta un poquito el balón y produce el sonido que oyes. La altura que falta se ha convertido en calor y sonido.')),
        P(L('<p>Now let some air out of the ball. It is soft.</p>', '<p>Luk nu noget luft ud af bolden. Den er blød.</p>', '<p>Ahora sácale un poco de aire al balón. Está blando.</p>')),
        LAB('soft', 'dropLab', L('Drop the soft ball from both heights.', 'Slip den bløde bold fra begge højder.', 'Suelta el balón blando desde las dos alturas.'), { ratio: 4, heights: [160, 80], bounces: 2, soft: true, tag: L('A soft ball', 'En blød bold', 'Un balón blando') }),
        ASK({ id: 'soft120', q: L('Look at the new table. The soft ball is dropped from 120 cm. How high is its first bounce?', 'Kig i den nye tabel. Den bløde bold slippes fra 120 cm. Hvor højt er dens første hop?', 'Mira la tabla nueva. El balón blando se suelta desde 120 cm. ¿Qué altura tiene su primer rebote?'), ans: 30, unit: 'cm',
          hints: [L('160 cm gave 40 cm. 80 cm gave 20 cm. What do you divide by?', '160 cm gav 40 cm. 80 cm gav 20 cm. Hvad skal du dele med?', '160 cm dieron 40 cm. 80 cm dieron 20 cm. ¿Entre cuánto hay que dividir?'), L('120 ÷ 4', '120 : 4', '120 ÷ 4')],
          right: L('A quarter. A soft ball is squashed more, so more of the height is lost.', 'En fjerdedel. En blød bold bliver trykket mere sammen, så der går mere højde tabt.', 'La cuarta parte. Un balón blando se aplasta más, así que se pierde más altura.') }),
        NOTE(L('Good to know', 'Godt at vide', 'Para saber más'), L('A real game ball does a little better than half. The rules say how hard it must be pumped: dropped from 180 cm, it has to come back up to about 105 cm.',
          'En rigtig kampbold klarer det lidt bedre end det halve. Reglerne siger, hvor hårdt den skal være pumpet: Sluppet fra 180 cm skal den hoppe op til cirka 105 cm.',
          'Un balón de partido de verdad sube un poco más de la mitad. Las reglas dicen cuánto hay que inflarlo: si se suelta desde 180 cm, tiene que volver a subir hasta unos 105 cm.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Tell why a ball never bounces all the way back up.', 'Fortæl, hvorfor en bold aldrig hopper helt op igen.', 'Explica por qué un balón nunca rebota hasta arriba del todo.'),
          starters: L(['When the ball hits the floor…', 'The height that is missing…'], ['Når bolden rammer gulvet …', 'Den højde, der mangler …'], ['Cuando el balón toca el suelo…', 'La altura que falta…']),
          words: L(['floor', 'half', 'warm|heat', 'sound'], ['gulv', 'halv', 'varm', 'lyd'], ['suelo|piso', 'mitad', 'calor|calient|calent', 'sonido|ruido|suena']) })
      ] }
    ],
    idea: { t: L('Ask where it went', 'Spørg, hvor det blev af', 'Pregunta adónde se ha ido'),
      d: L('After the bounce, some height was missing. It had not vanished. It had turned into warmth and sound. When something seems to disappear, ask where it went.',
        'Efter hoppet manglede der noget højde. Den var ikke forsvundet. Den var blevet til varme og lyd. Når noget ser ud til at forsvinde, så spørg, hvor det blev af.',
        'Después del rebote faltaba un poco de altura. No había desaparecido. Se había convertido en calor y sonido. Cuando algo parece desaparecer, pregunta adónde se ha ido.') },
    away: { t: L('Your own drop test', 'Din egen hoppetest', 'Tu propia prueba de rebote'),
      d: L('Hold a ball next to a wall, as high as your nose. Let go. Ask someone to mark how high it comes back. Then try another ball, or try on grass. Which bounces best?',
        'Hold en bold ind mod en væg i højde med din næse. Slip den. Få en anden til at mærke af, hvor højt den hopper op. Prøv så en anden bold, eller prøv på græs. Hvad hopper bedst?',
        'Sujeta un balón junto a una pared, a la altura de la nariz. Suéltalo. Pide a alguien que marque hasta dónde sube. Luego prueba con otro balón, o sobre el césped. ¿Cuál rebota mejor?') },
    table: L('A swing slows down. A spinning top falls over. A bike rolls to a stop. Where does their energy go?',
      'En gynge går i stå. En snurretop vælter. En cykel triller langsommere og stopper. Hvor bliver deres energi af?',
      'Un columpio se detiene. Un trompo se cae. Una bici va cada vez más despacio. ¿Adónde va su energía?'),
    stretch: { t: L('How far did the ball travel?', 'Hvor lang var boldens tur?', '¿Cuánto ha recorrido el balón?'), blocks: [
      P(L('<p>A ball is dropped from 80 cm. It falls 80 cm. Then it goes up 40 and down 40. Then up 20 and down 20.</p>',
        '<p>En bold slippes fra 80 cm. Den falder 80 cm. Så hopper den 40 op og 40 ned. Så 20 op og 20 ned.</p>',
        '<p>Se suelta un balón desde 80 cm. Cae 80 cm. Luego sube 40 y baja 40. Luego sube 20 y baja 20.</p>')),
      ASK({ id: 'xfar', q: L('How far has it travelled when it hits the floor for the third time?', 'Hvor langt har den bevæget sig, når den rammer gulvet for tredje gang?', '¿Cuánto ha recorrido cuando toca el suelo por tercera vez?'), ans: 200, unit: 'cm', hints: ['80 + 40 + 40 + 20 + 20'] }),
      ASK({ id: 'xzero', kind: 'choice', q: L('Halve 80 again and again: 40, 20, 10, 5… Do you ever reach exactly 0?', 'Halvér 80 igen og igen: 40, 20, 10, 5 … Rammer du nogensinde præcis 0?', 'Calcula la mitad de 80 una y otra vez: 40, 20, 10, 5… ¿Llegas alguna vez exactamente a 0?'), ans: 'no', opts: [
        ['yes', L('Yes, after enough bounces', 'Ja, efter nok hop', 'Sí, después de muchos rebotes'), L('Half of a number is still bigger than 0. Try it: what is half of 1?', 'Det halve af et tal er stadig større end 0. Prøv: Hvad er det halve af 1?', 'La mitad de un número sigue siendo mayor que 0. Prueba: ¿cuál es la mitad de 1?')],
        ['no', L('No, never', 'Nej, aldrig', 'No, nunca')]],
        right: L('Half of something is always something. But soon the bounces are too small to see, and the ball lies still.', 'Det halve af noget er altid noget. Men snart er hoppene for små til at se, og bolden ligger stille.', 'La mitad de algo siempre es algo. Pero pronto los rebotes son demasiado pequeños para verlos, y el balón se queda quieto.') })
    ] },
    key: L('In this lab the ball comes back to half its height at every bounce: 160 → 80 → 40 → 20. From 100 cm the first bounce is 50 cm. From 200 cm the third bounce is 25 cm. A first bounce of 70 cm means a drop from 140 cm. The soft ball comes back to a quarter: 120 → 30. Extra: 80 + 40 + 40 + 20 + 20 = 200 cm, and halving never reaches exactly 0.',
      'I dette forsøg hopper bolden op til den halve højde ved hvert hop: 160 → 80 → 40 → 20. Fra 100 cm er det første hop 50 cm. Fra 200 cm er det tredje hop 25 cm. Et første hop på 70 cm betyder, at bolden blev sluppet fra 140 cm. Den bløde bold hopper op til en fjerdedel: 120 → 30. Ekstra: 80 + 40 + 40 + 20 + 20 = 200 cm, og en halvering rammer aldrig præcis 0.',
      'En este experimento el balón vuelve a subir hasta la mitad de la altura en cada rebote: 160 → 80 → 40 → 20. Desde 100 cm, el primer rebote es de 50 cm. Desde 200 cm, el tercer rebote es de 25 cm. Un primer rebote de 70 cm significa que se soltó desde 140 cm. El balón blando sube hasta la cuarta parte: 120 → 30. Extra: 80 + 40 + 40 + 20 + 20 = 200 cm, y al calcular mitades nunca se llega exactamente a 0.')
  };
});
