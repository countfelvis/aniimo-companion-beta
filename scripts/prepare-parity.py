"""Prepare a beta candidate from a tested dev checkout, retaining beta sync/storage."""
from pathlib import Path
import re,sys,shutil
dev=Path(sys.argv[1]); beta=Path('index.html')
old=beta.read_text(); s=(dev/'index.html').read_text()
assert 'RC54.124' in s
def keys(s):
 return s.replace('aniimo-dev-v710rc426::aniimo-companion-dev-v155-data','aniimo-companion-v1').replace('aniimo-dev-v710rc426::','aniimo-beta-v02::')
s=keys(s)
def between(s,a,b):
 start=s.index(a);return s[start:s.index(b,start)]
def change(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b,1)
change(between(s,'let startupBlocked37','function valid(v)'),between(old,'let startupBlocked37','function valid(v)'))
change(between(s,'function previewBackup(','window.previewPreviousImport='),between(old,'function previewBackup(','window.previewPreviousImport='))
change('lastSavedSnapshot=snapshot;rc383DiskBaseline=snapshot;','lastSavedSnapshot=snapshot;rc383DiskBaseline=snapshot;\n window.dispatchEvent(new Event("aniimo:collection-saved"));\n if(window.aniimoSyncState?.state===\'synced\')window.aniimoSyncState={...window.aniimoSyncState,state:\'syncing\'};')
# Beta cloud onboarding is the single entry point; keep the dev profile UI available elsewhere.
s,n=re.subn(r'<script id="dev235-first-visit-username">.*?</script>','',s,flags=re.S);assert n==1
adapter=old[old.index('<script type="module" id="beta-discord-sync">'):]
assert adapter.count('id="beta-discord-sync"')==1
s+='\n'+adapter
s=s.replace('DEV 7.1.0 RC54.124','BETA 7.1.0 RC54.124')
beta.write_text(s)
if Path('assets').exists(): shutil.rmtree('assets')
for directory in ('assets','data','styles','scripts'):
 shutil.copytree(dev/directory,Path(directory),dirs_exist_ok=True)
for directory in ('data','styles','scripts'):
 for p in Path(directory).rglob('*'):
  if p.suffix in ('.js','.css','.json'):
   t=p.read_text();new=keys(t)
   if t!=new:p.write_text(new)
sw=(dev/'sw.js').read_text().replace('aniimo-codex-','aniimo-beta-codex-')
Path('sw.js').write_text(sw)
print('Candidate prepared; original beta account adapter retained.')
