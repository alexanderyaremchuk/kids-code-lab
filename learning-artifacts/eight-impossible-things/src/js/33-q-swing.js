/* Thing 3: Galileo and the pendulum. */
const SWING_OPTS = [['longer', 'It takes longer.'], ['shorter', 'It takes less time.'], ['same', 'It takes the same time.']];
QUESTS.en.push({
  id: 'swing', short: 'Swing', title: 'Tell the time with a stone on a string',
  who: 'Galileo Galilei', where: 'Pisa and Padua, Italy', when: 'about 1602', skills: ['Science', 'Maths', 'History'],
  steps: [
    { id: 'story', rail: 'Story', title: 'A lamp in the cathedral', blocks: [
      P(`<p>The story goes that Galileo Galilei, about nineteen years old, sat in the cathedral of Pisa watching a lamp swing on its long chain. Wide swings at first, then smaller and smaller ones. He timed them against the beat of his own pulse, and something surprised him.</p>
<p>Nobody is sure the story is true. One of his students told it many years later. What we do know, from Galileo’s own letters, is that by 1602 he was hanging weights on strings and timing them with great care.</p>
<p>In those days the best clocks could be wrong by a quarter of an hour every day. Could a swinging weight do better? First, three predictions. One “swing” here means there and back again.</p>`),
      PRED('pm', 'You swap the weight for a much heavier one. What happens to the time of one swing?', SWING_OPTS),
      PRED('pa', 'You pull the weight further back, so it swings wider. What happens to the time of one swing?', SWING_OPTS),
      PRED('pl', 'You make the string longer. What happens to the time of one swing?', SWING_OPTS)
    ] },
    { id: 'lab', rail: 'Lab', title: 'Three fair tests', blocks: [
      P(`<p>Find out what really changes the time of a swing. The rule of a <em>fair test</em>: change one thing, keep everything else the same, then compare.</p>`),
      LAB('main', 'pendulum', 'Do a fair test of each: the weight, the size of the swing, and the string length.', { mode: 'main' }),
      ASK({ id: 'm', kind: 'choice', q: 'What did the heavier weight do to the time of a swing?', ans: 'same', opts: [
        ['longer', 'Made it longer', 'Look in your notebook at two runs where only the weight changed.'], ['shorter', 'Made it shorter', 'Look in your notebook at two runs where only the weight changed.'], ['same', 'Nothing. The time stayed the same.']],
        right: 'A cannonball and a cork on equal strings keep the same beat. Most people guess the heavy one must be different.' }),
      SEEN('pm', 'same'),
      ASK({ id: 'a', kind: 'choice', q: 'What did a wider swing do to the time?', ans: 'same', opts: [
        ['longer', 'Made it much longer', 'Compare the 5° and 20° runs. How big is the difference?'], ['shorter', 'Made it much shorter', 'Compare the 5° and 20° runs. How big is the difference?'], ['same', 'Hardly anything']],
        right: 'A wide swing travels further, but it also moves faster, and the two almost exactly cancel.' }),
      SEEN('pa', 'same'),
      ASK({ id: 'l', kind: 'choice', q: 'What did a longer string do to the time?', ans: 'longer', opts: [
        ['longer', 'Made it longer'], ['shorter', 'Made it shorter', 'Check two runs where only the string changed.'], ['same', 'Nothing', 'Check two runs where only the string changed.']],
        right: 'Only the length sets the beat. Not the weight, and barely the size of the swing.' }),
      SEEN('pl', 'longer'),
      NOTE('Look closely', 'Did you spot that the widest swing took a whisker longer? Galileo believed the size of the swing made no difference at all. He was very nearly right. For small swings the difference is tiny, which is why the pendulum in a clock swings through only a few degrees.')
    ] },
    { id: 'pattern', rail: 'Pattern', title: 'The beat of a clock', blocks: [
      P(`<p>If only the length matters, a pendulum of exactly the right length could count seconds. Measure these three.</p>`),
      LAB('pattern', 'pendulum', 'Time the 25 cm, 100 cm and 225 cm pendulums.', { mode: 'pattern' }),
      ASK({ id: 'four', q: '25 cm swings in 1 second, 100 cm in 2 seconds and 225 cm in 3 seconds. Look for the pattern. What length would swing in 4 seconds?', ans: 400, unit: 'cm',
        hints: ['Divide each length by 25. What numbers do you get?', 'You get 1, 4, 9. Those are 1 × 1, 2 × 2 and 3 × 3. What comes next?', '4 × 4 = 16. So 16 lots of 25 cm.'],
        show: 'The lengths are 25 × 1, 25 × 4 and 25 × 9. The next is 25 × 16 = <b>400 cm</b>.',
        right: '<b>400 cm.</b> A pendulum four metres long really does take 4.0 seconds. To make the swing twice as slow, the string must be four times as long.' }),
      ASK({ id: 'five', q: 'And for a 5-second swing?', ans: 625, unit: 'cm', hints: ['5 × 5 = 25. So 25 lots of 25 cm.'],
        right: '625 cm, taller than a giraffe. The numbers 1, 4, 9, 16, 25 are called <b>square numbers</b>, and here they are hiding inside a swinging weight.' }),
      P(`<p>In 1656 the Dutch scientist Christiaan Huygens designed a clock around a pendulum. Clocks went from losing about fifteen minutes a day to losing about fifteen seconds.</p>`)
    ] },
    { id: 'explain', rail: 'Explain', title: 'Say it your way', blocks: [
      WRITE({ id: 'explain', q: 'Explain what a fair test is. Use your pendulum experiment as the example.',
        starters: ['A fair test means…', 'I changed only…', 'I kept the same…', 'I found out that…'], words: ['change', 'same', 'compare', 'because'] })
    ] }
  ],
  idea: { t: 'Change one thing at a time', d: 'If two things change together, you cannot tell which one made the difference. A fair test changes one thing and keeps everything else the same. It may be the most useful habit in all of science.' },
  away: { t: 'Kitchen pendulum', d: 'Tie a spoon to a piece of string and hang it from the edge of a table. Time ten swings with a stopwatch. Then make the string a quarter as long. What happens to the time?' },
  table: 'Galileo believed big swings and small swings take exactly the same time. He was almost right. Can a great scientist be a little bit wrong? What should happen when someone notices?',
  stretch: { t: 'Look closer at wide swings', blocks: [
    P(`<p>This stopwatch reads hundredths of a second, and the pendulum can be pulled much further back. The string stays at 100 cm.</p>`),
    LAB('wide', 'pendulum', 'Time a 10° swing and an 80° swing.', { mode: 'wide' }),
    ASK({ id: 'xwide', kind: 'choice', q: 'What happens to the time when the swing gets very wide?', ans: 'longer', opts: [
      ['longer', 'It gets clearly longer.'], ['same', 'It stays exactly the same.', 'Compare your 10° and 80° rows.'], ['shorter', 'It gets shorter.', 'Compare your 10° and 80° rows.']],
      right: 'At 80° each swing takes about a quarter of a second longer. Galileo’s rule holds only for small swings. Huygens worked that out about fifty years later.' })
  ] },
  key: 'Weight: no effect. Swing size: almost none for small swings (a little longer when wide). Length: longer string, slower swing. Pattern: 25, 100, 225, 400, 625 cm give 1, 2, 3, 4, 5 seconds, so length grows with the square of the time. Kitchen pendulum: a quarter of the string halves the time. Worth asking: “How do you know your test was fair?”'
});
