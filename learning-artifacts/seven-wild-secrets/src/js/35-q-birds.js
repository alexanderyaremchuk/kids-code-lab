/* Secret 5: the winter bird count. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'birds', word: ['bird', 'fugl', 'pájaro'],
    short: L('Birds', 'Fugle', 'Pájaros'), season: L('Winter', 'Vinter', 'Invierno'),
    title: L('How do you count birds that will not sit still?', 'Hvordan tæller man fugle, der ikke sidder stille?', '¿Cómo se cuentan los pájaros que no se quedan quietos?'),
    skills: L(['Maths', 'Science', 'Thinking'], ['Matematik', 'Natur/teknologi', 'Kritisk tænkning'], ['Matemáticas', 'Ciencias', 'Razonamiento']),
    steps: [
      { id: 'look', rail: R.look, title: L('Lunch at the bird table', 'Frokost på foderbrættet', 'Comida en el comedero'), blocks: [
        P(L('<p>It is winter. Birds come to the bird table to eat. They fly in. They fly off. They come back. So how many birds are there?</p>',
          '<p>Det er vinter. Fuglene kommer til foderbrættet for at spise. De lander. De flyver væk. De kommer tilbage. Hvor mange fugle er der så?</p>',
          '<p>Es invierno. Los pájaros vienen al comedero a comer. Llegan. Se van. Vuelven. Entonces, ¿cuántos pájaros hay?</p>')),
        PRED('p1', L('You look five times. You see 2, then 4, then 1, then 0, then 3 sparrows. Which number do you write down?', 'Du kigger fem gange. Du ser 2, så 4, så 1, så 0 og så 3 spurve. Hvilket tal skriver du ned?', 'Miras cinco veces. Ves 2, luego 4, luego 1, luego 0 y luego 3 gorriones. ¿Qué número anotas?'), [
          ['sum', L('10: all of them added up', '10: alle tallene lagt sammen', '10: todos sumados')],
          ['max', L('4: the most at one time', '4: flest på én gang', '4: el mayor número visto a la vez')],
          ['last', L('3: the last look', '3: det sidste kig', '3: el último vistazo')]])
      ] },
      { id: 'try', rail: R.try, title: L('Five looks', 'Fem kig', 'Cinco vistazos'), blocks: [
        P(L('<p>Look at the bird table five times. Each time, tap every bird to count it.</p>',
          '<p>Kig på foderbrættet fem gange. Tryk hver gang på alle fuglene for at tælle dem.</p>',
          '<p>Mira el comedero cinco veces. Cada vez, toca todos los pájaros para contarlos.</p>')),
        LAB('watch', 'feederWatch', L('Count the birds in all five looks.', 'Tæl fuglene alle fem gange.', 'Cuenta los pájaros en los cinco vistazos.')),
        ASK({ id: 'robin', kind: 'choice', q: L('The robin column says 1, 0, 1, 0, 1. Was that three robins?', 'I kolonnen med rødhals står der 1, 0, 1, 0, 1. Var det tre rødhalse?', 'En la columna del petirrojo dice 1, 0, 1, 0, 1. ¿Eran tres petirrojos?'), ans: 'one', opts: [
          ['three', L('Yes, three robins.', 'Ja, tre rødhalse.', 'Sí, tres petirrojos.'), L('Maybe. But you never saw two at the same time. Could it be one robin that came back?', 'Måske. Men du så aldrig to på samme tid. Kunne det være én rødhals, der kom tilbage?', 'Quizá. Pero nunca viste dos a la vez. ¿Podría ser un solo petirrojo que volvía?')],
          ['one', L('We can only be sure of one. It may have come back.', 'Vi kan kun være sikre på én. Den kan være kommet tilbage.', 'Solo hay uno seguro. Quizá volvió.')]],
          right: L('You never saw two robins at the same time. So one robin is all you can be sure of.', 'Du så aldrig to rødhalse på samme tid. Derfor kan du kun være sikker på én rødhals.', 'Nunca viste dos petirrojos a la vez. Así que solo hay uno seguro.') }),
        ASK({ id: 'safe', q: L('Sparrows: 2, 4, 1, 0, 3. How many sparrows can you be sure of?', 'Spurve: 2, 4, 1, 0, 3. Hvor mange spurve kan du være sikker på?', 'Gorriones: 2, 4, 1, 0, 3. ¿Cuántos gorriones hay seguro?'), ans: 4,
          hints: [L('What is the most you saw at the same time?', 'Hvor mange så du højst på samme tid?', '¿Cuántos viste como máximo a la vez?')],
          right: L('4. You saw four at once, so there are at least four.', '4. Du så fire på én gang, så der er mindst fire.', '4. Viste cuatro a la vez, así que hay al menos cuatro.') }),
        SEEN('p1', 'max', { yes: L('Yes. Bird counters write down the most they saw at one time.', 'Ja. Fugletællere skriver det største antal, de så på én gang.', 'Sí. Quienes cuentan aves anotan el mayor número que vieron a la vez.'),
          no: L('Bird counters write down the most they saw at one time. Then no bird is counted twice.', 'Fugletællere skriver det største antal, de så på én gang. Så bliver ingen fugl talt to gange.', 'Quienes cuentan aves anotan el mayor número que vieron a la vez. Así ningún pájaro se cuenta dos veces.') })
      ] },
      { id: 'solve', rail: R.solve, title: L('Make the chart', 'Lav et søjlediagram', 'Haz el gráfico'), blocks: [
        P(L('<p>For each bird, find the biggest number in its column. Build the bars.</p>',
          '<p>Find det største tal i kolonnen for hver fugl. Byg søjlerne.</p>',
          '<p>Para cada pájaro, busca el número más grande de su columna. Construye las barras.</p>')),
        LAB('chart', 'birdChart', L('Make all four bars the right height.', 'Giv alle fire søjler den rigtige højde.', 'Pon las cuatro barras a la altura correcta.')),
        ASK({ id: 'total', q: L('How many birds can you be sure of in all?', 'Hvor mange fugle kan du være sikker på i alt?', '¿Cuántos pájaros hay seguro en total?'), ans: 10,
          hints: [L('Add the four bars: 4 + 3 + 1 + 2.', 'Læg de fire søjler sammen: 4 + 3 + 1 + 2.', 'Suma las cuatro barras: 4 + 3 + 1 + 2.')] }),
        ASK({ id: 'more', q: L('How many more sparrows than blackbirds?', 'Hvor mange flere spurve end solsorte?', '¿Cuántos gorriones más que mirlos hay?'), ans: 2,
          hints: [L('4 sparrows and 2 blackbirds.', '4 spurve og 2 solsorte.', '4 gorriones y 2 mirlos.')] }),
        NOTE(L('Real science', 'Rigtig videnskab', 'Ciencia de verdad'), L('In Britain, people count their garden birds on the same weekend every winter. It began in 1979 as a job for children. Scientists add up all the lists and see which birds need help.', 'I Storbritannien tæller folk havens fugle i den samme weekend hver vinter. Det begyndte i 1979 som en opgave for børn. Forskere lægger alle listerne sammen og ser, hvilke fugle der har brug for hjælp.', 'En Gran Bretaña, mucha gente cuenta los pájaros de su jardín el mismo fin de semana cada invierno. Empezó en 1979 como una tarea para niños y niñas. Después, un equipo científico suma todas las listas y ve qué pájaros necesitan ayuda.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Tell why you do not add up all five looks.', 'Fortæl, hvorfor man ikke lægger alle fem kig sammen.', 'Explica por qué no se suman los cinco vistazos.'),
          starters: L(['The same bird…', 'So I write down…'], ['Den samme fugl …', 'Derfor skriver jeg …'], ['El mismo pájaro…', 'Por eso anoto…']),
          words: L(['same', 'most', 'twice|again'], ['samme', 'flest|største', 'to gange|igen'], ['mismo|misma', 'mayor|máximo|más', 'dos veces|otra vez']) })
      ] }
    ],
    idea: { t: L('Count with care', 'Tæl klogt', 'Cuenta con cuidado'),
      d: L('The same bird can come back many times. So counters write down the most they saw at one time. A good count is one you can trust.', 'Den samme fugl kan komme tilbage mange gange. Derfor skriver fugletællere det største antal, de så på én gang. En god optælling er en, man kan stole på.', 'El mismo pájaro puede volver muchas veces. Por eso se anota el mayor número visto a la vez. Un buen recuento es uno en el que puedes confiar.') },
    away: { t: L('Window count', 'Tælling fra vinduet', 'Recuento desde la ventana'),
      d: L('Watch birds from a window for ten minutes. For each kind, write down the most you see at one time. Every February, people all over the world count birds on the same four days. You can join in.', 'Kig på fugle fra et vindue i ti minutter. Skriv for hver slags fugl, hvor mange du højst ser på én gang. Folk i hele verden tæller fugle på de samme fire dage hvert år i februar. Du kan være med.', 'Observa pájaros desde una ventana durante diez minutos. De cada clase, anota el mayor número que veas a la vez. Cada febrero, gente de todo el mundo cuenta pájaros durante los mismos cuatro días. ¡Tú también puedes participar!') },
    table: L('What else is hard to count because it moves? How would you count it?', 'Hvad er ellers svært at tælle, fordi det bevæger sig? Hvordan ville du tælle det?', '¿Qué más es difícil de contar porque se mueve? ¿Cómo lo contarías?'),
    stretch: { t: L('Next winter', 'Næste vinter', 'El próximo invierno'), blocks: [
      P(L('<p>Last winter you could be sure of 6 sparrows. This winter you can be sure of 4.</p>', '<p>Sidste vinter kunne du være sikker på 6 spurve. Denne vinter kan du være sikker på 4.</p>', '<p>El invierno pasado había seguro 6 gorriones. Este invierno, 4.</p>')),
      ASK({ id: 'xless', q: L('How many fewer sparrows is that?', 'Hvor mange færre spurve er det?', '¿Cuántos gorriones menos son?'), ans: 2 }),
      ASK({ id: 'xgone', q: L('Each winter there are 2 fewer. After how many more winters are there none?', 'Hver vinter bliver der 2 færre. Hvor mange vintre går der, før der ikke er flere tilbage?', 'Cada invierno hay 2 menos. ¿Dentro de cuántos inviernos no habrá ninguno?'), ans: 2,
        hints: [L('4, then 2, then 0.', '4, så 2, så 0.', '4, luego 2, luego 0.')],
        right: L('Two winters. That is why people count every single year.', 'To vintre. Derfor tæller man hvert eneste år.', 'Dos inviernos. Por eso se cuenta todos los años.') })
    ] },
    key: L('The five looks give: sparrows 2, 4, 1, 0, 3; blue tits 1, 2, 2, 0, 3; robins 1, 0, 1, 0, 1; blackbirds 0, 1, 2, 0, 1. The same bird may come back, so only the biggest number in each column is safe: 4, 3, 1 and 2. That makes 10 birds in all, and 2 more sparrows than blackbirds. Extra: 2 fewer, and none left after 2 more winters.',
      'De fem kig giver: spurve 2, 4, 1, 0, 3; blåmejser 1, 2, 2, 0, 3; rødhalse 1, 0, 1, 0, 1; solsorte 0, 1, 2, 0, 1. Den samme fugl kan komme tilbage, så kun det største tal i hver kolonne er sikkert: 4, 3, 1 og 2. Det giver 10 fugle i alt og 2 flere spurve end solsorte. Ekstra: 2 færre, og ingen tilbage efter 2 vintre mere.',
      'Los cinco vistazos dan: gorriones 2, 4, 1, 0, 3; herrerillos 1, 2, 2, 0, 3; petirrojos 1, 0, 1, 0, 1; mirlos 0, 1, 2, 0, 1. El mismo pájaro puede volver, así que solo es seguro el número más grande de cada columna: 4, 3, 1 y 2. En total son 10 pájaros, y 2 gorriones más que mirlos. Extra: 2 menos, y ninguno al cabo de 2 inviernos más.')
  };
});
