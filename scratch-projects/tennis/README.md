# Tennis — Scratch lessons

## Current version: reflected paddle bounce — 2026-10-20

[Tennis - reflected bounce.sb3](Tennis%20-%20reflected%20bounce.sb3) is the latest version. At the parent's request in the same Scratch chat, the ball now reflects its incoming direction when it touches the paddle while moving downward:

```text
if <touching Button2? AND abs(direction) > 90> then
    point in direction (180 - direction)
```

This replaces the user's fixed `point in direction 45`. The downward check prevents repeated reversals while the sprites still overlap. `if` is in Control (orange); `touching` is in Sensing (light blue); `and`, `abs`, `>`, and subtraction are in Operators (green); `direction` and `point in direction` are in Motion (blue). The rule stays inside the ball's existing forever loop after movement and edge bounce.

The [fresh backup before this change](Tennis%20-%20before%20reflected%20bounce.sb3) preserves the latest live project, including four backdrops, the Circles backdrop selection, ball speed of 10, and mouse-controlled paddle. All assets and project data outside the ball's blocks were preserved.

Verification: ZIP CRC, JSON, asset comparisons, and comparison of unchanged target data passed. Eight mathematical reflection cases passed. An isolated Scratch test using the same collision blocks and a stationary paddle confirmed 135° → 45°, −135° → −45°, and an upward-moving ball remaining at 45° while touching the paddle. The finished project was reloaded into the main editor and left running with its complete script visible. The file-selection call reported a timeout, but subsequent UI inspection confirmed the imported script and running movement. Full-game play and side-contact physics were not tested. This is simple reflection from a horizontal paddle; paddle motion does not add spin. No scoring or lives were added, and nothing was published to a Scratch account.

## Earlier mouse-controlled paddle — 2026-10-20

[Tennis - mouse paddle.sb3](Tennis%20-%20mouse%20paddle.sb3) is the earlier mouse-control version. At the parent's request in the same chat, only horizontal mouse-following was added to the paddle (`Button2`):

```text
when green flag clicked
forever
    set x to (mouse x)
```

`x` means left-to-right position. The paddle continually copies the mouse's x position; nothing changes its y position, so it stays at height -151. There are four blocks, counting the nested `mouse x` reporter.

The source was freshly downloaded from the live editor to preserve the user's changes, including the Boardwalk backdrop and ball speed of 10 steps. [Backup before paddle changes](Tennis%20-%20before%20mouse%20paddle.sb3) preserves that state. The previous `Tennis.sb3` below remains the earlier ball-only repair.

Verification: ZIP CRC and JSON checks passed. Direct comparison confirmed that only the paddle's blocks changed; all other project data and assets matched the fresh download. The updated file loaded successfully into the existing editor tab. After starting it, moving the pointer produced paddle x positions of 58, then 129, then -165, while y remained -151. This verifies horizontal following in both directions. Ball–paddle collision and scoring were not added or tested.

## Earlier ball repair

Prepared 2026-10-20 at the parent's request in the Scratch project chat.

- [Tennis.sb3](Tennis.sb3): repaired project, ready to load using Scratch's File → Load from your computer.
- [Original backup](Tennis%20-%20before%20ball%20fix.sb3): the project downloaded from the open Scratch editor before changes.

The ball (`Button1`) was at x=274, y=212, beyond the visible stage. Its script repeatedly moved 80 steps and set direction to 45 inside a forever loop, without an edge bounce. An outer repeat loop served no purpose.

The repaired file puts the ball at (0, 0), retains its existing direction of 45 degrees, and uses four blocks:

```text
when green flag clicked
forever
    move 5 steps
    if on edge, bounce
```

The stage, paddle (`Button2`), assets, and all other ball properties were preserved. The paddle has no scripts in the source; paddle movement and ball–paddle collision remain unimplemented and were outside this disappearance repair.

Verification: the repaired archive passed ZIP CRC validation; project JSON parsed; direct comparisons confirmed the other targets, assets, and other ball properties were unchanged. Import into the original tab initially timed out. On 2026-10-20, a fresh Scratch editor tab successfully loaded `Tennis.sb3`. Clicking the green flag started the four-block script. The ball was visibly on stage and moved from (35, 35), direction 45, to (92, -35), direction 135, confirming movement and an edge reversal. A complete test of all four edges was not performed. The repaired project was left running in the new tab; the original tab was preserved. It has not been published or saved to a Scratch account.
