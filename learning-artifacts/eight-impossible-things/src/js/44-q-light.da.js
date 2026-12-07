/* Thing 4 in Danish: Ole Rømer and the speed of light ("lysets tøven"). */
QUESTS.da.push({
  id: 'light', short: 'Lyset', title: 'Tag tid på lyset',
  who: 'Ole Rømer', where: 'Paris, Frankrig', when: '1676', skills: ['Natur/teknologi', 'Matematik', 'Historie'],
  steps: [
    { id: 'story', rail: 'Fortælling', title: 'Månen, der kom for sent', blocks: [
      P(`<p>I 1670'erne troede mange lærde, at lyset slet ikke bruger tid på at rejse. Man åbner øjnene, og så er stjernerne der bare.</p>
<p>Ole Rømer, en ung dansk astronom, der arbejdede på observatoriet i Paris, var ikke i gang med at undersøge lyset. Han tog tid på en måne. Jupiters måne Io kredser om sin planet som et urværk, én gang hver 42½ time. På hver runde smutter den ind i Jupiters skygge og dukker frem igen.</p>
<p>Astronomerne lavede køreplaner over de øjeblikke. De håbede, at rejsende kunne bruge Io som et ur på himlen. Men månen ville ikke holde sin køreplan. En del af året kom den for tidligt. Resten af året kom den for sent.</p>`),
      PRED('p1', 'Jorden kredser om Solen, så nogle gange er vi meget længere væk fra Jupiter end andre gange. Hvornår ser vi Io dukke frem, når Jorden er langt fra Jupiter?', [
        ['ontime', 'Til tiden. Afstanden kan ikke ændre, hvornår noget sker.'],
        ['early', 'For tidligt.'],
        ['late', 'For sent.']])
    ] },
    { id: 'lab', rail: 'Forsøg', title: 'Fem steder at kigge fra', blocks: [
      P(`<p>Her er Jordens bane set oppefra. Jupiter ligger langt væk til højre. Fra post A, det nærmeste punkt, holder Io sin køreplan perfekt.</p>
<p>Flyt Jorden til andre poster, og hold øje med Io. Den farvede del af linjen er den <em>ekstra</em> afstand, lyset skal rejse.</p>`),
      LAB('io', 'ioClock', 'Hold øje med Io fra mindst tre forskellige poster.'),
      SEEN('p1', 'late'),
      ASK({ id: 'why', kind: 'choice', q: 'Io selv ændrer aldrig fart. Hvorfor ser den så ud til at være forsinket, når Jorden er langt væk?', ans: 'light', opts: [
        ['gravity', 'Jupiters tyngdekraft bremser Io.', 'Ios runde tager de samme 42½ time hver gang. Noget andet må forklare forsinkelsen.'],
        ['light', 'Lyset, der bringer nyheden, har længere at rejse, og det tager tid.'],
        ['scope', 'Kikkerter virker langsommere på lang afstand.', 'En kikkert samler bare det lys, der når frem. Forsinkelsen opstår undervejs.']],
        right: 'Det var Rømers store spring. Hvis lyset skal bruge tid på at rejse, betyder en længere tur, at nyheden kommer senere. Lyset har en fart. På dansk kaldes opdagelsen »lysets tøven«.' })
    ] },
    { id: 'speed', rail: 'Løs den', title: 'Hvor hurtigt er det så?', blocks: [
      P(`<p>Kig tilbage i din forsøgsbog. Jo længere væk Jorden er, jo senere dukker Io frem, og de to ting følges altid ad. Dobbelt så stor ekstra afstand giver dobbelt så stor forsinkelse.</p>`),
      ASK({ id: 'speed', q: 'Ved post E skal lyset 300 millioner km længere, og det kommer 1.000 sekunder for sent. Hvor langt når lyset på <em>ét</em> sekund? Skriv svaret i tusind km.', ans: 300, alts: [300000], unit: 'tusind km', big: false,
        hints: ['Fordel afstanden på sekunderne: 300 millioner km : 1.000.', 'Når man deler med 1.000, fjerner man tre nuller: 300.000.000 bliver til 300.000. Det er 300 tusind.'],
        show: '300.000.000 km : 1.000 s = 300.000 km hvert sekund. I tusind km er det <b>300</b>.',
        right: '<b>300.000 km hvert eneste sekund.</b> På ét sekund kunne lyset nå syv en halv gang rundt om Jorden.' }),
      ASK({ id: 'sun', q: 'Solen er 150 millioner km væk. Hvor mange sekunder er sollyset om at nå frem til dit ansigt?', ans: 500, unit: 'sekunder',
        hints: ['Hvert sekund når lyset 300 tusind km. Hvor mange gange går det op i 150 millioner km?', '150 millioner : 300 tusind er det samme som 1.500 : 3.'],
        show: '150.000.000 : 300.000 = 1.500 : 3 = <b>500 sekunder</b>.',
        right: '500 sekunder, altså 8 minutter og 20 sekunder. Det sollys, der rammer dit ansigt, forlod Solen, før du åbnede denne side.' }),
      ASK({ id: 'dark', kind: 'choice', q: 'Hvis Solen slukkede i dette øjeblik, hvornår ville vi så opdage det?', ans: 'later', opts: [
        ['now', 'Med det samme.', 'Det sidste lys, der forlod Solen, er stadig på vej hen mod os.'],
        ['later', 'Efter 8 minutter og 20 sekunder.'],
        ['never', 'Aldrig.', 'Når det sidste lys er nået frem, kommer der ikke mere.']],
        right: 'I 8 minutter og 20 sekunder ville det sidste sollys stadig være på vej. Når du kigger langt væk, kigger du tilbage i tiden.' })
    ] },
    { id: 'explain', rail: 'Forklar', title: 'Ingen troede på ham', blocks: [
      P(`<p>I sensommeren 1676 kom astronomerne i Paris med en dristig forudsigelse: I november ville Io dukke frem omkring ti minutter for sent. Den 9. november gjorde den det.</p>
<p>Alligevel accepterede Rømers egen chef, den berømte astronom Cassini, aldrig hans forklaring. Mange andre tvivlede i halvtreds år, indtil en anden astronom fandt en helt anden slags bevis.</p>`),
      NOTE('Ærlig talt', 'Rømers eget tal var ikke særlig præcist. Han regnede med, at lyset er omkring 22 minutter om at krydse Jordens bane. I dag måler vi omkring 16 minutter og 40 sekunder. Hans ure og hans afstande var ikke gode nok til mere. Men hans idé var rigtig. Senere tog han hjem til København, hvor han ledede observatoriet øverst i Rundetårn.'),
      WRITE({ id: 'explain', q: 'Forklar, hvordan en måne, der kommer for sent, kan vise, at lyset har en fart.',
        starters: ['Når Jorden er langt fra Jupiter…', 'Lyset skal…', 'Det betyder, at lyset…', 'Man kan regne farten ud ved at…'], words: ['forsinket|forsink', 'afstand', 'rejse|rejs', 'fordi'] })
    ] }
  ],
  idea: { t: 'Når tallene ikke passer, så kig nærmere', d: 'Andre astronomer trak på skuldrene af en køreplan, der var et par minutter ved siden af. Rømer spurgte, hvad afvigelsen prøvede at fortælle ham. En lille forskel mellem det, man forventer, og det, man måler, kan være begyndelsen på en meget stor opdagelse.' },
  away: { t: 'Tæl tordenen', d: 'Lyset når frem til dig næsten med det samme, men lyden er omkring tre sekunder om hver kilometer. Næste gang det tordner, så bliv indenfor, og tæl sekunderne fra lynet til braget. Del med tre. Så ved du nogenlunde, hvor mange kilometer væk lynet slog ned.' },
  table: 'Rømers chef, en berømt astronom, sagde, at han tog fejl. Rømer holdt fast i sine beviser og arbejdede videre. Hvad ville du gøre, hvis du havde gode beviser, og en vigtig person var uenig med dig?',
  stretch: { t: 'Lyset rundt i nabolaget', blocks: [
    ASK({ id: 'xmoon', q: 'Månen er 384.000 km væk. Cirka hvor mange sekunder er lyset om at nå derhen? Én decimal er nok.', ans: 1.3, range: [1.2, 1.4], unit: 'sekunder',
      hints: ['Lyset når 300.000 km på ét sekund. 384.000 er lidt mere end det.'], right: 'Omkring 1,3 sekunder. Radiobeskeder til astronauterne på Månen blev forsinket så meget hver vej.' }),
    ASK({ id: 'xjup', q: 'Når Jupiter er tættest på os, er den omkring 630 millioner km væk. Hvor mange sekunder er dens lys om at nå frem til os?', ans: 2100, unit: 'sekunder',
      hints: ['630 millioner : 300 tusind er det samme som 6.300 : 3.'], right: '2.100 sekunder, altså 35 minutter. Du ser aldrig Jupiter, som den er nu. Du ser den, som den var for 35 minutter siden.' })
  ] },
  key: 'Langt fra Jupiter dukker Io frem for sent, fordi dens lys har længere at rejse. 300 millioner km : 1.000 s = 300.000 km i sekundet. Sollys: 150 millioner : 300 tusind = 500 s. Ekstra: 1,3 s til Månen; 2.100 s fra Jupiter. Godt spørgsmål: »Hvad kunne ellers have forsinket Io, og hvordan ville du udelukke det?«'
});
