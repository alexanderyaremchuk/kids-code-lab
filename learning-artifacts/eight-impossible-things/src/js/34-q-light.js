/* Thing 4: Ole Rømer and the speed of light. */
QUESTS.en.push({
  id: 'light', short: 'Light', title: 'Clock the speed of light',
  who: 'Ole Rømer', where: 'Paris, France', when: '1676', skills: ['Science', 'Maths', 'History'],
  steps: [
    { id: 'story', rail: 'Story', title: 'The moon that ran late', blocks: [
      P(`<p>In the 1670s many scholars believed that light takes no time at all to travel. You open your eyes, and the stars are simply there.</p>
<p>Ole Rømer, a young Danish astronomer working at the Paris Observatory, was not trying to study light. He was timing a moon. Jupiter’s moon Io circles its planet like clockwork, once every 42½ hours. On every lap it slips into Jupiter’s shadow and then pops out again.</p>
<p>Astronomers kept timetables of these moments. They hoped travellers could use Io as a clock in the sky. But the moon would not keep to its timetable. For part of the year it ran early. For the rest it ran late.</p>`),
      PRED('p1', 'Earth circles the Sun, so sometimes we are much farther from Jupiter than at other times. When Earth is far from Jupiter, when will we see Io appear?', [
        ['ontime', 'On time. Distance cannot change when something happens.'],
        ['early', 'Early.'],
        ['late', 'Late.']])
    ] },
    { id: 'lab', rail: 'Lab', title: 'Five places to watch from', blocks: [
      P(`<p>Here is Earth’s orbit, seen from above. Jupiter is far away to the right. From post A, the closest point, Io keeps perfect time.</p>
<p>Move Earth to other posts and watch for Io. The coloured part of the line is the <em>extra</em> distance the light has to cross.</p>`),
      LAB('io', 'ioClock', 'Watch for Io from at least three different posts.'),
      SEEN('p1', 'late'),
      ASK({ id: 'why', kind: 'choice', q: 'Io itself never changes speed. So why does it seem late when Earth is far away?', ans: 'light', opts: [
        ['gravity', 'Jupiter’s gravity slows Io down.', 'Io’s lap takes the same 42½ hours every time. Something else must explain the delay.'],
        ['light', 'The light carrying the news has farther to travel, and that takes time.'],
        ['scope', 'Telescopes work more slowly at long range.', 'A telescope only collects the light that arrives. The delay happens on the way.']],
        right: 'That was Rømer’s leap. If light needs time to travel, then a longer trip means later news. Light has a speed.' })
    ] },
    { id: 'speed', rail: 'Crack it', title: 'So how fast is it?', blocks: [
      P(`<p>Look back at your notebook. The farther away Earth is, the later Io appears, and the two always rise together. Twice the extra distance, twice the delay.</p>`),
      ASK({ id: 'speed', q: 'At post E, light travels 300 million km farther and arrives 1,000 seconds late. How far does light travel in <em>one</em> second? Answer in thousands of km.', ans: 300, alts: [300000], unit: 'thousand km', big: false,
        hints: ['Share the distance out among the seconds: 300 million km ÷ 1,000.', 'Dividing by 1,000 knocks off three zeros: 300,000,000 becomes 300,000. That is 300 thousand.'],
        show: '300,000,000 km ÷ 1,000 s = 300,000 km each second. In thousands of km, that is <b>300</b>.',
        right: '<b>300,000 km every second.</b> In one second, light could circle the Earth seven and a half times.' }),
      ASK({ id: 'sun', q: 'The Sun is 150 million km away. How many seconds does sunlight take to reach your face?', ans: 500, unit: 'seconds',
        hints: ['Each second, light covers 300 thousand km. How many of those fit into 150 million km?', '150 million ÷ 300 thousand is the same as 1,500 ÷ 3.'],
        show: '150,000,000 ÷ 300,000 = 1,500 ÷ 3 = <b>500 seconds</b>.',
        right: '500 seconds, which is 8 minutes and 20 seconds. The sunlight on your face left the Sun before you opened this page.' }),
      ASK({ id: 'dark', kind: 'choice', q: 'If the Sun went dark this instant, when would we notice?', ans: 'later', opts: [
        ['now', 'At once.', 'The last light to leave the Sun is still travelling towards us.'],
        ['later', 'After 8 minutes and 20 seconds.'],
        ['never', 'Never.', 'Once the last light arrives, nothing follows it.']],
        right: 'For 8 minutes and 20 seconds the last sunlight would still be on its way. When you look far away, you are looking into the past.' })
    ] },
    { id: 'explain', rail: 'Explain', title: 'Nobody believed him', blocks: [
      P(`<p>In the late summer of 1676 the Paris astronomers announced a daring prediction: in November, Io would appear about ten minutes late. On 9 November it did.</p>
<p>Even so, Rømer’s own boss, the famous astronomer Cassini, never accepted his explanation. Many others doubted it for fifty years, until another astronomer found a completely different kind of evidence.</p>`),
      NOTE('Honest history', 'Rømer’s own figure was rough. He reckoned light needs about 22 minutes to cross Earth’s orbit. Today we measure about 16 minutes and 40 seconds. His clocks and his distances were not good enough for more. His idea was right. He later went home to Copenhagen, where he ran the observatory on top of the Round Tower.'),
      WRITE({ id: 'explain', q: 'Explain how a moon that runs late can show that light has a speed.',
        starters: ['When Earth is far from Jupiter…', 'The light has to…', 'That means light…', 'You can work out its speed by…'], words: ['late', 'distance', 'travel', 'because'] })
    ] }
  ],
  idea: { t: 'When the numbers disagree, look closer', d: 'Other astronomers shrugged at a timetable that was a few minutes out. Rømer asked what the mismatch was trying to tell him. A small gap between what you expect and what you measure can be the start of a very big discovery.' },
  away: { t: 'Count the thunder', d: 'Light reaches you almost at once, but sound takes about three seconds for every kilometre. In the next thunderstorm, stay indoors and count the seconds from the flash to the bang. Divide by three. That is roughly how many kilometres away the lightning struck.' },
  table: 'Rømer’s boss, a famous astronomer, said he was wrong. Rømer kept his evidence and kept working. What would you do if you had good evidence and an important person disagreed with you?',
  stretch: { t: 'Light around the neighbourhood', blocks: [
    ASK({ id: 'xmoon', q: 'The Moon is 384,000 km away. About how many seconds does light take to get there? One decimal place is fine.', ans: 1.3, range: [1.2, 1.4], unit: 'seconds',
      hints: ['Light covers 300,000 km in one second. 384,000 is a bit more than that.'], right: 'About 1.3 seconds. Radio messages to astronauts on the Moon were delayed by that much in each direction.' }),
    ASK({ id: 'xjup', q: 'At its closest, Jupiter is about 630 million km away. How many seconds does its light take to reach us?', ans: 2100, unit: 'seconds',
      hints: ['630 million ÷ 300 thousand is the same as 6,300 ÷ 3.'], right: '2,100 seconds, which is 35 minutes. You never see Jupiter as it is now. You see it as it was 35 minutes ago.' })
  ] },
  key: 'Far from Jupiter, Io appears late, because its light has farther to travel. 300 million km ÷ 1,000 s = 300,000 km per second. Sunlight: 150 million ÷ 300 thousand = 500 s. Stretch: 1.3 s to the Moon; 2,100 s from Jupiter. Worth asking: “What else could have made Io late, and how would you rule it out?”'
});
