from pathlib import Path
p=Path('index.html');s=p.read_text();assert 'RC54.118' in s and 'codex-planning.js' not in s
s=s.replace('RC54.118','RC54.119').replace('Codex design, guided setup and offline shell','Codex farming, showcase and form maps')
s+='\n<link rel="stylesheet" href="styles/codex-planning.css"><script src="scripts/codex-planning.js"></script>\n'
p.write_text(s)
p=Path('sw.js');s=p.read_text();assert "aniimo-codex-118" in s
s=s.replace("aniimo-codex-118","aniimo-codex-119").replace("'styles/codex-polish.css'];","'styles/codex-polish.css','scripts/codex-planning.js','styles/codex-planning.css'];")
p.write_text(s)
