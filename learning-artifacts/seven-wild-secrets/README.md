# Seven Wild Secrets

A second cross-subject learning path, published as a Claude artifact. Seven short nature investigations for a child of about nine, in English, Danish and Spanish. Each one is a real question about an animal or a plant that the child answers in a small lab on the page, then tells in one sentence. An eighth stop sends the child outdoors to find a secret of their own.

Built 2026-12-01 at the parent's request: "another artifact of similar kind with other challenges", with Spanish added, problems "a little bit simpler suited for 9 year old", and text that is "shorter and simpler" to read. The choice of the seven topics, the trail through a year, the labs and the visual design are the assistant's proposal, not parent prescriptions.

It is the sibling of [Eight Impossible Things](../eight-impossible-things/README.md) and shares its engine. What differs on purpose:

| | Eight Impossible Things | Seven Wild Secrets |
|---|---|---|
| Subject | famous discoveries re-done | nature questions |
| Reading | 210 to 380 words of running text per star | 65 to 125 words per secret, in short sentences |
| Maths | decimals, large numbers, proportion | whole numbers, mostly under 100; one step at a time |
| Writing | an explanation, 8 words or more | one sentence, 6 words or more |
| Languages | English, Danish | English, Danish, Spanish |

| Stop | Question | Subjects | Lab |
|---|---|---|---|
| 1 Bees (spring) | How does a bee say where the flowers are? | codes, maths, science | read a waggle dance on a map, then make one |
| 2 Ants (summer) | How do ants find the shortest way? | maths, science, computing | send ants down a short and a long path; add up three routes |
| 3 Crickets (summer night) | Can a cricket tell you how warm it is? | maths, science | record chirps on three nights and find the rule |
| 4 Trees (autumn) | What can a tree remember? | maths, science, history | count rings on a stump; date a Viking ship's plank |
| 5 Birds (winter) | How do you count birds that will not sit still? | maths, science, thinking | five looks at a bird table, then a bar chart |
| 6 Tracks (winter) | Who was here in the night? | logic, science, computing | a yes-or-no key for four footprints; read a story in the snow |
| 7 Snow (winter) | What do all snow stars have in common? | maths, science, art | grow a six-armed snow star; finish a mirror picture |
| 8 Yours | Find your own wild secret | observation, writing | none: the child goes outside |

Topics were chosen to avoid what the children's earlier pages already cover. Two first choices were dropped for that reason: the peppered moth (`../invisible-moths.html`) and Fibonacci numbers (a quiz in Quest Atlas).

## Build

```sh
node build.cjs
```

This writes `../seven-wild-secrets.html` (the fragment the Artifact tool publishes) and `dev/index.html` (the same content inside the publish skeleton, for local preview and tests). Edit files in `src/`, never the built file.

- `src/head.html`, `src/body.html`: title and fonts, static shell.
- `src/styles/00-tokens.css`: the colours and type of this page, light first, with a dark set. `10-base.css`: shared components, taken from Eight Impossible Things. `20-trail.css`: the trail map, small pictures, notebook, eighth stop. `30-labs.css`: the labs.
- `src/js/00-core.js`: DOM helpers, language, saved state, explorers, routing.
- `src/js/10-runner.js`: draws a stop step by step. Block types: `html`, `fig`, `note`, `predict`, `revisit`, `ask` (number, choice or several number fields), `lab`, `write`.
- `src/js/20-art.js`: one small picture per stop (`ICON`), used on the trail, in lists and in the notebook.
- `src/js/2x-w-*.js`: lab widgets (`W.name`) and figures (`FIG.name`), one file per stop.
- `src/js/3x-q-*.js`: the content of each stop.
- `src/js/80-own.js`, `90-views.js`, `99-boot.js`: the eighth stop; the trail, notebook and grown-ups views; start-up.

### Three languages in one place

Every visible text is written as `L('English', 'Dansk', 'Español')` right where it is used. Each stop is a function pushed onto `DEFS`; the function is called again whenever the language changes, so there is one file per stop, not one per language, and the ids, answers and options cannot drift apart between languages. Saved progress is stored under those ids, so a child can switch language in the middle of a stop and keep every answer.

- Which language: the explorer's own last choice, else the last choice on that device, else Danish or Spanish if the browser's language starts with `da` or `es`, else English.
- Numbers are kept small on purpose: whole numbers, nothing above 9999 except years. They are therefore written the same way in all three languages, and the page needs no decimal or thousands separators.
- A helper word under a writing box may carry extra stems after a bar (`'dance|dancing'`): the chip shows the first and lights on any of them.
- Each stop ends with one word in all three languages (bee, bi, abeja), whatever language the page is in.
- To proofread one language, `node tools/list-texts.cjs da` (or `es`) lists every text as an English/other pair. A fourth language would be a fourth argument to `L`.

To add a stop: write its widgets, push a definition with a new id onto `DEFS`, add the id to `QIDS`, a `.q-<id>` colour class and an `ICON`, and extend `STOPS` in `90-views.js`. The trail, list, notebook and eighth stop assume exactly seven.

## Reading level

The parent asked for shorter and simpler text. The rules used when writing:

- One idea per sentence. Most sentences are under twelve words. `node tools/list-texts.cjs count` prints the words of running text per stop (stories and notes, in English); the figures in the table above come from it.
- At most three or four sentences before the child does something.
- Everyday words. A new word (formula, symmetry) appears once, at the end, as the name of something the child has just done.
- History and caveats that a child does not need are on the grown-ups page.
- Body text is set in Andika, a typeface designed for people learning to read; headings in Baloo 2. No decorative typefaces for anything a child reads.

## How the Danish and Spanish were checked

The assistant wrote the three languages side by side. Each of the other two languages was then read against the English by a separate AI pass that had not written it. No Danish-speaking or Spanish-speaking person has read the text yet.

Spanish. The proofread covered all 712 texts and returned 59 findings. Its judgement: correct and mostly natural, the reading level right, but the first draft leaned clearly towards the Spanish of Spain. The real faults were few: one verb form used only in Spain ("Parad"), three sentences that said something other than the English, two missing articles and three sentences that read wrongly once numbers were filled in. All findings were applied except two, which are deliberate: the browser-tab title stays "Seven Wild Secrets" in every language, and numbers are not glued to their units with non-breaking spaces. Choices worth knowing when editing the Spanish:

- The target is neutral Spanish, addressed as "tú". Words that belong to one region were replaced: tarta, furgoneta, fiarse, pararse (to stop), pulsar, deprisa, tumbarse, "esta noche" for last night.
- The last step of a stop is "Explica" in Spanish, not "Cuenta", because "cuenta" also means "count" and three stops ask the child to count.
- A ship's plank is "tablón", so that "tabla" always means the child's table of results. Writing a number down is "anotar", because "apuntar" means "point" in the bee stop.
- Nothing says whether the child is a girl or a boy. Suggested codenames mix animals of both grammatical genders ("Nutria Veloz", "Zorro Genial") with describing words that have one form.
- Being sure of a number of birds is "hay seguro" ("solo hay uno seguro"), which a nine-year-old can read; the first draft's "tener la certeza" was the hardest phrase on the page.

Danish. The proofread covered the same 712 texts and the eleven notes for grown-ups, and returned 58 findings. Its judgement: no spelling mistakes and no wrong genders or agreement, the reading level right, but about a dozen places that read like a translation, most of them in the bird stop. All findings were applied except one: the button stays "Lås mit bud fast", which the proofread of Eight Impossible Things had asked for. Choices worth knowing when editing the Danish:

- Words that look alike trip a nine-year-old where English has two words: "så" (saw, so), "kort" (short, map), "træ" (tree, wood), and "optager" (recorder) beside "opdager" (the child). Those sentences were reworded, and the recorder is a "båndoptager".
- Bare commands that look like misprints were replaced: "Led videre" is now "Kig videre", "Åbn" is "Gå til".
- Bookish words gave way to spoken ones: "dets", "disse", "hvis" for whose, "skelne", "omtanke", "enhed", "markeret som forkert".
- Seconds are written "sek." in Danish, which is what primary school uses, and "s" in English and Spanish.
- Terms kept the same throughout: bud (guess), ledetråd (hint), forsøg, stien (the home page), notesbog, opdager, bikage and bikube (honeycomb and hive), at vrikke (the bee's waggle), duftspor (the ants' scent), pip (a chirp), årring, kig (one look at the bird table), aftryk and spor (print and track), felt and makker (grid square and its partner).

Second read. The fact-check below reworded about thirty sentences after both proofreads. A further separate AI pass then read the Danish and Spanish of those sentences against the English. It found no spelling or grammar errors and made ten wording suggestions, two for places that read unnaturally in Danish and eight optional. All were applied. Worth knowing when editing:

- "Snestjerne" and "estrella de nieve" are kept for a star-shaped snowflake. Both are plain to a child and are prepared by "stjerner af is" and "estrellitas de hielo" in the first step. "Snestjerne" is used in Danish nature and weather writing but has no entry in the dictionaries DDO and ODS, whose word is "snekrystal". "Estrella de nieve" is a coinage, like "snow star" in English.
- Danish: "Siden" at the start of a sentence can be read as "the page", so "after that" is "Bagefter". A kind of animal is "slags", not "art". The Nobel Prize was received "sammen med to andre". The ship's wood is "skibets planker", because "træet i skibet" can be read as a tree in the ship.
- Spanish: a photo is taken with "tomar", not "hacer". Scientists are "un equipo científico", which avoids a gendered plural.

## Facts checked

On 2026-12-01 a separate AI pass that had not written the page checked its science and history claims against current sources. It edited nothing; its findings were applied in all three languages and published as version 4. No scientist or historian has read the page. Because that wording came after the language proofreads, the reworded Danish and Spanish sentences were read again by a further separate pass (see "Second read" above) and published as version 5. For the next page, check the facts before the language proofreads, so that nothing reworded needs a second read.

Wrong as first written, now changed:

- The Viking ship did not sink by accident. Skuldelev 2 was an old ship, filled with stones and sunk on purpose in the channel at Skuldelev to block the sea route to Roskilde, probably in the 1070s. The page now says people sank it on purpose and gives no year for that. Confirmed and kept: the tree was felled in 1042, most likely in the Dublin area, and the ship was sailed to Denmark. The exact year comes from the keelson, not from a plank, so the text says "its wood"; the lab still calls the piece a plank. Sources read: the Viking Ship Museum's pages on Skuldelev 2, the five ships and the excavation, and a chapter of the excavation monograph.
- Wilson Bentley's photograph of 1885 was not the first of a snowflake. Johann Heinrich Flögel in Germany took one in 1879. The page now says "one of the first". That Bentley was a farmer and took more than 5000 is confirmed. Sources read: Deutscher Wetterdienst, Bennington Museum.
- "Six arms, every time" was false for snowflakes in general. Most real snow crystals are irregular lumps, needles or columns. The stop is now about "snow stars" (snestjerner, estrellas de nieve), tells the child that many snowflakes are small lumps, and says the six arms "nearly match". Six is right for the stars: never five, never seven. Source read: Kenneth Libbrecht's snow crystal pages at Caltech.

Made exact:

- Karl von Frisch "shared" the 1973 Nobel Prize, with Konrad Lorenz and Nikolaas Tinbergen (nobelprize.org).
- "Every ant leaves a smell" became "these ants". Many kinds of ant lay scent trails, not all.
- The cricket rule is now called "not exact". "Chirps in 8 seconds plus 5" stays within about 0.6 °C of Dolbear's formula of 1897 between 5 and 30 °C, but Dolbear named no species, and for real snowy tree crickets it can read about 2 °C high. The 1897 paper could not be opened; this rests on the Singing Insects of North America site and on the Wikipedia article, which carries a "disputed" tag. Not on the page: Margarette Brooks is reported to have published the link between chirps and temperature in 1881, which was not confirmed from the original either.
- Bird counts. The note now names Britain, where the RSPB's Big Garden Birdwatch began in 1979 (RSPB history page; that it began with junior members rests on search snippets). The mission away from the screen now points to the Great Backyard Bird Count: four days each February, anywhere in the world, at least 15 minutes (Audubon; the next is 12 to 15 February 2027). Not confirmed: a garden bird count on a fixed weekend in Denmark today, or a nationwide one in Spain. Denmark's "Den store Vinterfugletælling" was found only up to 2011, and Catalonia has its own count on the last weekend of January.
- The sparrow is "spurv" in Danish, not "gråspurv". The tree sparrow (skovspurv) is the usual sparrow at Danish bird tables, and the drawing fits either.

Simplified on purpose, with the caveat on the grown-ups page:

- One second of waggling stands for 1 km so that the sums stay in whole numbers. Measured values are nearer 700 m, differ between kinds of bee and between single bees, and run lower still for short flights.
- The ant lab is a ten-ant model of the double-bridge experiment (Goss and others, 1989; the citation was confirmed, the scanned paper was not read).

Simplified on purpose, with no note on the page:

- One ring a year holds where there are seasons. Many tropical trees make no yearly rings, a tree can skip a ring, and ring width follows whatever limits growth, which is warmth in cold places.
- Fox claw marks can be missing on hard ground. "Rabbits dig burrows, hares do not" is true of the European rabbit and the brown hare, not of every rabbit.

Confirmed as written, among others: the dry summer of 2018 in Denmark and northern Europe (Copernicus, DMI), the oldest living trees at nearly five thousand years (Methuselah, 4850, on the Rocky Mountain Tree-Ring Research list), routing software built on the ants' trick, and the rule of writing down the most birds seen at one time.

## State and privacy

Progress is kept in `localStorage` under `seven-wild-secrets-v1`, in that browser only. Up to six explorers, each with a codename and their own language. Nothing a child types is sent anywhere; the page makes no requests except for its two Google Fonts. The grown-ups page can show a "notebook code" to move one explorer to another device by copy and paste. The page contains no family details.

## Verification

```sh
PLAYWRIGHT_MODULE=/path/to/playwright node ../tests/seven-wild-secrets.cjs
```

The test plays every stop from the first step to the notebook, the eighth stop, the notebook and the grown-ups page, four times:

| Run | Language | How the language was chosen | Theme | Width |
|---|---|---|---|---|
| `en-dark-desktop` | English | browser language | dark | 1280 px |
| `da-light-phone` | Danish | a browser set to Danish | light | 390 px |
| `es-light-desktop` | Spanish | a browser set to Spanish | light | 1280 px |
| `es-dark-phone` | Spanish | the ES button | dark | 390 px |

`SWS_ONLY=da-light` (any part of a run's name) plays only the matching runs. It covers wrong answers and their feedback, hints and "show me how", every lab including its wrong moves, reload persistence, switching language in the middle of a stop, explorer switching with a different language each, notebook-code export and import, damaged saved data, markup typed as a codename, sideways overflow at 320, 390, 768 and 1280 px, the top bar keeping to two rows on narrow screens, page errors and stray network requests. Screenshots of each lab land in `../tests/screenshots/seven/<run>/`, numbered in order. Files named `read-*.png` there show a whole step with its running text, for the steps whose text the fact-check changed; look at them after editing any text.

The automated runs use reduced motion, which skips the animations. The three animated labs (bee dance, ant round, cricket recording with sound on) were also run once with motion enabled in the desktop app's browser pane.

Not verified: real children using it, a Danish-speaking or Spanish-speaking person reading the text, a scientist or historian reading the claims, the live artifact inside claude.ai, Safari and Firefox, physical touch devices, screen readers, and long-term retention of browser storage.
