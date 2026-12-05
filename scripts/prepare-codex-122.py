from pathlib import Path
p=Path('index.html');s=p.read_text();assert 'RC54.121' in s
s=s.replace('RC54.121','RC54.122').replace('Codex scanning and encounter details','Expanded sourced wild encounters')
p.write_text(s)
p=Path('sw.js');p.write_text(p.read_text().replace('aniimo-codex-121','aniimo-codex-122'))
p=Path('data/acquisition.js');s=p.read_text()
s+='''
// Additional community-reported encounter waypoints. Form IDs and existing acquisition records are preserved.
(()=>{
 const ref=globalThis.ANIIMO_CATALOG.acquisitionReference;
 const ridge='https://allthings.how/aniimo-beast-fang-ridge-locations-all-coordinates-and-spawn-rules/';
 const flowers='https://allthings.how/aniimo-every-sea-of-flowers-aniimo-location-and-spawn-condition/';
 const rows=[
  ['Scorchhowl-thunderstorm','Beast Fang Ridge','Thunderstorm; northern forest rock circle (-1321, 1318). Single encounter per storm.',ridge],
  ['Flamerion-basic','Beast Fang Ridge','Night only, near burning flowers (-1318, 1143). A streak of 15 consecutive Sparki catches is the documented trigger; the guide also reports occasional appearances without a full streak.',ridge],
  ['Thornblade-basic','Sea of Flowers','Meadow at (-292, 745); no specific time restriction reported.',flowers],
  ['Hexxin-mountain','Sea of Flowers','Northern field at (-193, 914); no specific time restriction reported.',flowers],
  ['Fragrancier-basic','Sea of Flowers','Eastern flower field (-123, 730); no specific time restriction reported.',flowers],
  ['Glacy-sea-of-flowers','Sea of Flowers','At night, catch 15 consecutive Sea of Flowers Skippy; after the special spawn notification, go to (-165, 765).',flowers],
 ];
 for(const [name,region,detail,source] of rows){
  const newRow={kind:'habitat',location:region,event:'Breezy Plains',detail,source,verification:'community'};
  const existing=ref[name]||[];
  if(existing.some(r=>r.source===source&&r.detail===detail))continue;
  // Prefer a sourced waypoint over a generic row for that exact same region, but retain other methods and habitats.
  ref[name]=[newRow,...existing.filter(r=>!(r.kind==='habitat'&&r.location===region&&r.verification!=='official'&&!/\\(-?\\d+,/.test(r.detail)))];
 }
 // The exact Thornblade Prismana encounter is conditional: do not relabel it as a normal permanent wild spawn.
 const bloom=ref.Thornblade?.find(r=>r.kind==='permanent-bloom');
 if(bloom){bloom.detail='Nurture the regional Bloom and trigger Prismana Flow. Reported encounter near the Collapsed Ruins (-564, 891); one spawn per Flow, no respawn. ';bloom.source=flowers;bloom.verification='community'}
})();
'''
p.write_text(s)
