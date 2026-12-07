/* Secret 4: tree rings, and how they dated a Viking ship. */
DEFS.push(() => {
  const R = RAIL();
  const mm = y => L(`Move the pin to ${y}. How many mm wide is that ring?`, `Flyt nålen til ${y}. Hvor mange mm bred er den årring?`, `Lleva la aguja al anillo de ${y}. ¿Cuántos mm mide?`);
  return {
    id: 'tree', word: ['tree', 'træ', 'árbol'],
    short: L('Trees', 'Træer', 'Árboles'), season: L('Autumn', 'Efterår', 'Otoño'),
    title: L('What can a tree remember?', 'Hvad kan et træ huske?', '¿Qué recuerda un árbol?'),
    skills: L(['Maths', 'Science', 'History'], ['Matematik', 'Natur/teknologi', 'Historie'], ['Matemáticas', 'Ciencias', 'Historia']),
    steps: [
      { id: 'look', rail: R.look, title: L('A tree keeps a diary', 'Et træ skriver dagbog', 'Un árbol escribe un diario'), blocks: [
        P(L('<p>Every year a tree grows one new ring. In a good, rainy year the ring is wide. In a dry year the ring is thin.</p>',
          '<p>Hvert år får et træ én ny årring. I et godt år med regn bliver årringen bred. I et tørt år bliver den smal.</p>',
          '<p>Cada año un árbol forma un anillo nuevo. En un año bueno y lluvioso el anillo es ancho. En un año seco el anillo es fino.</p>')),
        PRED('p1', L('Where does a tree put its newest ring?', 'Hvor sætter et træ sin nyeste årring?', '¿Dónde pone un árbol su anillo más nuevo?'), [
          ['middle', L('In the middle', 'Inde i midten', 'En el centro')],
          ['outside', L('On the outside, just under the bark', 'Yderst, lige under barken', 'Por fuera, justo debajo de la corteza')],
          ['top', L('At the top of the tree', 'Oppe i toppen af træet', 'En la copa del árbol')]])
      ] },
      { id: 'try', rail: R.try, title: L('Count the years', 'Tæl årene', 'Cuenta los años'), blocks: [
        P(L('<p>This pine was cut down in 2024. Move the pin from the middle out to the bark. Count the rings on the way.</p>',
          '<p>Dette fyrretræ blev fældet i 2024. Flyt nålen fra midten og ud til barken. Tæl årringene på vejen.</p>',
          '<p>Este pino se taló en 2024. Mueve la aguja desde el centro hasta la corteza. Cuenta los anillos por el camino.</p>')),
        LAB('rings', 'treeRings', L('Count all the rings. Then find the thinnest one.', 'Tæl alle årringene. Find så den smalleste.', 'Cuenta todos los anillos. Luego busca el más fino.')),
        SEEN('p1', 'outside', { yes: L('Yes. The newest ring is on the outside. The middle is the tree’s first year.', 'Ja. Den nyeste årring sidder yderst. Midten er træets første år.', 'Sí. El anillo más nuevo está por fuera. El centro es el primer año del árbol.'),
          no: L('The newest ring is on the outside, under the bark. The middle is the tree’s first year.', 'Den nyeste årring sidder yderst, under barken. Midten er træets første år.', 'El anillo más nuevo está por fuera, bajo la corteza. El centro es el primer año del árbol.') }),
        ASK({ id: 'age', q: L('How many rings does the pine have?', 'Hvor mange årringe har fyrretræet?', '¿Cuántos anillos tiene el pino?'), ans: 14,
          hints: [L('Slide the pin all the way to the bark. Which number does the last ring have?', 'Skub nålen helt ud til barken. Hvilket nummer har den sidste årring?', 'Lleva la aguja hasta la corteza. ¿Qué número tiene el último anillo?')],
          right: L('14 rings. The tree lived for 14 years.', '14 årringe. Træet blev 14 år gammelt.', '14 anillos. El árbol vivió 14 años.') }),
        ASK({ id: 'dry', kind: 'choice', q: L('In which year did the thinnest ring grow?', 'Hvilket år voksede den smalleste årring?', '¿En qué año creció el anillo más fino?'), ans: 'y2018', opts: [
          ['y2014', '2014', mm(2014)], ['y2018', '2018'], ['y2021', '2021', mm(2021)]],
          right: L('2018. That summer was very hot and dry in northern Europe. The tree hardly grew.', '2018. Den sommer var meget varm og tør i Nordeuropa. Træet voksede næsten ikke.', '2018. Aquel verano fue muy caluroso y seco en el norte de Europa. El árbol casi no creció.') })
      ] },
      { id: 'solve', rail: R.solve, title: L('The Viking ship puzzle', 'Gåden om vikingeskibet', 'El misterio del barco vikingo'), blocks: [
        P(L('<p>Long ago, people sank an old Viking ship near Roskilde in Denmark. They did it on purpose, to block the way for enemies. How old is the ship? Its wood has rings too. Slide the plank until its rings match the tree calendar.</p>',
          '<p>For længe siden sænkede man et gammelt vikingeskib ved Roskilde. Det gjorde man med vilje for at spærre vejen for fjender. Hvor gammelt er skibet? Skibets planker har også årringe. Skub planken, til dens årringe passer med træ-kalenderen.</p>',
          '<p>Hace mucho tiempo, hundieron un viejo barco vikingo cerca de Roskilde, en Dinamarca. Lo hicieron a propósito, para cerrar el paso a los enemigos. ¿Qué edad tiene el barco? Su madera también tiene anillos. Desliza el tablón hasta que sus anillos coincidan con el calendario de árboles.</p>')),
        LAB('match', 'ringMatch', L('Slide the plank until all six rings match.', 'Skub planken, til alle seks årringe passer.', 'Desliza el tablón hasta que coincidan los seis anillos.')),
        ASK({ id: 'cut', q: L('In which year was the tree for the ship cut down?', 'Hvilket år blev træet til skibet fældet?', '¿En qué año talaron el árbol para el barco?'), ans: 1042,
          hints: [L('Read the year under the plank’s last ring.', 'Læs årstallet under plankens sidste årring.', 'Lee el año que queda bajo el último anillo del tablón.')],
          right: L('1042. And the rings told one more thing: the tree grew in Ireland. The ship was built near Dublin and sailed all the way to Denmark!', '1042. Og årringene fortalte en ting mere: Træet voksede i Irland. Skibet blev bygget ved Dublin og sejlede hele vejen til Danmark!', '1042. Y los anillos contaron algo más: el árbol creció en Irlanda. ¡El barco se construyó cerca de Dublín y navegó hasta Dinamarca!') }),
        ASK({ id: 'k1000', q: L('In which year will that wood be exactly 1000 years old?', 'Hvilket år er det præcis 1000 år siden, træet blev fældet?', '¿En qué año cumplirá esa madera exactamente 1000 años?'), ans: 2042, hints: ['1042 + 1000'],
          right: L('2042. How old will you be then?', '2042. Hvor gammel er du til den tid?', '2042. ¿Cuántos años tendrás tú entonces?') })
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Tell how a tree shows how old it is.', 'Fortæl, hvordan et træ viser, hvor gammelt det er.', 'Explica cómo muestra un árbol la edad que tiene.'),
          starters: L(['Every year a tree…', 'A thin ring means…'], ['Hvert år får et træ …', 'En smal årring betyder …'], ['Cada año un árbol…', 'Un anillo fino significa…']),
          words: L(['ring', 'year', 'count'], ['årring|ring', 'år', 'tæller|tælle|tæl'], ['anillo', 'año', 'contar|cuenta|cuento']) })
      ] }
    ],
    idea: { t: L('Wood is a calendar', 'Træ er en kalender', 'La madera es un calendario'),
      d: L('A tree writes one ring every year. If you can read the rings, you can read the past.', 'Et træ skriver én årring hvert år. Hvis du kan læse årringene, kan du læse fortiden.', 'Un árbol escribe un anillo cada año. Si sabes leer los anillos, sabes leer el pasado.') },
    away: { t: L('Stump detective', 'Stub-detektiv', 'Detective de tocones'),
      d: L('Find a tree stump or a cut log. Count its rings. Was the tree older than you?', 'Find en træstub eller en stamme, der er savet over. Tæl årringene. Var træet ældre end dig?', 'Busca un tocón o un tronco cortado. Cuenta sus anillos. ¿Era el árbol mayor que tú?') },
    table: L('A tree remembers a dry summer. What will you remember from this year?', 'Et træ husker en tør sommer. Hvad vil du huske fra i år?', 'Un árbol recuerda un verano seco. ¿Qué recordarás tú de este año?'),
    stretch: { t: L('An older tree', 'Et ældre træ', 'Un árbol más viejo'), blocks: [
      ASK({ id: 'xold', q: L('An oak was cut down in 2020. It had 30 rings. About which year did it start to grow?', 'En eg blev fældet i 2020. Den havde 30 årringe. Omkring hvilket år begyndte den at vokse?', 'Un roble se taló en 2020. Tenía 30 anillos. ¿Más o menos en qué año empezó a crecer?'), ans: 1990, alts: [1991], hints: ['2020 − 30'],
        right: L('Around 1990. Some trees get much older. The oldest ones alive are nearly five thousand years old.', 'Omkring 1990. Nogle træer bliver meget ældre. De ældste, der lever i dag, er næsten fem tusind år gamle.', 'Más o menos en 1990. Algunos árboles viven mucho más. Los más viejos que siguen vivos tienen casi cinco mil años.') })
    ] },
    key: L('A tree adds its new ring on the outside. The pine has 14 rings, from 2011 to 2024. The thinnest is ring 8, from 2018, at 3 mm. The plank fits the tree calendar in one place only, with its last ring under 1042. 1042 + 1000 = 2042. Extra: about 1990 (1991 is accepted too).',
      'Et træ sætter sin nye årring yderst. Fyrretræet har 14 årringe, fra 2011 til 2024. Den smalleste er årring 8, fra 2018, på 3 mm. Planken passer kun ét sted på træ-kalenderen, med den sidste årring under 1042. 1042 + 1000 = 2042. Ekstra: omkring 1990 (1991 godtages også).',
      'Un árbol añade su anillo nuevo por fuera. El pino tiene 14 anillos, de 2011 a 2024. El más fino es el 8, de 2018, con 3 mm. El tablón solo encaja en un sitio del calendario de árboles, con su último anillo bajo 1042. 1042 + 1000 = 2042. Extra: más o menos 1990 (también se acepta 1991).')
  };
});
