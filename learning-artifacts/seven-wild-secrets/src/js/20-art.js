/* Small pictures, one per stop. Each is drawn around 0,0 inside a circle of radius 16 and coloured through CSS (--ic, --ik),
   so the same drawing works on the trail, in the list, in the page header and in the notebook. */
ICON.bees = () => [E(2, 3, 9, 6.5, 'i-f'), C(-9, 2, 4.2, 'i-f'), line(0, -3, 0, 9, 'i-k'), line(5, -2.4, 5, 8.4, 'i-k'), E(-1, -7, 4.4, 7, 'i-s', -20), E(7, -7, 4.4, 7, 'i-s', 20)];
ICON.ants = () => [C(-10, 0, 4, 'i-f'), C(-3, 0, 3.2, 'i-f'), E(6, 0, 6.5, 5, 'i-f'), PATH('M-5 2l-4 8M-3 3v8M-1 2l5 8M-5 -2l-4 -8M-3 -3v-8M-1 -2l5 -8M-12 -3l-3 -5M-12 3l-3 5', 'i-s')];
ICON.cricket = () => [E(0, 3, 10, 4.5, 'i-f'), C(-10, 1, 4, 'i-f'), PATH('M4 3L10 -9L15 8M-4 6l-2 6M-8 5l-3 6M-12 -2Q-17 -11 -7 -14', 'i-s')];
ICON.tree = () => [C(0, 0, 14, 'i-s'), C(0, 0, 9.3, 'i-s'), C(0, 0, 4.8, 'i-s'), C(0, 0, 1.4, 'i-f')];
ICON.birds = () => [E(-1, 3, 9, 7, 'i-f'), C(7, -5, 5, 'i-f'), PATH('M11 -7l6.5 1.8l-6.5 2.4z', 'i-f'), PATH('M-8 0l-8 -5l1.5 9z', 'i-f'), PATH('M-2 10v5M3 9v6', 'i-s'), C(8, -6, 1.2, 'i-kf')];
ICON.tracks = () => [PATH('M0 1c5.5 0 9 4.5 7.5 9c-1.2 3.4-4.6 3-7.5 2c-2.900 1-6.300 1.400-7.500-2c-1.500-4.500 2-9 7.500-9z', 'i-f'), E(-9, -3, 2.7, 3.8, 'i-f', -22), E(-3.4, -9, 2.7, 4, 'i-f', -7), E(3.4, -9, 2.7, 4, 'i-f', 7), E(9, -3, 2.7, 3.8, 'i-f', 22)];
ICON.snow = () => [0, 60, 120, 180, 240, 300].map(a => s('g', { transform: `rotate(${a})` }, PATH('M0 0V-14M0 -8l-4 -4M0 -8l4 -4', 'i-s')));
ICON.own = () => [C(-3, -3, 8.5, 'i-s'), PATH('M4 4l9 9', 'i-s'), PATH('M-6 -4q3 -4 7 -2', 'i-s')];

/* A round badge with the stop's picture, as its own small svg. */
function medal(id, found) {
  return s('svg', { viewBox: '-24 -24 48 48', class: `medal qc q-${id}${found ? ' found' : ''}`, 'aria-hidden': 'true' }, C(0, 0, 22, 'disc'), ICON[id]());
}
