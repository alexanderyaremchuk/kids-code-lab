/* Thing 7 in Danish: Jacquard's loom and Ada Lovelace. */
QUESTS.da.push({
  id: 'loom', short: 'Væven', title: 'Lær en maskine at væve et billede',
  who: 'Joseph Marie Jacquard og Ada Lovelace', where: 'Lyon og London', when: '1804 og 1843', skills: ['Kodning', 'Matematik', 'Historie'],
  steps: [
    { id: 'story', rail: 'Fortælling', title: 'Drengen oven på væven', blocks: [
      P(`<p>I år 1800 skulle der to mennesker til at væve et billede i silke. Væveren passede væven. Oven på den sad en dreng, som trak de helt rigtige tråde op til hver eneste række. Et fint stof havde tusindvis af rækker, og en enkelt forkert tråd ødelagde mønsteret.</p>
<p>I silkebyen Lyon byggede Joseph Marie Jacquard en væv, der kunne klare sig uden drengen. Den læste sine instrukser fra stive kort med huller i. <em>Et hul</em> betød: Løft denne tråd. <em>Intet hul</em> betød: Lad den blive nede. Ét kort for hver række i stoffet.</p>`),
      LAB('copy', 'loom', 'Lav huller i kortene, så stoffet kommer til at ligne mønsteret.', { mode: 'copy', target: [4, 14, 31, 4, 4] })
    ] },
    { id: 'numbers', rail: 'Tal', title: 'Huller er tal', blocks: [
      P(`<p>En række huller kan også læses som et tal. Hver plads på kortet har en værdi, og hver værdi er <em>det dobbelte</em> af den, der står til højre for den: 16, 8, 4, 2, 1. Man læser et kort ved at lægge værdierne sammen for de pladser, der har huller.</p>`),
      LAB('sum', 'loom', 'Lav hvert af de korttal, vævemesteren beder om.', { mode: 'sum', tasks: [5, 12, 21, 19] }),
      FIGB('card21'),
      ASK({ id: 'read', q: 'Dette kort har huller ved 16, 4 og 1. Hvilket tal er det?', ans: 21, hints: ['Læg værdierne over hullerne sammen: 16 + 4 + 1.'] }),
      ASK({ id: 'max', q: 'Hvad er det største tal, et kort med fem pladser kan lave?', ans: 31, hints: ['Lav hul på alle pladser. Hvad giver 16, 8, 4, 2 og 1 tilsammen?'],
        right: '16 + 8 + 4 + 2 + 1 = 31. Et kort helt uden huller betyder 0, så fem pladser giver 32 forskellige kort. Når man skriver tal med kun to tegn, kaldes det <b>binære tal</b>. Alle computere gemmer alting på den måde. »Hul« og »ikke hul« er blevet til »tændt« og »slukket«.' })
    ] },
    { id: 'picture', rail: 'Billede', title: 'Et billede lavet af tal', blocks: [
      P(`<p>Vævemesteren er ikke hjemme. Hun har kun efterladt en liste med tal: <b>10, 31, 31, 14, 4</b>. Lav hullerne i kortene, og find ud af, hvad hun ville have vævet.</p>`),
      LAB('pic', 'loom', 'Lav de rigtige huller i alle fem kort.', { mode: 'numbers', nums: [10, 31, 31, 14, 4] }),
      ASK({ id: 'what', kind: 'choice', q: 'Hvad vævede tallene?', ans: 'heart', opts: [['star', 'En stjerne', 'Kig på stoffet igen. To buler øverst og en spids forneden.'], ['heart', 'Et hjerte'], ['boat', 'En båd', 'Kig på stoffet igen. To buler øverst og en spids forneden.']],
        right: 'Et hjerte. Du har lige gjort det samme, som en skærm gør med hvert eneste billede, den viser: lavet en liste med tal om til rækker af prikker.' })
    ] },
    { id: 'loop', rail: 'Løkker', title: 'Rundt og rundt', blocks: [
      P(`<p>Kortene var bundet sammen til en kæde, der løb gennem væven i en ring. Når det sidste kort var læst, kom det første rundt igen.</p>`),
      PRED('p1', 'Et halstørklæde har 12 rækker. Mønsteret gentager sig for hver 3 rækker. Hvor mange kort skal væveren lave?', [['twelve', '12 kort'], ['three', '3 kort'], ['thirtysix', '36 kort']]),
      LAB('loop', 'loom', 'Lav tre kort, der væver hele tørklædet.', { mode: 'loop', target: [17, 10, 4] }),
      SEEN('p1', 'three', { yes: 'Tre kort, som bliver læst fire gange.', no: 'Tre kort er nok, fordi kæden kører rundt fire gange.' }),
      P(`<p>En række trin, der bliver gentaget, kaldes en <em>løkke</em>. Programmører bruger løkker af samme grund som væverne: Man skriver trinnene én gang og bruger dem igen og igen.</p>`)
    ] },
    { id: 'explain', rail: 'Forklar', title: 'Ada ser længere', blocks: [
      P(`<p>Omkring fyrre år senere tegnede opfinderen Charles Babbage i London en kæmpestor regnemaskine, der skulle styres af hulkort ligesom Jacquards væv. Han kaldte den Den Analytiske Maskine. Hans veninde Ada Lovelace, som var 27 år, skrev trin for trin, hvordan maskinen kunne regne sig igennem en vanskelig række tal. Det kaldes ofte det første computerprogram, der nogensinde er blevet udgivet.</p>
<p>Ada så også noget, som Babbage ikke havde sagt. En maskine, der følger kort, kan arbejde med alt, der kan laves om til tal: musik, billeder, ord. Maskinen, skrev hun, »væver algebraiske mønstre, ligesom Jacquard-væven væver blomster og blade«. Den blev aldrig bygget færdig. Der gik omkring hundrede år, før nogen byggede en maskine, der kunne det, hun beskrev.</p>
<p>Bogstaver kan også være tal: A = 1, B = 2, C = 3 og så videre.</p>`),
      FIGB('cardWord'),
      ASK({ id: 'ada', kind: 'word', q: 'Disse tre kort gemmer på et ord med tre bogstaver. Læs hvert kort som et tal, og lav så hvert tal om til et bogstav.', ans: 'ADA',
        hints: ['Kort 1 har ét hul, på pladsen med værdien 1. Det er altså tallet 1, og alfabetets første bogstav er A.', 'Kort 2 har ét hul, på pladsen med værdien 4. Alfabetets fjerde bogstav er D.'], right: 'ADA. Hendes navn, skrevet med huller.' }),
      WRITE({ id: 'explain', q: 'Forklar, hvordan et kort fuldt af huller kan fortælle en maskine, hvad den skal gøre.',
        starters: ['Hvert hul betyder…', 'Et helt kort er…', 'Tallene…', 'En løkke er…'], words: ['hul', 'tal', 'række', 'fordi'] })
    ] }
  ],
  idea: { t: 'Alt kan laves om til tal', d: 'Et billede blev til rækker. Rækker blev til huller. Huller blev til tal. Når noget først er tal, kan en maskine gemme det, kopiere det og følge det. Og når nogle trin gentager sig, skriver man dem én gang og laver en løkke.' },
  away: { t: 'Perlekode', d: 'Skriv dine forbogstaver som rækker med fem prikker, hvor A = 1, B = 2 og så videre (Æ = 27, Ø = 28, Å = 29). Lav dem så med perler i to farver, eller farvelæg dem på ternet papir. Kan nogen derhjemme afkode dem?' },
  table: 'Jacquards væv tog arbejdet fra drengene oven på vævene, og mange vævere frygtede, at det blev deres tur næste gang. En ny maskine kan hjælpe nogle mennesker og skade andre. Hvad ville være en retfærdig måde at behandle dem på, hvis arbejde forsvinder?',
  stretch: { t: 'Et billede til din makker', blocks: [
    P(`<p>Design dit eget billede, syv rækker højt. Giv så din makker kun tallene, og se, om makkeren kan væve det. Du kan også lave et billede ud fra tal, som du får af din makker.</p>`),
    LAB('design', 'loom', 'Design et billede, hvor mindst tre rækker ikke er tomme.', { mode: 'design', tag: 'Værktøj' })
  ] },
  key: 'Et korts tal er summen af værdierne ved hullerne (16, 8, 4, 2, 1). Vævemesterens kort: 5, 12, 21, 19. Det største kort: 31. Listen 10, 31, 31, 14, 4 væver et hjerte. Tørklædet kræver 3 kort (17, 10, 4). Det skjulte ord er ADA (1, 4, 1). Godt spørgsmål: »Hvor mange forskellige kort kan man lave med seks pladser?« (64: Hver ekstra plads fordobler antallet.)'
});
