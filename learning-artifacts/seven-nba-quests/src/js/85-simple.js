const SIMPLE = () => L([
  'League: all 30 teams and their 2024–25 conference/division groups are real. Featured players are paired with their teams from that season. The court is a navigation picture, not a scale drawing.',
  'Points: Curry’s threes and Jokić’s twos are invented made-basket counts, not real statistics. There are no missed shots or free throws in the lab. Shot value alone does not determine good shot selection.',
  'Records: Boston 6–4 and New York 8–12 are invented. Rescaling 6 wins in 10 games to 12 in 20 compares equal fractions; it does not forecast ten more games. Real tied records need NBA tie-break rules.',
  'Clock: regulation is four 12-minute quarters. Each overtime is five minutes. The lab offers up to two, but real games can need more. These are playing minutes, not elapsed event duration.',
  'Play-In: the starting places are the real 2025 Western Conference seeds 7–10. All winners in the lab are your choices, not historical results. Each conference runs this three-game format; seeds 1–6 qualify directly.',
  'Playoffs: the finalists and 2025 historical result are real. The simulated winners are your choices. A series stops at four wins; 16 championship wins exclude the Play-In. The full bracket has 16 teams and four rounds.',
  'Cup: West Group C is the real 2024 draw. Pair order is ignored because each pair meets once in group play. Six group winners and one wild card per conference advance; tie-break details are omitted. The 67 Cup games include 60 group games and seven knockout games. Only the Cup final is outside the regular-season count.'
], [
  'Ligaen: alle 30 hold og deres konferencer og divisioner fra 2024–25 er rigtige. De viste spillere er knyttet til deres hold fra den sæson. Banen er et navigationsbillede, ikke en målfast tegning.',
  'Point: Currys treere og Jokićs toere er opdigtede scoringstal, ikke rigtig statistik. Forsøget har ingen missede skud eller straffekast. Et skuds værdi alene afgør ikke, om det er et godt skudvalg.',
  'Resultater: Bostons 6–4 og New Yorks 8–12 er opdigtede. At omskrive 6 sejre i 10 kampe til 12 i 20 sammenligner lige store andele; det forudsiger ikke ti nye kampe. Lige resultater kræver NBA-regler for lighed.',
  'Kampur: ordinær tid er fire perioder på 12 minutter. Hver forlængelse varer fem minutter. Modellen viser op til to, men rigtige kampe kan kræve flere. Det er spilletid, ikke hele begivenhedens varighed.',
  'Play-In: startpladserne er de rigtige pladser 7–10 i Western Conference i 2025. Alle vindere i modellen er dine valg, ikke historiske resultater. Hver konference bruger tre kampe; nr. 1–6 går direkte i slutspillet.',
  'Slutspil: finaleholdene og resultatet fra 2025 er rigtige. Vinderne i modellen er dine valg. En serie stopper ved fire sejre; de 16 sejre til titlen tæller ikke Play-In med. Hele slutspillet har 16 hold og fire runder.',
  'Cup: West Group C er den rigtige gruppe fra 2024. Rækkefølgen i et par er ligegyldig, da hvert par mødes én gang. Seks gruppevindere og ét wildcard fra hver konference går videre; detaljer om lighed er udeladt. De 67 cupkampe består af 60 gruppekampe og syv knockoutkampe. Kun cupfinalen ligger uden for grundspillets antal.'
], [
  'Liga: los 30 equipos y sus conferencias y divisiones de 2024–25 son reales. Los jugadores aparecen con sus equipos de esa temporada. La cancha es un dibujo de navegación, no un plano a escala.',
  'Puntos: los triples de Curry y los tiros de dos de Jokić son cantidades inventadas, no estadísticas reales. No hay tiros fallados ni tiros libres en el modelo. El valor de un tiro no basta para decidir si es una buena elección.',
  'Resultados: Boston 6–4 y New York 8–12 son inventados. Cambiar 6 victorias de 10 a 12 de 20 compara fracciones iguales; no predice diez partidos más. Los registros empatados requieren reglas de desempate.',
  'Reloj: el tiempo reglamentario tiene cuatro cuartos de 12 minutos. Cada prórroga dura cinco. El modelo ofrece hasta dos, pero un partido real puede necesitar más. Son minutos de juego, no la duración total del evento.',
  'Play-In: los puestos iniciales 7–10 son los reales del Oeste de 2025. Tú eliges los ganadores del modelo; no son resultados históricos. Cada conferencia usa tres partidos; los puestos 1–6 pasan directamente a los playoffs.',
  'Playoffs: los finalistas y el resultado histórico de 2025 son reales. Tú eliges los ganadores simulados. Una serie termina al llegar a cuatro victorias; las 16 del campeonato no incluyen el Play-In. El cuadro completo tiene 16 equipos y cuatro rondas.',
  'Copa: el grupo Oeste C es el real de 2024. El orden de una pareja no cuenta porque cada pareja se enfrenta una vez. Avanzan seis ganadores de grupo y un comodín por conferencia; se omiten los detalles de desempate. Los 67 partidos incluyen 60 de grupos y siete de eliminación. Solo la final no cuenta para la temporada regular.'
]);

const NBA_SOURCES = () => [
  ['2024–25 NBA schedule', 'https://pr.nba.com/2024-25-nba-regular-season-schedule/', L('30 teams; 82 games per team.', '30 hold; 82 kampe pr. hold.', '30 equipos; 82 partidos por equipo.')],
  ['2024–25 division alignment', 'https://cdn.nba.com/teams/uploads/sites/1610612758/2024/10/2024-25SacramentoKingsMediaGuide.pdf#page=191', L('Team groups in the Kings’ official media guide.', 'Holdgrupper i Kings’ officielle medieguide.', 'Grupos de equipos en la guía oficial de los Kings.')],
  ['2024–25 NBA awards', 'https://pr.nba.com/voting-results-2024-25-nba-regular-season-awards/', L('Historical player and team pairings.', 'Spillere og hold i den sæson.', 'Jugadores y equipos de esa temporada.')],
  ['NBA Rule 5: scoring and timing', 'https://official.nba.com/rule-no-5-scoring-and-timing/', L('Shot values, quarters, overtime.', 'Skudværdier, perioder, forlængelse.', 'Valor de los tiros, cuartos y prórrogas.')],
  ['NBA Play-In format', 'https://www.nba.com/news/nba-play-in-tournament', L('The paths for places 7–10.', 'Vejene for pladserne 7–10.', 'Los caminos de los puestos 7–10.')],
  ['2025 postseason results', 'https://cdn.nba.com/manage/2026/10/2026-27-NBA-Guide_v2.pdf#page=169', L('Historical Play-In seeds, in the official NBA guide.', 'Historiske Play-In-pladser i NBA-guiden.', 'Puestos históricos del Play-In en la guía de la NBA.')],
  ['NBA playoff series', 'https://www.nba.com/news/faq', L('Archived FAQ: eight teams per conference; best-of-seven series.', 'Arkiveret FAQ: otte hold pr. konference; bedst af syv.', 'Preguntas frecuentes archivadas: ocho equipos por conferencia; series al mejor de siete.')],
  ['2025 NBA Finals results', 'https://www.nba.com/news/2025-nba-finals-schedule', L('Oklahoma City 4–3 Indiana.', 'Oklahoma City 4–3 Indiana.', 'Oklahoma City 4–3 Indiana.')],
  ['2025 Finals MVP', 'https://www.nba.com/news/nba-finals-mvp-2025', 'Shai Gilgeous-Alexander.'],
  ['2024 NBA Cup group draw', 'https://www.nba.com/news/2024-nba-cup-group-draw-results', L('The real West Group C.', 'Den rigtige West Group C.', 'El grupo Oeste C real.')],
  ['2024 NBA Cup format', 'https://pr.nba.com/emirates-nba-cup-2024-group-play-schedule/', L('Groups, wild cards and knockout rounds.', 'Grupper, wildcards og knockoutrunder.', 'Grupos, comodines y rondas de eliminación.')],
  ['2024 NBA Cup tracker', 'https://www.nba.com/news/2024-emirates-nba-cup-tracker', L('Only the final is outside regular-season records.', 'Kun finalen tæller ikke med i grundspillet.', 'Solo la final no cuenta para la temporada regular.')]
];
