/* Secret 6: tracks in the snow. */
DEFS.push(() => {
  const R = RAIL();
  const stopped = L('An animal that stops leaves its prints close together. These are far apart.', 'Et dyr, der stopper, sætter sine aftryk tæt sammen. De her står langt fra hinanden.', 'Un animal que se detiene deja las huellas juntas. Estas están muy separadas.');
  return {
    id: 'tracks', word: ['fox', 'ræv', 'zorro'],
    short: L('Tracks', 'Spor', 'Huellas'), season: L('Winter', 'Vinter', 'Invierno'),
    title: L('Who was here in the night?', 'Hvem har været her i nat?', '¿Quién pasó por aquí durante la noche?'),
    skills: L(['Logic', 'Science', 'Computing'], ['Logik', 'Natur/teknologi', 'Kodning'], ['Lógica', 'Ciencias', 'Informática']),
    steps: [
      { id: 'look', rail: R.look, title: L('A white page', 'En hvid side', 'Una página en blanco'), blocks: [
        P(L('<p>Fresh snow is like a white page. Every animal that walks by writes on it. You can learn to read it.</p>',
          '<p>Nyfalden sne er som en hvid side. Hvert dyr, der går forbi, skriver på den. Du kan lære at læse den.</p>',
          '<p>La nieve recién caída es como una página en blanco. Cada animal que pasa escribe en ella. Tú puedes aprender a leerla.</p>')),
        PRED('p1', L('Two animals cross the same spot. One footprint lies on top of the other. Which animal came by last?', 'To dyr går hen over det samme sted. Det ene aftryk ligger oven på det andet. Hvilket dyr kom sidst forbi?', 'Dos animales pasan por el mismo sitio. Una huella queda encima de la otra. ¿Qué animal pasó después?'), [
          ['top', L('The one whose print is on top', 'Dyret med det øverste aftryk', 'El de la huella de arriba')],
          ['under', L('The one whose print is underneath', 'Dyret med det nederste aftryk', 'El de la huella de abajo')],
          ['cant', L('Nobody can tell', 'Det kan ingen vide', 'No se puede saber')]])
      ] },
      { id: 'try', rail: R.try, title: L('Use the track key', 'Brug spor-nøglen', 'Usa la clave de huellas'), blocks: [
        P(L('<p>A key is a row of yes-or-no questions. Answer them one by one and you find the animal.</p>',
          '<p>En nøgle er en række ja-eller-nej-spørgsmål. Svar på dem et ad gangen, så finder du dyret.</p>',
          '<p>Una clave es una serie de preguntas de sí o no. Respóndelas una a una y encontrarás el animal.</p>')),
        LAB('key', 'trackKey', L('Find out who made all four tracks.', 'Find ud af, hvem der har sat alle fire spor.', 'Averigua de quién son las cuatro huellas.')),
        ASK({ id: 'dog', kind: 'choice', q: L('A print has four toes and claw marks. Is it from a dog or from a cat?', 'Et aftryk har fire tæer og mærker efter kløer. Er det fra en hund eller en kat?', 'Una huella tiene cuatro dedos y marcas de garras. ¿Es de un perro o de un gato?'), ans: 'dog', opts: [
          ['dog', L('A dog', 'En hund', 'De un perro')],
          ['cat', L('A cat', 'En kat', 'De un gato'), L('A cat pulls its claws in when it walks.', 'En kat trækker kløerne ind, når den går.', 'Un gato esconde las garras al caminar.')]],
          right: L('A dog. Like a fox, it cannot pull its claws in.', 'En hund. Ligesom en ræv kan den ikke trække kløerne ind.', 'De un perro. Como el zorro, no puede esconder las garras.') })
      ] },
      { id: 'solve', rail: R.solve, title: L('Read the story', 'Læs historien', 'Lee la historia'), blocks: [
        P(L('<p>Now read a whole page of snow. The long prints in groups are from a rabbit. The single prints in a line are from a fox.</p>',
          '<p>Nu skal du læse en hel side sne. De lange aftryk i grupper er fra en kanin. De aftryk, der står ét og ét på række, er fra en ræv.</p>',
          '<p>Ahora lee una página entera de nieve. Las huellas largas en grupos son de un conejo. Las huellas sueltas en fila son de un zorro.</p>')),
        FIGB('snowStory'),
        ASK({ id: 'run', kind: 'choice', q: L('Before B the rabbit prints are close together. After B they are far apart. What did the rabbit do at B?', 'Før B står kaninens aftryk tæt. Efter B står de langt fra hinanden. Hvad gjorde kaninen ved B?', 'Antes de B, las huellas del conejo están juntas. Después de B están muy separadas. ¿Qué hizo el conejo en B?'), ans: 'run', opts: [
          ['run', L('It started to run.', 'Den begyndte at løbe.', 'Empezó a correr.')],
          ['eat', L('It stopped to eat.', 'Den stoppede for at spise.', 'Se detuvo a comer.'), stopped],
          ['sleep', L('It lay down to sleep.', 'Den lagde sig til at sove.', 'Se acostó a dormir.'), stopped]],
          right: L('Long jumps mean speed. Your own footprints do the same when you run.', 'Lange spring betyder fart. Dine egne fodspor gør det samme, når du løber.', 'Los saltos largos significan velocidad. A tus huellas les pasa lo mismo cuando corres.') }),
        ASK({ id: 'last', kind: 'choice', q: L('At B a fox print lies on top of a rabbit print. Who came by last?', 'Ved B ligger et ræveaftryk oven på et kaninaftryk. Hvem kom sidst forbi?', 'En B, una huella de zorro queda encima de una de conejo. ¿Quién pasó después?'), ans: 'fox', opts: [
          ['fox', L('The fox', 'Ræven', 'El zorro')],
          ['rabbit', L('The rabbit', 'Kaninen', 'El conejo'), L('The print on top was made later.', 'Det øverste aftryk blev sat sidst.', 'La huella de arriba se hizo más tarde.')]] }),
        SEEN('p1', 'top'),
        ASK({ id: 'end', kind: 'choice', q: L('At C the rabbit prints stop at a hole. The fox prints walk away. What happened?', 'Ved C stopper kaninens aftryk ved et hul. Rævens aftryk går væk igen. Hvad skete der?', 'En C, las huellas del conejo acaban en un agujero. Las del zorro se alejan. ¿Qué pasó?'), ans: 'safe', opts: [
          ['caught', L('The fox caught the rabbit.', 'Ræven fangede kaninen.', 'El zorro atrapó al conejo.'), L('Then the rabbit prints would not reach the hole.', 'Så ville kaninens aftryk ikke nå helt hen til hullet.', 'Entonces las huellas del conejo no llegarían al agujero.')],
          ['safe', L('The rabbit got away into its hole.', 'Kaninen slap væk ned i sit hul.', 'El conejo se escapó a su madriguera.')],
          ['friends', L('They walked home together.', 'De gik hjem sammen.', 'Se fueron juntos a casa.'), L('The two tracks do not leave together. Only the fox walks away.', 'De to spor går ikke væk sammen. Kun ræven går væk.', 'Los dos rastros no se van juntos. Solo se aleja el zorro.')]],
          right: L('The clues fit: the rabbit prints end at the hole, and the fox leaves alone.', 'Sporene passer: Kaninens aftryk ender ved hullet, og ræven går alene væk.', 'Las pistas encajan: las huellas del conejo acaban en el agujero y el zorro se va solo.') })
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Cuéntalo'), blocks: [
        WRITE({ id: 'explain', min: 8, q: L('Tell the story of the night, from start to end.', 'Fortæl nattens historie fra start til slut.', 'Cuenta la historia de la noche, de principio a fin.'),
          starters: L(['First the rabbit…', 'Then the fox…', 'In the end…'], ['Først hoppede kaninen …', 'Så kom ræven …', 'Til sidst …'], ['Primero el conejo…', 'Luego el zorro…', 'Al final…']),
          words: L(['rabbit', 'fox', 'hole'], ['kanin', 'ræv', 'hul'], ['conejo', 'zorro', 'agujero|madriguera|hoyo']) })
      ] }
    ],
    idea: { t: L('Small clues tell a whole story', 'Små spor fortæller en hel historie', 'Pequeñas pistas cuentan toda una historia'),
      d: L('Look closely. Ask yes-or-no questions. Put the clues in order. That is how a detective thinks.', 'Kig godt efter. Stil ja-eller-nej-spørgsmål. Sæt sporene i rækkefølge. Sådan tænker en detektiv.', 'Mira con atención. Haz preguntas de sí o no. Pon las pistas en orden. Eso es pensar como detective.') },
    away: { t: L('Your own tracks', 'Dine egne spor', 'Tus propias huellas'),
      d: L('Find snow, sand or soft mud. Walk ten steps. Then run ten steps. How do your footprints change?', 'Find sne, sand eller blødt mudder. Gå ti skridt. Løb så ti skridt. Hvordan ændrer dine fodspor sig?', 'Busca nieve, arena o barro blando. Da diez pasos caminando. Luego diez corriendo. ¿Cómo cambian tus huellas?') },
    table: L('Which clues show that you have been in a room?', 'Hvilke spor viser, at du har været i et rum?', '¿Qué pistas muestran que has estado en una habitación?'),
    stretch: { t: L('How many questions?', 'Hvor mange spørgsmål?', '¿Cuántas preguntas?'), blocks: [
      P(L('<p>One yes-or-no question can tell 2 animals apart. Two questions can tell up to 4 apart. Each new question doubles the number.</p>',
        '<p>Med ét ja-eller-nej-spørgsmål kan du kende forskel på 2 dyr. Med to spørgsmål kan du kende forskel på op til 4. Hvert nyt spørgsmål fordobler antallet.</p>',
        '<p>Con una pregunta de sí o no puedes distinguir 2 animales. Con dos preguntas, hasta 4. Cada pregunta nueva multiplica el número por 2.</p>')),
      ASK({ id: 'x8', q: L('How many animals can 3 questions tell apart, at most?', 'Hvor mange dyr kan du højst kende forskel på med 3 spørgsmål?', 'Con 3 preguntas, ¿cuántos animales se pueden distinguir como máximo?'), ans: 8, hints: [L('2, then 4, then…', '2, så 4, så …', '2, luego 4, luego…')] }),
      ASK({ id: 'x16', q: L('And 4 questions?', 'Og 4 spørgsmål?', '¿Y con 4 preguntas?'), ans: 16,
        right: L('16. Computers sort things with yes-or-no questions too. Millions of them.', '16. Computere sorterer også ting med ja-eller-nej-spørgsmål. Millioner af dem.', '16. Las máquinas también ordenan cosas con preguntas de sí o no. Millones de preguntas.') })
    ] },
    key: L('The print on top was made last. The key: two halves is a deer; skin between the toes is a duck; claw marks is a fox; no claw marks is a cat. A print with four toes and claw marks is a dog’s. In the snow story the rabbit starts to run at B, the fox came by after the rabbit, and the rabbit got away into its hole. Extra: 8, then 16.',
      'Det øverste aftryk blev sat sidst. Nøglen: To halvdele er et rådyr; hud mellem tæerne er en and; mærker efter kløer er en ræv; ingen mærker efter kløer er en kat. Et aftryk med fire tæer og mærker efter kløer er fra en hund. I historien i sneen begynder kaninen at løbe ved B, ræven kom forbi efter kaninen, og kaninen slap væk ned i sit hul. Ekstra: 8 og derefter 16.',
      'La huella de arriba se hizo después. La clave: dos mitades es un ciervo; piel entre los dedos es un pato; marcas de garras es un zorro; sin marcas de garras es un gato. Una huella con cuatro dedos y marcas de garras es de un perro. En la historia de la nieve, el conejo empieza a correr en B, el zorro pasó después del conejo y el conejo se escapó a su madriguera. Extra: 8 y luego 16.')
  };
});
