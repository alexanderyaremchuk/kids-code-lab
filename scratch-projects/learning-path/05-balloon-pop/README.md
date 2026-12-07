# Lesson 05 — Balloon Pop

## Rainbow Pop: build it yourself — 2026-10-31

A playable beginner example, short reading, and clues that help learners make decisions.

- [Play the demo](Rainbow%20Pop%20-%20Demo.sb3).
- [Start building](Rainbow%20Pop%20-%20Starter.sb3): same artwork, no code or score variable.

Load either file through Scratch's **File → Load from your computer**, in a separate editor tab.

### Your mission

Click a balloon. It changes colour, jumps away, and gives you a point. Can you reach 10? Ten is a play challenge; this simple version keeps going.

### Build one piece at a time

1. **Click → colour.** How can the balloon know you clicked it? Make one click change its colour.
2. **Make it escape.** Where could it jump so you cannot guess its next spot?
3. **Count your catches.** Make a number called **Score**. What should each click add?
4. **Start again.** What should happen to Score when you press the green flag?
5. **Make it yours.** Choose a new colour change or draw a funny face. Predict the result, then try it.

Test after each step. If stuck, ask for one hint. Any sprite or backdrop is fine.

### Hint shelf — only if needed

- Click and green flag: **Events**, yellow.
- Colour: **Looks**, purple.
- Jump somewhere new: **Motion**, blue.
- Remember and change a number: **Variables**, orange.

Parent: show one step at a time and read it aloud if useful. Let them try before showing the hint shelf. If sharing a computer, swap builder and tester after each step. Avoid opening the demo's code before their first attempt; it remains available when direct help is needed.

### Other choices

- **Star Rescue:** move a ship to collect a star; the star jumps away when caught. A little harder: movement plus touching detection. Existing example: [Catch the Star](../01-catch-the-star/README.md).
- **Robot Disco:** press Space to make one robot change poses. Start with one robot and two costumes; extra dancers are optional. The [existing three-robot example](../03-robot-dance-party/README.md) is a more advanced inspiration, not the starting requirement.

### Implementation and checks

The new demo reuses the existing balloon artwork and modifies the backdrop title. It has one sprite and two scripts, with six visible blocks: green flag → set Score to 0; sprite click → change Score by 1 → change colour by 25 → go to random position. The dropdown is stored as one additional shadow block in the file. No loops, lives, timer, win condition, or extra initialization were added. Colour and position persist on restart; only Score resets.

Both archives passed ZIP integrity and JSON parsing checks. The starter was checked to contain no scripts or variables. In Scratch, two clicks produced Score 1 and Score 2, different positions, and visible colour changes; pressing the green flag returned Score to 0. The starter has not been separately imported in the browser. No files were published to a Scratch account. No learner progress was assessed or recorded.

## Earlier five-click version

A tiny clicker game for practising a complete Scratch game loop without too
many moving parts.

## Play

1. Open `Lesson 05 - Balloon Pop.sb3` in Scratch.
2. Press the green flag.
3. Click the balloon five times.
4. Each click changes its colour and moves it somewhere new.

## What the program teaches

- **Events:** start with the green flag and react to a sprite click.
- **Variables:** keep the score and reset it before every game.
- **Random movement:** use `go to random position`.
- **Decisions:** use `if/else` to decide whether the player has won.

There is only one sprite and two short scripts. Read the green-flag script
first, then read the click script from top to bottom.

## Small challenges

Try one change at a time:

1. Make the player pop eight balloons instead of five. Remember to change both
   the winning number and the opening message.
2. Change how much the balloon's colour changes after each click.
3. Add a second costume and switch costumes whenever the balloon is clicked.

After each change, press the green flag and explain which block changed the
game's behaviour.

