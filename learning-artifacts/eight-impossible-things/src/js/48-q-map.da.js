/* Thing 8 in Danish: John Snow and the Broad Street pump. */
QUESTS.da.push({
  id: 'map', short: 'Kortet', title: 'Stop en epidemi med et kort',
  who: 'John Snow', where: 'Soho, London', when: '1854', skills: ['Kritisk tænkning', 'Natur/teknologi', 'Matematik', 'Skrivning'],
  steps: [
    { id: 'story', rail: 'Fortælling', title: 'Soho, 1854', blocks: [
      P(`<p>London, sidst i august 1854. I de tætbefolkede gader i bydelen Soho begyndte folk at blive forfærdeligt syge af en sygdom, der hedder kolera. I løbet af ti dage døde mere end 500, og familier flygtede fra deres hjem.</p>
<p>Ingen vidste, hvad der var skyld i kolera. De fleste læger gav »miasmer« skylden: dårlig luft, der steg op fra affald og kloakker. Lægen John Snow boede en kort gåtur derfra, og han tvivlede. Han havde lagt mærke til, at kolera ramte maven og ikke lungerne. Han mistænkte noget, som folk <em>slugte</em>, og hans mistænkte var vandet.</p>
<p>Men en mistanke er ikke et bevis. Snow begyndte at banke på døre.</p>`),
      PRED('p1', 'Hvis Snow har ret, og sygdommen kommer fra vandet, hvordan burde et kort over de syge så se ud?', [
        ['even', 'De syge er spredt jævnt ud over hele Soho.'], ['pump', 'De syge er samlet tæt omkring én vandpumpe.'], ['smell', 'De syge er samlet tæt omkring den gade, der lugter værst.']])
    ] },
    { id: 'lab', rail: 'Forsøg', title: 'Bank på hver dør', blocks: [
      P(`<p>Dette er et forenklet kort over Soho. Folk hentede deres vand ved pumper på gaden, som regel ved den nærmeste. Besøg husblokkene, og tæl så sammen, hvor mange syge der er omkring hver pumpe.</p>`),
      LAB('map', 'snowMap', 'Besøg alle husblokke, og tæl så sammen, hvor mange syge der er omkring hver pumpe.'),
      ASK({ id: 'which', kind: 'choice', q: 'Hvilken pumpe står midt mellem de værst ramte husblokke?', ans: 'broad', opts: [
        ['dean', 'Dean Street', 'Kig på dine sammentællinger. Hvilken pumpe har langt flere syge omkring sig end alle de andre?'], ['broad', 'Broad Street'], ['warwick', 'Warwick Street', 'Kig på dine sammentællinger. Hvilken pumpe har langt flere syge omkring sig end alle de andre?']],
        right: 'Broad Street: 90 syge, mod 14 ved den næstværste.' }),
      SEEN('p1', 'pump'),
      ASK({ id: 'proof', kind: 'choice', q: 'Beviser kortet, at vandet fra pumpen er årsagen?', ans: 'notyet', opts: [
        ['yes', 'Ja. Kortet afgør sagen.', 'Ikke helt. Kortet viser, hvor folk blev syge. Det viser ikke hvorfor. Overfyldte huse eller dårlig luft i de samme gader kunne give det samme billede.'],
        ['notyet', 'Ikke endnu. Noget andet ved de gader kunne være årsagen. Vi bør kigge på de tilfælde, der ikke passer.']],
        right: 'Godt tænkt. At to ting sker samme sted, viser ikke, at den ene er skyld i den anden. Snow havde brug for tilfælde, der kunne skille de to idéer fra hinanden.' }),
      NOTE('Om dette kort', 'Gadenettet og tallene for husblokkene er gjort enkle til dette forsøg. Mønsteret er det samme som på Snows rigtige kort: Dødsfaldene hobede sig op omkring én enkelt pumpe.')
    ] },
    { id: 'cases', rail: 'Sager', title: 'Tre sager, der ikke passer', blocks: [
      P(`<p>Kig på kortet igen. Én husblok lige ved siden af pumpen har slet ingen syge. Fattighuset, en husblok længere væk, har kun fem. Og én sag ligger slet ikke på kortet. Hvis Snows idé er rigtig, skal den også kunne forklare dem.</p>`),
      LAB('cases', 'snowCases', 'Undersøg alle tre sager.', { tag: 'Detektivarbejde' }),
      P(`<p>Hver sag lignede en undtagelse. Og hver af dem viste sig at være blandt de allerstærkeste beviser, fordi vand-idéen kunne forklare den, og idéen om dårlig luft ikke kunne.</p>`)
    ] },
    { id: 'board', rail: 'Forklar', title: 'Overbevis sognerådet', blocks: [
      P(`<p>Om aftenen den 7. september 1854 gik Snow til møde i det lokale sogneråd. Han bad dem om at tage håndtaget af pumpen i Broad Street, så ingen kunne hente vand fra den. Du er Snow. Vælg først dine beviser.</p>`),
      LAB('evidence', 'evidence', 'Vælg de tre stærkeste beviser.', { tag: 'Beviser' }),
      WRITE({ id: 'explain', tag: 'Dit brev til sognerådet', min: 15, q: 'Skriv dit brev til sognerådet. Fortæl, hvad du mener er skyld i sygdommen, nævn dine beviser, og sig, hvad de bør gøre.',
        starters: ['Jeg mener, at sygdommen kommer fra…', 'Mine beviser er…', 'Bryggeriet viser, at…', 'Derfor beder jeg sognerådet om at…'], words: ['pumpe', 'vand', 'bevis', 'fordi'] }),
      P(`<p>Medlemmerne af sognerådet var ikke sikre på, at Snow havde ret, men de sagde ja. Håndtaget blev taget af dagen efter.</p>`),
      NOTE('Ærlig talt', 'Udbruddet var allerede ved at klinge af på det tidspunkt, fordi så mange var flygtet, og det sagde Snow selv. En lokal præst, Henry Whitehead, satte sig for at vise, at Snow tog fejl. Jo mere han undersøgte, jo mere fik beviserne ham til at skifte mening, og det var ham, der fandt ud af, hvordan brønden var blevet forgiftet: en utæt kloakbrønd lige ved siden af. De fleste læger blev ved med at give dårlig luft skylden i mange år. Snow havde ret alligevel, og hans måde at arbejde på, med kort og optællinger og omhyggelige spørgsmål, er den måde, sygdomsdetektiver stadig arbejder på.')
    ] }
  ],
  idea: { t: 'Prøv din idé af på de tilfælde, der ikke passer', d: 'Det er let at samle tilfælde, der giver én ret. Den rigtige prøve er de besværlige tilfælde. Hvis din idé også kan forklare dem, og den anden idé ikke kan, så er din idé stærk.' },
  away: { t: 'Optællingsdetektiv', d: 'Tæl noget derhjemme i en uge: fugle ved vinduet, farver på biler, der kører forbi, eller minutter, du læser. Tegn det som et diagram. Hvilket mønster kan du se? Hvad ville du tjekke, før du troede på det?' },
  table: 'Henry Whitehead ville bevise, at John Snow tog fejl, men skiftede mening, da han så beviserne. Er det en svaghed eller en styrke at skifte mening?',
  stretch: { t: 'Mysteriet om skolefrokosten', blocks: [
    P(`<p>Toogtyve børn på en skole blev syge efter frokost. En hjælper skrev ned, hvad alle havde spist.</p>
<div class="scroll-x"><table class="nb wide"><thead><tr><th>Mad</th><th>Spiste det</th><th>af dem blev syge</th><th>Spiste det ikke</th><th>af dem blev syge</th></tr></thead>
<tbody><tr><td>Ris</td><td>40</td><td>16</td><td>14</td><td>6</td></tr><tr><td>Kylling</td><td>27</td><td>11</td><td>27</td><td>11</td></tr><tr><td>Frugtsalat</td><td>24</td><td>20</td><td>30</td><td>2</td></tr></tbody></table></div>`),
    ASK({ id: 'xfood', kind: 'choice', q: 'Hvilken mad er nok synderen?', ans: 'fruit', opts: [
      ['rice', 'Ris', 'Flere af dem, der spiste ris, blev syge, men der var også mange flere, der spiste ris. Sammenlign »16 ud af 40« med »6 ud af 14«.'], ['chicken', 'Kylling', 'Elleve syge blandt dem, der spiste den, og elleve blandt dem, der ikke gjorde. Kyllingen gjorde ingen forskel.'], ['fruit', 'Frugtsalat']],
      right: 'Blandt de børn, der spiste frugtsalat, blev 20 ud af 24 syge. Blandt dem, der ikke gjorde, blev kun 2 ud af 30 syge. Ingen anden mad deler børnene så skarpt.' }),
    ASK({ id: 'xtwo', kind: 'choice', q: 'To børn blev syge uden at have spist frugtsalat. Hvad bør en omhyggelig detektiv gøre ved dem?', ans: 'ask', opts: [
      ['ignore', 'Se bort fra dem. De ødelægger mønsteret.', 'Det er i de besværlige tilfælde, de bedste beviser gemmer sig.'], ['ask', 'Stille dem spørgsmål. Måske delte de ske med nogen eller smagte på en vens portion.'], ['drop', 'Beslutte, at frugtsalaten alligevel var uskyldig.', 'Tyve ud af fireogtyve er et alt for stærkt mønster til at smide væk på grund af to gåder. Undersøg de to.']],
      right: 'De to er dit bryggeri og din enke. Gå hen og spørg.' })
  ] },
  key: 'Sammentællinger ved pumperne: Marlborough Street 13, Dean Street 9, Broad Street 90, Warwick Street 14, Rupert Street 8. Kortet alene er ikke bevis nok (at to ting sker samme sted, betyder ikke, at den ene er årsag til den anden). Nyttige spørgsmål: hvad mændene på bryggeriet drikker, hvor fattighuset får sit vand fra, og om der kom noget fra Soho ud til enken; alle tre passer med vand-idéen. Stærke beviser: de mange dødsfald omkring pumpen, bryggeriet og enken. Ekstra: frugtsalaten; undersøg de to mærkelige tilfælde. Godt spørgsmål: »Hvad skulle der til for at overbevise dig, hvis du sad i sognerådet?«'
});
