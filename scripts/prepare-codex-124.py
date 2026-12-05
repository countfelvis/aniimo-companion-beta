from pathlib import Path
p=Path('index.html');s=p.read_text()
def change(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b,1)
change("'feature-visibility-v1':{},'skill-loadouts-v1':{}","'feature-visibility-v1':{},'skill-loadouts-v1':{},'bloom-progress-v1':[]")
change("'feature-visibility-v1','skill-loadouts-v1'])","'feature-visibility-v1','skill-loadouts-v1','bloom-progress-v1'])")
change("else if(k==='feature-visibility-v1'){","else if(k==='bloom-progress-v1'){const keys=new Set(Object.values(window.bloomAtlasEntries||{}).flat().map(p=>p.world+':'+p.name));if(!list(v,keys.size,x=>typeof x==='string'&&keys.has(x)))throw Error('Invalid Bloom discovery progress.');out[k]=[...new Set(v)]}else if(k==='feature-visibility-v1'){")
s=s.replace('RC54.123','RC54.124').replace('Bloom atlas and mobile refinements','Bloom discovery and regional planning')
# Preserve behavior while removing CSS whitespace and comments using a dedicated CSS minifier.
import re,rcssmin
before=len(s.encode())
s=re.sub(r'(<style(?:\s[^>]*)?>)(.*?)(</style>)',lambda m:m[1]+rcssmin.cssmin(m[2])+m[3],s,flags=re.S)
print('Inline CSS bytes saved:',before-len(s.encode()))
p.write_text(s)
p=Path('sw.js');p.write_text(p.read_text().replace('aniimo-codex-123','aniimo-codex-124'))
