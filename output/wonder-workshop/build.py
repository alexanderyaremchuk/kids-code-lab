from pathlib import Path
root=Path(__file__).parent
html=(root/'template.html').read_text()
html=html.replace('/* CSS */',(root/'style.css').read_text())
html=html.replace('/* MODULES */','\n'.join((root/(name+'.js')).read_text() for name in ['balance','mirrors','rover','shapes','water']))
html=html.replace('/* SHELL */',(root/'shell.js').read_text())
(root/'Wonder Workshop.html').write_text(html)
print(f'Built Wonder Workshop: {len(html.encode()):,} bytes; 5 labs × 3 challenges × 3 languages')
