/* Secret 7: snowflakes and symmetry. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'snow', word: ['snow', 'sne', 'nieve'],
    short: L('Snow', 'Sne', 'Nieve'), season: L('Winter', 'Vinter', 'Invierno'),
    title: L('What do all snow stars have in common?', 'Hvad har alle snestjerner til fælles?', '¿Qué tienen en común todas las estrellas de nieve?'),
    skills: L(['Maths', 'Science', 'Art'], ['Matematik', 'Natur/teknologi', 'Billedkunst'], ['Matemáticas', 'Ciencias', 'Arte']),
    steps: [
      { id: 'look', rail: R.look, title: L('Catch one', 'Fang et snefnug', 'Atrapa uno'), blocks: [
        P(L('<p>Catch snowflakes on a dark glove. Look closely. Many are small lumps. But some are tiny stars made of ice.</p>',
          '<p>Fang snefnug på en mørk vante. Kig godt efter. Mange er små klumper. Men nogle er lillebitte stjerner af is.</p>',
          '<p>Atrapa copos de nieve con un guante oscuro. Míralos de cerca. Muchos son bolitas. Pero algunos son estrellitas de hielo.</p>')),
        PRED('p1', L('How many arms does a snow star have?', 'Hvor mange arme har en snestjerne?', '¿Cuántos brazos tiene una estrella de nieve?'), [
          ['five', '5'], ['six', '6'], ['eight', '8'], ['any', L('It is different every time', 'Det er forskelligt fra gang til gang', 'Cada vez es distinto')]])
      ] },
      { id: 'try', rail: R.try, title: L('Grow a snowflake', 'Lad et snefnug vokse', 'Haz crecer un copo'), blocks: [
        P(L('<p>Tap the dots on the golden arm. The snowflake copies you on every other arm.</p>',
          '<p>Tryk på prikkerne på den gyldne arm. Snefnugget gør det samme på alle de andre arme.</p>',
          '<p>Toca los puntos del brazo dorado. El copo te copia en todos los demás brazos.</p>')),
        LAB('flake', 'flakeMaker', L('Grow twigs in at least two places.', 'Sæt grene mindst to steder.', 'Haz crecer ramitas en al menos dos puntos.')),
        SEEN('p1', 'six', { yes: L('Yes. A snow star has six arms. Never five. Never seven.', 'Ja. En snestjerne har seks arme. Aldrig fem. Aldrig syv.', 'Sí. Una estrella de nieve tiene seis brazos. Nunca cinco. Nunca siete.'),
          no: L('A snow star has six arms. Never five. Never seven. Water freezes in a six-sided pattern, far too small to see.', 'En snestjerne har seks arme. Aldrig fem. Aldrig syv. Vand fryser i et sekskantet mønster, som er alt for småt til at se.', 'Una estrella de nieve tiene seis brazos. Nunca cinco. Nunca siete. El agua se congela formando un dibujo de seis lados, demasiado pequeño para verlo.') }),
        ASK({ id: 'twigs', q: L('You put 2 twigs on one arm. How many twigs does the whole snowflake get?', 'Du sætter 2 grene på én arm. Hvor mange grene får hele snefnugget?', 'Pones 2 ramitas en un brazo. ¿Cuántas ramitas tiene el copo entero?'), ans: 12,
          hints: [L('Six arms with 2 twigs each.', 'Seks arme med 2 grene på hver.', 'Seis brazos con 2 ramitas cada uno.'), L('6 × 2', '6 · 2', '6 × 2')],
          right: L('6 × 2 = 12. One tap, twelve twigs.', '6 · 2 = 12. Ét tryk, tolv grene.', '6 × 2 = 12. Un toque, doce ramitas.') })
      ] },
      { id: 'solve', rail: R.solve, title: L('Mirror, mirror', 'Spejl, spejl', 'Espejito, espejito'), blocks: [
        P(L('<p>Look at one arm of a snow star. Its left side matches its right side, like in a mirror. Finish the mirror picture.</p>',
          '<p>Kig på én arm på en snestjerne. Venstre og højre side er ens, som i et spejl. Gør spejlbilledet færdigt.</p>',
          '<p>Fíjate en un brazo de una estrella de nieve. Su lado izquierdo es igual que el derecho, como en un espejo. Termina el dibujo en espejo.</p>')),
        LAB('mirror', 'mirrorGrid', L('Colour the squares so both sides match.', 'Farv felterne, så de to sider passer sammen.', 'Colorea los cuadros para que los dos lados coincidan.'), { cells: [[0, 2], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2], [3, 1], [4, 2]] }),
        ASK({ id: 'all', q: L('A snow star has 6 arms. Each arm has 4 twigs. How many twigs in all?', 'En snestjerne har 6 arme. Hver arm har 4 grene. Hvor mange grene er der i alt?', 'Una estrella de nieve tiene 6 brazos. Cada brazo tiene 4 ramitas. ¿Cuántas ramitas hay en total?'), ans: 24, hints: [L('6 × 4', '6 · 4', '6 × 4')] }),
        NOTE(L('No two alike', 'Ikke to ens', 'No hay dos iguales'), L('Each snowflake falls its own way through the cloud. Every bit of colder or wetter air adds a new twig. So no two look the same. But the six arms of one snowflake make the same trip. So they nearly match.', 'Hvert snefnug falder sin egen vej gennem skyen. Hver gang luften bliver lidt koldere eller vådere, vokser der en ny gren. Derfor er ikke to snefnug ens. Men de seks arme på ét snefnug tager den samme tur. Derfor er de næsten ens.', 'Cada copo cae por su propio camino dentro de la nube. Cada cambio de aire, más frío o más húmedo, añade una ramita. Por eso no hay dos iguales. Pero los seis brazos de un mismo copo hacen el mismo viaje. Por eso son casi iguales.')),
        NOTE(L('The snowflake man', 'Snefnug-manden', 'El hombre de los copos'), L('Wilson Bentley was a farmer in America. In 1885 he took one of the first photos of a snowflake. After that he photographed more than 5000.', 'Wilson Bentley var landmand i USA. I 1885 tog han et af de første fotos af et snefnug. Bagefter fotograferede han mere end 5000.', 'Wilson Bentley era un granjero de Estados Unidos. En 1885 tomó una de las primeras fotos de un copo de nieve. Después fotografió más de 5000.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Tell what is the same in every snow star.', 'Fortæl, hvad der er ens ved alle snestjerner.', 'Explica qué es igual en todas las estrellas de nieve.'),
          starters: L(['Every snow star has…', 'All six arms…'], ['Alle snestjerner har …', 'Alle seks arme …'], ['Todas las estrellas de nieve tienen…', 'Los seis brazos…']),
          words: L(['six', 'arms|arm', 'same|match'], ['seks', 'arme|arm', 'ens|samme'], ['seis', 'brazos|brazo', 'iguales|igual|mismo|misma']) })
      ] }
    ],
    idea: { t: L('One part, six times', 'Én del, seks gange', 'Una parte, seis veces'),
      d: L('A snow star makes the same arm six times. When parts of a shape match like that, it is called symmetry.', 'En snestjerne laver den samme arm seks gange. Når dele af en figur passer sammen på den måde, kalder man det symmetri.', 'Una estrella de nieve repite el mismo brazo seis veces. Cuando las partes de una figura coinciden así, se llama simetría.') },
    away: { t: L('Paper snowflake', 'Snefnug af papir', 'Copo de papel'),
      d: L('Cut out a paper circle. Fold it in half. Fold it in three, like a slice of cake. Cut small bits from the edges. Unfold it: six arms!', 'Klip en cirkel af papir. Fold den på midten. Fold den så i tre, som et stykke lagkage. Klip små stykker af kanterne. Fold den ud: seks arme!', 'Recorta un círculo de papel. Dóblalo por la mitad. Dóblalo en tres, como una porción de pizza. Recorta trocitos de los bordes. Ábrelo: ¡seis brazos!') },
    table: L('What else is the same on both sides? Look at faces, leaves and butterflies.', 'Hvad er ellers ens i begge sider? Kig på ansigter, blade og sommerfugle.', '¿Qué más es igual por los dos lados? Fíjate en las caras, las hojas y las mariposas.'),
    stretch: { t: L('A second mirror', 'Et spejl mere', 'Otro espejo'), blocks: [
      P(L('<p>This time the mirror lies flat. The top half is done.</p>', '<p>Denne gang ligger spejlet ned. Den øverste halvdel er færdig.</p>', '<p>Esta vez la línea del espejo va de izquierda a derecha. La mitad de arriba ya está hecha.</p>')),
      LAB('mirror2', 'mirrorGrid', L('Colour the bottom half to match.', 'Farv den nederste halvdel, så den passer.', 'Colorea la mitad de abajo para que coincida.'), { axis: 'h', cells: [[0, 2], [1, 1], [1, 3], [2, 0], [2, 2], [2, 4]], tag: L('Extra', 'Ekstra', 'Extra') })
    ] },
    key: L('A star-shaped snowflake has six arms, and the six nearly match. Many real snowflakes are not stars at all. Two twigs on one arm make 12 on the whole snowflake; four twigs on each arm make 24. In the mirror picture every coloured square gets a partner the same distance from the mirror line on the other side.',
      'Et stjerneformet snefnug har seks arme, og de seks er næsten ens. Mange rigtige snefnug er slet ikke stjerner. To grene på én arm giver 12 på hele snefnugget; fire grene på hver arm giver 24. I spejlbilledet får hvert farvet felt en makker lige så langt fra spejllinjen (spejlingsaksen) på den anden side.',
      'Un copo en forma de estrella tiene seis brazos, y los seis son casi iguales. Muchos copos de verdad no son estrellas. Dos ramitas en un brazo dan 12 en el copo entero; cuatro ramitas en cada brazo dan 24. En el dibujo en espejo, cada cuadro de color tiene una pareja a la misma distancia de la línea del espejo, en el otro lado.')
  };
});
