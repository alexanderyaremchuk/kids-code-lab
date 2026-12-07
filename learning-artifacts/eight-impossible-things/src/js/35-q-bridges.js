/* Thing 5: Euler and the seven bridges of Königsberg. */
QUESTS.en.push({
  id: 'bridges', short: 'Bridges', title: 'Prove that something can never be done',
  who: 'Leonhard Euler', where: 'Königsberg, Prussia', when: '1735', skills: ['Logic', 'Maths', 'Reasoning'],
  steps: [
    { id: 'walk', rail: 'Story', title: 'The Sunday walk', blocks: [
      P(`<p>The city of Königsberg was built where a river splits around two islands. Seven bridges joined the islands and the river banks.</p>
<p>On Sunday afternoons, people strolled through town and played a game. Can you take a walk that crosses every bridge <em>exactly once</em>? Nobody had ever managed it. Nobody could say why not. Try it yourself.</p>`),
      LAB('walk', 'konigsberg', 'Make three attempts. An attempt ends when you get stuck.', { mode: 'walk' }),
      ASK({ id: 'fail', kind: 'choice', q: 'You tried three times and got stuck every time. What do you know now?', ans: 'maybe', opts: [
        ['no', 'It is impossible.', 'It might be. But three failures cannot rule out a clever route that nobody has tried. There are thousands of possible walks.'],
        ['maybe', 'It might be impossible, or there might be a trick I have not found.'],
        ['yes', 'It is possible. I just need more tries.', 'Maybe. Maybe not. How could you find out for certain?']],
        right: 'Failing is evidence. It is not proof. There are thousands of different orders in which to cross seven bridges. In 1735 the mathematician Leonhard Euler found a way to be certain without testing them.' })
    ] },
    { id: 'towns', rail: 'Lab', title: 'Five tiny towns', blocks: [
      P(`<p>Euler’s first move was to forget the streets and the houses and keep only what matters: places, and the bridges between them.</p>
<p>Start with towns small enough to understand completely. In each one, count how many places have an <em>odd</em> number of bridges. Then find out whether a walk over every bridge can be done.</p>`),
      LAB('towns', 'towns', 'Fill in the notebook for all five towns.'),
      ASK({ id: 'rule', kind: 'choice', q: 'Look at your notebook. A walk over every bridge can be done when the number of odd places is …', ans: 'two', opts: [
        ['two', '0 or 2'], ['four', '4', 'Check Starfish Quay and Crossways in your notebook. Both have 4 odd places.'], ['any', 'any number at all', 'Then every town would work. Did they?']],
        right: '0 or 2, and never more. Now for the question that matters most: <em>why?</em>' })
    ] },
    { id: 'why', rail: 'Why', title: 'Why the rule works', blocks: [
      P(`<p>Follow a walker as she passes <em>through</em> a place. She arrives over one bridge and leaves over another. Every visit uses up two bridges. So a place she only passes through needs an even number of bridges.</p>`),
      ASK({ id: 'ends', kind: 'choice', q: 'Then which places are allowed to have an odd number of bridges?', ans: 'ends', opts: [
        ['ends', 'Only the place where the walk starts and the place where it ends.'],
        ['big', 'Any place with more than three bridges.', 'Size is not the point. Think about arriving and leaving: when is a bridge not part of a pair?'],
        ['none', 'None at all.', 'Think about the very first step of the walk. The walker leaves without having arrived.']],
        right: 'At the start there is one extra bridge for setting off. At the end there is one extra for arriving. Everywhere else, bridges are used in pairs. So a walk can have two odd places at most.' }),
      P(`<p>Now go back to Königsberg with your rule.</p>`),
      FIGB('konigsberg'),
      ASK({ id: 'counts', kind: 'fields', q: 'How many bridges touch each part of the city?', fields: [['n', 'North bank', 3], ['k', 'Kneiphof island', 5], ['l', 'Lomse island', 3], ['s', 'South bank', 3]] }),
      ASK({ id: 'odd', q: 'How many of those four numbers are odd?', ans: 4,
        right: 'Four odd places, and the rule allows two at most. So the Sunday walk cannot be done: not by anyone, not by any route, not ever. Nobody in Königsberg was unlucky. You are certain, and you did not have to test thousands of walks. That kind of certainty has a name: a <b>proof</b>.' })
    ] },
    { id: 'mayor', rail: 'Fix it', title: 'Mayor for a day', blocks: [
      P(`<p>You are the mayor. Change <em>exactly one</em> bridge, by closing an old one or building a new one, so that the Sunday walk becomes possible. Then walk it.</p>`),
      LAB('mayor', 'konigsberg', 'Change one bridge, then cross every bridge exactly once.', { mode: 'mayor' }),
      NOTE('What happened to the bridges', 'Königsberg is now the Russian city of Kaliningrad. Two of the seven bridges were destroyed in the Second World War, and others were later rebuilt or replaced. Five crossings stand at the old places today. A walk over all five can be done, as long as you start on one island and finish on the other.')
    ] },
    { id: 'explain', rail: 'Explain', title: 'Say it your way', blocks: [
      WRITE({ id: 'explain', q: 'Explain to a friend why nobody could ever do the Königsberg walk.',
        starters: ['Every time you pass through a place…', 'So a place in the middle needs…', 'Königsberg had…', 'That is why…'], words: ['odd', 'bridges|bridge', 'pairs|pair', 'because'] })
    ] }
  ],
  idea: { t: 'A proof covers every case at once', d: 'Trying and failing only tells you about the tries you made. A proof gives a reason that rules out every possible attempt, including the ones nobody has thought of yet. Euler’s puzzle about bridges grew into a whole new part of mathematics: the study of networks.' },
  away: { t: 'The house in one line', d: 'Draw a square with a triangle roof on top and both diagonals inside the square. Can you draw the whole thing without lifting your pencil and without going over any line twice? Count the odd corners first. Then challenge a grown-up.' },
  table: 'Euler first wrote that this puzzle had little to do with mathematics. Then he could not leave it alone. Have you ever decided something was silly and later found it fascinating?',
  stretch: { t: 'One line or not?', blocks: [
    P(`<p>Can each figure be drawn in one go, without lifting the pencil and without drawing any line twice? Use the rule. Do not try every route.</p>`),
    FIGB('oneLineStar', 'A five-pointed star inside a pentagon. Four lines meet at every corner.'),
    ASK({ id: 'xstar', kind: 'choice', q: 'Can the star in the pentagon be drawn in one line?', ans: 'yes', opts: [
      ['yes', 'Yes, and you can start at any corner.'], ['some', 'Yes, but only from two special corners.', 'Count the lines at each corner. Is any corner odd?'], ['no', 'No.', 'Count the lines at each corner. Is any corner odd?']],
      right: 'Every corner has four lines. No odd places at all, so it can be done from anywhere, and you finish where you began.' }),
    FIGB('oneLineWindow', 'A window with four panes. Count the lines at each dot.'),
    ASK({ id: 'xwin', kind: 'choice', q: 'Can the window be drawn in one line?', ans: 'no', opts: [
      ['yes', 'Yes.', 'Look at the four dots in the middle of the sides. How many lines meet at each?'], ['no', 'No.']],
      right: 'The dot in the middle of each side has three lines. That makes four odd places, so it is impossible, and you know without trying.' })
  ] },
  key: 'Three failed tries prove nothing. Towns: Three Isles 0 odd (yes), Long Reach 2 (yes), Starfish Quay 4 (no), House Rock 2 (yes, starting from a bottom corner), Crossways 4 (no). Rule: 0 or 2 odd places. Königsberg: 3, 5, 3, 3, so four odd places, impossible. Mayor: any single change leaves two odd places, and the walk must start at one of them. Worth asking: “How is a proof different from trying lots of times?”'
});
