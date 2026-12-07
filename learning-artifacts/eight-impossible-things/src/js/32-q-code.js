/* Thing 2: Caesar's cipher and Al-Kindi's letter counting. */
const MSG1 = 'BRING THE MAPS TO THE HARBOUR AT SUNRISE';
const MSG2 = 'A SCHOLAR IN BAGHDAD CAN READ ANY SECRET LETTER';
const MSG3 = 'DEAR READER, EVERY LANGUAGE HAS LETTERS IT LOVES BEST. IN ENGLISH THE LETTER E TURNS UP MORE THAN ANY OTHER. COUNT THE LETTERS IN A SECRET MESSAGE, AND THE BUSIEST ONE GIVES THE SECRET AWAY. THE KEY WAS HIDDEN IN THE MESSAGE THE WHOLE TIME.';
QUESTS.en.push({
  id: 'code', short: 'Code', title: 'Read a secret message without the key',
  who: 'Julius Caesar and Al-Kindi', where: 'Rome and Baghdad', when: '50 BC and AD 850', skills: ['Computing', 'Logic', 'Maths', 'History'],
  steps: [
    { id: 'caesar', rail: 'Story', title: 'Caesar’s secret alphabet', blocks: [
      P(`<p>Julius Caesar commanded armies spread across Europe. His orders travelled by messenger, and a messenger could be captured. So Caesar wrote in a secret alphabet.</p>
<p>His trick, a Roman writer tells us, was to slide every letter three places along. A was written as D, B as E, and so on. Anyone who stole the letter saw nonsense.</p>
<p>This wheel does the sliding for you. The outer ring shows real letters. The coloured ring shows the secret letters that stand in for them.</p>`),
      LAB('wheel1', 'cipherWheel', 'Turn the wheel to Caesar’s setting, 3, and read the message.', { plain: MSG1, shift: 3, intro: 'Caesar’s setting was 3. Turn the wheel until A is written as D. Then press “I can read it!”' }),
      ASK({ id: 'where', kind: 'word', q: 'Where should the maps be taken? One word.', ans: ['HARBOUR', 'HARBOR', 'THEHARBOUR', 'TOTHEHARBOUR'],
        hints: ['Read the bottom line under the wheel. Which word names a place?'], right: 'The harbour, at sunrise. You have just read a message in a 2,000-year-old code.' }),
      ASK({ id: 'wrap', kind: 'choice', q: 'With Caesar’s setting, the letters X, Y and Z have nowhere to slide to. What does the wheel do with them?', ans: 'wrap', opts: [
        ['same', 'It leaves them as they are.', 'Look at the wheel near X, Y and Z. Each still has a secret letter under it.'],
        ['wrap', 'It wraps around: X is written as A, Y as B and Z as C.'],
        ['drop', 'It leaves them out of the message.', 'Every letter gets a partner on the wheel. Look near X, Y and Z.']],
        right: 'The alphabet bends into a circle, the way a clock goes from 12 back to 1. Mathematicians call this clock arithmetic.' })
    ] },
    { id: 'force', rail: 'Break it', title: 'A stolen letter', blocks: [
      PRED('p1', 'A spy steals one of Caesar’s letters but does not know the wheel setting. Is the secret safe?', [
        ['safe', 'Yes. Without the number, nobody can read it.'],
        ['unsafe', 'No. There are only a few settings to try.'],
        ['short', 'Only if the message is very short.']]),
      P(`<p>You are the spy. This letter was written with a setting nobody has told you.</p>`),
      LAB('wheel2', 'cipherWheel', 'Find the setting that makes sense, then press “I can read it!”', { plain: MSG2, shift: 11, count: true, intro: 'Nobody has told you this setting. Turn the wheel and watch for real words.' }),
      ASK({ id: 'city', kind: 'word', q: 'Which city does the message name?', ans: ['BAGHDAD', 'BAGDAD'], right: 'Baghdad. You will go there in a moment.' }),
      ASK({ id: 'keys', q: 'The wheel has 26 positions, and one of them changes nothing. How many different secret settings does Caesar’s cipher have?', ans: 25, unit: 'settings',
        hints: ['Setting 0 writes A as A. That hides nothing.'],
        right: 'Only 25. A patient spy can try them all before lunch. Trying every possible key has a name: <b>brute force</b>.' }),
      SEEN('p1', 'unsafe')
    ] },
    { id: 'count', rail: 'Count', title: 'The lock with too many keys', blocks: [
      P(`<p>Later code-makers grew craftier. They stopped sliding the alphabet and scrambled it completely. A might be written as Q, B as F, with no pattern at all.</p>
<p>Now the number of possible keys is not 25. It is about 400 million billion billion. A computer testing a billion keys every second would need about as long as the universe has existed. For centuries people believed such a code could never be broken.</p>
<p>Then, around the year 850, a scholar in Baghdad named Al-Kindi noticed something about language itself. He wrote it down in the oldest book on code-breaking that we know of. His idea works on Caesar’s cipher too, so try it there first.</p>`),
      LAB('count', 'freqCount', 'Find the busiest letter in the secret message.', { plain: MSG3, shift: 7 }),
      P(`<p>In English, the busiest letter is nearly always E. So the busiest letter in the secret message is probably <em>E in disguise</em>.</p>`),
      FIGB('alphaStrip'),
      ASK({ id: 'steps', q: 'In this message E has been written as L. How many places along the alphabet is that?', ans: 7, unit: 'places',
        hints: ['Count the hops in the picture: E to F is one, F to G is two …'], right: 'Seven. One count, and you have the wheel setting. No need to try all 25.' }),
      LAB('wheel3', 'cipherWheel', 'Set the wheel to the number you found and read the scholar’s letter.', { plain: MSG3, shift: 7, intro: 'Set the wheel to the number you worked out. Then press “I can read it!”' })
    ] },
    { id: 'limits', rail: 'Limits', title: 'When the trick fails', blocks: [
      P(`<p>A good detective knows when a method can be trusted. Here is a very short secret note: <b>ELJ GRJ</b>. Its busiest letter is J.</p>
<p>The counting trick says J must be E. That gives a setting of 5, and the note reads <b>ZGE BME</b>. Nonsense. The real note, written with setting 3, said <b>BIG DOG</b>.</p>`),
      ASK({ id: 'short', kind: 'choice', q: 'Why did the counting trick fail this time?', ans: 'small', opts: [
        ['wheel', 'The wheel was broken.', 'The wheel works the same way every time. Look at how long the note is.'],
        ['small', 'The note is too short for the habits of English to show.'],
        ['never', 'E is not really the most common letter in English.', 'In long pieces of English, E wins easily. Six letters is not long.']],
        right: 'Six letters is a tiny sample. The habits of a language only show when there is plenty of text, just as ten throws of a dice tell you less than a thousand.' }),
      ASK({ id: 'h', q: 'In another <em>long</em> message the busiest letter is H. What wheel setting was probably used?', ans: 3, hints: ['How many places from E to H? E, F, G, H.'], right: 'Three: Caesar’s own setting.' })
    ] },
    { id: 'explain', rail: 'Explain', title: 'Say it your way', blocks: [
      WRITE({ id: 'explain', q: 'Explain how you can read a secret message when nobody has told you the key.',
        starters: ['First I count…', 'The busiest letter is probably…', 'This works because…', 'It fails when…'], words: ['count', 'common', 'because'] })
    ] }
  ],
  idea: { t: 'Habits leave fingerprints', d: 'Every language has habits, such as using E more than any other letter. A code can hide the letters, but it cannot hide the habits. Count carefully and a hidden pattern shows itself.' },
  away: { t: 'A note in code', d: 'Write a short secret note to someone at home, using your own wheel setting. Give them the number only when they have earned it. Or let them try to break it.' },
  table: 'Codes keep secrets. When is keeping a secret the right thing to do? When is it wrong?',
  stretch: { t: 'Write to your partner in code', blocks: [
    P(`<p>Make a real coded message for another explorer or a grown-up. Then swap, and read one they made for you.</p>`),
    LAB('tool', 'cipherTool', 'Write a message of at least three letters in code.', { tag: 'Tool' })
  ] },
  key: 'Message 1 (setting 3) ends “to the harbour at sunrise”. Message 2 (setting 11) names Baghdad. Caesar’s cipher has 25 usable settings. In the long message L is the busiest letter, and E to L is 7 places. Worth asking: “Would counting letters work on a message written in Danish?” (Yes. E is the most common letter in Danish too.)'
});
