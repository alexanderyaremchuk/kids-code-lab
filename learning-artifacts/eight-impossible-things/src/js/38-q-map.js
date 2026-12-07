/* Thing 8: John Snow and the Broad Street pump. */
QUESTS.en.push({
  id: 'map', short: 'Map', title: 'Stop an epidemic with a map',
  who: 'John Snow', where: 'Soho, London', when: '1854', skills: ['Reasoning', 'Science', 'Maths', 'Writing'],
  steps: [
    { id: 'story', rail: 'Story', title: 'Soho, 1854', blocks: [
      P(`<p>London, the end of August 1854. In the crowded streets of Soho, people began to fall terribly ill with a disease called cholera. Within ten days more than 500 had died, and families were fleeing their homes.</p>
<p>Nobody knew what caused cholera. Most doctors blamed “miasma”: bad air rising from rubbish and drains. Dr John Snow lived a short walk away, and he doubted it. Cholera struck the stomach, he noticed, not the lungs. He suspected something that people <em>swallowed</em>, and his suspect was water.</p>
<p>A suspicion is not evidence. Snow began knocking on doors.</p>`),
      PRED('p1', 'If Snow is right and the illness comes from water, what should a map of the cases look like?', [
        ['even', 'Spread evenly across Soho.'], ['pump', 'Crowded around one water pump.'], ['smell', 'Crowded around the smelliest street.']])
    ] },
    { id: 'lab', rail: 'Lab', title: 'Knock on every door', blocks: [
      P(`<p>This is a simplified map of Soho. People fetched their water from street pumps, usually the nearest one. Visit the blocks, then total the cases around each pump.</p>`),
      LAB('map', 'snowMap', 'Visit every block, then total the cases nearest each pump.'),
      ASK({ id: 'which', kind: 'choice', q: 'Which pump stands in the middle of the worst blocks?', ans: 'broad', opts: [
        ['dean', 'Dean Street', 'Look at your totals. Which pump has far more cases around it than any other?'], ['broad', 'Broad Street'], ['warwick', 'Warwick Street', 'Look at your totals. Which pump has far more cases around it than any other?']],
        right: 'Broad Street: 90 cases, against 14 at the next worst.' }),
      SEEN('p1', 'pump'),
      ASK({ id: 'proof', kind: 'choice', q: 'Does the map prove that the pump water is the cause?', ans: 'notyet', opts: [
        ['yes', 'Yes. The map settles it.', 'Not quite. The map shows where people fell ill. It does not show why. Crowded houses or bad air in those same streets could draw the same picture.'],
        ['notyet', 'Not yet. Something else about those streets could be the cause. We should look at the cases that do not fit.']],
        right: 'Careful thinking. Two things happening in the same place does not show that one causes the other. Snow needed cases that could tell the two ideas apart.' }),
      NOTE('About this map', 'The street grid and the block totals are made simple for this lab. The pattern is the one on Snow’s real map: deaths piled up around a single pump.')
    ] },
    { id: 'cases', rail: 'Cases', title: 'Three cases that do not fit', blocks: [
      P(`<p>Look at the map again. One block right beside the pump has no cases at all. The workhouse, one block further, has only five. And one case is not even on the map. If Snow’s idea is right, it has to explain these too.</p>`),
      LAB('cases', 'snowCases', 'Investigate all three cases.', { tag: 'Detective work' }),
      P(`<p>Each case looked like an exception. Each one turned out to be among the strongest evidence of all, because the water idea could explain it and the bad-air idea could not.</p>`)
    ] },
    { id: 'board', rail: 'Explain', title: 'Convince the board', blocks: [
      P(`<p>On the evening of 7 September 1854, Snow went to a meeting of the local parish board. He asked them to take the handle off the Broad Street pump, so that nobody could draw water from it. You are Snow. First choose your evidence.</p>`),
      LAB('evidence', 'evidence', 'Choose the three strongest pieces of evidence.', { tag: 'Evidence' }),
      WRITE({ id: 'explain', tag: 'Your note to the board', min: 15, q: 'Write your note to the board. Say what you think is causing the illness, give your evidence, and say what they should do.',
        starters: ['I believe the illness comes from…', 'My evidence is…', 'The brewery shows that…', 'So I ask the board to…'], words: ['pump', 'water', 'evidence', 'because'] }),
      P(`<p>The board was not sure that Snow was right, but they agreed. The handle came off the next day.</p>`),
      NOTE('Honest history', 'The outbreak was already fading by then, because so many people had fled, and Snow said so himself. A local clergyman, Henry Whitehead, set out to show that Snow was wrong. The more he investigated, the more the evidence changed his mind, and it was he who traced how the well had been poisoned: a leaking cesspit right beside it. Most doctors went on blaming bad air for years. Snow was right all the same, and his way of working, with maps and counts and careful questions, is how disease detectives still work.')
    ] }
  ],
  idea: { t: 'Test your idea on the cases that do not fit', d: 'It is easy to collect cases that agree with you. The real test is the awkward ones. If your idea explains those too, and the rival idea cannot, your idea is strong.' },
  away: { t: 'Tally detective', d: 'For one week, keep a tally of something at home: birds at the window, colours of passing cars, minutes spent reading. Draw it as a chart. What pattern do you see? What would you need to check before you believed it?' },
  table: 'Henry Whitehead set out to prove John Snow wrong, then changed his mind when he saw the evidence. Is changing your mind a weakness or a strength?',
  stretch: { t: 'The school lunch mystery', blocks: [
    P(`<p>Twenty-two children at a school fell ill after lunch. A helper wrote down what everybody ate.</p>
<div class="scroll-x"><table class="nb wide"><thead><tr><th>Food</th><th>Ate it</th><th>of whom ill</th><th>Did not eat it</th><th>of whom ill</th></tr></thead>
<tbody><tr><td>Rice</td><td>40</td><td>16</td><td>14</td><td>6</td></tr><tr><td>Chicken</td><td>27</td><td>11</td><td>27</td><td>11</td></tr><tr><td>Fruit salad</td><td>24</td><td>20</td><td>30</td><td>2</td></tr></tbody></table></div>`),
    ASK({ id: 'xfood', kind: 'choice', q: 'Which food is the likely culprit?', ans: 'fruit', opts: [
      ['rice', 'Rice', 'More rice-eaters were ill, but far more children ate rice. Compare “16 out of 40” with “6 out of 14”.'], ['chicken', 'Chicken', 'Eleven ill among those who ate it, eleven among those who did not. Chicken made no difference.'], ['fruit', 'Fruit salad']],
      right: 'Among the children who ate fruit salad, 20 out of 24 fell ill. Among those who did not, only 2 out of 30. No other food splits the children so sharply.' }),
    ASK({ id: 'xtwo', kind: 'choice', q: 'Two children fell ill without eating fruit salad. What should a careful detective do about them?', ans: 'ask', opts: [
      ['ignore', 'Ignore them. They spoil the pattern.', 'The awkward cases are where the best evidence hides.'], ['ask', 'Ask them questions. Perhaps they shared a spoon, or tasted a friend’s bowl.'], ['drop', 'Decide the fruit salad was innocent after all.', 'Twenty out of twenty-four is too strong a pattern to throw away because of two puzzles. Investigate the two.']],
      right: 'Those two are your brewery and your widow. Go and ask.' })
  ] },
  key: 'Pump totals: Marlborough St 13, Dean St 9, Broad St 90, Warwick St 14, Rupert St 8. The map alone is not proof (same place does not mean cause). Useful questions: what the brewery men drink, where the workhouse gets water, whether anything from Soho reached the widow; all three fit the water idea. Strong evidence: the cluster, the brewery, the widow. Stretch: fruit salad; investigate the two odd cases. Worth asking: “What would have convinced you, if you were on the board?”'
});
