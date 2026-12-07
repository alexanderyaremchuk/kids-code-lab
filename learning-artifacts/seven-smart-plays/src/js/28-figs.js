/* Still pictures used in the reading text. */

/* The three scoring zones on the court: 1 at the free-throw line, 2 inside the long curved line, 3 outside it. */
FIG.zones = () => {
  const badge = (x, y, n) => s('g', { transform: `translate(${x} ${y})` }, C(0, 0, 19, 'zbadge zv' + n), txt(0, 7.5, String(n), 'td mid tink zb'));      // same colours as the shot buttons in the lab
  const svg = s('svg', { viewBox: '0 0 440 306', class: 'stage courtfig', role: 'img', 'aria-label': L('Half a basketball court from above. A 1 at the free-throw line, 2 inside the long curved line, 3 outside it.', 'En halv basketballbane set oppefra. Et 1-tal ved straffekastlinjen, 2 inden for den lange buede linje og 3 uden for den.', 'Media cancha de baloncesto vista desde arriba. Un 1 en la línea de tiros libres, un 2 dentro de la línea curva larga y un 3 fuera de ella.') },
    courtArt(), badge(220, 189, 1), badge(104, 132, 2), badge(336, 132, 2), badge(220, 284, 3), badge(66, 240, 3), badge(374, 240, 3));
  return svg;
};

/* The ring and the ball from straight above, to scale (3.2 pixels for each centimetre). With o.two: two balls side by side on the ring. */
FIG.hoopBall = o => {
  const K = 3.2, R = 22.5 * K, B = (o.ball || 24) / 2 * K;
  const dim = (x0, x1, y, label) => [line(R2(x0), y, R2(x1), y, 'dim'), line(R2(x0), y - 6, R2(x0), y + 6, 'dim'), line(R2(x1), y - 6, R2(x1), y + 6, 'dim'), txt(R2((x0 + x1) / 2), y + 20, label, 'tb mid twall')];
  if (o.two) return stage(420, 222, L('Two balls side by side on top of the ring', 'To bolde ved siden af hinanden oven på ringen', 'Dos balones uno al lado del otro sobre el aro'),
    s('rect', { x: 0, y: 0, width: 420, height: 222, class: 'f-wall' }), C(210, 96, R, 'hole'), C(210, 96, R, 'ringline thick'),
    s('g', { transform: `translate(${R2(210 - B)} 96)` }, ballArt(B)), s('g', { transform: `translate(${R2(210 + B)} 96)` }, ballArt(B)), dim(210 - R, 210 + R, 186, L('Ring: 45 cm', 'Ring: 45 cm', 'Aro: 45 cm')));
  return stage(420, 222, L('The ring and the ball from above, drawn to the same scale', 'Ringen og bolden set oppefra, tegnet i samme målestok', 'El aro y el balón vistos desde arriba, dibujados a la misma escala'),
    s('rect', { x: 0, y: 0, width: 420, height: 222, class: 'f-wall' }), C(128, 96, R, 'hole'), C(128, 96, R, 'ringline thick'), dim(128 - R, 128 + R, 186, L('Ring: 45 cm', 'Ring: 45 cm', 'Aro: 45 cm')),
    s('g', { transform: 'translate(322 96)' }, ballArt(B)), dim(322 - B, 322 + B, 186, L('Ball: 24 cm', 'Bold: 24 cm', 'Balón: 24 cm')));
};

/* Where to feel the pulse: two fingers on the wrist, below the thumb. A plain outline, palm up. */
FIG.pulse = () => {
  /* The open hand is drawn twice: first with a thick outline, then filled again without one. That hides the lines where the
     fingers and the thumb join the palm, so the hand has a single outline. */
  const arm = 'M-10 74H206C226 74 232 52 256 52H300a18 18 0 0 1 18 18V126a18 18 0 0 1 -18 18H256C232 144 226 122 206 122H-10z';
  const fingers = [[54, 20, 88], [76, 20, 102], [98, 20, 92], [121, 18, 70]];      // top edge, thickness, length
  const open = cls => [PATH(arm, cls), fingers.map(([y, t, len]) => s('rect', { x: 296, y, width: len, height: t, rx: t / 2, class: cls })),
    s('rect', { x: 240, y: 46, width: 80, height: 24, rx: 12, class: cls, transform: 'rotate(-32 250 58)' })];
  const press = x => [s('rect', { x, y: -12, width: 18, height: 108, rx: 9, class: 'finger' }), s('rect', { x: x + 4.5, y: 73, width: 9, height: 14, rx: 4, class: 'nail' })];
  return stage(420, 196, L('A hand, palm up. Two fingers of the other hand press on the wrist below the thumb.', 'En hånd med håndfladen opad. To fingre fra den anden hånd trykker på håndleddet under tommelfingeren.', 'Una mano con la palma hacia arriba. Dos dedos de la otra mano aprietan la muñeca, debajo del pulgar.'),
    s('rect', { x: 0, y: 0, width: 420, height: 196, class: 'f-wall' }),
    open('hand'), open('handfill'),
    PATH('M266 60C282 82 274 112 248 130', 'crease'), PATH('M290 60C304 80 306 104 298 132', 'crease'),
    C(199.5, 92, 23, 'pulsering'), C(199.5, 98, 5, 'f-rim'), press(180), press(201),
    txt(14, 178, L('Two fingers on the wrist, below the thumb', 'To fingre på håndleddet, under tommelfingeren', 'Dos dedos en la muñeca, debajo del pulgar'), 'tb twall'));
};

/* A runner's pulse in the minutes after a run. The numbers are made up to be easy to read. */
const RECOVERY = [140, 120, 105, 95, 90, 90];
FIG.recovery = () => stage(420, 236, L('A bar chart of a pulse after a run. Straight after: 140. After 1 minute 120, then 105, 95, 90 and 90.', 'Et søjlediagram over en puls efter en løbetur. Lige bagefter: 140. Efter 1 minut 120, så 105, 95, 90 og 90.', 'Un gráfico de barras del pulso después de correr. Justo después: 140. Al cabo de 1 minuto 120, luego 105, 95, 90 y 90.'),
  s('rect', { x: 0, y: 0, width: 420, height: 236, class: 'f-card' }), line(44, 186, 400, 186, 's-fg w15 o6'),
  RECOVERY.map((v, i) => [s('rect', { x: 62 + i * 56, y: 186 - v, width: 38, height: v, rx: 5, class: 'f-q s-edge w15' }), txt(81 + i * 56, 178 - v, String(v), 'tb mid'), txt(81 + i * 56, 204, String(i), 'mid tsoft')]),
  txt(222, 226, L('minutes after the run', 'minutter efter løbeturen', 'minutos después de correr'), 'ts mid tsoft'), txt(14, 22, L('beats a minute', 'slag i minuttet', 'latidos por minuto'), 'ts tsoft'));

/* A league: every team plays every other team once. Four teams with all six games drawn, five teams left to work out. */
FIG.league = () => {
  const ringOf = (cx, cy, n, r) => Array.from({ length: n }, (_, i) => { const a = (-90 + i * 360 / n) * DEG; return [R2(cx + r * Math.cos(a)), R2(cy + r * Math.sin(a))]; });
  const four = ringOf(108, 104, 4, 66), five = ringOf(312, 108, 5, 66), lines = [];
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) lines.push(line(four[i][0], four[i][1], four[j][0], four[j][1], 'passline'));
  const dot = (p, t) => [C(p[0], p[1], 15, 'team t' + t), txt(p[0], p[1] + 5, t, 'tb mid tink')];
  return stage(420, 214, L('Four teams joined by six lines, one line for each game. Beside them five teams with no lines yet.', 'Fire hold forbundet af seks streger, én streg for hver kamp. Ved siden af står fem hold uden streger endnu.', 'Cuatro equipos unidos por seis líneas, una línea por cada partido. Al lado, cinco equipos todavía sin líneas.'),
    s('rect', { x: 0, y: 0, width: 420, height: 214, class: 'f-card' }), lines, four.map((p, i) => dot(p, 'ABCD'[i])), five.map((p, i) => dot(p, 'ABCDE'[i])), txt(312, 116, '?', 'td mid tl tfaint'));
};
