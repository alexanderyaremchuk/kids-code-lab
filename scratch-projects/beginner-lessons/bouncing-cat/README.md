# Bouncing Cat

Created 2026-10-17 at the parent's request in the Scratch import and lesson chat.

Open [Bouncing Cat.sb3](Bouncing%20Cat.sb3) in Scratch with **File → Load from your computer**, then click the green flag. The cat moves horizontally and reverses direction at each edge. The red stop button stops it.

## The script

```text
when green flag clicked
go to x: -190 y: 0
point in direction 90
set rotation style left-right
forever
    move 5 steps
    if on edge, bounce
```

The first three blue blocks set the starting position, face the cat right, and keep it upright when it turns. The `forever` loop repeats the movement and edge check.

## A small experiment

Before changing anything, predict: what will happen if you change `move 5 steps` to `move 10 steps`? Try it and explain what changed. Change only that number so the result is easy to compare.

## Source and verification

The original cat costumes, sounds, and blank backdrop came from a new project downloaded through the [official Scratch editor](https://scratch.mit.edu/projects/editor/) on 2026-10-17. The seven-block script was authored locally for this request. It is an assistant-created beginner coding lesson, not a lesson attributed to Po-Shen Loh.

The `.sb3` archive passed its CRC check and its project JSON parsed successfully. It was loaded in a separate Scratch browser tab; all seven blocks appeared, the green flag started horizontal movement, and the cat was observed moving with direction -90 after starting at 90. This confirms a right-edge reversal. No learner assessment or completed child lesson is implied.

The local file is saved at its starting position. The browser copy is running and is not saved to a Scratch account or published.
