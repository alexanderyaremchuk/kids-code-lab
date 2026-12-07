/* Thing 7: Jacquard's loom and Ada Lovelace. */
QUESTS.en.push({
  id: 'loom', short: 'Loom', title: 'Teach a machine to weave a picture',
  who: 'Joseph Marie Jacquard and Ada Lovelace', where: 'Lyon and London', when: '1804 and 1843', skills: ['Computing', 'Maths', 'History'],
  steps: [
    { id: 'story', rail: 'Story', title: 'The draw boy’s job', blocks: [
      P(`<p>Weaving a picture into silk in the year 1800 took two people. The weaver worked the loom. A “draw boy” perched above it and pulled up exactly the right threads for every single row. A fine cloth had thousands of rows, and one wrong thread spoiled the pattern.</p>
<p>In the silk city of Lyon, Joseph Marie Jacquard built a loom that needed no draw boy. It read its instructions from stiff cards with holes punched in them. <em>A hole</em> meant: lift this thread. <em>No hole</em> meant: leave it down. One card for every row of the cloth.</p>`),
      LAB('copy', 'loom', 'Punch the cards so that the cloth matches the pattern.', { mode: 'copy', target: [4, 14, 31, 4, 4] })
    ] },
    { id: 'numbers', rail: 'Numbers', title: 'Holes are numbers', blocks: [
      P(`<p>A row of holes can also be read as a number. Each position on the card has a value, and each value is <em>double</em> the one on its right: 16, 8, 4, 2, 1. To read a card, add up the positions that have holes.</p>`),
      LAB('sum', 'loom', 'Make each card number the loom master asks for.', { mode: 'sum', tasks: [5, 12, 21, 19] }),
      FIGB('card21'),
      ASK({ id: 'read', q: 'This card has holes at 16, 4 and 1. What number is it?', ans: 21, hints: ['Add the values above the holes: 16 + 4 + 1.'] }),
      ASK({ id: 'max', q: 'What is the biggest number a five-hole card can make?', ans: 31, hints: ['Punch every hole. What do 16, 8, 4, 2 and 1 add up to?'],
        right: '16 + 8 + 4 + 2 + 1 = 31. A card with no holes at all means 0, so five positions give 32 different cards. Writing numbers with only two symbols is called <b>binary</b>. Every computer stores everything this way. “Hole” and “no hole” became “on” and “off”.' })
    ] },
    { id: 'picture', rail: 'Picture', title: 'A picture made of numbers', blocks: [
      P(`<p>The loom master is away. She has left nothing but a list of numbers: <b>10, 31, 31, 14, 4</b>. Punch the cards and find out what she wanted.</p>`),
      LAB('pic', 'loom', 'Punch all five cards correctly.', { mode: 'numbers', nums: [10, 31, 31, 14, 4] }),
      ASK({ id: 'what', kind: 'choice', q: 'What did the numbers weave?', ans: 'heart', opts: [['star', 'A star', 'Look at the cloth again. Two bumps at the top, a point at the bottom.'], ['heart', 'A heart'], ['boat', 'A boat', 'Look at the cloth again. Two bumps at the top, a point at the bottom.']],
        right: 'A heart. You have just done what a screen does with every picture it shows: turned a list of numbers into rows of dots.' })
    ] },
    { id: 'loop', rail: 'Loops', title: 'Round and round', blocks: [
      P(`<p>The cards were laced together in a chain that ran through the loom in a loop. When the last card had been read, the first one came round again.</p>`),
      PRED('p1', 'A scarf has 12 rows. Its pattern repeats every 3 rows. How many cards does the weaver need to punch?', [['twelve', '12 cards'], ['three', '3 cards'], ['thirtysix', '36 cards']]),
      LAB('loop', 'loom', 'Punch three cards that weave the whole scarf.', { mode: 'loop', target: [17, 10, 4] }),
      SEEN('p1', 'three', { yes: 'Three cards, read four times over.', no: 'Three cards are enough, because the chain goes round four times.' }),
      P(`<p>A set of steps that repeats is called a <em>loop</em>. Programmers use loops for the same reason weavers did: write the steps once, and use them again and again.</p>`)
    ] },
    { id: 'explain', rail: 'Explain', title: 'Ada sees further', blocks: [
      P(`<p>About forty years later in London, the inventor Charles Babbage designed a giant calculating machine driven by punched cards like Jacquard’s. He called it the Analytical Engine. His friend Ada Lovelace, aged 27, wrote out step by step how the engine could work through a difficult list of numbers. It is often called the first computer program ever published.</p>
<p>Ada also saw something that Babbage had not said. A machine that follows cards could work on anything that can be turned into numbers: music, pictures, words. The engine, she wrote, “weaves algebraical patterns just as the Jacquard-loom weaves flowers and leaves.” It was never finished. About a hundred years passed before anyone built a machine that could do what she described.</p>
<p>Letters can be numbers too: A = 1, B = 2, C = 3, and so on.</p>`),
      FIGB('cardWord'),
      ASK({ id: 'ada', kind: 'word', q: 'These three cards hide a three-letter word. Read each card as a number, then turn each number into a letter.', ans: 'ADA',
        hints: ['Card 1 has one hole, in the position worth 1. So it is the number 1, and the first letter of the alphabet is A.', 'Card 2 has one hole, in the position worth 4. The fourth letter of the alphabet is D.'], right: 'ADA. Her name, written in holes.' }),
      WRITE({ id: 'explain', q: 'Explain how a card full of holes can tell a machine what to do.',
        starters: ['Each hole means…', 'A whole card is…', 'The numbers…', 'A loop is…'], words: ['hole', 'number', 'row', 'because'] })
    ] }
  ],
  idea: { t: 'Anything can be turned into numbers', d: 'A picture became rows. Rows became holes. Holes became numbers. Once something is numbers, a machine can store it, copy it and follow it. And when steps repeat, you write them once and loop.' },
  away: { t: 'Bead code', d: 'Write your initials as five-dot rows, using A = 1, B = 2 and so on. Then make them with beads in two colours, or colour them in on squared paper. Can someone at home decode them?' },
  table: 'Jacquard’s loom took away the draw boys’ work, and many weavers feared theirs would be next. A new machine can help some people and hurt others. What would be a fair way to treat the people whose work disappears?',
  stretch: { t: 'A picture for your partner', blocks: [
    P(`<p>Design your own picture, seven rows tall. Then give your partner only the numbers, and see whether they can weave it. You can also punch a picture from numbers they give you.</p>`),
    LAB('design', 'loom', 'Design a picture with at least three rows that are not empty.', { mode: 'design', tag: 'Tool' })
  ] },
  key: 'A card’s number is the sum of the values with holes (16, 8, 4, 2, 1). Loom master’s cards: 5, 12, 21, 19. Biggest card: 31. The list 10, 31, 31, 14, 4 weaves a heart. The scarf needs 3 cards (17, 10, 4). The hidden word is ADA (1, 4, 1). Worth asking: “How many different cards could a six-hole card make?” (64: each extra position doubles the count.)'
});
