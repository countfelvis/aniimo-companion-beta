/* Community atlas links are species/region filters, not proof of exact form coordinates. */
(()=>{
 const slug=s=>String(s||'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 const source='https://dailyaniimo.com/guides/whisperwake-isles';
 const exact={
  'Jabster-rainfall':{point:[971,-1839],condition:'Rain · waterfall'},
  'Dewlop-waterfall':{point:[919,-2230],condition:'Any time · northwestern waters'},
  'Dewple-waterfall':{point:[1065,-2299],condition:'Use Pound on the pond rock'},
  'Jeburst-tempest':{point:[1232,-2378],condition:'Storm · near the listed coordinates'},
  'Reefish-rainfall':{condition:'Rain · southern shores · one at a time'},
  'Coraliz-rainfall':{condition:'Rain · boulder south of the bubble lake'},
  'Glameep-tempest':{condition:'Storm · giant bubble on lake island · one per storm'},
  'Scrubbit-rainfall':{condition:'Rain · tree northwest of the Rosy Mirelands Bloom'},
  'Jeglid-tempest':{condition:'Storm · one at a time'}
 };
 // Action-based wild routes only. Do not turn a form's evolution checklist into a spawn rule.
 const routes={};
 const game='https://metabot.gg/en/aniimo/regions/progression';
 const guide='https://aniimoguide.com/aniidex/';
 const breeze='Breezy Plains',whisper='Whisperwake Isles';
 function route(ids,area,trigger,src=game,world=breeze,extra={}){
  for(const id of ids.split(' '))(routes[id]||=[]).push({area,trigger,src,world,...extra});
 }
 route('Ignitis-highland','Blitzwood / Zephyrus Landbridge','At night, Twine as Basic Ignitis and defeat six Highland Wisptis. The wild Ignitis appears nearby.','https://www.aniimoverse.com/aniilog/ignitis/highland-form');
 route('Ignitis-forest','The Mistwoods','At night, Twine as Basic Ignitis and defeat six Forest Wisptis.','https://www.aniimoverse.com/aniilog/ignitis/forest-form');
 route('Dreaple-basic','Nimbus Fields','Complete Sleeping Flock, then catch 30 Emberpup-family Aniimo. Check the Riverside Ruins; extra catches do not bank extra spawns.');
 route('Cornet-basic','The Argent Strait','Open all five giant shells on the farthest island.','https://www.youtube.com/watch?v=ryXMD2mkaEw');
 const sparki='https://aniimo.guide/en/aniimo/flamerion';
 route('Flamerion-basic','Nimbus Fields / Beast Fang Ridge / Blitzwood','At night, catch 15 Basic Sparki in a row in the area.',sparki);
 route('Flamerion-forest','The Mistwoods / Berylline Vale / Driftwise Meadow','At night, catch 15 Forest Sparki in a row in the area.',sparki);
 route('Flamerion-highland','Berylline Vale','At night, catch 15 Highland Sparki in a row in the area.',sparki);
 route('Glacy-basic','Nimbus Fields','Reach Student II.');
 route('Glacy-snowfield','Driftwise Meadow','Reach Student II.');
 route('Glacy-sea-of-flowers','Sea of Flowers','Reach Student II. At night, catch 15 Sea of Flowers Skippy in a row, then look near Heart Lake.','https://allthings.how/aniimo-every-sea-of-flowers-aniimo-location-and-spawn-condition/',breeze,{point:[-165,765]});
 route('Eklue-basic','Forest of Falling Stars','Complete Sanctum: Soaring Glide, then look near the Sanctum.','https://allthings.how/aniimo-all-15-forest-of-falling-stars-aniimo-locations/',breeze,{point:[-1537,1178]});
 route('Glynsera-nighttime','Rosetower Woods','At night, catch eight Bonesky in a row.','https://allthings.how/how-to-get-glynsera-nighttime-form-in-aniimo/');
 route('Glynsera-nighttime','Beast Fang Ridge','During Legend of Thousand-Fang Ridge, defeat Old Recas at the Frigid Waters cave. Leave, let daytime pass, and return the next night for the catchable form.','https://allthings.how/how-to-get-glynsera-nighttime-form-in-aniimo/');
 route('Gracewing-basic Gracewing-sea-of-flowers','Forest of Falling Stars','Remove the Lumenfly Valley barrier. Look below the Sanctum cliff; progress The Land Where Dreams Come True for repeat encounters.');
 route('Gracewing-nighttime','Forest of Falling Stars','During The Land Where Dreams Come True, look below the Sanctum cliff at night.');
 route('Gracewing-timberline','Blitzwood / Beast Fang Ridge','After removing the Lumenfly Valley barrier, burn the dead-leaf piles. Progress The Land of Dancing Illusions for repeat encounters.','https://allthings.how/aniimo-beast-fang-ridge-locations-all-coordinates-and-spawn-rules/');
 route('Melloblum-basic','Rosetower Woods','Learn the secret of Melloblum’s Dance of Blissful Bloom in the Maze of Thorns. Progress Flowers and Thorns for repeat encounters.');
 route('Pomawk-basic Pomawk-sea-of-flowers Pomawk-highland','Rosetower Woods','Complete Pomegg Party, then go to the top of Grizbo Cave at night.');
 route('Rookey-timberline','Russet Highlands','For a respawn, complete The Secret of the Golden Helmet.','https://metabot.gg/en/aniimo/creatures/rookey');
 route('Tubster-beach','Echoback Landing','Collect all Incredible Eggs in the area.','https://aniimogame.wiki/aniidex/tubster-beach/');
 route('Tubster-highland','Russet Highlands / Zephyrus Landbridge','Collect all Incredible Eggs in the area where you want the encounter.','https://www.youtube.com/watch?v=MTELeHDGZwM');
 route('Turbo-plateau','Driftwise Meadow','Reach Wayfarer I.','https://www.aniimopocket.com/regions/driftwise-meadow/');
 route('Blazen-timberline','Blitzwood','Reach Wayfarer I.','https://metabot.gg/en/aniimo/creatures/blazen');
 route('Bailite-basic','Zephyrus Landbridge','For the Furious Bailite encounter, interact with the Red Cap mushrooms by the Engrossed Cozite.','https://allthings.how/aniimo-all-aniimo-locations-in-zephyrus-landbridge-100/',breeze,{extraRoute:true});
 route('Glynsera-basic','Beast Fang Ridge','For the catchable Alpha encounter, burn the vines at the icy cave entrance with Fire.','https://allthings.how/aniimo-beast-fang-ridge-locations-all-coordinates-and-spawn-rules/',breeze,{extraRoute:true});
 route('Dewple-waterfall','Cloudreach Falls','Use Pound to break the pond rock, then enter the geyser to reach the encounter.','https://www.youtube.com/watch?v=hO1Pahsm-u8&t=142s',whisper);
 route('Stashix-coraldune Pouchwisp-coraldune Tempelody-coraldune','Sunset Shoals','Finish the Tempecho Journey and restore all three Vein Corals. Interact with a Vein Coral to start Area Rewind.','https://aniimoguide.com/news/aniimo-area-rewind-sunset-shoals',whisper);
 route('Stashix-nighttime','Sunset Shoals','Twine with Tempecho and use Rewind on the broken walkway to reach the northern ruins. Look there at night.','https://www.youtube.com/watch?v=IJ2W-r-n-wo&t=197s',whisper);
 route('Coraliz-grotto','Sunset Shoals','At night, wait for the southeast cave entrance to drain, then enter.','https://aniimoguide.com/news/aniimo-season-2-aniimo-locations',whisper,{keepOtherAreas:true});
 for(const [id,ref] of [['Gachapus-coastal','gachapus-coastal'],['Jartillary-basic','jartillary'],['Jargoyle-basic','jargoyle']])
  route(id,'Tidehaze Isle','Visit at low tide at night, after the fog has cleared. The exact fog-clearing step is not confirmed.',guide+ref,whisper);
 const amber='https://www.youtube.com/watch?v=LAKYs8g3Zf8';
 route('Geoclaw-basic','Nimbus Fields','For the catchable Alpha, infuse 120 Breezy Plains Lumin Amber at the Branch to unlock Earthwake Revelation, then enter the cave north of the Branch.',amber);
 route('Minespine-basic','Beast Fang Ridge','For the catchable Alpha, unlock Earthwake Revelation with 120 Breezy Plains Lumin Amber. Clear the rocks and Burrow into the Forgotten Mine crystal cave.',amber);
 route('Luminelle-basic','Tideblossom Coast','For the catchable Alpha, unlock day and night, track Clue: A Lighthouse?, then approach the golden shooting star landing on the beach at night.','https://allthings.how/aniimo-how-to-trigger-the-golden-shooting-star-at-tideblossom-coast/');
 route('Stashix-basic','Sunset Shoals','For the catchable Alpha route, go to the giant fossil skull, defeat Alpha Stashix, then use an Aniipod during the catch window.','https://www.youtube.com/watch?v=IJ2W-r-n-wo&t=100s',whisper,{extraRoute:true});
 for(const [id,area,note,src] of [
  ['Squashel','Sunset Shoals','Look on the grassy clifftop above Windrest Harbor.','https://www.youtube.com/watch?v=IJ2W-r-n-wo&t=528s'],
  ['Eklue','Tidehaze Isle','A more precise spot is not verified.','https://x.com/Aniimo_EN/status/2129576632654475478'],
  ['Wavwal','Icewind Coast','Check the ruined altar by the frozen shore.',guide+'wavwal-prismana'],
  ['Streap','Frostbound Reaches','Check the cave beneath the hot springs.',guide+'streap-prismana']
 ])route(id,area,'Nurture the local Bloom until Prismana Flow starts. '+note,src,whisper,{flow:true});
 // Replace broad guesses with the exact trigger route, but retain evolution and verified alternate habitats.
 const ref=globalThis.ANIIMO_CATALOG.acquisitionReference;
 const normal=s=>String(s||'').trim().toLowerCase();
 for(const [id,list] of Object.entries(routes)){
  const raw=ref[id]||[];
  if(list[0].flow){
   ref[id]=raw.map(r=>r.kind==='permanent-bloom'&&normal(r.location)===normal(list[0].area)?{...r,detail:list[0].trigger}:r);
   continue;
  }
  const retain=raw.filter(r=>r.kind!=='habitat'||list.some(t=>t.extraRoute)||list.some(t=>t.keepOtherAreas&&!list.some(x=>normal(x.area)===normal(r.location))));
  const direct=list.map(t=>({kind:'habitat',location:t.area,event:t.world,detail:t.trigger,source:t.src,verification:'community'}));
  if(id==='Eklue-basic')direct.push({kind:'habitat',location:'Cloudreach Falls',event:whisper,detail:'Wild sightings are reported here separately from the Forest of Falling Stars Sanctum encounter.',source:'https://games.gg/aniimo/guides/all-cloudreach-falls-aniimo-locations-and-spawn-guide/',verification:'community'});
  ref[id]=[...direct,...retain];
 }
 window.aniimoWildTriggers=id=>routes[id]||[];
 window.aniimoWildSpawnMarkup=(c,rows)=>{
  const habitats=rows.filter(r=>!r.personal&&(r.kind==='habitat'||(r.kind==='permanent-bloom'&&r.source&&/\(\s*-?\d+\s*,\s*-?\d+\s*\)/.test(r.detail))));if(!habitats.length&&!routes[c.name]?.length)return '';
  const form=formFor(c.name),species=form?.species||c.name,record=exact[c.name],triggers=routes[c.name]||[];
  // Only use a coordinate pair actually written in a sourced, non-personal habitat record.
  const coordinateRow=habitats.find(r=>r.source&&r.verification!=='unverified'&&/\(\s*-?\d{1,5}\s*,\s*-?\d{1,5}\s*\)/.test(r.detail));
  const pair=record?.point||triggers.find(t=>t.point)?.point||coordinateRow?.detail.match(/\(\s*(-?\d{1,5})\s*,\s*(-?\d{1,5})\s*\)/)?.slice(1).map(Number);
  const conditionText=habitats.filter(r=>r.source&&r.verification!=='unverified').map(r=>r.detail).join(' ');
  const conditions=[];
  if(/rain/i.test(conditionText)&&!/rainfall form/i.test(conditionText))conditions.push('Rain');
  if(/thunderstorm/i.test(conditionText))conditions.push('Thunderstorm');
  else if(/(?:during a storm|storm;|storm ·)/i.test(conditionText))conditions.push('Storm');
  if(/\bsnow\b|snowy/i.test(conditionText))conditions.push('Snow');
  if(/nighttime|at night/i.test(conditionText))conditions.push('Night');
  if(/one (?:at a time|per storm|spawn per Flow)|no respawn|single encounter/i.test(conditionText))conditions.push('Limited encounter');
  if(/Prismana Flow/i.test(conditionText))conditions.push('Prismana Flow');
  if(/consecutive .*?(?:catches|Skippy)|catch 15/i.test(conditionText))conditions.push('Capture streak');
  if(/use Pound/i.test(conditionText))conditions.push('Pound required');
  const chips=conditions.length?'<div class="codex-encounter-chips" aria-label="Recorded encounter conditions">'+conditions.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>':'';
  const coordMarkup=pair?'<div class="codex-coordinates"><small>Community-reported game coordinates · not a guaranteed spawn</small><strong>'+pair.join(', ')+'</strong><button type="button" class="btn" data-copy-spawn="'+esc(pair.join(', '))+'">Copy coordinates</button></div>':'';
  const links=habitats.map(r=>{
   const region=r.event||catalogFor(c)[1],isles=/whisperwake/i.test(region||'');
   const base='https://www.aniimoverse.com/map'+(isles?'/whisperwake-isles':'');
   const params=new URLSearchParams({aniimo:slug(species),markers:'none'});
   if(r.location&&!/unknown|unverified|multiple|varies|not recorded/i.test(r.location)&&!/[;,/]/.test(r.location))params.set('region',slug(r.location));
   return '<a class="btn codex-map-link" target="_blank" rel="noopener noreferrer" href="'+esc(base+'?'+params)+'">Open interactive map · '+esc(r.location||region||species)+' ↗</a>';
  }).join('');
  const requirements=triggers.length?'<div class="codex-spawn-trigger"><strong>Spawn trigger</strong>'+triggers.map(t=>'<p><b>'+esc(t.area)+'</b> · '+esc(t.trigger)+' <a target="_blank" rel="noopener noreferrer" href="'+esc(t.src)+'">Source ↗</a></p>').join('')+'</div>':'';
  return '<section class="codex-wild" aria-label="Wild spawn map"><div class="codex-wild-heading"><span>⌖</span><strong>Wild spawn map</strong></div>'+requirements+(record&&!triggers.length?'<p class="codex-condition">'+esc(record.condition)+'</p>':'')+chips+coordMarkup+links+(habitats.length?'<p class="hint">Map links filter by species and habitat, not verified spawn pins. Select the exact form in the source; in-game Aniilog → Habitats can track a form after you catch it.</p>':'')+(record?'<a href="'+source+'" target="_blank" rel="noopener noreferrer">Spawn condition source ↗</a>':'')+'</section>';
 };
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy-spawn]');if(!b)return;const value=b.dataset.copySpawn;try{await navigator.clipboard.writeText(value);b.textContent='Copied ✓'}catch{b.textContent=value+' · copy manually'}});
})();
