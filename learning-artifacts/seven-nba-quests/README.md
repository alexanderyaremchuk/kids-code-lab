# Seven NBA Quests

A standalone companion to [Seven Smart Plays](../seven-smart-plays.html), created on 7 December 2026 at the parent's request for an NBA-themed resource with real teams and players.

Open [seven-nba-quests.html](../seven-nba-quests.html) in a browser. The file contains the application, player illustrations, drawings, and fonts, and its activities work offline. English, Danish, Spanish, separate local player notebooks, answer reveals, hints, language switching, and notebook import/export carry over from the original.

Four original AI-generated player illustrations introduce Curry, Jokić, Gilgeous-Alexander, and Brunson. Their cards link to related quests; smaller portraits mark the learning path and accompany the scoring model. The responsive cards work in light and dark themes. See the [artwork and prompt record](src/images/README.md) for the originals, optimized assets, and exact generation prompts. The complete standalone page, including its embedded images and fonts, is about 793 KiB.

## Content

This resource uses a fixed **2024–25 NBA snapshot**, including the **2024 NBA Cup** and **2025 postseason**. Team names, historical player/team pairings, competition formats, and the historical Finals result are real. Practice scores, records, and child-selected game winners are explicitly labelled models, not actual statistics or predictions.

| Quest | Investigation | Interactive model |
| --- | --- | --- |
| League | How do 30 teams fit into one league? | Explore six divisions, all 30 teams, and selected players |
| Points | Can fewer baskets mean more points? | Change Curry's made threes and Jokić's made twos |
| Records | Do more wins always tell the whole story? | Compare invented Celtics/Knicks records on an equal scale |
| Overtime | Can an NBA game last 53 minutes? | Four quarters and zero, one, or two overtimes |
| Play-In | Can you lose and still get in? | Choose three winners using the actual 2025 Western starting seeds |
| Playoffs | Does best of seven mean seven games? | Simulate Thunder/Pacers; stop at four wins |
| NBA Cup | Five teams. How many games? | Find ten unique pairings in the real 2024 West Group C |
| Own experiment | Does practice change your numbers? | Optional off-screen practice, retained from the original |

Each main quest includes a prediction, a lab, short maths questions, an explanation in the learner's own words, an optional stretch, and an off-screen activity. Whole-number calculations stay in the main learning paths; the large 1,230-game season count is optional. No learner work or completed lessons were recorded during creation. Automated tests use isolated fictional profiles.

The court is a navigation illustration, not a scale drawing. Team badges are text abbreviations, not official logos. This is an independent educational resource, not an official NBA product.

## Sources and simplifications

The Grown-ups view contains the complete answer keys, modelling notes, and linked official sources, checked 7 December 2026. Definitions live in `src/js/85-simple.js`.

Key source material:

- [2024–25 regular-season schedule](https://pr.nba.com/2024-25-nba-regular-season-schedule/): 30 teams, 82 games each.
- [2024–25 NBA awards](https://pr.nba.com/voting-results-2024-25-nba-regular-season-awards/): historical player/team pairings.
- [NBA scoring and timing rules](https://official.nba.com/rule-no-5-scoring-and-timing/): shot values, 12-minute quarters, five-minute overtimes.
- [Play-In format](https://www.nba.com/news/nba-play-in-tournament): different paths for positions 7–8 and 9–10.
- [2025 Finals results](https://www.nba.com/news/2025-nba-finals-schedule): Thunder 4–3 Pacers.
- [2024 Cup group draw](https://www.nba.com/news/2024-nba-cup-group-draw-results) and [dated format release](https://pr.nba.com/emirates-nba-cup-2024-group-play-schedule/): real group membership and format.

The Cup is a separate competition from the NBA playoffs. All Cup games except its championship count toward regular-season records. There are ten games per five-team group because each pairing is counted once, seven knockout games, and 67 Cup games in total. The 16 wins needed for the NBA championship exclude any Play-In wins. The invented win records illustrate equal fractions; doubling the Celtics' pattern is not a forecast.

## Development

Edit `src/`, then build:

```sh
node learning-artifacts/seven-nba-quests/build.cjs
```

The build checks JavaScript syntax, embeds the three existing WOFF2 font files and four WebP illustrations, and writes identical standalone documents to `../seven-nba-quests.html` and `dev/index.html`. Each image is embedded once and reused throughout the page. There is no package installation or server requirement for using the file.

- `00-core.js`, `10-runner.js`: shared original engine, with separate quest IDs and storage key `seven-nba-quests-v1`.
- `19-player-art.js`: illustrated player gallery, portraits, and quest thumbnails.
- `20-art.js`, `21-nba-labs.js`: icons, the historical team directory, and all seven labs.
- `31-q-league.js` through `37-q-cup.js`: content and translations.
- `80-own.js`: original optional practice experiment.
- `85-simple.js`, `90-views.js`: modelling notes, sources, home, notebook and adult guidance.
- `40-nba.css`, `45-player-art.css`: NBA companion styling, responsive labs, and illustrated cards.

Local notebook data stays in the browser. The new storage key separates it from Seven Smart Plays. Moving between a file URL and an HTTP preview changes the browser storage location; use notebook codes to transfer a profile. No data is sent anywhere by the activities. Source links contact NBA sites only when opened.

Font files were copied unchanged from Seven Smart Plays. The build embeds their full copyright and SIL Open Font License notices from `src/fonts/`. Letters outside the embedded Latin subset use system fallbacks, including some accented player names.

## Verification

```sh
PLAYWRIGHT_MODULE=/absolute/path/to/playwright node learning-artifacts/tests/seven-nba-quests.cjs
```

Browser verification uses isolated Chromium contexts. The test file documents the covered paths. Manual screenshot inspection includes the home page and the scoring lab on desktop and a 390px Danish phone layout. Testing on physical phones, Safari and Firefox has not been performed. Translations were AI-authored and reviewed; they have not been checked by human language specialists.

Final verification on 7 December 2026: all four offline Chromium runs passed (English dark desktop, Danish light phone, Spanish light desktop, Spanish dark phone). Each completed all seven quests and stretches plus the optional experiment, with independent assertions for scoring, records, overtime, both Play-In paths, four/seven-game series, and unique Cup pairings. Notebook reload, language state, profile isolation, export/import, layout, embedded fonts, zero runtime errors, and zero network requests also passed. Current screenshots are under `../tests/screenshots/nba/`. The standalone file and `dev/index.html` are byte-for-byte identical.

After adding the player artwork, all four offline runs passed again with image decoding checks for the gallery and scoring lab. A targeted phone check confirmed that all four gallery links open the intended quests, with profile creation required first. Visual inspection covered desktop and phone portraits in both themes, including a 320px Spanish gallery with no sideways overflow.
