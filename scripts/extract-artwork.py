#!/usr/bin/env python3
"""Extract exact built-in image bytes from the legacy self-contained index.
Run from the repository root. Existing player-uploaded images are unaffected.
"""
import base64, hashlib, re
from pathlib import Path

index = Path("index.html")
source = index.read_text(encoding="utf-8")
pattern = re.compile(r"data:image/(webp|jpeg|svg\+xml);base64,([A-Za-z0-9+/=]+)")
folder = Path("assets/artwork")
folder.mkdir(parents=True, exist_ok=True)
extensions = {"webp":"webp","jpeg":"jpg","svg+xml":"svg"}
count = 0

def extract(match):
    global count
    mime, payload = match.groups()
    data = base64.b64decode(payload, validate=True)
    digest = hashlib.sha256(data).hexdigest()
    path = folder / (digest + "." + extensions[mime])
    if path.exists() and path.read_bytes() != data:
        raise RuntimeError(f"Asset collision: {path}")
    path.write_bytes(data)
    count += 1
    return path.as_posix()

result = pattern.sub(extract, source)
if count:
    # Do not expose built-in relative image URLs as editable custom URLs.
    result = result.replace('url.startsWith("data:")?"":url', '(url.startsWith("data:")||url.startsWith("assets/artwork/"))?"":url')
    index.write_text(result, encoding="utf-8")
print(f"Extracted {count} image references into {len(list(folder.iterdir()))} files")

# Prepare the verified Season 2 preview without changing collection data.
source = index.read_text(encoding='utf-8')
if 'RC54.111' in source:
    source = source.replace('RC54.111','RC54.113').replace('reset-on-new-dev-version','preserve-existing-dev-data').replace('Companion showcase and management','External artwork and Season 2 preview')
    needle = '<div class="grid" id="creatures"></div>'
    assert source.count(needle)==1
    source=source.replace(needle,needle+'<details id="season2Preview" class="panel season2-preview"><summary><span>Season 2 · Echoes of the Singing Sea</span><span class="season2-badge">Upcoming</span></summary><div class="season2-content"><p>Arrives December 10 · 69 new Aniimo announced.</p><div class="season2-grid"><article><strong>Frostwingel</strong><small>Limited · event</small></article><article><strong>Conchkid</strong><small>Limited · event</small></article><article><strong>Malevsera</strong><small>Prismana · limited event</small></article></div><p class="season2-note">Preview only. Types, skills, forms and collection tracking will be added once verified in-game. <a href="https://www.aniimo.com/" target="_blank" rel="noopener noreferrer">Official announcement ↗</a></p></div></details>')
    source=source.replace('</head>','<style id="season2-preview-style">#season2Preview{margin:12px 0;border:1px solid rgba(134,182,186,.28);border-radius:13px;overflow:hidden}#season2Preview summary{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px;cursor:pointer;font-weight:650}#season2Preview summary::marker{content:""}#season2Preview .season2-badge{font-size:10px;letter-spacing:.04em;text-transform:uppercase;padding:4px 8px;border-radius:99px;background:rgba(87,170,177,.15);color:inherit;white-space:nowrap}#season2Preview .season2-content{padding:0 13px 13px}#season2Preview p{font-size:12px;margin:8px 0;line-height:1.5}#season2Preview .season2-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:7px}#season2Preview article{border:1px solid rgba(134,182,186,.25);border-radius:9px;padding:9px;display:flex;flex-direction:column;gap:3px}#season2Preview small,#season2Preview .season2-note{opacity:.8;font-size:11px}#season2Preview a{color:inherit;text-decoration:underline}</style>'+'</head>',1)
    index.write_text(source,encoding='utf-8')
assert 'RC54.113' in source and 'id="season2Preview"' in source
assert len(re.findall(r'assets/artwork/[a-f0-9]{64}\.(?:webp|jpg|svg)',source))==2500
assert all(Path(x).exists() for x in re.findall(r'assets/artwork/[a-f0-9]{64}\.(?:webp|jpg|svg)',source))
assert sum(x.stat().st_size for x in Path('assets').rglob('*') if x.is_file()) + index.stat().st_size < 25_000_000

