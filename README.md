# Kids Code Lab

A collection of playful maths, science, history, sport, and coding projects for kids. One clone contains
the complete source, build files, tests, standalone files, and Scratch projects.

## Get everything

```bash
git clone https://github.com/alexanderyaremchuk/kids-code-lab.git
cd kids-code-lab
```

## Projects

| Folder | What it contains | How to start |
| --- | --- | --- |
| [`pencil-and-plot/`](pencil-and-plot/) | Thirteen pencil-and-tabletop maths games, with source and tests | `npm install && npm run dev` |
| [`ratio-rift/`](ratio-rift/) | A 12-mission ratios, fractions, and percentages adventure | `npm install && npm run dev` |
| [`scratch-projects/`](scratch-projects/) | Scratch animations, games, and guided coding lessons | Load a `.sb3` file in Scratch |
| [`learning-artifacts/`](learning-artifacts/) | Nine standalone interactive learning adventures, with source and tests where available | Download an HTML file and open it in a browser |
| [`learning-app/`](learning-app/) | Lille Lab: 12 maths, science, and logic activities in Danish and English | Open `index.html` |
| [`output/curiosity-bureau/`](output/curiosity-bureau/) | The Curiosity Bureau: investigations and puzzles | Open `The Curiosity Bureau.html` |
| [`output/wonder-workshop/`](output/wonder-workshop/) | Wonder Workshop: hands-on interactive models | Open `Wonder Workshop.html` |
| [`stories/apollo-13/`](stories/apollo-13/) | Illustrated Danish Apollo 13 story, with source illustrations | Open `den-lange-vej-hjem.html` |
| [`output/pdf/`](output/pdf/) | Printable puzzle challenges and parent guides | Open a PDF |

Each folder has its own README with instructions and learning goals.

## Standalone learning adventures

| Resource | Theme |
| --- | --- |
| [Seven NBA Quests](learning-artifacts/seven-nba-quests.html) | Real NBA teams and players, scoring, Play-In, playoff series, and NBA Cup; a fixed 2024–25 snapshot |
| [Seven Smart Plays](learning-artifacts/seven-smart-plays.html) | Basketball, sports science, maths, and logic |
| [Seven Wild Secrets](learning-artifacts/seven-wild-secrets.html) | Nature investigations |
| [Eight Impossible Things](learning-artifacts/eight-impossible-things.html) | Inventions, discoveries, and mathematical puzzles |
| [The Lighthouse of Why](learning-artifacts/lighthouse-of-why.html) | A learning adventure |
| [Lantern Dispatch](learning-artifacts/lantern-dispatch.html) | Interactive investigations |
| [Invisible Moths](learning-artifacts/invisible-moths.html) | A science investigation |
| [Museets mystiske spor](learning-artifacts/museets-mystiske-spor.html) | A Danish museum mystery |
| [Terningeøen](learning-artifacts/terningeoen.html) | A Danish dice adventure |

Use GitHub's **Download raw file** button, or clone the repository. Open the
saved HTML in a browser; GitHub's file viewer shows source code rather than
running the activity. Seven NBA Quests and Seven Smart Plays include their fonts
and run fully offline. Their English, Danish, and Spanish notebooks are stored
only in the browser; exporting a notebook code lets you move it between devices.
Each resource documents its own features and simplifications.

The repository also includes an [ERP data-mesh SQL lab](learning-artifacts/erp-data-mesh/)
for adult learning.

## Scratch projects

1. Open the [Scratch editor](https://scratch.mit.edu/projects/editor/).
2. Choose **File -> Load from your computer**.
3. Select any `.sb3` file from `scratch-projects/`.

## Verify the web projects

```bash
cd pencil-and-plot
npm install
npm test
npm run lint

cd ../ratio-rift
npm install
npm run check
npm test
npm run build
```

Installed packages and temporary build caches are intentionally not stored in
Git. `npm install` restores them from each project's lockfile.

## Build and verify the standalone resources

The ready-to-open HTML files are committed. To rebuild the source-based adventures:

```bash
node learning-artifacts/eight-impossible-things/build.cjs
node learning-artifacts/seven-wild-secrets/build.cjs
node learning-artifacts/seven-smart-plays/build.cjs
node learning-artifacts/seven-nba-quests/build.cjs
```

Browser tests under `learning-artifacts/tests/` need Playwright and a browser.
Set `PLAYWRIGHT_MODULE` to an existing Playwright module path and
`BROWSER_EXECUTABLE` to your browser executable when needed. For example:

```bash
node learning-artifacts/tests/seven-nba-quests.cjs
```

Seven NBA Quests passed complete offline Chromium runs in English, Danish,
and Spanish on desktop and phone layouts. See its README for exact coverage
and limitations. These checks do not imply that every project in the collection
has had the same tests run.

Private family records, local planning documents, private import metadata,
credentials, and generated QA screenshots are not part of this publication.
Third-party font notices are included with the relevant font source files and
embedded HTML. No repository-wide licence is newly assigned by this update.
