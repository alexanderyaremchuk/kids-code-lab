/* Thing 6: John Harrison and longitude. */
QUESTS.en.push({
  id: 'ship', short: 'Ship', title: 'Find a ship on an empty ocean',
  who: 'John Harrison', where: 'England and the Atlantic', when: '1730 to 1761', skills: ['Maths', 'Science', 'Geography', 'History'],
  steps: [
    { id: 'story', rail: 'Story', title: 'Lost at sea', blocks: [
      P(`<p>On a foggy night in 1707, four British warships ran onto the rocks of the Scilly Isles. More than a thousand sailors never came home. The fleet’s officers had believed they were in safe, open water.</p>
<p>Sailors could work out how far north or south they were from the height of the Sun and the stars. What nobody on Earth could measure at sea was how far <em>east or west</em> they had sailed. Parliament offered a fortune, up to £20,000, to anyone who could solve it.</p>
<p>Most experts were sure the answer was written in the stars. A village carpenter named John Harrison had a different idea. He thought the answer was a clock. To see why, start with the spinning Earth.</p>`),
      LAB('spin', 'spinEarth', 'Make it noon on the 45° W line, then on the 30° E line.'),
      ASK({ id: 'perhour', q: 'The Earth turns all the way round, 360°, in 24 hours. How many degrees does it turn in one hour?', ans: 15, unit: 'degrees',
        hints: ['Share 360 equally among 24 hours.', 'In the lab, how far did the noon line move each time you pressed “+ 1 hour”?'],
        right: '15° every hour. Noon sweeps westwards around the world at that steady pace.' })
    ] },
    { id: 'noon', rail: 'Lab', title: 'Noon on the ship', blocks: [
      PRED('p1', 'Your ship carries a clock that still shows the time in Greenwich, England. At the moment the Sun is highest over your ship, the clock says 2 o’clock in the afternoon. Where is the ship?', [
        ['east', 'East of Greenwich.'], ['west', 'West of Greenwich.'], ['unknown', 'Nobody can tell from that.']]),
      ASK({ id: 'two', q: 'The Sun was highest over Greenwich at 12:00. Now the clock says 14:00 and the Sun is highest over you. How many degrees has the Earth turned in between?', ans: 30, unit: 'degrees',
        hints: ['Two hours have passed. The Earth turns 15° in each.'], right: '30°. So the ship is 30° away from Greenwich, on the side that noon reaches later: the west.' }),
      SEEN('p1', 'west', { yes: 'West it is. Noon reached Greenwich first and reached you two hours later.', no: 'It is west. Noon reached Greenwich first and reached you two hours later, and noon travels westwards. A clock set to Greenwich time is a longitude-finder.' }),
      P(`<p>Now do it for real. The ship has left Portsmouth and the fog has come down.</p>`),
      LAB('fogA', 'fogVoyage', 'Find the ship twice.', { legs: [0, 1] })
    ] },
    { id: 'minutes', rail: 'Crack it', title: 'Minutes matter', blocks: [
      P(`<p>A ship is rarely sitting on a neat 15° line. You need a finer rule.</p>`),
      ASK({ id: 'permin', q: 'The Earth turns 15° in 60 minutes. How many minutes does it take to turn 1°?', ans: 4, unit: 'minutes',
        hints: ['Share 60 minutes among 15 degrees.'], right: 'Four minutes for every degree. So 20 minutes on the clock means 5° on the chart.' }),
      LAB('fogB', 'fogVoyage', 'Bring the ship to Jamaica.', { legs: [2, 3] }),
      ASK({ id: 'err', q: 'Suppose the ship’s clock has drifted and is wrong by 4 minutes. By how many degrees is your position wrong?', ans: 1, unit: 'degree',
        right: 'One degree. Near the equator that is about 111 km: far enough to miss an island, or to hit one in the dark. A longitude clock had to stay almost perfect for months on a rolling, soaking ship, through heat and cold. A pendulum clock was useless at sea, because the waves threw the pendulum about.' })
    ] },
    { id: 'explain', rail: 'Explain', title: 'The carpenter’s watch', blocks: [
      P(`<p>Harrison worked on the problem for more than thirty years and built four sea clocks. The last one, called H4, looked like a giant pocket watch. In 1761 it sailed from England to Jamaica with his son William. When it was checked there, 81 days after it had been set, H4 was wrong by five seconds.</p>`),
      ASK({ id: 'five', kind: 'choice', q: 'A clock that is 4 minutes wrong puts you about 111 km off. Roughly how far off does 5 seconds put you?', ans: 'two', opts: [
        ['two', 'About 2 km'], ['twenty', 'About 20 km', '4 minutes is 240 seconds. Five seconds is about one fiftieth of that.'], ['hundred', 'About 100 km', '4 minutes is 240 seconds. Five seconds is about one fiftieth of that.']],
        hints: ['4 minutes is 240 seconds. 5 seconds is about one fiftieth of that. What is one fiftieth of 111 km?'],
        right: 'About 2 km, after crossing an ocean. The experts on the prize board still found reason after reason not to pay a carpenter in full. Harrison was 80 years old when King George III took his side and Parliament finally rewarded him.' }),
      WRITE({ id: 'explain', q: 'Explain how a clock can tell a sailor where the ship is.',
        starters: ['The Earth turns…', 'When it is noon on the ship…', 'The clock from home shows…', 'So the ship must be…'], words: ['noon', 'Greenwich', 'degrees|degree', 'because'] })
    ] }
  ],
  idea: { t: 'Swap a question you cannot answer for one you can', d: '“How far west am I?” could not be answered at sea. “What time is it at home right now?” could, with a good enough clock. The two questions have the same answer. Turning a hard question into an easier one that matches it is one of the best tricks a thinker has.' },
  away: { t: 'Find a time zone', d: 'Find a city where the clocks are three hours behind yours. About how many degrees west of you should it be? Check on a globe or a map. Then try a city where the clocks are ahead.' },
  table: 'The experts were sure a village carpenter could not beat them, and it took them years to admit that he had. Why is it so hard to say “I was wrong”? Who do you know who does it well?',
  stretch: { t: 'Which way this time?', blocks: [
    P(`<p>On another voyage, the Sun is highest over the ship when the Greenwich clock says <b>09:40</b>.</p>`),
    ASK({ id: 'xside', kind: 'choice', q: 'Is the ship east or west of Greenwich?', ans: 'east', opts: [['east', 'East'], ['west', 'West', 'At Greenwich it is still morning. Which side of the world gets noon first?']],
      right: 'East. Noon reached the ship before it reached Greenwich.' }),
    ASK({ id: 'xdeg', q: 'By how many degrees?', ans: 35, unit: 'degrees', hints: ['Noon at Greenwich is still 2 hours and 20 minutes away.', '2 hours is 30°. 20 minutes is 5°.'], right: '35° east, which is about the longitude of Jerusalem.' })
  ] },
  key: '360 ÷ 24 = 15° per hour, and 4 minutes per degree. Clock ahead of the ship’s noon means the ship is west. Voyage: 13:00 is 15° W, 15:00 is 45° W, 16:20 is 65° W, 17:08 is 77° W. A 4-minute error is 1°, about 111 km at the equator; 5 seconds is about 2 km. Stretch: 35° E. Worth asking: “Why did a pendulum clock not solve this?”'
});
