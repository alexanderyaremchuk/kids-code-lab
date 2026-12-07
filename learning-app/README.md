# Lille Lab

A standalone, local learning app for children, with Danish and English text, an illustrated learning path, and 12 original activities across maths, science, and logic.

## Open

Open `index.html` in a modern browser. All application assets are local; the app uses no modules, remote fonts, APIs, or build step, so it also runs directly from a file. Browser storage behavior for `file:` URLs varies; the local server below provides a stable origin for saved progress.

For a local preview, run from this directory:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open [Lille Lab](http://127.0.0.1:4173/). Stop that server with Ctrl-C. The server binds only to this Mac; it is not an iPad or public hosting address.

## What works

- Six maths activities: equal-sum pairs, halves, a number sequence, equal-sum baskets, quarters, and equal-sum rows. Number-card arrangements are accepted by their mathematical properties, including alternative solutions.
- Three science activities: a simplified balance model, sorting states of matter, and ordering a simple water-cycle journey.
- Three logic activities: a repeating shape pattern, a programmable robot route with obstacles, and an ordering puzzle.
- Tap/click controls, keyboard controls, and pointer dragging for number cards. The robot animates a proposed route and explains when it encounters a boundary or obstacle.
- Progressive hints, explicit demonstrated solutions, reversible work, replay, a completion explanation, and a reflection prompt. No countdown, lives, rankings, or penalties.
- Browser-local activity state, language, and progress. Progress distinguishes solved, solved with hints, and demonstrated. There are no names, accounts, analytics, remote calls, or child-specific profile files. A shared browser has shared progress. The parent panel explains this and provides a confirmed reset action.

These are authored activities with deterministic checks, not a connected AI tutor, automatic difficulty adaptation, or a complete curriculum. Completing or viewing one activity does not establish mastery. The balance model assumes identical blocks and a weightless beam; it illustrates torque equality rather than simulating a physical apparatus in detail.

## Implementation

- `index.html`: semantic application shell and parent dialog.
- `styles.css`: responsive layout, illustrated learning map, touch targets, focus styles, and reduced-motion support.
- `lessons.js`: bilingual activity content, parameters, hints, explanations, and example solutions.
- `app.js`: activity renderers, mathematical validation, interaction handling, navigation, and validated browser storage.
- `assets/fox.svg`: original local mascot illustration. Other illustrations and icons are inline SVG.

Native HTML controls and SVG keep the app directly runnable and accessible without a canvas-only rendering engine. There are no production dependencies. A framework can be introduced if later features justify it; the activity definitions are separate from their renderers so new content does not need a new application.

### Add an activity

Add a unique record to `LAB_LESSONS` in `lessons.js`, with a subject, supported activity type, Danish/English content, hints, explanation, and validated answer data. Existing renderer types are `groups`, `paint`, `choice`, `balance`, `sort`, `order`, and `robot`. The map derives its lessons from the subject. Its current path artwork is designed for three or six stops; update the path layout if a subject's number of stops changes. Add browser coverage for a new interaction type.

## Verification — 2026-10-17

Ran JavaScript syntax checks and end-to-end browser checks in headless Google Chrome. The test exercised all 12 activities, alternative mathematical solutions, incorrect/incomplete answers, hints and demonstration, replay, mouse dragging, keyboard input, touch-emulated taps, language switching, persistence after reload, parent-panel completion statuses, invalid stored-state recovery, and every renderer at widths from 320 to 1440 pixels. No application runtime errors or external requests were observed. Screenshots of desktop and mobile layouts were inspected. A final visual correction keeps the action-bar clock small and centres the number-card rows.

The tests require Playwright and a browser; they are development-only dependencies. With Playwright available to Node:

```sh
node --check app.js
node --check lessons.js
node tests/browser.cjs
```

For an existing Playwright installation or system Chrome, set `PLAYWRIGHT_MODULE` to the module path and `BROWSER_EXECUTABLE` to the browser executable. `LAB_URL` can override the default local URL; `LAB_SCREENSHOTS` can override the screenshot directory. Screenshots are ignored by Git.

Not verified: physical tablet use, Safari/Firefox behavior, educational outcomes, or long-term browser storage retention. No deployment, external sharing, or enrollment was performed. The application contains no private family reports or personal learner context.

Direct opening of `index.html` and a fraction-painting interaction were also verified in Chrome. The temporary loopback preview server was stopped after testing; launch it with the command above if preferred. The local file was queued to open in Codex's browser panel; actual panel display was not independently verified.
