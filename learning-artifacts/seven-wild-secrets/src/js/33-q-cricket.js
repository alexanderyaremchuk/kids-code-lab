/* Secret 3: the cricket thermometer. */
DEFS.push(() => {
  const R = RAIL();
  const table = L('Look at your table again. Fewer degrees, fewer chirps.', 'Kig i din tabel igen. Færre grader giver færre pip.', 'Mira otra vez tu tabla. Menos grados, menos chirridos.');
  return {
    id: 'cricket', word: ['cricket', 'fårekylling', 'grillo'],
    short: L('Crickets', 'Fårekyllinger', 'Grillos'), season: L('Summer night', 'Sommeraften', 'Noche de verano'),
    title: L('Can a cricket tell you how warm it is?', 'Kan en fårekylling fortælle dig, hvor varmt det er?', '¿Puede un grillo decirte qué temperatura hace?'),
    skills: L(['Maths', 'Science'], ['Matematik', 'Natur/teknologi'], ['Matemáticas', 'Ciencias']),
    steps: [
      { id: 'look', rail: R.look, title: L('A song in the dark', 'En sang i mørket', 'Un canto en la oscuridad'), blocks: [
        P(L('<p>On summer nights crickets sing. Chirp, chirp, chirp. Some nights the song is slow. Some nights it is fast.</p>',
          '<p>På sommeraftener synger fårekyllingerne. Pip, pip, pip. Nogle aftener går sangen langsomt. Andre aftener går den hurtigt.</p>',
          '<p>En las noches de verano cantan los grillos. Cri, cri, cri. Algunas noches cantan despacio. Otras noches cantan rápido.</p>')),
        PRED('p1', L('On a warm night, how does the cricket sing?', 'Hvordan synger fårekyllingen en varm aften?', 'En una noche calurosa, ¿cómo canta el grillo?'), [
          ['faster', L('Faster', 'Hurtigere', 'Más rápido')], ['slower', L('Slower', 'Langsommere', 'Más despacio')], ['same', L('The same as always', 'Som den plejer', 'Igual que siempre')]])
      ] },
      { id: 'try', rail: R.try, title: L('Count the chirps', 'Tæl pippene', 'Cuenta los chirridos'), blocks: [
        P(L('<p>The recorder draws one mark for each chirp. Record for 8 seconds on three nights. Count the marks.</p>',
          '<p>Båndoptageren tegner ét mærke for hvert pip. Optag i 8 sekunder på tre aftener. Tæl mærkerne.</p>',
          '<p>La grabadora dibuja una marca por cada chirrido. Graba 8 segundos en cada una de las tres noches. Cuenta las marcas.</p>')),
        LAB('rec', 'chirpRecorder', L('Record and count on all three nights.', 'Optag og tæl på alle tre aftener.', 'Graba y cuenta en las tres noches.')),
        SEEN('p1', 'faster'),
        ASK({ id: 'plus', q: L('Look at your table. What do you add to the chirps to get the degrees?', 'Kig i din tabel. Hvilket tal skal du lægge til pippene for at få graderne?', 'Mira tu tabla. ¿Cuánto hay que sumar a los chirridos para obtener los grados?'), ans: 5,
          hints: [L('Cool night: 10 chirps and 15 degrees. What is the difference?', 'Kølig aften: 10 pip og 15 grader. Hvad er forskellen?', 'Noche fresca: 10 chirridos y 15 grados. ¿Cuál es la diferencia?')],
          right: L('Chirps + 5 = degrees. It works on all three nights.', 'Pip + 5 = grader. Det passer alle tre aftener.', 'Chirridos + 5 = grados. Funciona las tres noches.') })
      ] },
      { id: 'solve', rail: R.solve, title: L('The cricket rule', 'Fårekyllingens regel', 'La regla del grillo'), blocks: [
        P(L('<p>Count the chirps in 8 seconds. Add 5. That is the temperature in degrees.</p>',
          '<p>Tæl pippene i 8 sekunder. Læg 5 til. Så har du temperaturen i grader.</p>',
          '<p>Cuenta los chirridos en 8 segundos. Suma 5. Esa es la temperatura en grados.</p>')),
        ASK({ id: 't17', q: L('A cricket chirps 12 times in 8 seconds. How many degrees is it?', 'En fårekylling pipper 12 gange på 8 sekunder. Hvor mange grader er det?', 'Un grillo hace 12 chirridos en 8 segundos. ¿Cuántos grados hace?'), ans: 17, unit: '°C', hints: ['12 + 5'] }),
        ASK({ id: 'back', q: L('It is 23 degrees. How many chirps in 8 seconds?', 'Det er 23 grader. Hvor mange pip på 8 sekunder?', 'Hace 23 grados. ¿Cuántos chirridos en 8 segundos?'), ans: 18,
          hints: [L('Go backwards: take 5 away from 23.', 'Gå baglæns: Træk 5 fra 23.', 'Hazlo al revés: quítale 5 a 23.')],
          right: L('18 chirps. You ran the rule backwards!', '18 pip. Du brugte reglen baglæns!', '18 chirridos. ¡Has usado la regla al revés!') }),
        ASK({ id: 'cold', kind: 'choice', q: L('The night gets colder: from 20 degrees down to 15. What happens to the song?', 'Aftenen bliver koldere: fra 20 grader ned til 15. Hvad sker der med sangen?', 'La noche se enfría: de 20 grados a 15. ¿Qué le pasa al canto?'), ans: 'slow', opts: [
          ['slow', L('It gets slower: from 15 chirps to 10.', 'Den bliver langsommere: fra 15 pip til 10.', 'Se hace más lento: de 15 chirridos a 10.')],
          ['fast', L('It gets faster.', 'Den bliver hurtigere.', 'Se hace más rápido.'), table],
          ['same', L('It stays the same.', 'Den er den samme.', 'Sigue igual.'), table]] }),
        NOTE(L('Why?', 'Hvorfor?', '¿Por qué?'), L('A cricket cannot warm itself. Cold muscles move slowly. Warm muscles move fast.', 'En fårekylling kan ikke varme sig selv. Kolde muskler bevæger sig langsomt. Varme muskler bevæger sig hurtigt.', 'Un grillo no puede calentarse solo. Los músculos fríos se mueven despacio. Los músculos calientes se mueven rápido.')),
        NOTE(L('Good to know', 'Godt at vide', 'Es bueno saberlo'), L('Amos Dolbear wrote down a cricket rule in 1897. The rule is not exact. It fits one kind of cricket in North America best. Other crickets have their own rules.', 'Amos Dolbear skrev en regel for fårekyllinger ned i 1897. Reglen er ikke helt præcis. Den passer bedst på én slags fårekylling i Nordamerika. Andre fårekyllinger har deres egne regler.', 'Amos Dolbear escribió una regla para los grillos en 1897. La regla no es exacta. Funciona mejor con una clase de grillo de Norteamérica. Otros grillos tienen sus propias reglas.'))
      ] },
      { id: 'tell', rail: R.tell, title: L('Tell it', 'Fortæl det', 'Explícalo'), blocks: [
        WRITE({ id: 'explain', q: L('Tell how to find the temperature with a cricket.', 'Fortæl, hvordan man finder temperaturen med en fårekylling.', 'Explica cómo se averigua la temperatura con un grillo.'),
          starters: L(['First I count…', 'Then I add…'], ['Først tæller jeg …', 'Så lægger jeg …'], ['Primero cuento…', 'Luego sumo…']),
          words: L(['count', 'chirp', 'add|plus'], ['tæller|tælle|tæl', 'pip', 'lægger|lægge|læg|plus'], ['contar|cuento|cuenta', 'chirrido', 'sumar|sumo|suma|más']) })
      ] }
    ],
    idea: { t: L('A rule turns one number into another', 'En regel laver ét tal om til et andet', 'Una regla convierte un número en otro'),
      d: L('Count the chirps, add 5, and you have the temperature. A rule like that is called a formula.', 'Tæl pippene, læg 5 til, og du har temperaturen. Sådan en regel kaldes en formel.', 'Cuenta los chirridos, suma 5 y tienes la temperatura. Una regla así se llama fórmula.') },
    away: { t: L('Night listening', 'Lyt til natten', 'Escucha la noche'),
      d: L('On a warm summer evening, listen for a cricket or a grasshopper. Count its chirps for 8 seconds. Try again on a cooler evening. Is it slower?', 'Lyt efter en fårekylling eller en græshoppe en varm sommeraften. Tæl dens pip i 8 sekunder. Prøv igen en køligere aften. Går det langsommere?', 'En una noche calurosa de verano, escucha un grillo o un saltamontes. Cuenta sus chirridos durante 8 segundos. Prueba otra vez una noche más fresca. ¿Va más despacio?') },
    table: L('What else changes when it gets warmer? Think of ice cream, plants and people.', 'Hvad ændrer sig ellers, når det bliver varmere? Tænk på is, planter og mennesker.', '¿Qué más cambia cuando hace más calor? Piensa en los helados, las plantas y las personas.'),
    stretch: { t: L('A rule machine', 'En regelmaskine', 'Una máquina de reglas'), blocks: [
      P(L('<p>This machine has another rule: double the number, then add 1.</p>', '<p>Denne maskine har en anden regel: Gang tallet med 2, og læg så 1 til.</p>', '<p>Esta máquina tiene otra regla: multiplica el número por 2 y luego suma 1.</p>')),
      ASK({ id: 'xin', q: L('You put in 7. What comes out?', 'Du putter 7 i. Hvad kommer der ud?', 'Metes un 7. ¿Qué sale?'), ans: 15, hints: [L('7 doubled is 14. Then add 1.', '7 gange 2 er 14. Læg så 1 til.', '7 por 2 son 14. Luego suma 1.')] }),
      ASK({ id: 'xout', q: L('Out comes 21. What went in?', 'Der kommer 21 ud. Hvilket tal blev puttet i?', 'Sale un 21. ¿Qué número entró?'), ans: 10, hints: [L('Go backwards: first take away 1, then halve.', 'Gå baglæns: Træk først 1 fra, og del så med 2.', 'Hazlo al revés: primero quita 1 y luego divide entre 2.')],
        right: L('10. Doubled is 20, plus 1 is 21.', '10. For 10 gange 2 er 20, og 20 plus 1 er 21.', '10. Por 2 son 20, más 1 son 21.') })
    ] },
    key: L('Warmer nights give faster chirping. The three recordings have 10, 15 and 20 chirps in 8 seconds, at 15, 20 and 25 °C, so the rule is chirps + 5 = degrees. 12 chirps: 17 °C. 23 °C: 18 chirps. A colder night means a slower song. Extra: 7 gives 15, and 21 came from 10.',
      'Varmere aftener giver hurtigere pippen. De tre optagelser har 10, 15 og 20 pip på 8 sekunder ved 15, 20 og 25 °C, så reglen er pip + 5 = grader. 12 pip: 17 °C. 23 °C: 18 pip. En koldere aften giver en langsommere sang. Ekstra: 7 giver 15, og 21 kom fra 10.',
      'Las noches más cálidas dan un canto más rápido. Las tres grabaciones tienen 10, 15 y 20 chirridos en 8 segundos, a 15, 20 y 25 °C, así que la regla es chirridos + 5 = grados. 12 chirridos: 17 °C. 23 °C: 18 chirridos. Una noche más fría da un canto más lento. Extra: 7 da 15, y 21 salió de 10.')
  };
});
