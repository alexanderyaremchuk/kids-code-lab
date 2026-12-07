/* Thing 1 in Danish: Eratosthenes measures the Earth. Same ids as the English quest, so progress carries across languages. */
QUESTS.da.push({
  id: 'earth', short: 'Jorden', title: 'Mål hele Jorden med en pind',
  who: 'Eratosthenes', where: 'Alexandria, Egypten', when: 'ca. 240 f.Kr.', skills: ['Matematik', 'Natur/teknologi', 'Historie'],
  steps: [
    { id: 'story', rail: 'Fortælling', title: 'Bibliotekaren og brønden', blocks: [
      FIGB('well'),
      P(`<p>For mere end 2.200 år siden var der en mand ved navn Eratosthenes, som ledede verdens største bibliotek. Det lå i byen Alexandria i Egypten. Han læste alle de skriftruller, han kunne få fat i.</p>
<p>Rejsende kom med nyt fra Syene, en by langt mod syd. Ved middagstid på årets længste dag stod Solen dér lodret over hovedet på folk. Man sagde, at sollyset nåede helt ned i bunden af en dyb brønd og lyste vandet op. En stang, der stod lodret i jorden i Syene, kastede <em>slet ingen skygge</em>.</p>
<p>Eratosthenes spekulerede på, om det samme skete hjemme i Alexandria. På årets længste dag gik han ved middagstid ud for at kigge på en stang.</p>`),
      PRED('p1', 'I samme øjeblik i Alexandria, omkring 800 km nord for Syene: Hvad sker der med en lodret stang?', [
        ['none', 'Den kaster ingen skygge. Ved middagstid står Solen lodret over hovedet alle steder.'],
        ['shadow', 'Den kaster en skygge.'],
        ['unknown', 'Det kan ingen vide uden at tage derhen.']])
    ] },
    { id: 'lab', rail: 'Forsøg', title: 'To stænger, én sol', blocks: [
      P(`<p>Her er to stænger under den samme sol. Solen er så langt væk, at dens stråler kommer ind side om side, ligesom linjerne på linjeret papir.</p>
<p>Flyt den anden stang mod nord. Prøv begge slags jord: først flad, så krum. Hold øje med forstørrelsen.</p>`),
      LAB('shadow', 'earthShadow', 'Flyt stang 2 mindst 400 km på flad jord og på krum jord.'),
      P(`<p>Nu kommer det, han faktisk så. I Alexandria <em>havde</em> stangen en skygge. Den var kort, men den var der.</p>`),
      ASK({ id: 'shape', kind: 'choice', q: 'Hvilken slags jord passer med det, Eratosthenes så?', ans: 'curve', opts: [
        ['flat', 'Flad jord', 'På flad jord peger begge stænger samme vej, så begge skygger forsvinder samtidig. Det var ikke det, han så.'],
        ['curve', 'Krum jord']],
        right: 'På en krum jord hælder de to stænger væk fra hinanden. Solen kan stå lodret over den ene stang og samtidig lidt til siden for den anden. De græske tænkere havde allerede andre tegn på, at Jorden er en kugle: Jordens skygge på Månen er altid rund under en måneformørkelse, og rejsende ser andre stjerner, når de drager mod nord eller syd.' }),
      SEEN('p1', 'shadow')
    ] },
    { id: 'angle', rail: 'Måling', title: 'Fang vinklen', blocks: [
      P(`<p>Hvis jorden krummer, fortæller skyggens længde, hvor meget den krummer mellem de to byer. Derfor målte Eratosthenes vinklen mellem sin stang og Solens stråler.</p>`),
      FIGB('protractor', 'Skalaen viser, hvor mange grader der er fra stangens linje.'),
      ASK({ id: 'angle', q: 'Aflæs skalaen. Cirka hvor mange grader er der mellem stangens linje og solstrålen?', ans: 7.2, range: [6.6, 7.8], unit: 'grader',
        hints: ['Brug forstørrelsen. Hver lille streg er én grad. De lange streger er 5 og 10.', 'Strålen krydser skalaen lige efter stregen ved 7.'],
        wrong: v => v > 80 ? 'Mål fra stangens linje. Den er nul på denne skala.' : (v >= 5 && v <= 9 ? 'Tæt på. Brug forstørrelsen, og tæl stregerne fra 5.' : ''),
        right: 'Godt aflæst. Med et nøjagtigt instrument fik Eratosthenes <b>7,2°</b>, altså lidt over 7. Han beskrev det som 1/50 af en hel cirkel.' }),
      P(`<p>Nu kommer det snedige skridt. Forestil dig, at begge stænger bliver forlænget ned gennem jorden, indtil deres linjer mødes i Jordens centrum. Vinklen mellem de to linjer er <em>de samme 7,2°</em>.</p>`),
      FIGB('sameAngle', 'Strålen gennem stangens spids og linjen fra Syene til centrum er parallelle. Stangen i Alexandria krydser dem begge og danner derfor den samme vinkel med hver af dem.')
    ] },
    { id: 'crack', rail: 'Løs den', title: 'Fra ét udsnit til hele Jorden', blocks: [
      P(`<p>Landet mellem Syene og Alexandria er altså ét udsnit af Jorden, 7,2° bredt, ligesom et meget smalt stykke pizza. En hel cirkel er 360°.</p>`),
      LAB('stamp', 'sliceStamper', 'Fyld cirklen med udsnit.'),
      ASK({ id: 'slices', q: 'Hvor mange udsnit på 7,2° skal der til for at fylde hele cirklen?', ans: 50, unit: 'udsnit',
        hints: ['Ti udsnit giver 72°. Det er et nemmere tal at regne med.', 'Hvor mange gange går 72 op i 360? Tæl op: 72, 144, 216 …', 'Fem gange ti udsnit.'],
        right: '50 udsnit. De to byer ligger 1/50 af vejen rundt om Jorden fra hinanden.' }),
      P(`<p>Ud fra opmålinger og rejsendes beretninger regnede man med, at der var 5.000 stadier fra Syene til Alexandria. I vore dages mål er det omkring <em>800 km</em>.</p>`),
      ASK({ id: 'around', q: 'Hvert udsnit svarer til 800 km, og der går 50 udsnit på hele vejen rundt. Hvor langt er der hele vejen rundt om Jorden?', ans: 40000, unit: 'km',
        hints: ['50 udsnit, og hvert af dem er 800 km langt.', '5 · 8 = 40. Sæt så nullerne på igen: ét fra 50 og to fra 800.'],
        wrong: v => (v === 4000 || v === 400000) ? 'Cifrene er rigtige. Tæl nullerne en gang til: 50 · 800 har tre af dem.' : '',
        show: '50 · 800 er 5 · 8 med tre nuller efter = <b>40.000 km</b>.',
        right: '<b>40.000 km.</b> I dag måler satellitter 40.075 km rundt om ækvator. Du har lige målt en planet med en pind, en skygge og et par gangestykker.' }),
      NOTE('Ærlig talt', `Eratosthenes angav sit svar til 250.000 stadier. I dag ved ingen med sikkerhed, hvor mange meter hans stadie var, så vi kan ikke sige præcis, hvor tæt han kom på det rigtige: et sted mellem 1 % og 20 % ved siden af. Brønden bliver beskrevet af senere romerske forfattere, og ingen ved, om Eratosthenes nogensinde hørte om den. Den ældste beretning siger kun, at pindene på solurene i Syene ikke kastede nogen skygge. Skyggen, vinklen og tankegangen er de dele, historikerne stoler på.`)
    ] },
    { id: 'explain', rail: 'Forklar', title: 'Sig det på din måde', blocks: [
      P(`<p>Du har først forstået noget rigtigt, når du kan forklare det for en, der er yngre end dig. Der skal ingen fine ord til.</p>`),
      WRITE({ id: 'explain', q: 'Forklar for en på syv år, hvordan en skygge kan måle hele Jorden.',
        starters: ['Ved middagstid i Syene…', 'Men i Alexandria…', 'Det betyder, at Jorden…', 'Hele vejen rundt er der altså…'], words: ['skygge', 'vinkel|vinkl', 'udsnit', 'fordi'] })
    ] }
  ],
  idea: { t: 'Mål det lille, som hænger sammen med det store', d: 'Ingen kunne gå hele vejen rundt om Jorden med en lineal. Men en skygges vinkel var lille nok til at måle, og den hang sammen med hele planetens størrelse. Sådan arbejder forskere stadig, når noget er for stort, for langt væk eller for hurtigt til at måle direkte.' },
  away: { t: 'Skyggeur', d: 'Sæt en blyant lodret i en klump modellervoks på et stykke papir udenfor på en solskinsdag. Sæt et mærke ved spidsen af skyggen hver time. Hvornår er skyggen kortest? Det øjeblik er din egen lokale middag. Om vinteren er middagsskyggen lang, fordi Solen står lavt.' },
  table: 'Eratosthenes stolede på de rejsendes beretninger om Syene, og så tjekkede han selv idéen med en stang. Hvornår er det i orden at stole på det, man læser, og hvornår bør man tjekke efter?',
  stretch: { t: 'Mål Månen', blocks: [
    P(`<p>To månebaser ligger 109 km fra hinanden. I samme øjeblik viser stænger ved de to baser, at Solens stråler rammer dem med en forskel på 3,6°.</p>`),
    ASK({ id: 'xslices', q: 'Hvor mange udsnit på 3,6° går der på en hel cirkel?', ans: 100, unit: 'udsnit', hints: ['Ti udsnit på 3,6° giver 36°.', 'Hvor mange gange går 36 op i 360?'] }),
    ASK({ id: 'xmoon', q: 'Hvor langt er der så hele vejen rundt om Månen?', ans: 10900, unit: 'km', hints: ['100 udsnit på 109 km hver.'], right: 'Omkring 10.900 km. Den målte værdi er 10.921 km. Samme metode, en anden verden.' })
  ] },
  key: 'Krum jord; vinklen er ca. 7,2°; 360 : 7,2 = 50 udsnit; 50 · 800 km = 40.000 km. Ekstra: 100 udsnit, 10.900 km. Gode spørgsmål: »Hvorfor var det vigtigt, at Solens stråler er parallelle?« og »Hvad ville en længere skygge i Alexandria have betydet?« (en mindre jord).'
});
