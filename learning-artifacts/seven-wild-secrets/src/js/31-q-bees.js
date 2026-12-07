/* Secret 1: the bee dance. Every text is written three times: English, Danish, Spanish. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'bees', word: ['bee', 'bi', 'abeja'],
    short: L('Bees', 'Bier', 'Abejas'), season: L('Spring', 'Forår', 'Primavera'),
    title: L('How does a bee say where the flowers are?', 'Hvordan fortæller en bi, hvor blomsterne er?', '¿Cómo dice una abeja dónde están las flores?'),
    skills: L(['Codes', 'Maths', 'Science'], ['Koder', 'Matematik', 'Natur/teknologi'], ['Códigos', 'Matemáticas', 'Ciencias']),
    steps: [
      { id: 'look', rail: R.look, title: L('A bee comes home', 'En bi kommer hjem', 'Una abeja vuelve a casa'), blocks: [
        P(L('<p>A bee has found a field full of flowers. She flies home to the dark hive. She cannot talk. She cannot point. So she dances.</p>',
          '<p>En bi har fundet en mark fuld af blomster. Hun flyver hjem til den mørke bikube. Hun kan ikke tale. Hun kan ikke pege. Derfor danser hun.</p>',
          '<p>Una abeja ha encontrado un campo lleno de flores. Vuelve a la colmena. Dentro está oscuro. No puede hablar. No puede señalar. Así que baila.</p>')),
        PRED('p1', L('What do you think the dance tells the other bees?', 'Hvad tror du, dansen fortæller de andre bier?', '¿Qué crees que les dice el baile a las otras abejas?'), [
          ['smell', L('What the flowers smell like', 'Hvordan blomsterne dufter', 'A qué huelen las flores')],
          ['where', L('Where the flowers are', 'Hvor blomsterne er', 'Dónde están las flores')],
          ['fun', L('Nothing. Bees just like to dance.', 'Ingenting. Bier kan bare godt lide at danse.', 'Nada. Bailan porque les gusta.')]])
      ] },
      { id: 'try', rail: R.try, title: L('Crack the dance', 'Knæk dansens kode', 'Descifra el baile'), blocks: [
        P(L('<p>Watch the middle of the dance. There the bee wiggles in a straight line.</p><ul class="rules"><li><b>Which way?</b> Up on the honeycomb means: fly toward the Sun.</li><li><b>How far?</b> Each second of wiggling means about 1 km.</li></ul>',
          '<p>Kig på midten af dansen. Dér vrikker bien i en lige linje.</p><ul class="rules"><li><b>Hvilken vej?</b> Op på bikagen betyder: Flyv hen mod Solen.</li><li><b>Hvor langt?</b> Tæl sekunderne, mens bien vrikker. Hvert sekund betyder cirka 1 km.</li></ul>',
          '<p>Fíjate en la parte central del baile. Ahí la abeja se menea en línea recta.</p><ul class="rules"><li><b>¿Hacia dónde?</b> Hacia arriba en el panal significa «vuela hacia el Sol».</li><li><b>¿A qué distancia?</b> Cada segundo de meneo significa más o menos 1 km.</li></ul>')),
        LAB('decode', 'beeDance', L('Find the flowers three times.', 'Find blomsterne tre gange.', 'Encuentra las flores tres veces.'), { rounds: [[0, 2], [2, 1], [6, 3]] }),
        SEEN('p1', 'where', { yes: L('Yes. The dance is a message: which way, and how far.', 'Ja. Dansen er en besked: hvilken vej og hvor langt.', 'Sí. El baile es un mensaje: hacia dónde y a qué distancia.'),
          no: L('The dance is a message. It says which way to fly, and how far.', 'Dansen er en besked. Den fortæller, hvilken vej man skal flyve, og hvor langt.', 'El baile es un mensaje. Dice hacia dónde volar y a qué distancia.') }),
        ASK({ id: 'down', kind: 'choice', q: L('A bee wiggles for 3 seconds. She points down. Where are the flowers?', 'En bi vrikker i 3 sekunder. Hun peger nedad. Hvor er blomsterne?', 'Una abeja se menea 3 segundos. Apunta hacia abajo. ¿Dónde están las flores?'), ans: 'away', opts: [
          ['to', L('3 km toward the Sun', '3 km hen mod Solen', 'A 3 km, hacia el Sol'), L('Up means toward the Sun. This dance points down.', 'Op betyder hen mod Solen. Denne dans peger nedad.', 'Hacia arriba significa hacia el Sol. Este baile apunta hacia abajo.')],
          ['away', L('3 km away from the Sun', '3 km væk fra Solen', 'A 3 km, en dirección contraria al Sol')],
          ['one', L('1 km away from the Sun', '1 km væk fra Solen', 'A 1 km, en dirección contraria al Sol'), L('The direction is right. But count the seconds: 3 seconds means 3 km.', 'Retningen er rigtig. Men tæl sekunderne: 3 sekunder betyder 3 km.', 'La dirección es correcta. Pero cuenta los segundos: 3 segundos son 3 km.')]],
          right: L('Down is the opposite of up. So the bees fly away from the Sun.', 'Ned er det modsatte af op. Derfor flyver bierne væk fra Solen.', 'Abajo es lo contrario de arriba. Así que las abejas vuelan en dirección contraria al Sol.') }),
        NOTE(L('Who found out?', 'Hvem fandt ud af det?', '¿Quién lo descubrió?'), L('Karl von Frisch watched bees for many years and cracked their code. In 1973 he shared a Nobel Prize.', 'Karl von Frisch kiggede på bier i mange år og knækkede deres kode. I 1973 fik han en nobelpris sammen med to andre.', 'Karl von Frisch observó a las abejas durante muchos años y descifró su código. En 1973 compartió el Premio Nobel.'))
      ] },
      { id: 'solve', rail: R.solve, title: L('Now you dance', 'Nu danser du', 'Ahora bailas tú'), blocks: [
        P(L('<p>Now you are the bee. You have found flowers. Show your sisters the way.</p>', '<p>Nu er du bien. Du har fundet blomster. Vis dine søstre vejen.</p>', '<p>Ahora la abeja eres tú. Has encontrado flores. Muéstrales el camino a tus hermanas.</p>')),
        LAB('encode', 'beeDance', L('Send your sisters to the poppies and to the clover.', 'Send dine søstre hen til valmuerne og til kløveren.', 'Envía a tus hermanas a las amapolas y a los tréboles.'), { mode: 'encode', rounds: [
          [2, 2, L('poppies', 'valmuer', 'amapolas'), L('the poppies', 'valmuerne', 'las amapolas')], [4, 3, L('clover', 'kløver', 'tréboles'), L('the clover', 'kløveren', 'los tréboles')]] }),
        ASK({ id: 'trip', q: L('The flowers are 2 km away. A bee flies there and back. How many km is that?', 'Blomsterne er 2 km væk. En bi flyver derhen og hjem igen. Hvor mange km er det?', 'Las flores están a 2 km. Una abeja va y vuelve. ¿Cuántos km son?'), ans: 4, unit: 'km',
          hints: [L('There is 2 km. Back is 2 km more.', 'Der er 2 km derhen. Og 2 km hjem igen.', 'La ida son 2 km. La vuelta son 2 km más.')],
          right: L('4 km for one trip. And a bee makes many trips a day!', '4 km på én tur. Og en bi flyver mange ture om dagen!', '4 km en un solo viaje. ¡Y una abeja hace muchos viajes al día!') }),
        ASK({ id: 'moved', kind: 'choice', q: L('In the afternoon the Sun has moved across the sky. The flowers are in the same place. Must the bee change her dance?', 'Om eftermiddagen har Solen flyttet sig på himlen. Blomsterne står samme sted. Skal bien lave sin dans om?', 'Por la tarde el Sol se ha movido en el cielo. Las flores siguen en el mismo sitio. ¿La abeja tiene que cambiar su baile?'), ans: 'yes', opts: [
          ['yes', L('Yes. The Sun is her arrow, so the dance must turn.', 'Ja. Solen er hendes pil, så dansen skal drejes.', 'Sí. El Sol es su flecha, así que el baile tiene que girar.')],
          ['no', L('No. The flowers have not moved.', 'Nej. Blomsterne har ikke flyttet sig.', 'No. Las flores no se han movido.'), L('Think again. The bee uses the Sun as her arrow. When the Sun moves, the same dance points somewhere new.', 'Tænk en gang til. Bien bruger Solen som sin pil. Når Solen flytter sig, peger den samme dans et nyt sted hen.', 'Piénsalo otra vez. La abeja usa el Sol como flecha. Si el Sol se mueve, el mismo baile apunta a otro lugar.')]],
          right: L('Bees really do this. Hour by hour they turn the dance a little, to keep up with the Sun.', 'Det gør bier virkelig. Time for time drejer de dansen en lille smule, så den følger Solen.', 'Las abejas lo hacen de verdad. Hora tras hora giran un poco el baile para seguir al Sol.') })
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Tell how a bee shows the way to the flowers.', 'Fortæl, hvordan en bi viser vej til blomsterne.', 'Explica cómo una abeja muestra el camino hasta las flores.'),
          starters: L(['The bee dances…', 'Up means…', 'A long wiggle means…'], ['Bien danser …', 'Op betyder …', 'Et langt vrik betyder …'], ['La abeja baila…', 'Hacia arriba significa…', 'Un meneo largo significa…']),
          words: L(['dance|dancing', 'Sun', 'far|km'], ['dans', 'Solen|sol', 'langt|km'], ['baile|baila', 'Sol', 'lejos|km']) })
      ] }
    ],
    idea: { t: L('A dance can be a map', 'En dans kan være et kort', 'Un baile puede ser un mapa'),
      d: L('Bees have no words. They use a direction and a time. That is a code, and you cracked it.', 'Bier har ingen ord. De bruger en retning og en tid. Det er en kode, og du har knækket den.', 'Las abejas no tienen palabras. Usan una dirección y un tiempo. Eso es un código, y tú lo has descifrado.') },
    away: { t: L('Dance a map', 'Dans et kort', 'Baila un mapa'),
      d: L('Hide a toy in the room. Show someone where it is with a dance. No words, no pointing!', 'Gem et stykke legetøj i stuen. Vis en anden, hvor det er, med en dans. Uden ord og uden at pege!', 'Esconde un juguete en la habitación. Muéstrale a alguien dónde está con un baile. ¡Sin palabras y sin señalar!') },
    table: L('How many ways can you say something without words?', 'Hvor mange måder kan man sige noget på uden ord?', '¿De cuántas maneras se puede decir algo sin palabras?'),
    stretch: { t: L('The Sun has moved', 'Solen har flyttet sig', 'El Sol se ha movido'), blocks: [
      P(L('<p>It is afternoon. On this map the Sun is on the right. Up on the honeycomb still means: toward the Sun.</p>', '<p>Det er eftermiddag. På dette kort står Solen til højre. Op på bikagen betyder stadig: hen mod Solen.</p>', '<p>Es por la tarde. En este mapa el Sol está a la derecha. Hacia arriba en el panal todavía significa «hacia el Sol».</p>')),
      LAB('decode2', 'beeDance', L('Find the flowers twice.', 'Find blomsterne to gange.', 'Encuentra las flores dos veces.'), { sun: 2, rounds: [[0, 2], [6, 1]], tag: L('Extra', 'Ekstra', 'Extra') })
    ] },
    key: L('The dance tells where the flowers are. Up on the honeycomb means toward the Sun, and each second of wiggling means about 1 km. The three dances: 2 km toward the Sun, 1 km to the right of the Sun, 3 km to the left of the Sun. To send the sisters: point right for 2 seconds (poppies), then down for 3 seconds (clover). Extra: with the Sun on the right of the map, “up” now means to the right, and “left of the Sun” means toward the top.',
      'Dansen fortæller, hvor blomsterne er. Op på bikagen betyder hen mod Solen, og hvert sekund, bien vrikker, betyder cirka 1 km. De tre danse: 2 km hen mod Solen, 1 km til højre for Solen og 3 km til venstre for Solen. For at sende søstrene af sted: Peg til højre i 2 sekunder (valmuer) og derefter nedad i 3 sekunder (kløver). Ekstra: Når Solen står til højre på kortet, betyder »op« nu mod højre, og »til venstre for Solen« betyder op mod toppen af kortet.',
      'El baile dice dónde están las flores. Hacia arriba en el panal significa hacia el Sol, y cada segundo de meneo significa más o menos 1 km. Los tres bailes: 2 km hacia el Sol, 1 km a la derecha del Sol y 3 km a la izquierda del Sol. Para enviar a las hermanas: apuntar a la derecha 2 segundos (amapolas) y luego hacia abajo 3 segundos (tréboles). Extra: con el Sol a la derecha del mapa, «arriba» significa ahora hacia la derecha, y «a la izquierda del Sol» significa hacia la parte de arriba del mapa.')
  };
});
