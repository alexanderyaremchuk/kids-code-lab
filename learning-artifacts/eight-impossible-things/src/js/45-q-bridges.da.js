/* Thing 5 in Danish: Euler and the seven bridges of Königsberg. */
QUESTS.da.push({
  id: 'bridges', short: 'Broerne', title: 'Bevis, at noget aldrig kan lade sig gøre',
  who: 'Leonhard Euler', where: 'Königsberg, Preussen', when: '1735', skills: ['Logik', 'Matematik', 'Ræsonnement'],
  steps: [
    { id: 'walk', rail: 'Fortælling', title: 'Søndagsturen', blocks: [
      P(`<p>Byen Königsberg var bygget dér, hvor en flod deler sig omkring to øer. Syv broer forbandt øerne og flodbredderne.</p>
<p>Hver søndag eftermiddag gik folk tur i byen og legede en leg: Kan man gå en tur, hvor man går over hver bro <em>præcis én gang</em>? Ingen havde nogensinde klaret det. Og ingen kunne sige hvorfor. Prøv selv.</p>`),
      LAB('walk', 'konigsberg', 'Gør tre forsøg. Et forsøg slutter, når du sidder fast.', { mode: 'walk' }),
      ASK({ id: 'fail', kind: 'choice', q: 'Du prøvede tre gange og sad fast hver gang. Hvad ved du nu?', ans: 'maybe', opts: [
        ['no', 'Det er umuligt.', 'Måske. Men tre mislykkede forsøg kan ikke udelukke en snedig rute, som ingen har prøvet. Der er tusindvis af mulige ture.'],
        ['maybe', 'Måske er det umuligt, eller måske er der et trick, jeg ikke har fundet.'],
        ['yes', 'Det er muligt. Jeg skal bare prøve flere gange.', 'Måske. Måske ikke. Hvordan kunne du finde ud af det med sikkerhed?']],
        right: 'Når noget mislykkes, er det et spor. Det er ikke et bevis. Der er tusindvis af rækkefølger, man kan gå over syv broer i. I 1735 fandt matematikeren Leonhard Euler en måde at blive helt sikker på uden at afprøve dem.' })
    ] },
    { id: 'towns', rail: 'Forsøg', title: 'Fem bittesmå byer', blocks: [
      P(`<p>Eulers første træk var at glemme gaderne og husene og kun beholde det, der betyder noget: stederne og broerne imellem dem.</p>
<p>Begynd med byer, der er små nok til, at du kan forstå dem helt. Tæl i hver by, hvor mange steder der har et <em>ulige</em> antal broer. Find så ud af, om man kan gå en tur over alle broerne.</p>`),
      LAB('towns', 'towns', 'Udfyld forsøgsbogen for alle fem byer.'),
      ASK({ id: 'rule', kind: 'choice', q: 'Kig i din forsøgsbog. En tur over alle broerne kan lade sig gøre, når antallet af ulige steder er …', ans: 'two', opts: [
        ['two', '0 eller 2'], ['four', '4', 'Tjek Søstjernekajen og Krydsvejen i din forsøgsbog. De har begge 4 ulige steder.'], ['any', 'et hvilket som helst tal', 'Så ville turen kunne lade sig gøre i alle byerne. Kunne den det?']],
        right: '0 eller 2, og aldrig flere. Og nu til det spørgsmål, der betyder allermest: <em>Hvorfor?</em>' })
    ] },
    { id: 'why', rail: 'Hvorfor', title: 'Hvorfor reglen virker', blocks: [
      P(`<p>Følg en vandrer, mens hun går <em>igennem</em> et sted. Hun kommer ind over én bro og går ud over en anden. Hvert besøg bruger altså to broer. Derfor skal et sted, som hun kun går igennem, have et lige antal broer.</p>`),
      ASK({ id: 'ends', kind: 'choice', q: 'Hvilke steder må så gerne have et ulige antal broer?', ans: 'ends', opts: [
        ['ends', 'Kun det sted, hvor turen begynder, og det sted, hvor den slutter.'],
        ['big', 'Alle steder med flere end tre broer.', 'Det handler ikke om, hvor mange broer der er. Tænk på at komme og gå: Hvornår er en bro ikke en del af et par?'],
        ['none', 'Ingen overhovedet.', 'Tænk på turens allerførste skridt. Vandreren går ud uden først at være kommet ind.']],
        right: 'Dér, hvor turen begynder, er der én ekstra bro, som man går ud over. Dér, hvor den slutter, er der én ekstra, som man kommer ind over. Alle andre steder bliver broerne brugt to og to. En tur kan altså højst have to ulige steder.' }),
      P(`<p>Tag nu din regel med tilbage til Königsberg.</p>`),
      FIGB('konigsberg'),
      ASK({ id: 'counts', kind: 'fields', q: 'Hvor mange broer går der til hver del af byen?', fields: [['n', 'Nordbredden', 3], ['k', 'Øen Kneiphof', 5], ['l', 'Øen Lomse', 3], ['s', 'Sydbredden', 3]] }),
      ASK({ id: 'odd', q: 'Hvor mange af de fire tal er ulige?', ans: 4,
        right: 'Fire ulige steder, og reglen tillader højst to. Søndagsturen kan altså ikke lade sig gøre: ikke for nogen, ikke ad nogen rute, aldrig nogensinde. Det var ikke, fordi folk i Königsberg var uheldige. Du er helt sikker, og du behøvede ikke at afprøve tusindvis af ture. Den slags sikkerhed har et navn: et <b>bevis</b>.' })
    ] },
    { id: 'mayor', rail: 'Lav den om', title: 'Borgmester for en dag', blocks: [
      P(`<p>Du er borgmester. Lav om på <em>præcis én</em> bro, enten ved at lukke en gammel eller ved at bygge en ny, så søndagsturen bliver mulig. Og gå den så.</p>`),
      LAB('mayor', 'konigsberg', 'Lav om på én bro, og gå så over hver bro præcis én gang.', { mode: 'mayor' }),
      NOTE('Hvad der blev af broerne', 'Königsberg er i dag den russiske by Kaliningrad. To af de syv broer blev ødelagt under Anden Verdenskrig, og andre blev senere bygget om eller erstattet. I dag er der fem broer på de gamle steder. En tur over alle fem kan lade sig gøre, hvis man begynder på den ene ø og slutter på den anden.')
    ] },
    { id: 'explain', rail: 'Forklar', title: 'Sig det på din måde', blocks: [
      WRITE({ id: 'explain', q: 'Forklar for en ven, hvorfor ingen nogensinde kunne gå søndagsturen i Königsberg.',
        starters: ['Hver gang man går igennem et sted…', 'Derfor skal et sted midt på turen have…', 'Königsberg havde…', 'Derfor…'], words: ['ulige', 'broer|bro', 'par', 'fordi'] })
    ] }
  ],
  idea: { t: 'Et bevis dækker alle tilfælde på én gang', d: 'Når man prøver og fejler, lærer man kun noget om de forsøg, man har gjort. Et bevis giver en grund, der udelukker ethvert muligt forsøg, også dem, ingen har tænkt på endnu. Eulers gåde om broerne voksede til en helt ny del af matematikken: læren om netværk.' },
  away: { t: 'Huset i én streg', d: 'Tegn en firkant med et trekantet tag og begge diagonaler inde i firkanten. Kan du tegne det hele uden at løfte blyanten og uden at tegne nogen streg to gange? Tæl de ulige hjørner først. Lad så en voksen prøve.' },
  table: 'Euler skrev først, at denne gåde ikke havde ret meget med matematik at gøre. Bagefter kunne han ikke slippe den. Har du nogensinde syntes, at noget var fjollet, og senere fundet ud af, at det var spændende?',
  stretch: { t: 'Én streg eller ej?', blocks: [
    P(`<p>Kan hver figur tegnes i ét stræk, uden at løfte blyanten og uden at tegne nogen streg to gange? Brug reglen. Lad være med at prøve alle ruter.</p>`),
    FIGB('oneLineStar', 'En femtakket stjerne inde i en femkant. Fire streger mødes i hvert hjørne.'),
    ASK({ id: 'xstar', kind: 'choice', q: 'Kan stjernen i femkanten tegnes i én streg?', ans: 'yes', opts: [
      ['yes', 'Ja, og man kan begynde i et hvilket som helst hjørne.'], ['some', 'Ja, men kun fra to særlige hjørner.', 'Tæl stregerne i hvert hjørne. Er der et hjørne med et ulige antal?'], ['no', 'Nej.', 'Tæl stregerne i hvert hjørne. Er der et hjørne med et ulige antal?']],
      right: 'Hvert hjørne har fire streger. Der er slet ingen ulige steder, så figuren kan tegnes fra et hvilket som helst hjørne, og man slutter, hvor man begyndte.' }),
    FIGB('oneLineWindow', 'Et vindue med fire ruder. Tæl stregerne ved hver prik.'),
    ASK({ id: 'xwin', kind: 'choice', q: 'Kan vinduet tegnes i én streg?', ans: 'no', opts: [
      ['yes', 'Ja.', 'Kig på de fire prikker midt på siderne. Hvor mange streger mødes ved hver af dem?'], ['no', 'Nej.']],
      right: 'Prikken midt på hver side har tre streger. Det giver fire ulige steder, så det er umuligt, og det ved du uden at prøve.' })
  ] },
  key: 'Tre mislykkede forsøg beviser ingenting. Byerne: Treøerne 0 ulige (ja), Langstræk 2 (ja), Søstjernekajen 4 (nej), Husklippen 2 (ja, når man begynder i et af de nederste hjørner), Krydsvejen 4 (nej). Regel: 0 eller 2 ulige steder. Königsberg: 3, 5, 3, 3, altså fire ulige steder, umuligt. Borgmester: Enhver enkelt ændring giver to ulige steder, og turen skal begynde ved et af dem. Godt spørgsmål: »Hvad er forskellen på et bevis og på at prøve mange gange?«'
});
