/* Thing 6 in Danish: John Harrison and longitude. */
QUESTS.da.push({
  id: 'ship', short: 'Skibet', title: 'Find et skib på et tomt hav',
  who: 'John Harrison', where: 'England og Atlanterhavet', when: '1730 til 1761', skills: ['Matematik', 'Natur/teknologi', 'Geografi', 'Historie'],
  steps: [
    { id: 'story', rail: 'Fortælling', title: 'Faret vild til havs', blocks: [
      P(`<p>En tåget nat i 1707 sejlede fire britiske krigsskibe på klipperne ved Scillyøerne. Mere end tusind søfolk kom aldrig hjem. Flådens officerer havde troet, at de var i sikkert, åbent farvand.</p>
<p>Søfolk kunne regne ud, hvor langt mod nord eller syd de var, ud fra Solens og stjernernes højde på himlen. Men ingen i hele verden kunne til søs måle, hvor langt de var sejlet mod <em>øst eller vest</em>. Parlamentet udlovede en formue, op til 20.000 pund, til den, der kunne løse problemet.</p>
<p>De fleste eksperter var sikre på, at svaret stod skrevet i stjernerne. Men John Harrison, en tømrer fra en landsby, fik en anden idé. Han mente, at svaret var et ur. For at forstå det skal du begynde med Jorden, der drejer rundt.</p>`),
      LAB('spin', 'spinEarth', 'Sørg for, at det bliver middag på linjen 45° V og derefter på linjen 30° Ø.'),
      ASK({ id: 'perhour', q: 'Jorden drejer en hel omgang, 360°, på 24 timer. Hvor mange grader drejer den på én time?', ans: 15, unit: 'grader',
        hints: ['Fordel 360 ligeligt på 24 timer.', 'Hvor langt flyttede middagen sig i forsøget, hver gang du trykkede på »+ 1 time«?'],
        right: '15° hver time. Middagen fejer mod vest rundt om Jorden i det samme rolige tempo.' })
    ] },
    { id: 'noon', rail: 'Forsøg', title: 'Middag på skibet', blocks: [
      PRED('p1', 'Dit skib har et ur med, som stadig viser, hvad klokken er i Greenwich i England. I det øjeblik Solen står højest over dit skib, viser uret 2 om eftermiddagen. Hvor er skibet?', [
        ['east', 'Øst for Greenwich.'], ['west', 'Vest for Greenwich.'], ['unknown', 'Det kan ingen vide ud fra det.']]),
      ASK({ id: 'two', q: 'Solen stod højest over Greenwich klokken 12:00. Nu viser uret 14:00, og Solen står højest over dig. Hvor mange grader har Jorden drejet i mellemtiden?', ans: 30, unit: 'grader',
        hints: ['Der er gået to timer. Jorden drejer 15° i hver af dem.'], right: '30°. Skibet er altså 30° fra Greenwich, på den side, som middagen når senere: mod vest.' }),
      SEEN('p1', 'west', { yes: 'Mod vest, ja. Middagen nåede Greenwich først og nåede dig to timer senere.', no: 'Det er mod vest. Middagen nåede Greenwich først og nåede dig to timer senere, og middagen bevæger sig mod vest. Et ur, der viser Greenwich-tid, kan altså finde længdegraden.' }),
      P(`<p>Prøv det nu rigtigt. Skibet har forladt Portsmouth, og tågen har lagt sig tæt over havet.</p>`),
      LAB('fogA', 'fogVoyage', 'Find skibet to gange.', { legs: [0, 1] })
    ] },
    { id: 'minutes', rail: 'Løs den', title: 'Minutterne tæller', blocks: [
      P(`<p>Et skib ligger sjældent lige på en pæn 15°-linje. Du har brug for en finere regel.</p>`),
      ASK({ id: 'permin', q: 'Jorden drejer 15° på 60 minutter. Hvor mange minutter er den om at dreje 1°?', ans: 4, unit: 'minutter',
        hints: ['Fordel 60 minutter på 15 grader.'], right: 'Fire minutter for hver grad. 20 minutter på uret betyder altså 5° på kortet.' }),
      LAB('fogB', 'fogVoyage', 'Få skibet frem til Jamaica.', { legs: [2, 3] }),
      ASK({ id: 'err', q: 'Forestil dig, at skibets ur er kommet til at gå 4 minutter forkert. Hvor mange grader forkert er din position så?', ans: 1, unit: 'grad',
        right: 'Én grad. Nær ækvator er det omkring 111 km: nok til at sejle forbi en ø eller ramme en i mørket. Et ur til længdegrader skulle gå næsten perfekt i månedsvis på et skib, der rullede og var drivvådt, i både varme og kulde. Et pendulur var ubrugeligt til søs, fordi bølgerne kastede rundt med pendulet.' })
    ] },
    { id: 'explain', rail: 'Forklar', title: 'Tømrerens ur', blocks: [
      P(`<p>Harrison arbejdede med problemet i mere end tredive år og byggede fire søure. Det sidste, som blev kaldt H4, lignede et kæmpestort lommeur. I 1761 sejlede det fra England til Jamaica sammen med hans søn William. Da det blev tjekket dér, 81 dage efter at det var blevet stillet, gik H4 fem sekunder forkert.</p>`),
      ASK({ id: 'five', kind: 'choice', q: 'Et ur, der går 4 minutter forkert, giver en fejl på omkring 111 km. Cirka hvor stor en fejl giver 5 sekunder?', ans: 'two', opts: [
        ['two', 'Omkring 2 km'], ['twenty', 'Omkring 20 km', '4 minutter er 240 sekunder. Fem sekunder er cirka 1/50 af det.'], ['hundred', 'Omkring 100 km', '4 minutter er 240 sekunder. Fem sekunder er cirka 1/50 af det.']],
        hints: ['4 minutter er 240 sekunder. 5 sekunder er cirka 1/50 af det. Hvad er 1/50 af 111 km?'],
        right: 'Omkring 2 km, efter en tur over et helt ocean. Alligevel blev eksperterne i priskomitéen ved med at finde grunde til ikke at give en tømrer hele belønningen. Harrison var 80 år, da kong Georg 3. tog hans parti, og Parlamentet omsider belønnede ham.' }),
      WRITE({ id: 'explain', q: 'Forklar, hvordan et ur kan fortælle en sømand, hvor skibet er.',
        starters: ['Jorden drejer…', 'Når det er middag på skibet…', 'Uret hjemmefra viser…', 'Derfor må skibet være…'], words: ['middag', 'Greenwich', 'grader|grad', 'fordi'] })
    ] }
  ],
  idea: { t: 'Byt et spørgsmål, du ikke kan svare på, ud med et, du kan', d: '»Hvor langt mod vest er jeg?« kunne man ikke svare på til søs. »Hvad er klokken derhjemme lige nu?« kunne man godt, hvis uret var godt nok. De to spørgsmål har det samme svar. At lave et svært spørgsmål om til et lettere, der passer til det, er et af de bedste tricks, en tænker har.' },
  away: { t: 'Find en tidszone', d: 'Find en by, hvor urene er tre timer bagud i forhold til dit. Cirka hvor mange grader vest for dig burde den ligge? Tjek på en globus eller et kort. Prøv så med en by, hvor urene er foran.' },
  table: 'Eksperterne var sikre på, at en tømrer fra en landsby ikke kunne slå dem, og der gik mange år, før de indrømmede, at han havde gjort det. Hvorfor er det så svært at sige »jeg tog fejl«? Hvem kender du, der er god til det?',
  stretch: { t: 'Hvilken vej denne gang?', blocks: [
    P(`<p>På en anden rejse står Solen højest over skibet, når Greenwich-uret viser <b>09:40</b>.</p>`),
    ASK({ id: 'xside', kind: 'choice', q: 'Er skibet øst eller vest for Greenwich?', ans: 'east', opts: [['east', 'Øst'], ['west', 'Vest', 'I Greenwich er det stadig formiddag. Hvilken side af Jorden får middag først?']],
      right: 'Øst. Middagen nåede skibet, før den nåede Greenwich.' }),
    ASK({ id: 'xdeg', q: 'Hvor mange grader?', ans: 35, unit: 'grader', hints: ['Der er stadig 2 timer og 20 minutter til middag i Greenwich.', '2 timer er 30°. 20 minutter er 5°.'], right: '35° øst. Det er omtrent Jerusalems længdegrad.' })
  ] },
  key: '360 : 24 = 15° i timen og 4 minutter for hver grad. Hvis uret er foran skibets middag, er skibet mod vest. Rejsen: 13:00 er 15° V, 15:00 er 45° V, 16:20 er 65° V, 17:08 er 77° V. En fejl på 4 minutter er 1°, omkring 111 km ved ækvator; 5 sekunder er omkring 2 km. Ekstra: 35° Ø. Godt spørgsmål: »Hvorfor kunne et pendulur ikke løse problemet?«'
});
