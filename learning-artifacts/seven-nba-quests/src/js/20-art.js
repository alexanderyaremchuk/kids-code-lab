/* Small pictures, one per stop. Each is drawn around 0,0 inside a circle of radius 16 and coloured through CSS (--ic, --ik),
   so the same drawing works on the court, in the list, in the page header and in the notebook. */
ICON.league = () => [C(-8, -7, 4, 'i-f'), C(8, -7, 4, 'i-f'), C(0, 7, 4, 'i-f'), PATH('M-8 -3L0 3L8 -3M-4 -7H4', 'i-s')];
ICON.points = () => [PATH('M-14 -9h28v18h-28z', 'i-s'), line(0, -9, 0, 9, 'i-s'), s('text', { class: 'i-t', x: -7, y: 4.8 }, '3'), s('text', { class: 'i-t', x: 7, y: 4.8 }, '2')];
ICON.record = () => [PATH('M-12 11V-2h6v13M-3 11V-11h6v22M6 11V-6h6v17', 'i-s')];
ICON.clock = () => [C(0, 0, 13, 'i-s'), PATH('M0 -8V0L6 4', 'i-s')];
ICON.playin = () => [PATH('M-13 -10H-4V0H6M-13 10H-4V0M6 -5V5H13', 'i-s')];
ICON.series = () => [C(-8,-8,4,'i-f'),C(8,-8,4,'i-f'),C(-8,8,4,'i-f'),C(8,8,4,'i-f')];
ICON.cup = () => [PATH('M-7 -12h14v6c0 5 -3 8.500 -7 8.500s-7 -3.500 -7 -8.500z', 'i-f'), PATH('M-7 -10h-4.500c0 6 2 8.500 5.500 8.500M7 -10h4.500c0 6 -2 8.500 -5.500 8.500M0 2.500v6M-6 11.500h12', 'i-s')];
ICON.own = () => [C(0, 0, 12.5, 'i-s'), PATH('M-12.500 0h25M0 -12.500v25M-8.800 -8.800Q0 0 -8.800 8.800M8.800 -8.800Q0 0 8.800 8.800', 'i-s')];

/* A round badge with the stop's picture, as its own small svg. */
function medal(id, found) {
  return s('svg', { viewBox: '-24 -24 48 48', class: `medal qc q-${id}${found ? ' found' : ''}`, 'aria-hidden': 'true' }, C(0, 0, 22, 'disc'), ICON[id]());
}
