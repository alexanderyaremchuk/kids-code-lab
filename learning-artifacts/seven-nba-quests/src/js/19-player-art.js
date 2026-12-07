/* Original AI-generated player illustrations. Image URLs are embedded once by build.cjs. */
const PLAYER_CARDS = [
  { id: 'curry', team: 'GSW', quest: 'points', number: 30 },
  { id: 'jokic', team: 'DEN', quest: 'cup', number: 15 },
  { id: 'shai', team: 'OKC', quest: 'series', number: 2 },
  { id: 'brunson', team: 'NYK', quest: 'clock', number: 11 }
];
const QUEST_PLAYER = { league: 'shai', points: 'curry', record: 'brunson', clock: 'brunson', playin: 'curry', series: 'shai', cup: 'jokic' };
function playerPortrait(id, className = '', decorative = true) {
  const player = PLAYER_CARDS.find(p => p.id === id), name = nbaTeam(player.team)[5];
  return h('img', {
    src: PLAYER_IMAGES[id], class: 'player-portrait ' + className,
    width: 640, height: 960, decoding: 'async',
    alt: decorative ? '' : L('Illustration of ', 'Illustration af ', 'Ilustración de ') + name,
    'data-player-image': id
  });
}
function questPortrait(q, found) {
  return h('span', { class: 'quest-portrait', 'aria-hidden': 'true' },
    playerPortrait(QUEST_PLAYER[q.id]), medal(q.id, found));
}
function playerGallery(m) {
  return h('section', { class: 'player-gallery', 'aria-labelledby': 'players-title' },
    h('div', { class: 'gallery-heading' },
      h('h2', { id: 'players-title', text: L('Meet the players', 'Mød spillerne', 'Conoce a los jugadores') }),
      h('p', { text: L('Illustrations · teams from 2024–25', 'Illustrationer · hold fra 2024–25', 'Ilustraciones · equipos de 2024–25') })),
    h('div', { class: 'player-gallery-grid' }, PLAYER_CARDS.map(player => {
      const team = nbaTeam(player.team), q = quest(player.quest);
      return h('a', { class: 'player-art-card', href: '#' + player.quest, 'data-player-card': player.id,
        'aria-label': team[5] + ' · ' + q.title,
        onclick: e => { if (!m) { e.preventDefault(); askForExplorer(); } } },
        h('div', { class: 'player-art-frame' }, playerPortrait(player.id),
          h('span', { class: 'player-number', 'aria-hidden': 'true', text: '#' + player.number })),
        h('div', { class: 'player-art-caption' }, h('h3', { text: team[5] }),
          h('p', { text: team[1] }), h('span', { class: 'player-quest-label', text: q.short })));
    })));
}
