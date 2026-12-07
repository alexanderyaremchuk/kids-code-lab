/* Play 3: the heart. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'heart', word: ['heart', 'hjerte', 'corazón'],
    short: L('Heart', 'Hjerte', 'Corazón'), where: L('Your body', 'Din krop', 'Tu cuerpo'),
    title: L('What does your heart do when you play?', 'Hvad laver dit hjerte, når du spiller?', '¿Qué hace tu corazón cuando juegas?'),
    skills: L(['Science', 'Maths', 'PE'], ['Natur/teknologi', 'Matematik', 'Idræt'], ['Ciencias', 'Matemáticas', 'Educación Física']),
    steps: [
      { id: 'look', rail: R.look, title: L('Find your pulse', 'Find din puls', 'Búscate el pulso'), blocks: [
        P(L('<p>Your heart is a pump. Each beat pushes blood around your body. You can feel the beats with your fingers. That is your pulse.</p>',
          '<p>Dit hjerte er en pumpe. Hvert slag skubber blod rundt i kroppen. Du kan mærke slagene med fingrene. Det er din puls.</p>',
          '<p>Tu corazón funciona como una bomba de agua. Cada latido empuja la sangre por todo el cuerpo. Puedes notar los latidos con los dedos. Eso es tu pulso.</p>')),
        FIGB('pulse', L('Press gently with two fingertips. Wait for a soft tap, tap, tap. You can also try the side of your neck.',
          'Tryk let med to fingerspidser. Vent på et blødt bank, bank, bank. Du kan også prøve på siden af halsen.',
          'Aprieta suavemente con las yemas de dos dedos. Espera a notar un toc, toc, toc suave. También puedes probar en un lado del cuello.')),
        PRED('p1', L('You jump 30 times on the spot. What does your pulse do?', 'Du hopper 30 gange på stedet. Hvad gør din puls?', 'Das 30 saltos en el mismo lugar. ¿Qué hace tu pulso?'), [
          ['faster', L('It gets faster', 'Den bliver hurtigere', 'Se acelera')],
          ['slower', L('It gets slower', 'Den bliver langsommere', 'Se hace más lento')],
          ['same', L('It stays the same', 'Den er den samme', 'Sigue igual')]])
      ] },
      { id: 'try', rail: R.try, title: L('Count your own heartbeats', 'Tæl dine egne hjerteslag', 'Cuenta tus propios latidos'), blocks: [
        P(L('<p>Count your beats for 15 seconds. First sitting still. Then straight after 30 jumps. The page keeps the time.</p>',
          '<p>Tæl dine slag i 15 sekunder. Først, mens du sidder stille. Så lige efter 30 hop. Siden holder øje med tiden.</p>',
          '<p>Cuenta tus latidos durante 15 segundos. Primero sin moverte. Luego, justo después de 30 saltos. La página lleva el tiempo.</p>')),
        LAB('pulse', 'pulseLab', L('Count at rest and after jumping. Then do the three sums.', 'Tæl i hvile og efter hoppene. Regn så de tre regnestykker.', 'Cuenta en reposo y después de saltar. Luego haz las tres cuentas.'), { tag: L('Your own numbers', 'Dine egne tal', 'Tus propios números') }),
        SEEN('p1', 'faster'),
        NOTE(L('Why?', 'Hvorfor?', '¿Por qué?'), L('Working muscles need more oxygen. The blood carries it. So your heart beats faster, to send more blood.',
          'Muskler, der arbejder, skal bruge mere ilt. Blodet bringer ilten ud. Derfor slår dit hjerte hurtigere, så der kommer mere blod frem.',
          'Los músculos que trabajan necesitan más oxígeno. La sangre lo lleva. Por eso tu corazón late más rápido: para mandar más sangre.'))
      ] },
      { id: 'solve', rail: R.solve, title: L('After the run', 'Efter løbeturen', 'Después de correr'), blocks: [
        P(L('<p>A runner stops and sits down. A friend counts the runner’s pulse once a minute.</p>',
          '<p>En løber stopper og sætter sig ned. En ven tæller løberens puls én gang i minuttet.</p>',
          '<p>Alguien deja de correr y se sienta. Otra persona le cuenta el pulso una vez por minuto.</p>')),
        FIGB('recovery', L('The numbers are made up, so that they are easy to read.', 'Tallene er opdigtede, så de er lette at læse.', 'Los números son inventados para que se lean fácilmente.')),
        ASK({ id: 'drop1', q: L('How many beats does the pulse drop in the first minute?', 'Hvor mange slag falder pulsen i det første minut?', '¿Cuántos latidos baja el pulso en el primer minuto?'), ans: 20, hints: ['140 − 120'] }),
        ASK({ id: 'when', kind: 'choice', q: L('When does the pulse fall fastest?', 'Hvornår falder pulsen hurtigst?', '¿Cuándo baja más rápido el pulso?'), ans: 'first', opts: [
          ['first', L('In the first minute', 'I det første minut', 'En el primer minuto')],
          ['last', L('In the last minute', 'I det sidste minut', 'En el último minuto'), L('From minute 4 to minute 5 it does not fall at all.', 'Fra minut 4 til minut 5 falder den slet ikke.', 'Del minuto 4 al minuto 5 no baja nada.')],
          ['even', L('The same every minute', 'Lige hurtigt hvert minut', 'Lo mismo cada minuto'), L('Work out each drop: 140 to 120, then 120 to 105, then 105 to 95…', 'Regn hvert fald ud: fra 140 til 120, så fra 120 til 105, så fra 105 til 95 …', 'Calcula cada bajada: de 140 a 120, luego de 120 a 105, luego de 105 a 95…')]],
          right: L('It drops 20, then 15, then 10, then 5. Fast at first, then slower and slower.', 'Den falder 20, så 15, så 10, så 5. Først hurtigt, så langsommere og langsommere.', 'Baja 20, luego 15, luego 10, luego 5. Primero rápido, después cada vez más despacio.') }),
        ASK({ id: 'rest', q: L('The pulse stops falling at 90. After how many minutes does it get there?', 'Pulsen holder op med at falde ved 90. Efter hvor mange minutter når den derned?', 'El pulso deja de bajar en 90. ¿Después de cuántos minutos llega ahí?'), ans: 4, unit: L('minutes', 'minutter', 'minutos'),
          hints: [L('Find the first bar that says 90.', 'Find den første søjle, der viser 90.', 'Busca la primera barra que marca 90.')] }),
        NOTE(L('Good to know', 'Godt at vide', 'Para saber más'), L('The heart is a muscle. Using it makes it stronger. The World Health Organization says that children should move for at least 60 minutes a day, hard enough to make the heart beat faster. Playing counts.',
          'Hjertet er en muskel. Den bliver stærkere, når den bliver brugt. Verdenssundhedsorganisationen WHO siger, at børn bør røre sig mindst 60 minutter om dagen, så meget, at hjertet slår hurtigere. Leg tæller med.',
          'El corazón es un músculo. Cuanto más se usa, más fuerte se hace. La Organización Mundial de la Salud dice que a tu edad conviene moverse al menos 60 minutos al día, lo bastante para que el corazón lata más rápido. Jugar también cuenta.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Tell what your heart does when you move, and why.', 'Fortæl, hvad dit hjerte gør, når du bevæger dig, og hvorfor.', 'Explica qué hace tu corazón cuando te mueves, y por qué.'),
          starters: L(['When I jump, my heart…', 'It does that because…'], ['Når jeg hopper, slår mit hjerte …', 'Det gør det, fordi …'], ['Cuando salto, mi corazón…', 'Lo hace porque…']),
          words: L(['faster|fast', 'blood', 'muscle', 'oxygen'], ['hurtig', 'blod', 'muskel|muskl', 'ilt'], ['rápido|rápida|rapido|rapida|deprisa|aprisa|aceler', 'sangre', 'músculo|musculo', 'oxígeno|oxigeno']) })
      ] }
    ],
    idea: { t: L('Put a number on it', 'Sæt tal på', 'Ponle un número'),
      d: L('“Faster” is a feeling. “60 more beats a minute” is a measurement. When you put a number on something, you can compare: at rest and after jumping, today and next month.',
        '»Hurtigere« er en fornemmelse. »60 flere slag i minuttet« er en måling. Når du sætter tal på noget, kan du sammenligne: i hvile og efter hop, i dag og om en måned.',
        '«Más rápido» es una sensación. «60 latidos más por minuto» es una medida. Cuando le pones un número a algo, puedes comparar: en reposo y después de saltar, hoy y dentro de un mes.') },
    away: { t: L('Another heart', 'Et andet hjerte', 'Otro corazón'),
      d: L('Ask a grown-up to sit still. Count their pulse for 15 seconds and work out the beats in a minute. Count again after they have walked up some stairs.',
        'Få en voksen til at sidde stille. Tæl den voksnes puls i 15 sekunder, og regn ud, hvor mange slag det er på et minut. Tæl igen, når den voksne har gået op ad en trappe.',
        'Pide a una persona adulta que se quede sentada. Cuéntale el pulso durante 15 segundos y calcula los latidos por minuto. Cuenta otra vez cuando haya subido unas escaleras.') },
    table: L('Sometimes your heart beats fast even when you are sitting still. When does that happen? What do you think is going on?',
      'Nogle gange slår dit hjerte hurtigt, selvom du sidder stille. Hvornår sker det? Hvad tror du, der foregår?',
      'A veces tu corazón late rápido aunque no te muevas. ¿Cuándo pasa eso? ¿Qué crees que está ocurriendo?'),
    stretch: { t: L('Mouse and elephant', 'Mus og elefant', 'Ratón y elefante'), blocks: [
      P(L('<p>An elephant’s heart beats about 30 times a minute. A mouse’s heart beats about 600 times a minute.</p>',
        '<p>Hjertet hos en elefant slår cirka 30 gange i minuttet. Hjertet hos en mus slår cirka 600 gange i minuttet.</p>',
        '<p>El corazón de un elefante late unas 30 veces por minuto. El de un ratón, unas 600 veces por minuto.</p>')),
      ASK({ id: 'xmouse', q: L('How many times does the mouse’s heart beat while the elephant’s heart beats once?', 'Hvor mange gange slår musens hjerte, mens elefantens hjerte slår én gang?', '¿Cuántas veces late el corazón del ratón mientras el del elefante late una vez?'), ans: 20,
        hints: [L('How many 30s are there in 600?', 'Hvor mange gange går 30 op i 600?', '¿Cuántas veces cabe 30 en 600?'), L('30 × 10 = 300. Double it.', '30 · 10 = 300. Find det dobbelte.', '30 × 10 = 300. Calcula el doble.')] }),
      ASK({ id: 'xten', q: L('How many times does the elephant’s heart beat in 10 minutes?', 'Hvor mange gange slår elefantens hjerte på 10 minutter?', '¿Cuántas veces late el corazón del elefante en 10 minutos?'), ans: 300, hints: [L('30 × 10', '30 · 10', '30 × 10')] })
    ] },
    key: L('The pulse rises with movement: working muscles need more oxygen, so the heart sends more blood. The child’s own sums are the resting count × 4, the count after jumping × 4, and the difference (with the sample numbers: 80, 140 and 60). In the made-up chart the pulse drops 20 beats in the first minute, falls fastest at the start and reaches 90 after 4 minutes. Extra: 600 ÷ 30 = 20, and 30 × 10 = 300.',
      'Pulsen stiger, når man bevæger sig: Muskler, der arbejder, skal bruge mere ilt, så hjertet sender mere blod ud. Barnets egne regnestykker er hviletallet · 4, tallet efter hoppene · 4 og forskellen (med eksempeltallene: 80, 140 og 60). I det opdigtede diagram falder pulsen 20 slag i det første minut, falder hurtigst i begyndelsen og når 90 efter 4 minutter. Ekstra: 600 : 30 = 20, og 30 · 10 = 300.',
      'El pulso sube con el movimiento: los músculos que trabajan necesitan más oxígeno, así que el corazón manda más sangre. Las cuentas propias son el número en reposo × 4, el número después de saltar × 4 y la diferencia (con los números de ejemplo: 80, 140 y 60). En el gráfico inventado, el pulso baja 20 latidos en el primer minuto, baja más rápido al principio y llega a 90 a los 4 minutos. Extra: 600 ÷ 30 = 20, y 30 × 10 = 300.')
  };
});
