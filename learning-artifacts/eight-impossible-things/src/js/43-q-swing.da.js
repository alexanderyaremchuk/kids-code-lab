/* Thing 3 in Danish: Galileo and the pendulum. */
const SWING_OPTS_DA = [['longer', 'Det tager længere tid.'], ['shorter', 'Det tager kortere tid.'], ['same', 'Det tager lige lang tid.']];
QUESTS.da.push({
  id: 'swing', short: 'Pendulet', title: 'Mål tiden med en sten i en snor',
  who: 'Galileo Galilei', where: 'Pisa og Padova, Italien', when: 'ca. 1602', skills: ['Natur/teknologi', 'Matematik', 'Historie'],
  steps: [
    { id: 'story', rail: 'Fortælling', title: 'En lampe i domkirken', blocks: [
      P(`<p>Historien fortæller, at Galileo Galilei som cirka nittenårig sad i domkirken i Pisa og kiggede på en lampe, der svingede i sin lange kæde. Først store sving, så mindre og mindre. Han tog tid på dem med sin egen puls, og noget overraskede ham.</p>
<p>Ingen ved, om historien er sand. Det var en af hans elever, der fortalte den mange år senere. Men vi ved fra Galileis egne breve, at han i 1602 hængte lodder op i snore og tog tid på dem med stor omhu.</p>
<p>Dengang kunne selv de bedste ure gå et kvarter forkert hver eneste dag. Kunne et lod, der svinger, gøre det bedre? Først skal du give tre bud. Ét »sving« betyder her frem og tilbage igen.</p>`),
      PRED('pm', 'Du bytter loddet ud med et, der er meget tungere. Hvad sker der med tiden for ét sving?', SWING_OPTS_DA),
      PRED('pa', 'Du trækker loddet længere tilbage, så udsvinget bliver større. Hvad sker der med tiden for ét sving?', SWING_OPTS_DA),
      PRED('pl', 'Du gør snoren længere. Hvad sker der med tiden for ét sving?', SWING_OPTS_DA)
    ] },
    { id: 'lab', rail: 'Forsøg', title: 'Tre fair tests', blocks: [
      P(`<p>Find ud af, hvad der i virkeligheden ændrer tiden for et sving. Reglen for en <em>fair test</em>: Lav om på én ting, hold alt andet ens, og sammenlign så.</p>`),
      LAB('main', 'pendulum', 'Lav en fair test af hver af de tre ting: vægten, udsvingets størrelse og snorens længde.', { mode: 'main' }),
      ASK({ id: 'm', kind: 'choice', q: 'Hvad gjorde det tungere lod ved tiden for et sving?', ans: 'same', opts: [
        ['longer', 'Gjorde den længere', 'Kig i din forsøgsbog på to forsøg, hvor kun vægten blev ændret.'], ['shorter', 'Gjorde den kortere', 'Kig i din forsøgsbog på to forsøg, hvor kun vægten blev ændret.'], ['same', 'Ingenting. Tiden var den samme.']],
        right: 'En kanonkugle og en korkprop i lige lange snore holder samme takt. De fleste gætter på, at den tunge må opføre sig anderledes.' }),
      SEEN('pm', 'same'),
      ASK({ id: 'a', kind: 'choice', q: 'Hvad gjorde et større udsving ved tiden?', ans: 'same', opts: [
        ['longer', 'Gjorde den meget længere', 'Sammenlign forsøgene med 5° og 20°. Hvor stor er forskellen?'], ['shorter', 'Gjorde den meget kortere', 'Sammenlign forsøgene med 5° og 20°. Hvor stor er forskellen?'], ['same', 'Næsten ingenting']],
        right: 'Ved et stort udsving skal loddet længere, men det bevæger sig også hurtigere, og de to ting går næsten lige op.' }),
      SEEN('pa', 'same'),
      ASK({ id: 'l', kind: 'choice', q: 'Hvad gjorde en længere snor ved tiden?', ans: 'longer', opts: [
        ['longer', 'Gjorde den længere'], ['shorter', 'Gjorde den kortere', 'Tjek to forsøg, hvor kun snoren blev ændret.'], ['same', 'Ingenting', 'Tjek to forsøg, hvor kun snoren blev ændret.']],
        right: 'Det er kun længden, der bestemmer takten. Ikke vægten, og næsten ikke udsvingets størrelse.' }),
      SEEN('pl', 'longer'),
      NOTE('Kig godt efter', 'Lagde du mærke til, at det største udsving tog en lille smule længere tid? Galilei mente, at udsvingets størrelse slet ikke betød noget. Han havde næsten ret. Ved små udsving er forskellen bitte lille, og derfor svinger pendulet i et ur kun nogle få grader.')
    ] },
    { id: 'pattern', rail: 'Mønster', title: 'Takten i et ur', blocks: [
      P(`<p>Hvis kun længden betyder noget, kan et pendul med præcis den rigtige længde tælle sekunder. Mål de her tre.</p>`),
      LAB('pattern', 'pendulum', 'Tag tid på pendulerne på 25 cm, 100 cm og 225 cm.', { mode: 'pattern' }),
      ASK({ id: 'four', q: 'Pendulet på 25 cm er 1 sekund om et sving, det på 100 cm er 2 sekunder, og det på 225 cm er 3 sekunder. Led efter mønsteret. Hvor langt skal et pendul være for at være 4 sekunder om et sving?', ans: 400, unit: 'cm',
        hints: ['Del hver længde med 25. Hvilke tal får du?', 'Du får 1, 4 og 9. Det er 1 · 1, 2 · 2 og 3 · 3. Hvad kommer så?', '4 · 4 = 16. Altså 16 gange 25 cm.'],
        show: 'Længderne er 25 · 1, 25 · 4 og 25 · 9. Den næste er 25 · 16 = <b>400 cm</b>.',
        right: '<b>400 cm.</b> Et pendul på fire meter er faktisk 4,0 sekunder om et sving. Hvis et sving skal tage dobbelt så lang tid, skal snoren være fire gange så lang.' }),
      ASK({ id: 'five', q: 'Og hvad med et sving på 5 sekunder?', ans: 625, unit: 'cm', hints: ['5 · 5 = 25. Altså 25 gange 25 cm.'],
        right: '625 cm, højere end en giraf. Tallene 1, 4, 9, 16, 25 kaldes <b>kvadrattal</b>, og her gemmer de sig i et lod, der svinger.' }),
      P(`<p>I 1656 tegnede den hollandske videnskabsmand Christiaan Huygens et ur, der var bygget op om et pendul. Urene gik fra at tabe omkring et kvarter om dagen til at tabe omkring femten sekunder.</p>`)
    ] },
    { id: 'explain', rail: 'Forklar', title: 'Sig det på din måde', blocks: [
      WRITE({ id: 'explain', q: 'Forklar, hvad en fair test er. Brug dit pendulforsøg som eksempel.',
        starters: ['En fair test betyder…', 'Jeg ændrede kun…', 'Jeg ændrede ikke på…', 'Jeg fandt ud af, at…'], words: ['ændre|ændr', 'samme', 'sammenlign', 'fordi'] })
    ] }
  ],
  idea: { t: 'Lav kun om på én ting ad gangen', d: 'Hvis to ting bliver ændret samtidig, kan man ikke vide, hvilken af dem der gjorde forskellen. I en fair test ændrer man én ting og holder alt andet ens. Det er måske den nyttigste vane i hele naturvidenskaben.' },
  away: { t: 'Køkkenpendul', d: 'Bind en ske fast i et stykke snor, og lad den hænge ud over kanten af et bord. Tag tid på ti sving med et stopur. Gør så snoren en fjerdedel så lang. Hvad sker der med tiden?' },
  table: 'Galilei mente, at store og små udsving tager præcis lige lang tid. Han havde næsten ret. Kan en stor videnskabsmand tage en lille smule fejl? Og hvad bør der ske, når nogen opdager det?',
  stretch: { t: 'Kig nærmere på de store udsving', blocks: [
    P(`<p>Dette stopur viser hundrededele af et sekund, og pendulet kan trækkes meget længere tilbage. Snoren er hele tiden 100 cm.</p>`),
    LAB('wide', 'pendulum', 'Tag tid på et sving med 10° og et med 80°.', { mode: 'wide' }),
    ASK({ id: 'xwide', kind: 'choice', q: 'Hvad sker der med tiden, når udsvinget bliver meget stort?', ans: 'longer', opts: [
      ['longer', 'Den bliver tydeligt længere.'], ['same', 'Den er præcis den samme.', 'Sammenlign dine rækker med 10° og 80°.'], ['shorter', 'Den bliver kortere.', 'Sammenlign dine rækker med 10° og 80°.']],
      right: 'Ved 80° tager hvert sving omkring et kvart sekund længere. Galileis regel gælder kun for små udsving. Det regnede Huygens ud cirka halvtreds år senere.' })
  ] },
  key: 'Vægt: ingen virkning. Udsvingets størrelse: næsten ingen ved små udsving (lidt længere tid, når det er stort). Længde: længere snor, langsommere sving. Mønster: 25, 100, 225, 400 og 625 cm giver 1, 2, 3, 4 og 5 sekunder, så længden vokser med tiden gange sig selv. Køkkenpendul: En fjerdedel af snoren halverer tiden. Godt spørgsmål: »Hvordan ved du, at din test var fair?«'
});
