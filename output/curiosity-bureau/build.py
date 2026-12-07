from pathlib import Path
import json

root = Path(__file__).parent
missions = json.loads((root / 'puzzles.json').read_text()) + json.loads((root / 'investigations.json').read_text())
order = ['ink', 'flight', 'game', 'robot', 'dig', 'planet', 'signal', 'floor']
missions.sort(key=lambda m: order.index(m['id']))
html = (root / 'template.html').read_text()
html = html.replace('/* STYLES */', (root / 'style.css').read_text())
html = html.replace('/* MISSIONS */', json.dumps(missions, ensure_ascii=False).replace('<', '\\u003c'))
html = html.replace('/* APP */', (root / 'app.js').read_text())
(root / 'The Curiosity Bureau.html').write_text(html)
print(f'Built {len(missions)} missions in 3 languages: {len(html.encode())} bytes')
