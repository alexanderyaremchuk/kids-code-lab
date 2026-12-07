/* Thing 2 in Danish: Caesar's cipher and Al-Kindi's letter counting. The secret messages are Danish and avoid æ, ø and å,
   because the wheel has the 26 letters A to Z. E is the most common letter in Danish too. */
const MSG1_DA = 'BRING KORTENE TIL HAVNEN VED SOLOPGANG';
const MSG2_DA = 'EN KLOG MAND I BAGDAD KAN TYDE ALLE HEMMELIGE BREVE';
const MSG3_DA = 'TIL DIG, DER TYDER DETTE BREV: ETHVERT SPROG HAR BOGSTAVER, DET BRUGER MEGET MERE END ANDRE. I DANSK ER DET BOGSTAVET E, DER DUKKER OP FLEST GANGE. FIND DET BOGSTAV, DER ER FLEST AF I EN HEMMELIG BESKED. DERMED HAR DU FUNDET VEJEN IND. HEMMELIGHEDEN VAR GEMT I SELVE BESKEDEN HELE TIDEN.';
QUESTS.da.push({
  id: 'code', short: 'Koden', title: 'Læs en hemmelig besked uden nøglen',
  who: 'Julius Cæsar og Al-Kindi', where: 'Rom og Bagdad', when: '50 f.Kr. og 850 e.Kr.', skills: ['Kodning', 'Logik', 'Matematik', 'Historie'],
  steps: [
    { id: 'caesar', rail: 'Fortælling', title: 'Cæsars hemmelige alfabet', blocks: [
      P(`<p>Julius Cæsar havde hære spredt ud over hele Europa. Hans ordrer blev bragt ud af sendebud, og et sendebud kunne blive taget til fange. Derfor skrev Cæsar med et hemmeligt alfabet.</p>
<p>En romersk forfatter fortæller, at hans trick var at rykke hvert bogstav tre pladser frem. A blev skrevet som D, B som E og så videre. Den, der stjal brevet, så kun volapyk.</p>
<p>Dette hjul rykker bogstaverne for dig. Den ydre ring viser de rigtige bogstaver. Den farvede ring viser de hemmelige bogstaver, der står i stedet for dem. Hjulet har de 26 bogstaver fra A til Z. Æ, ø og å er ikke med, for dem brugte Cæsar ikke: Han skrev på latin.</p>`),
      LAB('wheel1', 'cipherWheel', 'Drej hjulet hen på Cæsars indstilling, 3, og læs beskeden.', { plain: MSG1_DA, shift: 3, intro: 'Cæsars indstilling var 3. Drej hjulet, indtil A bliver skrevet som D. Tryk så på »Jeg kan læse den!«' }),
      ASK({ id: 'where', kind: 'word', q: 'Hvor skal kortene bringes hen? Ét ord.', ans: ['HAVNEN', 'HAVN', 'TIL HAVNEN'],
        hints: ['Læs den nederste linje under hjulet. Hvilket ord er et sted?'], right: 'Til havnen, ved solopgang. Du har lige læst en besked i en 2.000 år gammel kode.' }),
      ASK({ id: 'wrap', kind: 'choice', q: 'Med Cæsars indstilling har bogstaverne X, Y og Z ikke flere pladser at rykke hen på. Hvad gør hjulet ved dem?', ans: 'wrap', opts: [
        ['same', 'Det lader dem være, som de er.', 'Kig på hjulet ved X, Y og Z. Hvert af dem har stadig et hemmeligt bogstav under sig.'],
        ['wrap', 'Det begynder forfra: X bliver skrevet som A, Y som B og Z som C.'],
        ['drop', 'Det udelader dem i beskeden.', 'Alle bogstaver har en makker på hjulet. Kig ved X, Y og Z.']],
        right: 'Alfabetet bliver bøjet til en cirkel, ligesom et ur, der går fra 12 tilbage til 1. Man kan kalde det ur-regning. Matematikere kalder det modulo-regning.' })
    ] },
    { id: 'force', rail: 'Bryd den', title: 'Et stjålet brev', blocks: [
      PRED('p1', 'En spion stjæler et af Cæsars breve, men kender ikke hjulets indstilling. Er hemmeligheden i sikkerhed?', [
        ['safe', 'Ja. Uden tallet kan ingen læse det.'],
        ['unsafe', 'Nej. Der er kun få indstillinger at prøve.'],
        ['short', 'Kun hvis beskeden er meget kort.']]),
      P(`<p>Du er spionen. Dette brev er skrevet med en indstilling, som ingen har fortalt dig.</p>`),
      LAB('wheel2', 'cipherWheel', 'Find den indstilling, der giver mening, og tryk så på »Jeg kan læse den!«', { plain: MSG2_DA, shift: 11, count: true, intro: 'Ingen har fortalt dig indstillingen. Drej hjulet, og hold øje med rigtige ord.' }),
      ASK({ id: 'city', kind: 'word', q: 'Hvilken by nævner beskeden?', ans: ['BAGDAD', 'BAGHDAD'], right: 'Bagdad. Dér skal du hen om et øjeblik.' }),
      ASK({ id: 'keys', q: 'Hjulet har 26 stillinger, og én af dem ændrer ingenting. Hvor mange forskellige hemmelige indstillinger har Cæsars kode?', ans: 25, unit: 'indstillinger',
        hints: ['Indstilling 0 skriver A som A. Det skjuler ingenting.'],
        right: 'Kun 25. En tålmodig spion kan nå at prøve dem alle sammen inden frokost. At prøve hver eneste mulige nøgle har et navn: <b>brute force</b>, eller »rå kraft«.' }),
      SEEN('p1', 'unsafe')
    ] },
    { id: 'count', rail: 'Tæl', title: 'Låsen med alt for mange nøgler', blocks: [
      P(`<p>Senere blev kodemagerne snedigere. De holdt op med bare at rykke alfabetet og blandede det i stedet helt. A kunne blive skrevet som Q, B som F, uden noget mønster overhovedet.</p>
<p>Nu er antallet af mulige nøgler ikke 25. Det er omkring 400 millioner milliarder milliarder. En computer, der afprøvede en milliard nøgler i sekundet, ville skulle bruge omtrent lige så lang tid, som universet har eksisteret. I århundreder troede man, at sådan en kode aldrig kunne brydes.</p>
<p>Men omkring år 850 lagde en lærd mand i Bagdad ved navn Al-Kindi mærke til noget ved selve sproget. Han skrev det ned i den ældste bog om kodebrydning, vi kender. Hans idé virker også på Cæsars kode, så prøv den dér først.</p>`),
      LAB('count', 'freqCount', 'Find det bogstav, der er flest af i den hemmelige besked.', { plain: MSG3_DA, shift: 7 }),
      P(`<p>På dansk er E næsten altid det bogstav, der bliver brugt mest. Det bogstav, der er flest af i den hemmelige besked, er derfor nok <em>et forklædt E</em>.</p>`),
      FIGB('alphaStrip'),
      ASK({ id: 'steps', q: 'I denne besked er E blevet skrevet som L. Hvor mange pladser frem i alfabetet er det?', ans: 7, unit: 'pladser',
        hints: ['Tæl hoppene på billedet: fra E til F er ét, fra F til G er to …'], right: 'Syv. Én optælling, og du har hjulets indstilling. Du behøver ikke at prøve alle 25.' }),
      LAB('wheel3', 'cipherWheel', 'Stil hjulet på det tal, du fandt, og læs brevet fra den lærde mand.', { plain: MSG3_DA, shift: 7, intro: 'Stil hjulet på det tal, du regnede ud. Tryk så på »Jeg kan læse den!«' })
    ] },
    { id: 'limits', rail: 'Grænser', title: 'Når tricket slår fejl', blocks: [
      P(`<p>En god detektiv ved, hvornår man kan stole på en metode. Her er en meget kort hemmelig seddel: <b>PLQ NDQLQ</b>. Det bogstav, der er flest af, er Q.</p>
<p>Tælletricket siger, at Q må være E. Det giver indstillingen 12, og så står der <b>DZE BREZE</b> på sedlen. Volapyk. Den rigtige seddel var skrevet med indstilling 3, og der stod <b>MIN KANIN</b>.</p>`),
      ASK({ id: 'short', kind: 'choice', q: 'Hvorfor slog tælletricket fejl denne gang?', ans: 'small', opts: [
        ['wheel', 'Hjulet var i stykker.', 'Hjulet virker på samme måde hver gang. Se på, hvor lang sedlen er.'],
        ['small', 'Sedlen er for kort til, at sprogets vaner kan nå at vise sig.'],
        ['never', 'E er slet ikke det mest brugte bogstav på dansk.', 'I lange danske tekster vinder E med lethed. Otte bogstaver er ikke en lang tekst.']],
        right: 'Otte bogstaver er en meget lille stikprøve. Et sprogs vaner viser sig først, når der er masser af tekst, ligesom ti terningkast fortæller mindre end tusind.' }),
      ASK({ id: 'h', q: 'I en anden <em>lang</em> besked er H det bogstav, der er flest af. Hvilken indstilling har hjulet nok stået på?', ans: 3, hints: ['Hvor mange pladser er der fra E til H? E, F, G, H.'], right: 'Tre: Cæsars egen indstilling.' })
    ] },
    { id: 'explain', rail: 'Forklar', title: 'Sig det på din måde', blocks: [
      WRITE({ id: 'explain', q: 'Forklar, hvordan man kan læse en hemmelig besked, når ingen har fortalt en, hvad nøglen er.',
        starters: ['Først tæller jeg…', 'Det bogstav, der er flest af, er nok…', 'Det virker, fordi…', 'Det slår fejl, når…'], words: ['tælle|tæl|talt', 'bogstav', 'fordi'] })
    ] }
  ],
  idea: { t: 'Vaner efterlader fingeraftryk', d: 'Ethvert sprog har vaner, for eksempel at bruge E mere end noget andet bogstav. En kode kan skjule bogstaverne, men den kan ikke skjule vanerne. Hvis man tæller omhyggeligt, kommer det skjulte mønster frem.' },
  away: { t: 'En seddel i kode', d: 'Skriv en kort hemmelig seddel til nogen derhjemme med din egen indstilling af hjulet. Giv dem først tallet, når de har gjort sig fortjent til det. Eller lad dem prøve at bryde koden.' },
  table: 'Koder holder på hemmeligheder. Hvornår er det rigtigt at holde på en hemmelighed? Hvornår er det forkert?',
  stretch: { t: 'Skriv til din makker i kode', blocks: [
    P(`<p>Lav en rigtig kodet besked til en anden opdager eller en voksen. Byt så, og læs den besked, du får tilbage.</p>`),
    LAB('tool', 'cipherTool', 'Skriv en besked på mindst tre bogstaver i kode.', { tag: 'Værktøj' })
  ] },
  key: 'Besked 1 (indstilling 3) slutter med »til havnen ved solopgang«. Besked 2 (indstilling 11) nævner Bagdad. Cæsars kode har 25 brugbare indstillinger. I den lange besked er L det bogstav, der er flest af, og fra E til L er der 7 pladser. Godt spørgsmål: »Ville det virke at tælle bogstaver i en besked på engelsk?« (Ja. E er også det mest brugte bogstav på engelsk.)'
});
