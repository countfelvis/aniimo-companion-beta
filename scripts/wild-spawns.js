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
 // Exact-form locator entries: provider type and first documented marker center.
 // The iframe shows the matching marker type, not a guarantee of a live spawn.
 const pins={
  'Tempelody-coraldune':[['Sunset Shoals','aniimo_tempelody_coraldune_form','-2036.15,2625.38',4,'aniimo_tempelody']],
  'Sugarslime-springwater':[['Frostbound Reaches','aniimo_sugarslime_springwater_form','-3662.12,1815.12',3,'aniimo_sugarslime']],
  'Wavwal-basic':[['Icewind Coast','aniimo_wavwal','-3267.95,2308.25',17,'aniimo_wavwal']],
  'Wavwal-tempest':[['Icewind Coast','aniimo_wavwal_tempest_form','-3077.89,2100.79',1,'aniimo_wavwal']],
  'Stashix-basic':[['Tidehaze Isle','aniimo_stashix','-2392.44,3324.4',1,'aniimo_stashix'],['Sunset Shoals','aniimo_stashix','-1839.25,2675.53',1,'aniimo_stashix']],
  'Stashix-nighttime':[['Sunset Shoals','aniimo_stashix_nighttime_form','-1912.07,2690.07',1,'aniimo_stashix']],
  'Stashix-coraldune':[['Sunset Shoals','aniimo_stashix_coraldune_form','-2082.47,2615.65',8,'aniimo_stashix']],
  'Gachapus-basic':[['Crescent Bay','aniimo_gachapus','-1381.9,2204.82',2,'aniimo_gachapus']],
  'Dewple-waterfall':[['Cloudreach Falls','aniimo_dewple_waterfall_form','-2311.74,1069.59',1,'aniimo_dewple']]
 };
 // Matched to TH.GL's public type labels and Aniimo catalog (see release/build-atlas-wild-types.py).
 const formLayers={"Bailite-basic":"aniimo_bailite","Blazen-basic":"aniimo_blazen","Bouldus-basic":"aniimo_bouldus","Buffby-basic":"aniimo_buffby","Buffby-springwater":"aniimo_buffby_springwater_form","Coraliz-basic":"aniimo_coraliz","Coraliz-grotto":"aniimo_coraliz_grotto_form","Coraliz-rainfall":"aniimo_coraliz_rainstorm_form","Cornet-basic":"aniimo_cornet","Cornet-beach":"aniimo_cornet_beach_form","Cornet-highland":"aniimo_cornet_highland_form","Crocobask-basic":"aniimo_crocobask","Dewple-basic":"aniimo_dewple","Dewple-coastal":"aniimo_dewple_coastal_form","Dewple-snowfield":"aniimo_dewple_snowfield_form","Dewple-waterfall":"aniimo_dewple_waterfall_form","Dreaple-basic":"aniimo_dreaple","Eklue-basic":"aniimo_eklue","Eklue-snowfield":"aniimo_eklue_snowfield_form","Ekrim-basic":"aniimo_ekrim","Erlath-basic":"aniimo_erlath","Fenmane-basic":"aniimo_fenmane","Flamerion-basic":"aniimo_flamerion","Flamerion-forest":"aniimo_flamerion_forest_form","Flamerion-highland":"aniimo_flamerion_highland_form","Fragrancier-basic":"aniimo_fragrancier","Gachapus-basic":"aniimo_gachapus","Gachapus-coastal":"aniimo_gachapus_coastal_form","Geoclaw-basic":"aniimo_geoclaw","Glacy-basic":"aniimo_glacy","Glacy-sea-of-flowers":"aniimo_glacy_sea_of_flowers_form","Glacy-snowfield":"aniimo_glacy_snowfield_form","Glameep-basic":"aniimo_glameep","Glameep-tempest":"aniimo_glameep_tempest_form","Glynsera-basic":"aniimo_glynsera","Glynsera-nighttime":"aniimo_glynsera_nighttime_form","Gracewing-basic":"aniimo_gracewing","Gracewing-nighttime":"aniimo_gracewing_nighttime_form","Gracewing-sea-of-flowers":"aniimo_gracewing_sea_of_flowers_form","Gracewing-timberline":"aniimo_gracewing_mountain_woods_form","Grizbo-basic":"aniimo_grizbo","Helgon-basic":"aniimo_helgon","Helgon-mountain":"aniimo_helgon_mountain_form","Hexxin-basic":"aniimo_hexxin","Hexxin-mountain":"aniimo_hexxin_mountain_form","Ignitis-basic":"aniimo_ignitis","Ignitis-forest":"aniimo_ignitis_forest_form","Ignitis-highland":"aniimo_ignitis_highland_form","Iris-basic":"aniimo_iris","Iris-forest":"aniimo_iris_forest_form","Iris-grassland":"aniimo_iris_grassland_form","Iris-highland":"aniimo_iris_highland_form","Iris-plateau":"aniimo_iris_plateau_form","Iris-timberline":"aniimo_iris_mountain_woods_form","Irisal-basic":"aniimo_irisal","Irisal-forest":"aniimo_irisal_forest_form","Irisal-grassland":"aniimo_irisal_grassland_form","Irisal-highland":"aniimo_irisal_highland_form","Irisal-plateau":"aniimo_irisal_plateau_form","Irisal-timberline":"aniimo_irisal_mountain_woods_form","Jabster-basic":"aniimo_jabster","Jabster-rainfall":"aniimo_jabster_rainstorm_form","Jabster-reefspire":"aniimo_jabster_reefspire_form","Jargoyle-basic":"aniimo_jargoyle","Jargoyle-snowfield":"aniimo_jargoyle_snowfield_form","Jeburst-basic":"aniimo_jeburst","Jeburst-tempest":"aniimo_jeburst_tempest_form","Leafy-basic":"aniimo_leafy","Luminelle-basic":"aniimo_luminelle","Luminelle-rainfall":"aniimo_luminelle_rainstorm_form","Magmarex-basic":"aniimo_magmarex","Malevsera-basic":"aniimo_malevsera","Malevsera-seacliff":"aniimo_malevsera_seacliff_form","Melloblum-basic":"aniimo_melloblum","Mesmerowl-basic":"aniimo_mesmerowl","Minespine-basic":"aniimo_minespine","Panpanta-basic":"aniimo_panpanta","Pawney-basic":"aniimo_pawney","Pawney-timberline":"aniimo_pawney_mountain_woods_form","Piopiota-basic":"aniimo_piopiota","Piopiota-nighttime":"aniimo_piopiota_nighttime_form","Pomawk-basic":"aniimo_pomawk","Pomawk-snowfield":"aniimo_pomawk_snowfield_form","Pouchwisp-basic":"aniimo_pouchwisp","Pouchwisp-coraldune":"aniimo_pouchwisp_coraldune_form","Pouchwisp-snowfield":"aniimo_pouchwisp_snowfield_form","Rookey-basic":"aniimo_rookey","Rookey-snowfield":"aniimo_rookey_snowfield_form","Rookey-timberline":"aniimo_rookey_mountain_woods_form","Royalby-basic":"aniimo_royalby","Scorchhowl-basic":"aniimo_scorchhowl","Scorchhowl-thunderstorm":"aniimo_scorchhowl_thunderstorm_form","Scrubbit-basic":"aniimo_scrubbit","Scrubbit-rainfall":"aniimo_scrubbit_rainstorm_form","Sherro-basic":"aniimo_sherro","Sherro-thunderstorm":"aniimo_sherro_thunderstorm_form","Shrubclaw-basic":"aniimo_shrubclaw","Shrubclaw-bay":"aniimo_shrubclaw_bay_form","Shrubclaw-beach":"aniimo_shrubclaw_beach_form","Shrubclaw-mudflat":"aniimo_shrubclaw_mudflat_form","Squashel-basic":"aniimo_squashel","Squashel-coastal":"aniimo_squashel_coastal_form","Stashix-basic":"aniimo_stashix","Stashix-coraldune":"aniimo_stashix_coraldune_form","Stashix-nighttime":"aniimo_stashix_nighttime_form","Stellarys-basic":"aniimo_stellarys","Stellarys-rainfall":"aniimo_stellarys_rainstorm_form","Streap-basic":"aniimo_streap","Stromp-basic":"aniimo_stromp","Sugarslime-basic":"aniimo_sugarslime","Sugarslime-mountain":"aniimo_sugarslime_mountain_form","Sugarslime-springwater":"aniimo_sugarslime_springwater_form","Sugartini-basic":"aniimo_sugartini","Tempelody-coraldune":"aniimo_tempelody_coraldune_form","Thornblade-basic":"aniimo_thornblade","Thornblade-thunderstorm":"aniimo_thornblade_thunderstorm_form","Thornblade-towerwood":"aniimo_thornblade_towerwood_form","Tromber-basic":"aniimo_tromber","Tromber-beach":"aniimo_tromber_beach_form","Tromber-highland":"aniimo_tromber_highland_form","Tubster-basic":"aniimo_tubster","Tubster-beach":"aniimo_tubster_beach_form","Tubster-highland":"aniimo_tubster_highland_form","Tuckin-basic":"aniimo_tuckin","Tuckin-mountain":"aniimo_tuckin_mountain_form","Turbo-basic":"aniimo_turbo","Turbo-plateau":"aniimo_turbo_plateau_form","Turbo-rainfall":"aniimo_turbo_rainstorm_form","Waleetle-basic":"aniimo_waleetle","Waleetle-snowfield":"aniimo_waleetle_snowfield_form","Wavwal-basic":"aniimo_wavwal","Wavwal-tempest":"aniimo_wavwal_tempest_form","Whirlbite-basic":"aniimo_whirlbite"};
 const clean=v=>String(v||'').trim().toLowerCase().replace(/^the /,'');
 window.aniimoWildPin=(id,area)=>{
  const p=pins[id]?.find(x=>clean(x[0])===clean(area));if(!p)return null;
  return {type:p[1],center:p[2],count:p[3],source:'https://aniimo.th.gl/db/aniimo/'+p[4]};
 };
 window.aniimoEncounterWorld=(c,row)=>{
  const location=clean(row.location),region=clean(catalogFor(c)[1]),event=clean(row.event);
  const isles=globalThis.ANIIMO_SEASONS?.seasons?.find(x=>x.id==='season-2')?.regions||[];
  if(isles.some(r=>[r.name,...(r.aliases||[])].some(n=>clean(n)===location)))return 'isles';
  if(/whisperwake|crescent bay|rosy mirelands|wildwater gorge|cloudreach falls/.test(location+' '+event+' '+region))return 'isles';
  if(/breezy plains/.test(location+' '+event+' '+region))return 'plains';
  for(const world of ['isles','plains'])if(window.bloomAtlasEntries?.[world]?.some(p=>clean(p.region)===location||clean(p.name)===location))return world;
  return 'other';
 };
 window.aniimoAtlasRoute=(c,row)=>{
  const kind=row.kind==='habitat'?'wild':['permanent-bloom','event-bloom'].includes(row.kind)?'hunt':null;
  if(!kind||row.personal||!row.location)return null;
  const world=window.aniimoEncounterWorld(c,row);if(world==='other')return null;
  const trigger=routes[c.name]?.find(t=>clean(t.area)===clean(row.location)&&t.trigger===row.detail);
  const coords=row.source&&row.verification!=='unverified'?(trigger?.point||row.detail.match(/\(\s*(-?\d{1,5})\s*,\s*(-?\d{1,5})\s*\)/)?.slice(1).map(Number)):null;
  const condition=row.detail||exact[c.name]?.condition||'Spawn conditions aren’t documented.';
  return {title:displayName(c),creature:c.name,region:row.location,kind,method:row.kind,status:row.kind==='event-bloom'?acquisitionLiveStatus(row):null,world,detail:condition,trigger:!!trigger,coordinates:coords||null,source:row.source,layerType:kind==='wild'?formLayers[c.name]||null:null,pin:kind==='wild'?window.aniimoWildPin(c.name,row.location):null};
 };
 window.aniimoWildRoutes=world=>data.creatures.flatMap(c=>{
  const rows=acquisitionFor(c.name).map(r=>window.aniimoAtlasRoute(c,r)).filter(r=>r?.kind==='wild'&&r.world===world);
  // A provider record can add a named region when our catalog only has a broad habitat.
  for(const [area] of pins[c.name]||[]){
   if(rows.some(r=>clean(r.region)===clean(area)))continue;
   const pin=window.aniimoWildPin(c.name,area);
   const r=window.aniimoAtlasRoute(c,{kind:'habitat',location:area,detail:'Spawn conditions aren’t documented.',source:pin.source,verification:'community'});
   if(r?.world===world)rows.push(r);
  }
  return rows;
 });
 window.aniimoEncounterSteps=(detail,kind)=>{
  if(detail==='Twine with Tempecho and use Rewind on the broken walkway to reach the northern ruins. Look there at night.')return ['Go at night','Twine with Tempecho','Rewind the broken walkway to reach the northern ruins'];
  if(detail==='Finish the Tempecho Journey and restore all three Vein Corals. Interact with a Vein Coral to start Area Rewind.')return ['Finish the Tempecho Journey','Restore all three Vein Corals','Interact with a Vein Coral to start Area Rewind'];
  if(kind==='permanent-bloom'&&detail==='Nurture the regional Bloom and trigger Prismana Flow; track the revealed Prismana spawn on the map.')return ['Nurture the regional Bloom','Trigger Prismana Flow','Track the revealed Prismana spawn on the map'];
  return [];
 };
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy-spawn]');if(!b)return;const value=b.dataset.copySpawn;try{await navigator.clipboard.writeText(value);b.textContent='Copied ✓'}catch{b.textContent=value+' · copy manually'}});
})();
