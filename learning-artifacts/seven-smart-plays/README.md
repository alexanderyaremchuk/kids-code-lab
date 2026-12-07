# Seven Smart Plays

A third cross-subject learning path, published as a Claude artifact. Seven short sports puzzles, most of them from basketball, for a child of about nine, in English, Danish and Spanish. Each one is a real question that the child answers in a small lab on the page and then tells in one sentence. An eighth stop is the child's own practice experiment, spread over several days.

Built 2026-12-06 and 2026-12-07 at the parent's request: "This is great. Now let's create a similar one, this one should be centered around sports, especially basketball". "This" was [Seven Wild Secrets](../seven-wild-secrets/README.md). The brief given for that page was carried over without being asked again: three languages, whole-number problems that suit a nine-year-old, short and simple reading, topics not used before, and no novelty typefaces. The choice of the seven plays, the court map, the labs and the visual design are the assistant's proposal, not parent prescriptions.

It shares its engine with Seven Wild Secrets. What differs on purpose:

| | Seven Wild Secrets | Seven Smart Plays |
|---|---|---|
| Subject | nature questions | sports questions, mostly basketball |
| Home page | a trail through one year | half a basketball court, drawn the way a coach draws a play |
| What a stop ends with | "the secret" | "the smart play": a way of thinking that also works off the court |
| Who plays | explorers with codenames | players with a shirt name and a shirt colour |
| Eighth stop | go outside and find a secret; opens last | the child's own practice experiment over three to five days; open from the start |
| Moving the body | none | the heart play asks for 30 jumps, and every stop ends with something to try with a real ball |
| The opening guess | chosen, then locked in with a button; the lab shows which option was right | one tap, can be changed, and "Show the answer" marks the right option (from version 5, see "The guess") |

| Stop | Question | Subjects | Lab | The smart play |
|---|---|---|---|---|
| 1 Bounce | Why does a ball never bounce all the way back? | science, maths | drop a ball from three heights beside a measuring pole; then a soft ball | Ask where it went |
| 2 Score | How many ways can you score 4 points? | maths, logic | build a score from shots worth 1, 2 and 3; then 7 points in exactly 3 shots | Make an ordered list |
| 3 Heart | What does your heart do when you play? | science, maths, PE | count your own pulse for 15 seconds, at rest and after 30 jumps, and do the sums with your own numbers | Put a number on it |
| 4 Arc | Why does a good shot fly in a high arc? | science, maths | ten shots with each of three arcs; then the ring as the falling ball sees it | Change your point of view |
| 5 First game | Who invented basketball, and why? | history, maths | four problems of the 1891 game; the child picks a fix and sees what was really done | Change one thing, then test it |
| 6 The star | Does everyone get the ball? | maths, PE | players in a ring pass 2 or 3 places along | Start small, then look for the pattern |
| 7 The cup | How many games until there is a champion? | maths, logic | play a knockout cup with 8 teams, then with 6 | Turn the question around |
| 8 Your shot | Does practice change your numbers? | PE, maths, writing | none: the child practises one thing and writes down a number on three to five days | |

None of the seven questions appears on the children's earlier pages in this folder. The pulse does appear in Eight Impossible Things, but only as Galileo's clock for the pendulum.

## The guess

Every play opens with a guess. On 2026-12-07, while the page was being proofread, the parent wrote in the same chat: "I would like to be able for user to reveal the correct answer instead of locking. Let's remove locking." Up to version 4 the child chose an option and pressed "Lock in my guess". The choice then froze, and the page did not say which option was right until the lab had been done. From version 5:

- One tap on an option is the guess. It opens the rest of the step and can be changed by tapping another option.
- "Show the answer" marks the correct option with a tick. The child's own guess stays highlighted beside it and is never marked wrong. The button asks for a guess first.
- Once the answer has been shown, the guess stays as it was, so that the "Your guess" comparison after the lab still means something.
- The lab follows either way. Nothing makes the child look at the answer first, and nothing stops them.

That the request is about this step is the assistant's reading: it was the only place where the page spoke of locking. Asking for a guess before the answer, and keeping the guess once the answer is shown, are the assistant's choices and not parent prescriptions. Questions inside a play are unchanged: they wait for a right answer, offer hints, and offer "Show me how" on number questions after every hint and two tries. Eight Impossible Things and Seven Wild Secrets still have the lock-in step.

## Build

```sh
node build.cjs
```

This writes `../seven-smart-plays.html`, the complete page that is published, and the same file as `dev/index.html` for local preview and tests. Edit files in `src/`, never the built file.

- `src/head.html`, `src/body.html`: title, static shell.
- `src/fonts/`: the three font files, which `build.cjs` writes into the page as data (see "Using the page as a file"). The build stops if one of them is not a WOFF2 file, or if the page still names a Google Fonts address.
- `src/styles/00-tokens.css`: the colours and type of this page (a gym: wooden floor, painted lines, a blue wall), light first, with a dark set. `10-base.css`: shared components. `20-court.css`: the court map, small pictures, notebook, eighth stop. `30-labs.css`: the labs and figures.
- `src/js/00-core.js`: DOM helpers, language, saved state, players, routing.
- `src/js/10-runner.js`: draws a stop step by step. Block types: `html`, `fig`, `note`, `predict`, `revisit`, `ask` (number, choice or several number fields), `lab`, `write`. A `predict` block takes its right option from the `revisit` block with the same id, and remembers that the answer was shown in the play's `x` record (`ans-<id>`), apart from `shown`, which the grown-ups page counts as "Shown how" on questions.
- `src/js/20-art.js`: one small picture per stop (`ICON`), used on the court, in lists and in the notebook.
- `src/js/21-w-bounce.js` to `27-w-champ.js`: the lab widgets (`W.name`), one file per stop. `28-figs.js`: the still figures (`FIG.name`).
- `src/js/31-q-bounce.js` to `37-q-champ.js`: the content of each stop.
- `src/js/80-own.js`: the eighth stop. `85-simple.js`: the notes for grown-ups on where the page simplifies. `90-views.js`: the court, notebook and grown-ups views. `99-boot.js`: start-up.

Every visible text is written as `L('English', 'Dansk', 'Español')` right where it is used, and each stop is a function pushed onto `DEFS` that is called again when the language changes. The sibling's README explains the scheme; it is unchanged here. Numbers in the children's text are whole numbers throughout, so they are written the same way in all three languages. The one pair of decimals is on the grown-ups page (the bounce test, 103.5 to 108.5 cm) and is written with a comma in Danish and Spanish. `node tools/list-texts.cjs da` (or `es`) lists every text as an English/other pair for proofreading.

Right answers are praised with "Right!" (Rigtigt!, ¡Correcto!), not "Yes!", because two questions have "No" as the right choice.

## Using the page as a file

On 2026-12-07 the parent wrote: "I want to also be able to access this application as an html page. And want to be able to download or store this html". `../seven-smart-plays.html` is that page: the whole application in one file, with its markup, styles, scripts and drawings. Opened from disk in a browser it is the artifact byte for byte, and the tests run on an identical copy (`dev/index.html`) opened from disk.

- The file needs nothing from the internet. Up to version 6 it fetched its two typefaces from Google Fonts, and without internet it fell back to Verdana and a device font. The assistant offered to build the fonts in, and on 2026-12-07 the parent answered: "Yes, build them in". From version 7 the page holds them as data: Andika Regular and Bold (version 6.101) and Baloo 2 (version 1.700, one variable file for the weights 600 to 800), 59 KB together (58,604 bytes), which makes the page 361 KB instead of 282 KB. The page now makes no request of any kind, and Google no longer learns that it was opened.
- The three files in `src/fonts/` are the latin files that Google Fonts serves for the two families, downloaded on 2026-12-07 and not changed. `build.cjs` gives their unicode range as Google's stylesheet declares it. Both families are under the SIL Open Font License. The page carries the copyright lines and the licence's address in a comment above the font rules, taken from the files' own metadata, which is also still inside the font data. The GitHub publication includes the full upstream OFL texts beside the font files and embeds both notices in the standalone page. See `src/fonts/README.md` for the pinned upstream sources.
- What the built-in files cover: every letter and sign the page itself prints in the two typefaces, in English, Danish and Spanish. What they do not cover: Google's stylesheet also offered Cyrillic, extended Latin (for example ł, ř, ő) and Vietnamese files for Andika, and extended Latin, Vietnamese and Devanagari for Baloo 2, which a browser fetched only when such a letter appeared. That can now only happen in something a child types (a shirt name, a written answer), and such letters are then drawn in a device font while the rest stays in Andika or Baloo 2. The arrows, circles, the star and the tick (← → ○ ● ★ ✓) were never in either typeface and come from the device, as before.
- Progress is kept by the browser, for the place the page was opened from. A copy opened from disk does not see what was done on the artifact page, and the other way round. The notebook code on the grown-ups page moves a player between them.
- Not tried: opening the file on a phone or tablet, and opening it from disk in Safari or Firefox.

How the change was checked:

- `SSP_OFFLINE=1` plays the four test runs with the browser's network switched off, and `SSP_SHOTS=/some/folder` sends the screenshots somewhere else. All four runs pass with and without a network. Every run now fails if the page asks for anything outside itself, or if one of its three font faces is missing or did not load.
- Same files: the exact version 6 page was rebuilt from the version 7 build (the checksum the artifact server reported for version 6 confirms the copy), opened in the test browser, and the font files it fetched were compared with `src/fonts/`. On three visits in a row they were the same three files, byte for byte.
- Same pixels: on those three visits, and on three visits to version 7, the welcome page and the first step of a play were photographed in a browser set up like the Danish phone run, with the page's random choices fixed. All twelve pictures of version 6 and version 7 match pixel for pixel, screen by screen.
- The screenshots of the test runs, before and after: all 252 have the same size, so no line of text wraps differently. 176 are identical byte for byte, and the other 76 differ in between one pixel and 3.4 % of the picture. Two things explain that, and neither is the change. Two runs of one and the same build differ in the same way (47 pictures: a random example name on the welcome page, single steps of colour along drawn lines). And Google does not always send the same copy of Baloo 2: in an earlier round of three visits, version 6 once received a 34,016-byte file from another address instead of the 33,056-byte one, and on that visit the edges of the weight-700 headings differed by a fraction of a pixel (12,325 of 4.6 million pixels on the welcome page), too little to see without enlarging. The Danish phone run of version 6 shows the same marks. So the page that fetched its fonts did not look exactly alike on every visit; the built-in page always uses the 33,056-byte file.

## Reading level

The same rules as on Seven Wild Secrets: one idea per sentence, most sentences under twelve words, at most three or four sentences before the child does something, everyday words, and caveats moved to the grown-ups page. `node tools/list-texts.cjs count` prints the words of running text per stop in English: bounce 127, score 129, heart 112, arc 122, first game 102, star 105, cup 95. That is the range of Seven Wild Secrets (65 to 125) at its upper end.

Body text is set in Andika and headings in Baloo 2. The scoreboard and the shot clock use the same heading face in yellow on a dark panel; there are no LED-style or pixel digits anywhere.

## What the labs simplify

Each of these is also explained to adults on the page, under "Where things are simplified".

- Bounce. Every bounce is exactly half as high as the one before (a quarter for the soft ball), so that all numbers stay whole. A real game ball does a little better than half and is less tidy.
- Score. A "way" is how many shots of each kind, not their order. Counting the order too would give 7 ways for 4 points, not 4.
- Heart. Counting for 15 seconds and multiplying by 4 is the quick method. The lab accepts any believable count (8 to 60 beats in 15 seconds), asks that the count after jumping be higher than the count at rest, and never judges a number. A child who cannot or should not jump can use sample numbers (20 and 35). The chart of a runner's pulse uses invented numbers; only its shape is real.
- Arc. Only clean baskets count, every arc gets the same ten small errors, and a higher arc costs nothing. So in the lab higher is always better. The page says in a note that real shooters look for a balance, and the grown-ups page gives the research.
- First game. The four changes really happened. The other choices offered in the lab are made up, and a different choice is welcomed as a good idea, not marked wrong. The gym is our own drawing.
- Star. "In the same times table" stands for sharing a factor bigger than 1.
- Cup. No draws, third-place games or group stages.

## Facts checked

The assistant checked the claims against sources on 2026-12-06, before writing the Danish and Spanish, so that no translated sentence had to be reworded afterwards. No coach, physicist, doctor or historian has read the page.

Wrong in the first draft, changed before the page was built:

- The bounce test. The draft used an older wording of the rule. FIBA's equipment rules for 2026 say that a ball dropped from about 1,800 mm, measured from its underside, must rebound to between 1,035 and 1,085 mm, measured to its underside. The page says "dropped from 180 cm, it has to come back up to about 105 cm".
- The arc. The draft said that the lab's high arc matches the angle found in research. It does not. The research figure is the angle at which the ball leaves the hand: about 52 degrees for a free throw released 2.13 m up (Tran and Silverberg, 2008). By our own calculation such a throw comes down at roughly 40 degrees, which is about the lab's medium arc; the lab's arcs come down at about 31, 40 and 51 degrees. The child-facing note now only says that good shooters look for a balance, and the comparison is on the grown-ups page.
- The first game. The draft gave the final score of the first game and exact years for the open net, the backboard and five-a-side teams. Sources disagree on all of them, so the page gives none.

Confirmed, with the source read:

- James Naismith, born in Canada, invented the game in December 1891 at the International YMCA Training School in Springfield, Massachusetts, for a class of eighteen, with 13 rules, a soccer ball and two peach baskets fixed to the rail of the gymnasium balcony, ten feet up (Springfield College's history pages; Dictionary of Canadian Biography).
- The ring is 450 to 459 mm across on the inside. A size 7 ball is 750 to 770 mm round, which is about 24 cm across; a size 5 ball is 685 to 700 mm round, about 22 cm across. A game is four quarters of ten minutes with a 24-second shot clock, and shots are worth 1, 2 and 3 points (FIBA Official Basketball Rules 2026 and Official Basketball Rules 2026: Basketball Equipment; FIBA Mini-Basketball Rules for the smaller ball).
- The NBA brought in the 24-second clock in 1954 and the 3-point line in the 1979–80 season. The page calls the NBA "the biggest league in America" and gives the year 1979.
- Normal resting pulses: about 70 to 110 beats a minute at ages 7 to 9 and 60 to 100 from age 10 (MedlinePlus). Because the ranges overlap so much, the page does not say that children's hearts beat faster than adults'.
- At least 60 minutes a day, on average, of moderate to vigorous activity for ages 5 to 17 (World Health Organization guidelines of 2020; Bull and others, British Journal of Sports Medicine, 2020).
- The star passing drill is a real warm-up, usually run with five players.
- A singles draw at Wimbledon has 128 places, so a full draw takes 127 matches. The Official Grand Slam Rule Book 2026, published on wimbledon.com, gives each tournament "singles, Main and Qualifying draws of a maximum of one hundred and twenty-eight (128)" and a main draw made up of 128 accepted players. This was checked on 2026-12-07, after the page was written.

Not confirmed from a primary source, and said so on the grown-ups page where it matters:

- An elephant's heart at about 30 beats a minute and a mouse's at about 600. These are round, commonly quoted figures.
- John Fontanella's figure of about 51 degrees, from his book The Physics of Basketball, which was not opened.
- How the energy lost in a bounce divides between warmth and sound. That nearly all of it becomes warmth is general physics, not a measurement we read.

Invented, and labelled as such on the page: the runner's pulse of 140, 120, 105, 95, 90 and 90; the player who can reach 240 cm; the ten landing errors in the arc lab; the choices in the first-game lab that were not the real fix.

## How the Danish and Spanish were checked

The assistant wrote all three languages. Each of the other two was then read once, as English/other pairs of all 765 texts of version 1, by a separate AI pass that had not written the text and could change nothing. Neither is a Danish or Spanish speaker, and no such person has read the page.

Choices that hold for the whole page:

- Danish writes multiplication with "·" and division with ":", as Danish schools do, where "÷" can be read as minus. English and Spanish keep "×" and "÷". A middle dot is never used between two sums.
- Spanish is neutral and addressed as "tú", as on Seven Wild Secrets: no vosotros forms and no words that belong to one region. Two home activities had been written with vosotros forms in the first draft and were reworded before the proofread came back.
- Helper words under a writing box light up when a word in the child's sentence begins with one of their stems. They are a nudge, never a check.

Danish. 40 findings: 7 errors and 33 places that could read better. The reader found no spelling, gender or compound-word mistakes beyond those, found that numbers, units and answer choices match the English everywhere, and confirmed the school and basketball terms it was asked about (straffekast, trepointsskud, kurv, ring, plade, aflevering, sidde over, Natur/teknologi, Idræt). The errors were two missing commas, a small letter after a colon, the division sign (already changed by then), a figure description that said "next to five teams" where it meant "next to them stand five teams", a screen-reader label that read "1 kampe er spillet" after the first game, and a helper word ("ét", with "et" and "en" as stems) that lit up for any sentence with an article in it. The label was wrong in English and Spanish too ("1 games played") and the Spanish helper word had the same fault; both were fixed in every language.

Most of the other findings were words a child could take the wrong way in a sports lesson, and all of those were changed: "skyderen" (the slider, but also the shooter) and "baner" (paths, but also courts) in the ring lab, "må" for "has to", "så et problem" where "så" reads as "then", "stilling" for one team's points, "tabel" for a times table three lines after "din tabel" meant the results table (now "gangetabel" where the idea is introduced), and "besøge et tal". Where the assistant chose differently from the suggestion:

- "Fordobl" became "Gang … med 2" in the pulse sums, as suggested, but "Find det dobbelte" in the two hints where doubling is the idea.
- The goal of the ring lab was "Træk knappen, og se alle fire skud", because the goal is to see all four, not to reach the end of the slider. The second read changed "skud" to "veje" (see below).
- The helper-word lists took the idea, not the exact lists: stems that belong to another word's idea ("taber" under "hjem", "skriv" under "liste") were left out.
- "Ledetråd" stays. The reader called it correct but bookish; it is the word on both earlier pages.

Left for a Danish basketball coach, by the reader's own account: "måltavle" for the scoreboard, "ren scoring" for a basket that touches nothing (the page defines it), "stjernen" as the name of the drill, and "et ur på 24 sekunder", which clubs may call "skuduret". A search found "måltavle" and "skudur" in a Danish sports retailer's listings, which shows the words are in use and nothing more.

Spanish. The assistant briefed the reader for the Spanish of Spain by mistake, and the reader's first report (45 findings) judged the text that way. The correction reached it only after that report. It then sent a second report for neutral Spanish that replaces the first: it withdrew its Spain-only advice (bote for rebote, saltar a la comba, coger, a la pata coja, minibasket) and listed the words in the text that belong to Spain alone, which the assistant had not noticed. Its findings: no spelling or accent mistakes, no missing ¿ or ¡, numbers and units match the English everywhere, and the text reads simply for a nine-year-old in either region once the items below are fixed.

- Errors: a wrong pronoun ("la reciben" for el balón), "¡No pasa nada!", which is the idiom for "never mind" (now "¡No ocurre nada!"), "Faltan 1" when one point is left, "1 partidos jugados", and the two vosotros sentences that had already been reworded.
- Words of one region, replaced: Vale on a button (first Listo, then Aceptar after the second read), cubo (caja), peonza (trompo), barandilla (baranda), hierba (césped), pista for the court (cancha, as everywhere else), sitio for room and for place (espacio, lugar), esfera for a clock face, ordenador, talla 5 (tamaño 5), "se para" (se detiene), botar el balón for dribbling (hacer rebotar el balón), "una eliminatoria" for a knockout cup (un torneo de eliminación directa), and "Dale la vuelta a la pregunta" (Haz la pregunta al revés). Peaches are melocotones in Spain and duraznos in Latin America, so the child reads "dos cestas de fruta" and the grown-ups page says "duraznos (melocotones)".
- Calques of the English, reworded: "construir puntos", "el tiro más grande" (a shot is not big; it is "el tiro que más vale"), "lo hace un poco mejor que la mitad", "un empujón más fuerte", "Tu corazón es una bomba" (read alone, a bomb; now "funciona como una bomba de agua"), "Cuenta tu propio corazón", and body parts with a possessive ("Busca tu pulso" is now "Búscate el pulso"). The English title of that step changed with it, to "Count your own heartbeats".

Choices worth knowing when editing the Spanish:

- A ball's bounce off the floor is "rebote" and "rebotar". The reader was asked about this: "bote" is the everyday word only in Spain and Mexico, and "botar" means to throw away in much of Latin America. "Rebote" is also the basketball rebound, but every use on the page is a dropped ball and a height.
- What has just happened on the page is told in the perfect ("has contado", "han recibido el balón"), as on Seven Wild Secrets. The first draft mixed the perfect and the simple past, once inside one message. The reader's note: both are correct everywhere; the perfect sounds more like Spain, the simple past more like Latin America. History stays in the simple past.
- "Apuntar" means to aim on this page, so writing down is "anotar" and scoring is "hacer puntos".
- The 3-point shot is introduced as "el triple, el tiro de 3 puntos".
- The note boxes are headed "Para saber más". The first draft said "Es bueno saberlo", which is correct but reads translated.
- Kept on purpose, and confirmed by the second report: saltar la cuerda, atrapar, aguantar sobre una pierna, baloncesto, canasta for the goal and a made basket, aro for the ring, cesta for the basket of 1891, balón.
- Where the assistant chose differently from the suggestion: "una copa como esta" (suggested: un torneo así), "Haz la pregunta al revés" (suggested: Cambia la pregunta), and "Falta 1" or "Faltan 2" by number (suggested: a rewording). Two more such choices, "Listo" for a button and "Tiro" as the column heading in the ring lab, were given up after the second read in favour of the reader's first suggestions, "Aceptar" and "Camino".
- Helper words now include the forms a child types without accents (rapido, musculo, oxigeno, balon) and words from both regions (piso, pelota, hoyo). One chip had shown the cut-off stem "cambi" as its label; it now shows "cambiar".

Left for a Spanish-speaking coach, by the reader's own account: "hacer rebotar el balón" against "driblar", "arco plano, medio, alto" against coaches' words, "la estrella" as the name of the drill, "reloj de 24 segundos" against "reloj de posesión", "balón de partido" against "balón oficial", and "tamaño 5" for the smaller ball.

Second reads. The sentences the assistant had worded itself went back to the same two readers: nine in Danish and 27 in Spanish. Neither found an error. Taken from them for version 5:

- Danish: the four rows of the ring lab are the ball's paths ("Boldens vej", "se alle fire veje") and no longer "skud", because the page says that a shot never falls straight down and "Lige ned" is one of the rows. One more bare "tabel" became "gangetabel".
- Spanish: "Aceptar" on the button ("Listo" can be read as "I am ready", which has a gender), "3 de los 6 jugadores", "pasa por el aro y cae" for the ball going through the net, "porque todavía tenía fondo", and "cuenta los latidos" in the two pulse instructions, like the counter beside them. Version 6 gave the ring lab the same heading as the other two languages ("Camino", "los cuatro caminos").

The new guess step (version 5) brought a handful of new sentences in each language, and a fresh AI pass per language read them. Neither found an error. From the Danish reader: "Giv dit bud først" where the page had said "Vælg et svar først" (on this step "svar" is the correct answer), "Du havde et andet bud", "Knappen »Vis svaret«" on the grown-ups page, and a word for the tick, "flueben (✓)", so that a child reading aloud is not left with a bare sign. English follows with "a tick (✓)". From the Spanish reader: "El botón «Ver la respuesta»", "Termina el experimento" for a goal that had read "Termina la prueba … Luego prueba", and a full stop after a closing » that ends a sentence, also when the quotation ends in a question mark. Spanish keeps the bare ✓: the reader passed the sentence as it was, and the name of the sign differs from country to country, which is the assistant's reason and not the reader's.

## State and privacy

Progress is kept in `localStorage` under `seven-smart-plays-v1`, in that browser only. Up to six players, each with a shirt name, a shirt colour and their own language. Nothing a child types is sent anywhere, and that includes the pulse counts; from version 7 the page makes no requests at all, because its two typefaces are inside the file (up to version 6 it fetched them from Google Fonts, and nothing else). The grown-ups page can show a "notebook code" to move one player to another device by copy and paste. The page contains no family details.

The pulse numbers are for curiosity. The page says so to adults, tells them that a child who is ill or has been told to avoid hard exercise can use the sample numbers, and never compares one child's numbers with another's.

## Verification

```sh
PLAYWRIGHT_MODULE=/path/to/playwright node ../tests/seven-smart-plays.cjs
```

The test plays every stop from the first step to the notebook, the eighth stop, the notebook and the grown-ups page, four times:

| Run | Language | How the language was chosen | Theme | Width |
|---|---|---|---|---|
| `en-dark-desktop` | English | browser language | dark | 1280 px |
| `da-light-phone` | Danish | a browser set to Danish | light | 390 px |
| `es-light-desktop` | Spanish | a browser set to Spanish | light | 1280 px |
| `es-dark-phone` | Spanish | the ES button | dark | 390 px |

`SSP_ONLY=da-light` (any part of a run's name) plays only the matching runs. It covers the guess step (asking for the answer before guessing, changing a guess, showing the answer for a guess that differs and for one that matches, and finding the answer still shown after a reload), wrong answers and their feedback, hints and "show me how", every lab including its wrong moves, reload persistence, switching language in the middle of a stop, two players with a different language each, notebook-code export and import, damaged saved data, markup typed as a shirt name, sideways overflow at 320, 390, 768 and 1280 px, the top bar keeping to two rows on narrow screens, page errors, the three built-in font faces being loaded, and any network request at all. Screenshots of each lab and figure land in `../tests/screenshots/plays/<run>/`, numbered in order; files named `read-*.png` show a whole step with its running text. All of them were looked at once, in both themes and at phone width, and that pass changed five things the checks could not see: the drawing of the hand on the wrist, the two pulse bars not starting at the same edge, two court labels crossed by painted lines, the corner 3s sitting on the side line, and the clean-zone label covering the landing dots. Reading the finished page as a child would found more that no check looks for: "Yes!" printed under a right answer of "No", ways of scoring separated by a dot that reads as a times sign, and "a few years later" for a change that took more than ten years. After the language corrections, the labs whose labels had grown were looked at again at phone width in Danish and Spanish. The guess step of version 5 was looked at in all three languages, in both themes and at phone width, before and after the answer is shown.

The automated runs use reduced motion, which skips the animations. The ball drop, the ten shots and the passes round the ring were also run with motion enabled in the desktop app's browser pane. The new guess step was clicked through there once as well, in English.

`node tools/contrast.cjs dev/index.html` (with the same `PLAYWRIGHT_MODULE`) measures text contrast in both themes on the court, the first two steps of every play, the eighth stop, the notebook and the grown-ups page. From version 5 it also reads each play's first step with a guess made and again with its answer shown, and the round badge in front of each option, which CSS draws: 1,192 texts per theme (715 before), the lowest ratio 4.74 in the light theme and 5.18 in the dark one, none below the AA level. It reads the page's ordinary text in English at desktop width; labels inside the drawings were judged by eye in the screenshots.

From version 2 on, the file the artifact server reports for the page has the same SHA-256 checksum as the built file that the tests ran against. For version 7 that is `38fab6aedc1383603855e1fc186a69a0cb81a08d342b07c057c0b4437ef5cf57`, 360,704 bytes. The contrast figures above were measured again on version 7 and are unchanged.

Not verified: whether the guess step is what the parent meant by "locking" (the parent has not yet seen version 5), real children using it, a Danish-speaking or Spanish-speaking person reading the text, a coach, doctor or historian reading the claims, the page as it appears inside claude.ai (the published file is the tested file, but the built-in browser is not signed in, so it was not opened there; that includes whether the built-in fonts are shown there, which the publishing rules allow), Safari and Firefox, physical touch devices, screen readers, the beep of the pulse timer on a real phone, and long-term retention of browser storage.
