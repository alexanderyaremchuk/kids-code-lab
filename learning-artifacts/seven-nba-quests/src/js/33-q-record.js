/* Quest 3: invented team records teach comparison over equal numbers of games. */
DEFS.push(() => {
  const R = RAIL();
  return {
    id: 'record', word: ['share', 'andel', 'parte'],
    short: L('Records', 'Resultater', 'Resultados'), where: L('The standings desk', 'Ved stillingen', 'La clasificación'),
    title: L('Do more wins always tell the whole story?', 'Fortæller flere sejre altid hele historien?', '¿Más victorias cuentan toda la historia?'),
    skills: L(['Maths', 'Reasoning'], ['Matematik', 'Ræsonnement'], ['Matemáticas', 'Razonamiento']),
    steps: [
      { id: 'look', rail: R.look, title: L('Read beyond the wins', 'Se på mere end sejrene', 'Mira más que las victorias'), blocks: [
        P(L('<p>Here are invented records for two real teams. Boston Celtics: 6 wins in 10 games. New York Knicks: 8 wins in 20 games.</p><p>The Knicks have more wins. But they have also played more games.</p>',
          '<p>Her er opdigtede resultater for to rigtige hold. Boston Celtics: 6 sejre i 10 kampe. New York Knicks: 8 sejre i 20 kampe.</p><p>Knicks har flere sejre. Men de har også spillet flere kampe.</p>',
          '<p>Estos registros son inventados para dos equipos reales. Boston Celtics: 6 victorias en 10 partidos. New York Knicks: 8 victorias en 20 partidos.</p><p>Los Knicks tienen más victorias. Pero también han jugado más partidos.</p>')),
        PRED('p1', L('Do more wins always mean a bigger share of games won?', 'Betyder flere sejre altid, at holdet har vundet en større andel af sine kampe?', '¿Tener más victorias siempre significa haber ganado una parte mayor de los partidos?'), [
          ['yes', L('Yes, always', 'Ja, altid', 'Sí, siempre')], ['no', L('No, check how many games', 'Nej, tjek antallet af kampe', 'No, hay que mirar cuántos partidos')]])
      ] },
      { id: 'try', rail: R.try, title: L('Make equal-length rows', 'Lav rækker med lige mange kampe', 'Compara filas igual de largas'), blocks: [
        P(L('<p>Compare the rows. Copy the Celtics’ 10-game pattern twice. Now both rows show 20 games. Have we changed the share won?</p>',
          '<p>Sammenlign rækkerne. Gentag Celtics’ mønster med 10 kampe. Nu viser begge rækker 20 kampe. Har vi ændret andelen af sejre?</p>',
          '<p>Compara las filas. Copia dos veces el patrón de 10 partidos de los Celtics. Ahora las dos filas muestran 20 partidos. ¿Ha cambiado la parte ganada?</p>')),
        LAB('records', 'recordLab', L('Show both records over the same number of games.', 'Vis begge resultater med samme antal kampe.', 'Muestra los dos registros con el mismo número de partidos.')),
        SEEN('p1', 'no'),
        NOTE(L('A comparison, not a prediction', 'En sammenligning, ikke en forudsigelse', 'Una comparación, no una predicción'), L('The extra Celtics row is a copy of the pattern. It is not another real set of games. It does not predict their next results.',
          'Den ekstra Celtics-række er en kopi af mønstret. Den er ikke flere rigtige kampe. Den forudsiger ikke holdets næste resultater.',
          'La fila extra de los Celtics es una copia del patrón. No son más partidos reales. No predice sus próximos resultados.'))
      ] },
      { id: 'solve', rail: R.solve, title: L('Keep the whole in view', 'Husk at se på helheden', 'Ten en cuenta el total'), blocks: [
        ASK({ id: 'losses', q: L('The Celtics win 6 of 10 games in our example. How many do they lose?', 'Celtics vinder 6 af 10 kampe i vores eksempel. Hvor mange taber de?', 'Los Celtics ganan 6 de 10 partidos en nuestro ejemplo. ¿Cuántos pierden?'), ans: 4,
          hints: [L('Wins and losses fill the whole row of 10.', 'Sejre og nederlag fylder tilsammen hele rækken med 10.', 'Las victorias y las derrotas llenan la fila de 10.'), '6 + ? = 10'] }),
        ASK({ id: 'double', q: L('Repeat the pattern twice: 6 wins, then 6 wins. How many wins in this 20-game model?', 'Gentag mønstret: 6 sejre og så 6 sejre. Hvor mange sejre er der i modellen med 20 kampe?', 'Repite el patrón: 6 victorias y otras 6. ¿Cuántas victorias tiene este modelo de 20 partidos?'), ans: 12,
          hints: [L('Both the games and the wins double.', 'Både antallet af kampe og sejre bliver dobbelt så stort.', 'Se duplican tanto los partidos como las victorias.'), '6 + 6'],
          right: L('12 wins and 8 losses. The winning share stays the same.', '12 sejre og 8 nederlag. Andelen af sejre er den samme.', '12 victorias y 8 derrotas. La parte ganada sigue siendo la misma.') }),
        ASK({ id: 'gap', q: L('In the equal-length rows, the Celtics have 12 wins and the Knicks 8. What is the gap?', 'I de lige lange rækker har Celtics 12 sejre og Knicks 8. Hvad er forskellen?', 'En las filas igual de largas, los Celtics tienen 12 victorias y los Knicks 8. ¿Cuál es la diferencia?'), ans: 4,
          hints: [L('Count from 8 up to 12.', 'Tæl fra 8 op til 12.', 'Cuenta de 8 hasta 12.')],
          right: L('4. In these invented records, the Celtics won a bigger share of their games.', '4. Med disse opdigtede resultater har Celtics vundet en større andel af deres kampe.', '4. Con estos registros inventados, los Celtics han ganado una parte mayor de sus partidos.') })
      ] },
      { id: 'tell', rail: R.tell, title: L('Explain a careful comparison', 'Forklar en omhyggelig sammenligning', 'Explica cómo comparar'), blocks: [
        WRITE({ id: 'explain', q: L('Why is counting wins alone not enough? Explain using the two teams.', 'Hvorfor er det ikke nok kun at tælle sejre? Forklar med de to hold.', '¿Por qué no basta con contar las victorias? Explícalo usando los dos equipos.'),
          starters: L(['The Knicks played…', 'To compare the share won, I…'], ['Knicks spillede …', 'For at sammenligne andelen af sejre …'], ['Los Knicks jugaron…', 'Para comparar la parte ganada…']),
          words: L(['game', 'same|equal', 'share|win'], ['kamp', 'samme|lige', 'andel|sejr|vundet'], ['partido', 'igual|mismo', 'parte|victoria|gan']) })
      ] }
    ],
    idea: { t: L('Ask “out of how many?”', 'Spørg: »Ud af hvor mange?«', 'Pregunta «¿de cuántos?»'),
      d: L('A count can hide part of the story. Six wins out of ten is different from six out of twenty. Find the whole before comparing the parts.',
        'Et antal kan skjule noget af historien. Seks sejre ud af ti er forskelligt fra seks ud af tyve. Find helheden, før du sammenligner delene.',
        'Un número puede ocultar parte de la historia. Seis victorias de diez no es lo mismo que seis de veinte. Busca el total antes de comparar las partes.') },
    away: { t: L('Draw the same share', 'Tegn den samme andel', 'Dibuja la misma parte'),
      d: L('Draw a row of 5 circles. Colour 3. Draw the same row again below it. Count all the circles and all the coloured ones. Explain why the share coloured stays the same.',
        'Tegn en række med 5 cirkler. Farv 3. Tegn den samme række igen nedenunder. Tæl alle cirklerne og alle de farvede. Forklar, hvorfor den farvede andel er den samme.',
        'Dibuja una fila de 5 círculos. Colorea 3. Dibuja la misma fila debajo. Cuenta todos los círculos y todos los coloreados. Explica por qué la parte coloreada sigue siendo la misma.') },
    table: L('A player makes 4 shots and another makes 6. What question must you ask before comparing how often they make their shots?',
      'En spiller rammer 4 skud, og en anden rammer 6. Hvad skal du spørge om, før du sammenligner, hvor tit de rammer?',
      'Un jugador mete 4 tiros y otro mete 6. ¿Qué debes preguntar antes de comparar qué parte de sus tiros meten?'),
    stretch: { t: L('Same share, different totals', 'Samme andel, forskellige antal', 'La misma parte, otros totales'), blocks: [
      ASK({ id: 'same', kind: 'choice', q: L('Compare 3 wins out of 5 with 6 wins out of 10. Which has the bigger winning share?', 'Sammenlign 3 sejre ud af 5 med 6 sejre ud af 10. Hvad er den største andel af sejre?', 'Compara 3 victorias de 5 con 6 victorias de 10. ¿Cuál tiene una parte ganada mayor?'), ans: 'equal', opts: [
        ['three', L('3 out of 5', '3 ud af 5', '3 de 5')], ['six', L('6 out of 10', '6 ud af 10', '6 de 10')], ['equal', L('They are equal', 'De er lige store', 'Son iguales')]],
        hints: [L('Copy a row with 3 wins and 2 losses twice.', 'Kopiér en række med 3 sejre og 2 nederlag to gange.', 'Copia dos veces una fila con 3 victorias y 2 derrotas.')],
        right: L('Both the wins and the games doubled. The share did not change.', 'Både sejrene og kampene blev fordoblet. Andelen ændrede sig ikke.', 'Se duplicaron las victorias y los partidos. La parte ganada no cambió.') })
    ] },
    key: L('More wins alone do not guarantee a larger winning share. The invented Celtics record is 6 wins and 4 losses in 10 games; the Knicks record is 8 wins and 12 losses in 20. Repeating the Celtics pattern gives 12 wins and 8 losses in a 20-game model, a gap of 4 wins above the Knicks. This rescaling is not a forecast or additional actual games. Extra: 3 out of 5 and 6 out of 10 are equal shares.',
      'Flere sejre alene garanterer ikke en større andel af sejre. Celtics’ opdigtede resultat er 6 sejre og 4 nederlag i 10 kampe; Knicks’ er 8 sejre og 12 nederlag i 20. Gentages Celtics’ mønster, giver det 12 sejre og 8 nederlag i en model med 20 kampe, 4 sejre mere end Knicks. Det er hverken en forudsigelse eller flere virkelige kampe. Ekstra: 3 ud af 5 og 6 ud af 10 er samme andel.',
      'Más victorias por sí solas no garantizan una parte ganada mayor. El registro inventado de los Celtics es de 6 victorias y 4 derrotas en 10 partidos; el de los Knicks, de 8 victorias y 12 derrotas en 20. Repetir el patrón de los Celtics da 12 victorias y 8 derrotas en un modelo de 20 partidos, 4 victorias más que los Knicks. No es una predicción ni son más partidos reales. Extra: 3 de 5 y 6 de 10 son partes iguales.')
  };
});
