# Eight Impossible Things

A cross-subject learning path for ages 9 and up, published as a Claude artifact. Eight "stars", each a real discovery the child re-does in a small lab on the page, then explains in their own words. A ninth star opens when all eight are lit. In English and Danish, switched with the EN / DA buttons in the top bar.

Built 2026-11-29 at the parent's request for an interactive, multi-subject learning path (maths, science, history, logic, reasoning, writing, computing) reachable from the artifacts gallery. The choice of the eight discoveries, the predict / test / explain rhythm and the visual design are the assistant's proposal, not parent prescriptions. The Danish edition was added the same day after the parent answered "Yes, add Danish"; how the Danish was written and checked is under [Danish edition](#danish-edition).

| Star | Discovery | Subjects | Lab |
|---|---|---|---|
| 1 Earth | Eratosthenes measures the Earth | maths, science, history | shadow on flat and curved ground, slice stamper |
| 2 Code | Caesar's cipher, Al-Kindi's letter counts | computing, logic, maths | cipher wheel, letter-frequency chart |
| 3 Swing | Galileo's pendulum | science, maths | pendulum with fair-test detection |
| 4 Light | Rømer and the speed of light | science, maths | Io seen from five places on Earth's orbit |
| 5 Bridges | Euler and Königsberg | logic, maths | bridge walks, five tiny towns, rebuild the city |
| 6 Ship | Harrison and longitude | maths, science, geography | spinning Earth, foggy Atlantic chart |
| 7 Loom | Jacquard and Ada Lovelace | computing, maths | punched cards, binary, loops |
| 8 Map | John Snow and cholera | reasoning, science, writing | simplified Soho map, three awkward cases, evidence |

## Build

The published page is one file, assembled from `src/`:

```sh
node build.cjs
```

This writes `../eight-impossible-things.html` (the fragment the Artifact tool publishes: no doctype or `html`/`head`/`body` tags) and `dev/index.html` (the same content inside the publish skeleton, for local preview and tests). Edit files in `src/`, never the built file.

- `src/head.html`, `src/styles.css`, `src/body.html`: title and fonts, design tokens and styles, static shell.
- `src/js/00-core.js`: DOM helpers, language, saved state, explorers, routing. `put()` and `swap()` replace the native `append` and `replaceChildren`, which print `null` and arrays as text.
- `src/js/10-runner.js`: draws a quest step block by block. Block types: `html`, `fig`, `note`, `predict`, `revisit`, `ask`, `lab`, `write`. A block that needs an answer holds back the blocks after it.
- `src/js/2x-w-*.js`: lab widgets (`W.name`) and static figures (`FIG.name`), one file per star.
- `src/js/3x-q-*.js`: the English content of each star, in star order. `src/js/4x-q-*.da.js`: the same stars in Danish.
- `src/js/80-ninth.js`, `90-views.js`, `99-boot.js`: the ninth star, the sky / book / grown-ups views, start-up.

To add a star: write its widgets, push a quest object with a new id onto `QUESTS.en` and its Danish twin onto `QUESTS.da`, add the id to `QIDS` and a `.q-<id>` colour class, and extend `STARS` in `90-views.js`. The constellation, list, book, answer key and ninth star currently assume exactly eight.

### Two languages

- Interface and lab text is written in place as `L('English', 'Dansk')`, which is read each time something is drawn, so switching language redraws the current view in the other language. A string that must be built at draw time sits inside a function (`KB_NODES()`, `CASES()`, `KEYS()`), never in a constant filled in at load.
- Story content is a whole quest file per language. The two files of a star must keep the same quest id, step ids, ask ids, prediction ids and lab ids, because saved progress is stored under those ids. That is what lets one explorer switch language in the middle of a star and keep every answer.
- Numbers go through `fmt()` and `dec()`: 40,000 and 12.6 in English, 40.000 and 12,6 in Danish. Typed answers accept either style in both languages.
- Which language: the explorer's own last choice, else the last choice on that device, else Danish if the browser's language starts with `da`, else English.
- A third language would mean a third argument to `L`, a third list in `QUESTS` and a third set of quest files; nothing else assumes two.

## State and privacy

Progress is kept in `localStorage` under `eight-impossible-things-v1`, in that browser only. Up to six explorers, each with a codename and their own language. Nothing a child types is sent anywhere; the page makes no requests except for its three Google Fonts. The grown-ups page can show an "expedition code" to move one explorer to another device by copy and paste. The page contains no family details.

## Verification

```sh
PLAYWRIGHT_MODULE=/path/to/playwright node ../tests/eight-impossible-things.cjs
```

The test plays every star from the first step to the lit star, the ninth star, the book and the grown-ups page, four times:

| Run | Language | How the language was chosen | Theme | Width |
|---|---|---|---|---|
| `dark-desktop` | English | browser language | dark | 1280 px |
| `light-phone` | English | browser language | light | 390 px |
| `da-light-desktop` | Danish | a browser set to Danish | light | 1280 px |
| `da-dark-phone` | Danish | the DA button | dark | 390 px |

`EIT_ONLY=da` (or any part of a run's name) plays only the matching runs.

It covers wrong answers and their specific feedback, nudges and "show me how", comma decimals and thousands separators, the fair-test detector, undo and restart on the bridge walks, reload persistence, explorer switching, expedition-code export and import, damaged saved data, markup typed as a codename, sideways overflow at 320, 390, 768 and 1280 px, the top bar keeping to two rows on narrow screens and one row on wide ones, page errors and stray network requests. For the two languages it checks that the first visit follows the browser language, that the choice survives a reload, that switching in the middle of a star keeps every answer and changes the number format, that an imported explorer brings their language along, and that two explorers on one device can each keep a different language. Last run 2026-11-29: all checks passed. Screenshots of each lab land in `../tests/screenshots/eight/<run>/`.

One check was wrong until 2026-11-29 and is worth knowing about: the page saves its state as it unloads, so a test that writes damaged data into storage and then reloads has its data overwritten before the page reads it. The damaged-data check now plants the record as the next load begins.

Animations were also exercised once with motion enabled in the desktop app's browser pane (pendulum run and Io light pulse complete and record a row). The automated runs use reduced motion, which skips the animations.

Not verified: real children using it, a Danish-speaking person reading the Danish text, Safari and Firefox, physical touch devices, screen readers, and long-term retention of browser storage.

## Danish edition

Added 2026-11-29. The assistant wrote the Danish as an adaptation of its own English text. A second AI pass, which had not been involved in the writing, then read all eight Danish star files and every interface string against the English and returned 58 findings: 7 errors, about 30 phrasings that were too literal or stiff, and the rest optional. Its overall judgement was that a Danish parent or teacher would find the text natural and correct. All findings were applied the same day, with two exceptions that were deliberate choices: the pendulum's there-and-back stays "sving" (the page defines it; the textbook word is "svingning"), and the detective step keeps "sager" in its title. No Danish-speaking person has read the text yet. A parent reading one star aloud is the check that is still missing, and wording found that way is quick to change in the `4x-q-*.da.js` files.

The largest correction: a slice of the circle was first called "skive", which in Danish also means a flat disc ("Jorden er en skive" is how one says the Earth is flat). It is now "udsnit", the school word for a sector.

Where the Danish differs from the English on purpose:

- The cipher wheel has the 26 letters A to Z in both languages, and the Danish page says why æ, ø and å are missing (Caesar wrote Latin). The three Danish secret messages therefore avoid those letters. The long one was written so that E is clearly its most common letter (51 times, against 23 for D), which makes L the tallest bar in the cipher text. `PLQ NDQLQ` (MIN KANIN) is the short note where counting fails. A script checked all of this after the last wording change.
- The page says that about 15 of every 100 letters in ordinary Danish text are E, followed by R and N. That follows the commonly cited letter frequencies for Danish.
- The ninth star's password is UNDRE SIG, not QUESTION, so the key puzzles for stars 1, 5 and 7 have different answers (18, 7 and 4).
- Town names in the bridges lab, codename suggestions and the book title ("Adas bog", "Jens’ bog") are Danish.
- Subject labels follow the Danish school: Natur/teknologi, Ræsonnement, Kritisk tænkning.
- Conventions: decimal comma, thousands with a dot, · for multiplication, : for division, »…« for quotations, f.Kr.
- Helper words under a writing box light up on inflected forms too. A word may carry extra stems after a bar (`'vinkel|vinkl'`): the chip shows the first and lights on any of them.

Words kept the same throughout the Danish text: bud (prediction), ledetråd (nudge), forsøg (lab), forsøgsbog (notebook), fair test, stang (Eratosthenes' pole), udsnit (slice), indstilling (wheel setting), køreplan (Io's timetable), sving and udsving (one swing, and how far it swings), løkke (loop), hulkort and plads (punched card and a position on it), husblok (block), fattighuset (workhouse), sognerådet (the parish board), vand-idéen (the water idea), opdager (explorer).

Found while reviewing the Danish and fixed for both languages: the brewery on the Soho map was marked with the letter B, which clashed with pump B, so the workhouse and the brewery are now a small house and a barrel; the top bar wrapped onto three rows on phones once the language switch was added, and now keeps to two; a delay of 1000 s is now written like the other numbers (1,000 or 1.000).

## History checked

The historical claims were checked against published sources on 2026-11-29 and corrected where a popular version is doubtful. What the page deliberately says:

- Eratosthenes: the well at Syene comes from later Roman writers (Pliny, Strabo), not from the oldest account of the measurement (Cleomedes), so it is told as "was said to". His error is given as 1% to 20% because the length of his stadion is disputed. 800 km stands in for 5,000 stadia.
- Galileo and the cathedral lamp: told as a story from his student Viviani; the firm evidence is his 1602 letter. Huygens designed the pendulum clock (1656).
- Rømer: the page says the Paris astronomers announced in late summer 1676 that Io would run about ten minutes late in November, and that on 9 November it did; the surviving announcement is dated 22 August and names 16 November. His own figure was 22 minutes to cross Earth's orbit.
- Harrison: H4 was five seconds out when checked 81 days after being set; the voyage itself took about 62 days. Parliament rewarded him in 1773; the official prize was never awarded.
- Jacquard: the punched-card loom dates from 1804 to 1805. Stories of weavers smashing his looms are probably later legend, so the page says only that weavers feared for their work.
- John Snow: brewery (more than 70 men, none died), workhouse (5 of 535, where Snow expected more than 100), the Hampstead widow, the board meeting of 7 September 1854, and Snow's own remark that the outbreak was already fading, all follow his 1855 report. The street grid and block totals in the lab are invented and labelled as such.

Rounded for arithmetic: Sun's distance 150 million km, speed of light 300,000 km/s, one degree of longitude about 111 km at the equator.
