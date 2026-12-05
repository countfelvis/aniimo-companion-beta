from pathlib import Path
import re,json,io,hashlib
from PIL import Image,ImageFilter
root=Path('.');index=root/'index.html';s=index.read_text()
assert 'RC54.113' in s
groups={
 'aniimo':['base','newPrismanaInfo','novaBaseStats','aniilogCatalog','collectionElements','elementChart'],
 'forms':['companionForms'],
 'skills':['aniimoSkillDatabase','rc541ArtFiles'],
 'held-items':['initialItems','heldItemArt','alphaFarmingSources'],
 'personalities':['personalityRecommendations','personalityRoleOverrides','personalityTypes','personalityEffects'],
 'acquisition':['acquisitionReference','acquisitionKinds','acqRegions'],
 'artwork':['artManifest','starterArt'],
}
datadir=root/'data';datadir.mkdir(exist_ok=True)
scripts=[];values={}
for group,names in groups.items():
 lines=['// Catalog data. Keep existing IDs stable for saved collections.','globalThis.ANIIMO_CATALOG ||= {};']
 for name in names:
  m=re.search(r'\bconst\s+'+name+r'\s*=\s*',s);assert m,name
  # These selected declarations are static object/array literals, with optional Object.freeze.
  start=m.end();stack=[];quote=None;escaped=False;end=None
  for i in range(start,len(s)):
   ch=s[i]
   if quote:
    if escaped:escaped=False
    elif ch=='\\':escaped=True
    elif ch==quote:quote=None
   elif ch in ('"',"'","`"):quote=ch
   elif ch in '([{':stack.append(ch)
   elif ch in ')]}':stack.pop()
   elif ch==';' and not stack:end=i;break
  assert end is not None,name
  value=s[start:end].strip()
  assert value.startswith(('{','[','Object.freeze(')) and value.endswith(('}',']',')')),name
  values[name]=value
  lines.append(f'globalThis.ANIIMO_CATALOG.{name} = {value};')
  s=s[:m.end()]+'globalThis.ANIIMO_CATALOG.'+name+s[end:]
 p=datadir/(group+'.js');p.write_text('\n'.join(lines)+'\n')
 scripts.append(f'<script src="data/{group}.js"></script>')
# Retain source assets and create budgeted sharper display derivatives.
manifest=json.loads(values['artManifest']); hd={};out=root/'assets/portraits-hd';out.mkdir(exist_ok=True)
primary={x[0] for x in json.loads(values['base'])}
priorities=sorted(manifest.items(),key=lambda kv:(kv[0] not in primary,kv[0]))
budget=4_650_000;total=0
for name,variants in priorities:
 src=variants.get('Basic')
 if not src or src in hd or not Path(src).is_file():continue
 im=Image.open(src).convert('RGBA')
 if max(im.size)>=384 or im.getchannel('A').getextrema()[0]!=0:continue
 size=512 if name in primary else 384
 scale=size/max(im.size)
 resized=im.resize((round(im.width*scale),round(im.height*scale)),Image.Resampling.LANCZOS)
 sharpened=resized.convert('RGB').filter(ImageFilter.UnsharpMask(radius=.9,percent=38,threshold=4));sharpened.putalpha(resized.getchannel('A'))
 b=io.BytesIO();sharpened.save(b,format='WEBP',quality=84,method=4)
 raw=b.getvalue()
 if total+len(raw)>budget:continue
 target=out/(Path(src).stem+'.webp');target.write_bytes(raw);hd[src]=target.as_posix();total+=len(raw)
(datadir/'portrait-quality.js').write_text('globalThis.ANIIMO_PORTRAITS_HD = '+json.dumps(hd,separators=(',',':'))+';\n')
scripts.append('<script src="data/portrait-quality.js"></script>')
season={'schemaVersion':1,'seasons':[{'id':'season-2','name':'Echoes of the Singing Sea','releaseDate':'2026-12-10','status':'upcoming','announcedCount':69,'entries':[{'id':'frostwingel','name':'Frostwingel','label':'Limited · event','status':'announced'},{'id':'conchkid','name':'Conchkid','label':'Limited · event','status':'announced'},{'id':'malevsera-prismana','name':'Malevsera','label':'Prismana · limited event','status':'announced'}]}]}
(datadir/'seasons.js').write_text('globalThis.ANIIMO_SEASONS = '+json.dumps(season,ensure_ascii=False,indent=2)+';\n')
scripts.append('<script src="data/seasons.js"></script>')
needle='<script>\nconst STAR_REF_KEY';assert s.count(needle)==1
s=s.replace(needle,''.join(scripts)+needle)
# Use HD only where available, leave custom uploads untouched and retain original source paths.
needle='const artFor=(c,v)=>appearanceOf(c).images?.[v]||builtInArt(c,v);'
assert s.count(needle)==1
s=s.replace(needle,'const artFor=(c,v)=>{const custom=appearanceOf(c).images?.[v];if(custom)return custom;const source=builtInArt(c,v);return globalThis.ANIIMO_PORTRAITS_HD[source]||source;};')
s=s.replace("if(img.dataset.creature==='Iris')return;\n const src=img.getAttribute('src');","if(img.dataset.creature==='Iris')return;\n const src=img.getAttribute('src');\n if(src?.startsWith('assets/portraits-hd/'))return;")
needle='<div class="art-window"><img class="creature-art"'
assert s.count(needle)==1
s=s.replace(needle,'<div class="art-window"><span class="portrait-focus" aria-hidden="true"></span><img class="creature-art" style="filter:var(--portrait-subject-filter,drop-shadow(0 3px 4px #060b1650))!important"')
# The new span precedes the img, leaving recoverPortrait's next sibling unchanged.
s=s.replace('data-fallback="${esc(fallback)}"','data-fallback="${esc(globalThis.ANIIMO_PORTRAITS_HD[builtInArt(c,variant)]===src?builtInArt(c,variant):fallback)}"')
s=s.replace('url.startsWith("assets/artwork/")','url.startsWith("assets/artwork/")||url.startsWith("assets/portraits-hd/")')
s=s.replace('src===builtInArt(c,variantEl.value)','src===builtInArt(c,variantEl.value)||src.startsWith("assets/portraits-hd/")')
# Header preference: optional softer background; default enabled only with thematic scenes.
needle='<input type="checkbox" id="portraitBackgrounds" checked> Thematic portrait backgrounds</label>'
assert s.count(needle)==1
s=s.replace(needle,needle+'<label class="portrait-background-setting"><input type="checkbox" id="portraitFocus" checked> Character focus (soften scenery)</label>')
css='''<style id="portrait-focus-polish">
.portrait-focus{display:none;pointer-events:none;position:absolute;inset:0;z-index:-1;border-radius:inherit}
html[data-portrait-backgrounds="on"][data-portrait-focus="on"] :is(#collection,.collection-preview-scope) .creature :is(.premium-art,.portrait) .art-window{isolation:isolate}
html[data-portrait-backgrounds="on"][data-portrait-focus="on"] :is(#collection,.collection-preview-scope) .creature :is(.premium-art,.portrait) .portrait-focus{display:block;background:linear-gradient(180deg,rgba(9,16,27,.12),rgba(9,16,27,.24)),radial-gradient(ellipse at 50% 43%,rgba(222,232,244,.12),transparent 64%);backdrop-filter:blur(1.1px) saturate(.78)}
html[data-portrait-backgrounds="on"][data-portrait-focus="on"] :is(#collection,.collection-preview-scope) .creature :is(.premium-art,.portrait){--portrait-subject-filter:brightness(1.07) contrast(1.06) saturate(1.045) drop-shadow(0 3px 4px #060b16a0) drop-shadow(0 0 1.4px #e9e2d76b)}
#settings #portraitFocus{width:20px;height:20px;accent-color:var(--green)}
</style>'''
js='''<script id="portrait-focus-setting">(()=>{const control=document.getElementById('portraitFocus'),key='aniimo-dev-v710rc426::aniimo-companion-dev-v155-data::portrait-focus';let enabled=true;try{enabled=localStorage.getItem(key)!=='off';document.documentElement.dataset.portraitBackgrounds=localStorage.getItem('aniimo-dev-v710rc426::aniimo-companion-dev-v155-data::portrait-backgrounds')==='off'?'off':'on'}catch{document.documentElement.dataset.portraitBackgrounds='on'}const apply=()=>{document.documentElement.dataset.portraitFocus=enabled?'on':'off';control.checked=enabled};apply();control.addEventListener('change',()=>{enabled=control.checked;apply();try{localStorage.setItem(key,enabled?'on':'off')}catch{}});const season=globalThis.ANIIMO_SEASONS.seasons.find(x=>x.id==='season-2');const grid=document.querySelector('#season2Preview .season2-grid');if(grid&&season){grid.replaceChildren(...season.entries.map(entry=>{const card=document.createElement('article'),name=document.createElement('strong'),label=document.createElement('small');name.textContent=entry.name;label.textContent=entry.label;card.append(name,label);return card}));}})();</script>'''
s=s.replace('</head>',css+'</head>',1)
s=s.replace('<script>\nconst STAR_REF_KEY',js+'<script>\nconst STAR_REF_KEY',1)
s=s.replace('RC54.113','RC54.114').replace('External artwork and Season 2 preview','Catalog data and portrait focus')
index.write_text(s)
totalbytes=sum(p.stat().st_size for p in root.rglob('*') if p.is_file() and '.git' not in p.parts)
print('HD derivatives',len(hd),total,'total bytes',totalbytes)
assert totalbytes<25_000_000
