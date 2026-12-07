/* Thing 1: Eratosthenes measures the Earth. */
QUESTS.en.push({
  id: 'earth', short: 'Earth', title: 'Measure the whole Earth with a stick',
  who: 'Eratosthenes', where: 'Alexandria, Egypt', when: 'about 240 BC', skills: ['Maths', 'Science', 'History'],
  steps: [
    { id: 'story', rail: 'Story', title: 'The librarian and the well', blocks: [
      FIGB('well'),
      P(`<p>More than 2,200 years ago, a man named Eratosthenes ran the greatest library in the world, in the city of Alexandria in Egypt. He read every scroll he could get.</p>
<p>Travellers brought news from Syene, a town far to the south. At noon on the longest day of the year, the Sun there stood exactly overhead. Sunlight was said to reach the bottom of a deep well and light up the water. A pole planted upright in Syene had <em>no shadow at all</em>.</p>
<p>Eratosthenes wondered whether the same thing happened at home in Alexandria. On the longest day, at noon, he went to look at a pole.</p>`),
      PRED('p1', 'At that same moment in Alexandria, about 800 km north of Syene, what will an upright pole do?', [
        ['none', 'No shadow. At noon the Sun is overhead everywhere.'],
        ['shadow', 'It will cast a shadow.'],
        ['unknown', 'Nobody can know without going there.']])
    ] },
    { id: 'lab', rail: 'Lab', title: 'Two poles, one Sun', blocks: [
      P(`<p>Here are two poles under the same Sun. The Sun is so far away that its rays arrive side by side, like the lines on ruled paper.</p>
<p>Walk the second pole north. Try the ground both ways: flat, then curved. Watch the close-up.</p>`),
      LAB('shadow', 'earthShadow', 'Move pole 2 at least 400 km on flat ground and on curved ground.'),
      P(`<p>Now the real observation. In Alexandria the pole <em>did</em> have a shadow, a short one.</p>`),
      ASK({ id: 'shape', kind: 'choice', q: 'Which ground matches what Eratosthenes saw?', ans: 'curve', opts: [
        ['flat', 'Flat ground', 'On flat ground both poles point the same way, so both shadows vanish together. That is not what he saw.'],
        ['curve', 'Curved ground']],
        right: 'On a curved Earth the two poles lean away from each other. The Sun can be straight overhead for one pole and off to one side for the other. Greek thinkers already had other clues that the Earth is a ball: its shadow on the Moon during an eclipse is always round, and travellers see different stars as they go north or south.' }),
      SEEN('p1', 'shadow')
    ] },
    { id: 'angle', rail: 'Measure', title: 'Catch the angle', blocks: [
      P(`<p>If the ground curves, the size of the shadow tells you how much it curves between the two towns. So Eratosthenes measured the angle between his pole and the Sun’s rays.</p>`),
      FIGB('protractor', 'The scale counts degrees away from the pole line.'),
      ASK({ id: 'angle', q: 'Read the scale. About how many degrees are there between the pole line and the Sun’s ray?', ans: 7.2, range: [6.6, 7.8], unit: 'degrees',
        hints: ['Use the close-up. Each small tick is one degree. The longer ticks are 5 and 10.', 'The ray crosses just after the tick marked 7.'],
        wrong: v => v > 80 ? 'Measure from the pole line, which is zero on this scale.' : (v >= 5 && v <= 9 ? 'Close. Use the close-up and count the ticks from 5.' : ''),
        right: 'Good reading. With a careful instrument Eratosthenes got <b>7.2°</b>, a little more than 7. He described it as one fiftieth of a full circle.' }),
      P(`<p>Now the clever step. Imagine both poles stretched down through the ground until their lines meet at the centre of the Earth. The angle between those two lines is the <em>same 7.2°</em>.</p>`),
      FIGB('sameAngle', 'The ray through the pole’s tip and the line from Syene to the centre are parallel. The Alexandria pole crosses both, so it makes the same angle with each.')
    ] },
    { id: 'crack', rail: 'Crack it', title: 'From one slice to the whole Earth', blocks: [
      P(`<p>So the ground between Syene and Alexandria is one slice of the Earth, 7.2° wide, like a very thin slice of pizza. A whole circle is 360°.</p>`),
      LAB('stamp', 'sliceStamper', 'Stamp slices until the circle is full.'),
      ASK({ id: 'slices', q: 'How many slices of 7.2° make the whole circle?', ans: 50, unit: 'slices',
        hints: ['Ten slices make 72°. That is a friendlier number to work with.', 'How many 72s fit into 360? Count up: 72, 144, 216 …', 'Five lots of ten slices.'],
        right: '50 slices. The two towns are one fiftieth of the way around the world from each other.' }),
      P(`<p>From surveys and travellers’ reports, the distance from Syene to Alexandria was reckoned at 5,000 stadia. In today’s units that is roughly <em>800 km</em>.</p>`),
      ASK({ id: 'around', q: 'Each slice is 800 km of ground, and 50 slices go all the way around. How far is it around the whole Earth?', ans: 40000, unit: 'km',
        hints: ['50 slices, each 800 km long.', '5 × 8 = 40. Then put the zeros back: one from the 50 and two from the 800.'],
        wrong: v => (v === 4000 || v === 400000) ? 'Right digits. Count the zeros again: 50 × 800 has three of them.' : '',
        show: '50 × 800 = 5 × 8 with three zeros after it = <b>40,000 km</b>.',
        right: '<b>40,000 km.</b> Satellites today measure 40,075 km around the equator. You have just measured a planet with a stick, a shadow and some multiplying.' }),
      NOTE('Honest history', `Eratosthenes gave his answer as 250,000 stadia. Nobody today is sure how long his stadion was, so we cannot say exactly how close he came: somewhere between 1% and 20% off. The well is described by later Roman writers, and nobody knows whether Eratosthenes ever heard of it. The oldest account says only that sundial pointers in Syene cast no shadow. The shadow, the angle and the reasoning are the parts historians trust.`)
    ] },
    { id: 'explain', rail: 'Explain', title: 'Say it your way', blocks: [
      P(`<p>You understand something properly when you can explain it to someone younger than you. No fancy words needed.</p>`),
      WRITE({ id: 'explain', q: 'Explain to a seven-year-old how a shadow can measure the whole Earth.',
        starters: ['At noon in Syene…', 'But in Alexandria…', 'That means the Earth…', 'So all the way around is…'], words: ['shadow', 'angle', 'slice', 'because'] })
    ] }
  ],
  idea: { t: 'Measure the small thing that is tied to the big thing', d: 'Nobody could walk around the Earth with a ruler. A shadow’s angle was small enough to measure, and it was tied to the size of the whole planet. Scientists still do this whenever something is too big, too far away or too fast to measure directly.' },
  away: { t: 'Shadow clock', d: 'On a sunny day, stand a pencil upright in a lump of clay on a sheet of paper outside. Mark the tip of its shadow every hour. When is the shadow shortest? That moment is your own local noon. In winter the noon shadow is long, because the Sun stays low.' },
  table: 'Eratosthenes trusted travellers’ reports about Syene, then checked the idea himself with a pole. When is it fine to trust what you read, and when should you check?',
  stretch: { t: 'Measure the Moon', blocks: [
    P(`<p>Two Moon bases stand 109 km apart. At the same moment, poles at the two bases show the Sun’s rays differing by 3.6°.</p>`),
    ASK({ id: 'xslices', q: 'How many slices of 3.6° make a full circle?', ans: 100, unit: 'slices', hints: ['Ten slices of 3.6° make 36°.', 'How many 36s in 360?'] }),
    ASK({ id: 'xmoon', q: 'So how far is it around the Moon?', ans: 10900, unit: 'km', hints: ['100 slices of 109 km each.'], right: 'About 10,900 km. The measured value is 10,921 km. Same method, different world.' })
  ] },
  key: 'Curved ground; angle about 7.2°; 360 ÷ 7.2 = 50 slices; 50 × 800 km = 40,000 km. Stretch: 100 slices, 10,900 km. Worth asking: “Why did he need the Sun’s rays to be parallel?” and “What would a bigger shadow in Alexandria have meant?” (a smaller Earth).'
});
