# Player illustrations

Four original illustrations created on 7 December 2026 with the built-in Image Generation tool. They depict Stephen Curry, Nikola Jokić, Shai Gilgeous-Alexander, and Jalen Brunson in invented basketball poses, using team colours and numbers from this resource's 2024–25 snapshot. They are illustrated likenesses, not photographs or records of actual games. They do not imply endorsement by the players, teams, or NBA.

| Player | Generated original | Optimized page asset |
| --- | --- | --- |
| Stephen Curry | [PNG](originals/curry.png) | [WebP](curry.webp) |
| Nikola Jokić | [PNG](originals/jokic.png) | [WebP](jokic.webp) |
| Shai Gilgeous-Alexander | [PNG](originals/shai.png) | [WebP](shai.webp) |
| Jalen Brunson | [PNG](originals/brunson.png) | [WebP](brunson.webp) |

The exact prompt for each image is recorded in [prompts.json](prompts.json). The set shares painted sports-art textures, navy backgrounds, warm rim lighting, and blue/gold/orange accents. Only jersey numbers appear as text; player names and team labels are accessible HTML.

The unmodified generated PNGs are kept in `originals/`. The page uses 640 × 960 WebP copies, encoded with Sharp at quality 79, effort 6. This is technical resizing and compression; no artwork was altered after generation. The four WebP files total about 366 KiB.

`build.cjs` embeds each optimized image exactly once in a shared data-URL registry. Gallery cards, quest thumbnails, and the scoring activity reuse those images without network requests. Nearby player names provide the text equivalent, so the repeated portraits have empty alternative text. The gallery identifies them as illustrations, and the Grown-ups view explains their AI-generated provenance in all three languages.
