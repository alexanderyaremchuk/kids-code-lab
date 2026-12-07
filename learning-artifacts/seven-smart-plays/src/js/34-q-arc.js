/* Play 4: the arc. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'arc', word: ['arc', 'bue', 'arco'],
    short: L('Arc', 'Bue', 'Arco'), where: L('The shot', 'Skuddet', 'El tiro'),
    title: L('Why does a good shot fly in a high arc?', 'Hvorfor flyver et godt skud i en høj bue?', '¿Por qué un buen tiro dibuja un arco alto?'),
    skills: L(['Science', 'Maths'], ['Natur/teknologi', 'Matematik'], ['Ciencias', 'Matemáticas']),
    steps: [
      { id: 'look', rail: R.look, title: L('A ball and a ring', 'En bold og en ring', 'Un balón y un aro'), blocks: [
        P(L('<p>The ring is 45 cm across. The ball is 24 cm across. That sounds like plenty of room.</p>',
          '<p>Ringen er 45 cm bred. Bolden er 24 cm bred. Det lyder som masser af plads.</p>',
          '<p>El aro mide 45 cm de ancho. El balón mide 24 cm de ancho. Parece que sobra espacio.</p>')),
        FIGB('hoopBall', L('The ring and the ball from straight above.', 'Ringen og bolden set lige oppefra.', 'El aro y el balón vistos justo desde arriba.')),
        P(L('<p>But a shot never falls straight down. It comes in a flat arc, a medium arc or a high arc.</p>',
          '<p>Men et skud falder aldrig lige ned. Det kommer i en flad bue, en mellemhøj bue eller en høj bue.</p>',
          '<p>Pero un tiro nunca cae recto hacia abajo. Llega con un arco plano, un arco medio o un arco alto.</p>')),
        PRED('p1', L('Which arc gives the most clean baskets? Clean means that the ball touches nothing.', 'Hvilken bue giver flest rene scoringer? Ren betyder, at bolden ikke rører noget.', '¿Qué arco da más canastas limpias? Limpia quiere decir que el balón no toca nada.'), [
          ['flat', L('The flat arc', 'Den flade bue', 'El arco plano')],
          ['mid', L('The medium arc', 'Den mellemhøje bue', 'El arco medio')],
          ['high', L('The high arc', 'Den høje bue', 'El arco alto')],
          ['same', L('It makes no difference', 'Det er lige meget', 'Da lo mismo')]])
      ] },
      { id: 'try', rail: R.try, title: L('Ten shots with each arc', 'Ti skud med hver bue', 'Diez tiros con cada arco'), blocks: [
        P(L('<p>Nobody throws exactly the same twice. So shoot ten times with each arc. Then count the balls that come down in the clean zone.</p>',
          '<p>Ingen kaster helt ens to gange. Skyd derfor ti gange med hver bue. Tæl så de bolde, der kommer ned i den rene zone.</p>',
          '<p>Nadie lanza dos veces exactamente igual. Por eso, tira diez veces con cada arco. Luego cuenta los balones que caen en la zona limpia.</p>')),
        LAB('shots', 'shotLab', L('Shoot ten times with each of the three arcs.', 'Skyd ti gange med hver af de tre buer.', 'Tira diez veces con cada uno de los tres arcos.')),
        SEEN('p1', 'high'),
        ASK({ id: 'more', q: L('How many more clean baskets did the high arc give than the medium arc?', 'Hvor mange flere rene scoringer gav den høje bue end den mellemhøje?', '¿Cuántas canastas limpias más ha dado el arco alto que el arco medio?'), ans: 4, hints: ['8 − 4'] })
      ] },
      { id: 'solve', rail: R.solve, title: L('What the ball sees', 'Det, bolden ser', 'Lo que ve el balón'), blocks: [
        P(L('<p>Why? Look at the ring the way the ball sees it. From straight above, the ring is a circle. From the side, it looks squashed.</p>',
          '<p>Hvorfor? Kig på ringen, sådan som bolden ser den. Lige oppefra er ringen en cirkel. Fra siden ser den fladtrykt ud.</p>',
          '<p>¿Por qué? Mira el aro como lo ve el balón. Justo desde arriba, el aro es un círculo. Desde un lado, parece aplastado.</p>')),
        LAB('view', 'hoopView', L('Slide through all four paths.', 'Træk knappen, og se alle fire veje.', 'Desliza y mira los cuatro caminos.'), { tag: L('Look closely', 'Kig godt efter', 'Mira bien') }),
        ASK({ id: 'room', kind: 'fields', q: L('The ball is 24 cm across. How many centimetres of room are left in each opening?', 'Bolden er 24 cm bred. Hvor mange centimeter plads er der til overs i hver åbning?', 'El balón mide 24 cm de ancho. ¿Cuántos centímetros sobran en cada abertura?'),
          fields: [['down', L('Straight down (45 cm)', 'Lige ned (45 cm)', 'Recto hacia abajo (45 cm)'), 21], ['high', L('High arc (35 cm)', 'Høj bue (35 cm)', 'Arco alto (35 cm)'), 11], ['mid', L('Medium arc (29 cm)', 'Mellemhøj bue (29 cm)', 'Arco medio (29 cm)'), 5]],
          hints: [L('Take 24 away from each opening.', 'Træk 24 fra hver åbning.', 'Resta 24 a cada abertura.')],
          right: L('21, 11 and 5 cm. The flatter the arc, the less room there is.', '21, 11 og 5 cm. Jo fladere bue, jo mindre plads.', '21, 11 y 5 cm. Cuanto más plano es el arco, menos espacio queda.') }),
        ASK({ id: 'flat', kind: 'choice', q: L('Flat arc: the opening is 23 cm and the ball is 24 cm. What happens?', 'Flad bue: Åbningen er 23 cm, og bolden er 24 cm. Hvad sker der?', 'Arco plano: la abertura mide 23 cm y el balón 24 cm. ¿Qué pasa?'), ans: 'hit', opts: [
          ['fit', L('The ball slips through', 'Bolden smutter igennem', 'El balón pasa sin problema'), L('The ball is 1 cm wider than the opening.', 'Bolden er 1 cm bredere end åbningen.', 'El balón es 1 cm más ancho que la abertura.')],
          ['hit', L('The ball has to touch the ring', 'Bolden rammer ringen', 'El balón tiene que tocar el aro')]],
          right: L('It can still go in, but only with a lucky bounce off the ring.', 'Den kan stadig gå i, men kun med et heldigt hop på ringen.', 'Todavía puede entrar, pero solo con un rebote afortunado en el aro.') }),
        NOTE(L('Good to know', 'Godt at vide', 'Para saber más'), L('So why not throw as high as you can? A higher throw needs a harder push, and a hard push is harder to aim. Good shooters look for a balance: high, but not too high.',
          'Hvorfor så ikke kaste så højt, man kan? Et højere kast kræver et hårdere skub, og et hårdt skub er sværere at sigte med. Gode skytter leder efter en balance: højt, men ikke for højt.',
          'Entonces, ¿por qué no tirar lo más alto posible? Un tiro más alto necesita más fuerza, y con más fuerza es más difícil apuntar. Quien tira bien busca un equilibrio: alto, pero no demasiado.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Tell why a high arc gives more clean baskets than a flat one.', 'Fortæl, hvorfor en høj bue giver flere rene scoringer end en flad.', 'Explica por qué un arco alto da más canastas limpias que uno plano.'),
          starters: L(['From the side, the ring looks…', 'A ball that comes from high up sees…'], ['Fra siden ser ringen …', 'En bold, der kommer højt oppefra, ser …'], ['Desde un lado, el aro parece…', 'Un balón que llega desde muy arriba ve…']),
          words: L(['opening|open', 'room|space', 'flat', 'high'], ['åbning|åben|hul', 'plads', 'flad', 'høj'], ['abertura|apertura|hueco|agujero|hoyo', 'espacio|sitio|lugar|cabe', 'plano|plana', 'alto|alta|arriba']) })
      ] }
    ],
    idea: { t: L('Change your point of view', 'Skift synsvinkel', 'Cambia de punto de vista'),
      d: L('From where you stand, the ring always looks the same. From where the ball is, it changes with every arc. When something is hard to explain, look at it from another place.',
        'Derfra hvor du står, ser ringen altid ens ud. Derfra hvor bolden er, ændrer den sig med hver bue. Når noget er svært at forklare, så kig på det fra et andet sted.',
        'Desde donde tú estás, el aro siempre se ve igual. Desde donde está el balón, cambia con cada arco. Cuando algo es difícil de explicar, míralo desde otro lugar.') },
    away: { t: L('Flat or high?', 'Fladt eller højt?', '¿Plano o alto?'),
      d: L('Put a bucket on the floor, three big steps away. Throw rolled-up socks ten times in a flat arc and ten times in a high arc. Count the ones that go straight in. Write both numbers down.',
        'Stil en spand på gulvet tre store skridt væk. Kast sammenrullede sokker ti gange i en flad bue og ti gange i en høj bue. Tæl dem, der går lige i. Skriv begge tal ned.',
        'Pon una caja en el suelo, a tres pasos largos. Lanza calcetines hechos una bola diez veces con un arco plano y diez veces con un arco alto. Cuenta los que entran directamente. Anota los dos números.') },
    table: L('Hold a plate flat and look at it from above. Now tilt it. What shape do you see? Where else does a thing change shape when you look from another side?',
      'Hold en tallerken vandret, og kig på den oppefra. Vip den nu. Hvilken form ser du? Hvor ellers skifter en ting form, når man kigger fra en anden side?',
      'Sujeta un plato en horizontal y míralo desde arriba. Ahora inclínalo. ¿Qué forma ves? ¿En qué otros casos cambia de forma una cosa cuando la miras desde otro lado?'),
    stretch: { t: L('Two balls at once?', 'To bolde på én gang?', '¿Dos balones a la vez?'), blocks: [
      FIGB('hoopBall', L('Two full-size balls on top of the ring.', 'To bolde i fuld størrelse oven på ringen.', 'Dos balones de tamaño normal sobre el aro.'), { two: true }),
      ASK({ id: 'xtwo', q: L('Two balls, each 24 cm across, lie side by side. How wide are they together?', 'To bolde, der hver er 24 cm brede, ligger ved siden af hinanden. Hvor brede er de tilsammen?', 'Dos balones de 24 cm de ancho están uno al lado del otro. ¿Cuánto miden de ancho entre los dos?'), ans: 48, unit: 'cm',
        right: L('48 cm is more than 45 cm. Two game balls cannot go through side by side.', '48 cm er mere end 45 cm. To kampbolde kan ikke komme igennem ved siden af hinanden.', '48 cm es más que 45 cm. Dos balones de partido no pueden pasar uno al lado del otro.') }),
      ASK({ id: 'xkid', q: L('Children often play with a smaller ball, about 22 cm across. How wide are two of them together?', 'Børn spiller ofte med en mindre bold, der er cirka 22 cm bred. Hvor brede er to af dem tilsammen?', 'A tu edad se suele jugar con un balón más pequeño, de unos 22 cm de ancho. ¿Cuánto miden de ancho dos de ellos juntos?'), ans: 44, unit: 'cm',
        right: L('44 cm. They just fit, with 1 cm to spare!', '44 cm. De kan lige akkurat være der, med 1 cm til overs!', '44 cm. Caben por muy poco: ¡sobra 1 cm!') })
    ] },
    key: L('In the lab the flat arc gives 0 clean baskets out of 10, the medium arc 4 and the high arc 8: 4 more for the high arc than for the medium one. Seen along the ball’s path the ring is 45, 35, 29 and 23 cm high. Around a 24 cm ball that leaves 21, 11 and 5 cm of room, and none at all for the flat arc. Extra: two 24 cm balls are 48 cm wide and do not fit. Two 22 cm balls are 44 cm wide and just fit.',
      'I forsøget giver den flade bue 0 rene scoringer ud af 10, den mellemhøje 4 og den høje 8: 4 flere for den høje bue end for den mellemhøje. Set langs boldens bane er ringen 45, 35, 29 og 23 cm høj. Omkring en bold på 24 cm giver det 21, 11 og 5 cm plads og slet ingen plads ved den flade bue. Ekstra: To bolde på 24 cm er 48 cm brede og kan ikke være der. To bolde på 22 cm er 44 cm brede og kan lige akkurat være der.',
      'En el experimento, el arco plano da 0 canastas limpias de 10, el arco medio 4 y el arco alto 8: 4 más con el arco alto que con el medio. Visto desde la trayectoria del balón, el aro mide 45, 35, 29 y 23 cm de alto. Alrededor de un balón de 24 cm eso deja 21, 11 y 5 cm de espacio, y nada con el arco plano. Extra: dos balones de 24 cm miden 48 cm de ancho y no caben. Dos balones de 22 cm miden 44 cm y caben por muy poco.')
  };
});
