/* Small pictures, one per stop. Each is drawn around 0,0 inside a circle of radius 16 and coloured through CSS (--ic, --ik),
   so the same drawing works on the court, in the list, in the page header and in the notebook. */
ICON.bounce = () => [PATH('M-14 11H14', 'i-s'), PATH('M-9 11Q-3 -15 2 11Q6 -3 9 11Q11.500 5 13.500 11', 'i-s'), C(-9, -7, 4.6, 'i-f')];
ICON.score = () => [PATH('M-14 -9h28v18h-28z', 'i-s'), line(0, -9, 0, 9, 'i-s'), s('text', { class: 'i-t', x: -7, y: 4.8 }, '3'), s('text', { class: 'i-t', x: 7, y: 4.8 }, '2')];
ICON.heart = () => [PATH('M0 13C-16 2 -14 -10 -7 -10C-3 -10 0 -7 0 -4C0 -7 3 -10 7 -10C14 -10 16 2 0 13z', 'i-f'), PATH('M-9 0h4.500l2 -5l3.500 9l2 -4h6', 'i-k')];
ICON.arc = () => [PATH('M-13 9Q-3 -24 8 -1', 'i-s'), C(-13, 10, 3.4, 'i-f'), E(9, 2, 5.5, 2.2, 'i-s'), PATH('M4.500 3.500l2 7h5l2 -7', 'i-s')];
ICON.first = () => [C(0, -11, 3.6, 'i-f'), PATH('M-10 -5h20l-3.500 16h-13z', 'i-f'), PATH('M-8.500 1h17M-7.500 6h15', 'i-k')];
ICON.star = () => [PATH('M0 -13L7.640 10.520L-12.360 -4.020L12.360 -4.020L-7.640 10.520z', 'i-s'), [[0, -13], [12.36, -4.02], [7.64, 10.52], [-7.64, 10.52], [-12.36, -4.02]].map(p => C(p[0], p[1], 2.5, 'i-f'))];
ICON.champ = () => [PATH('M-7 -12h14v6c0 5 -3 8.500 -7 8.500s-7 -3.500 -7 -8.500z', 'i-f'), PATH('M-7 -10h-4.500c0 6 2 8.500 5.500 8.500M7 -10h4.500c0 6 -2 8.500 -5.500 8.500M0 2.500v6M-6 11.500h12', 'i-s')];
ICON.own = () => [C(0, 0, 12.5, 'i-s'), PATH('M-12.500 0h25M0 -12.500v25M-8.800 -8.800Q0 0 -8.800 8.800M8.800 -8.800Q0 0 8.800 8.800', 'i-s')];

/* A round badge with the stop's picture, as its own small svg. */
function medal(id, found) {
  return s('svg', { viewBox: '-24 -24 48 48', class: `medal qc q-${id}${found ? ' found' : ''}`, 'aria-hidden': 'true' }, C(0, 0, 22, 'disc'), ICON[id]());
}
