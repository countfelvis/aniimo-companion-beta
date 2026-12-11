/* Terrain previews reuse existing Alpha maps; community coordinates are approximate on this artwork. */
(()=>{
 const plainsSource='https://aniimomap.org/locations/',islesSource='https://aniimowiki.dev/map/whisperwake/';
 const entranceSource='https://allthings.how/aniimo-how-to-unlock-the-lumenfly-valley-bloom-teleport-in-sea-of-flowers/';
 const plains=[
 ['Brightbough Plateau',-1652.24,590.64,'The Argent Strait'],['Argent Strait',-1260.93,664.69,'The Argent Strait'],['Beachside Sandbars',-1225.96,1870.27,'Echoback Landing'],['Beast Fang Ridge',-1285.95,1224.32,'Beast Fang Ridge'],['Berylline Causeway',-788.41,1398.36,'Berylline Vale'],['Blitzwood',-806.9,641.98,'Blitzwood'],['Bloomville',-623.17,853.05,'Sea of Flowers'],['Crystal Cave',-1177.13,819.53,'Nimbus Fields'],['Driftwise Meadow',-588.63,1187.67,'Driftwise Meadow'],['Echoback Landing',-1553.89,1586.45,'Echoback Landing'],['Forest of Falling Stars',-1598.05,1044.42,'Forest of Falling Stars'],['Forgotten Mine',-1250.6,1217.77,'Beast Fang Ridge','Underground; access through the mine.'],['Freshsprout Hill',-1523.93,805.43,'Nimbus Fields'],['Hot Spring Reef',693.02,1473.79,'Zephyrus Landbridge'],['Mistwoods',-953.44,1174.71,'The Mistwoods'],['Mudstone Pass',-1087.56,1713.61,'Berylline Vale'],['Nimbus Fields',-1168.82,809.54,'Nimbus Fields'],['Rainbow Woods',-681.99,1607.14,'Russet Highlands'],['Rosetower Woods',56.49,807.13,'Rosetower Woods'],['Sandcastle Hill',141.75,1792.22,'Zephyrus Landbridge'],['Sea of Flowers',-154.47,729.24,'Sea of Flowers'],['Sub-Idyllian Ruins',-1114.4,744.78,'Nimbus Fields'],['Tideblossom Coast',-160.88,313.13,'Tideblossom Coast'],['Twister Peaks',-161.56,1791.08,'Russet Highlands'],['Whiterose Tower',392.46,898.72,'Rosetower Woods'],['Zephyrus Landbridge',408.07,1429.76,'Zephyrus Landbridge'],['Lumenfly Valley',-366,936,'Sea of Flowers','Entrance only. Progress the story, light the incense and Twine with Flutternym to reach the elevated Bloom.',true]
 ].map(([name,x,z,region,note,entrance])=>({name,x,z,region,note,entrance,source:entrance?entranceSource:plainsSource,world:'plains'}));
 const isles=[['Glimmer Coast',68.81,35.57,'Crescent Bay'],['White Sandbank',64.52,18.53,'Crescent Bay'],['Rosy Mirelands',34.69,43.55,'Rosy Mirelands'],['Cloudreach Falls',19.66,69.94,'Cloudreach Falls'],['Coral Terrace',71.68,60.18,'Whisperwake Isles'],['Wildwater Gorge',15.32,56.73,'Wildwater Gorge'],['Mirrorsea Village',69.90,19.20,'Crescent Bay'],['Woodbay Shoals',42,46.73,'Rosy Mirelands'],['Hanging Falls Cliffsteps',25.24,74.85,'Cloudreach Falls']].map(([name,x,z,region])=>({name,x,z,region,source:islesSource,world:'isles'}));
 const normalize=s=>String(s||'').trim().toLowerCase().replace(/^the /,'');
 // Brightbough Plateau is not a separate Bloom in the current Argent Strait region.
 // One Bloom per region. Prefer the region-named reference; ambiguous historical
 // landmarks remain unshown rather than presenting multiple unverified Bloom pins.
 function uniqueBlooms(points){
  const groups=new Map(),entrances=[];
  for(const p of points){if(p.entrance){entrances.push(p);continue}const k=normalize(p.region);const group=groups.get(k)||[];group.push(p);groups.set(k,group)}
  return [...groups.values()].flatMap(group=>{
   const canonical=group.filter(p=>normalize(p.name)===normalize(p.region));
   if(canonical.length===1)return canonical;
   if(group.length===1)return group;
   // No verified canonical coordinate: retain searchable regional reference without a pin.
   const {region,source,world}=group[0];
   return [{name:region,region,source,world,approximateRegion:true,note:'Exact Bloom position unverified. Consult the interactive reference map.'}];
  }).concat(entrances);
 }
 const entries={plains:uniqueBlooms(plains),isles:uniqueBlooms(isles)};
 function regionTargets(p,wishlistOnly=false){
  const rows=[];
  for(const c of data.creatures){if(c.caught||!formFor(c.name)?.prismana||(wishlistOnly&&!plannerWish.has(c.name)))continue;
   const sources=acquisitionFor(c.name).filter(r=>!r.personal&&['permanent-bloom','event-bloom'].includes(r.kind)&&normalize(r.location)===normalize(p.region)&&(/whisperwake/i.test(r.event||catalogFor(c)[1]||'')===(p.world==='isles')));
   if(sources.length)rows.push({c,source:sources[0]});
  }return rows.sort((a,b)=>Number(plannerWish.has(b.c.name))-Number(plannerWish.has(a.c.name))||displayName(a.c).localeCompare(displayName(b.c)));
 }
 window.bloomRegionTargets=regionTargets;
 const atlasUrl=world=>world==='isles'?'https://aniimoguide.com/interactive-map/whisperwake':'https://aniimoguide.com/interactive-map';
 // TH.GL documents this iframe route. Its current map and markers remain on the provider.
 const liveFull='https://aniimo.th.gl/maps/Idyll',liveEmbed='https://aniimo.th.gl/embed/maps/Idyll';
 // Centers and zooms come from the provider's public map-share controls.
 const liveAreas={
  plains:{
   'Beast Fang Ridge':['1340.14,-1272.43','3.75','region_21100'],
   'The Argent Strait':['388.23,-1509.42','3.18','region_20400'],
   'Sea of Flowers':['821.55,-369.74','3.32','region_20600'],
   'Nimbus Fields':['856.12,-1200.4','4.18','region_20200']
  },
  isles:{
   'Sunset Shoals':['-1996.66,2754.9','3.74','region_22100'],
   'Tidehaze Isle':['-2563,3083.5','3.8','region_22200'],
   'Icewind Coast':['-3190.72,2323.28','3.56','region_22301'],
   'Frostbound Reaches':['-3486.72,1908.84','2.98','region_22300']
  }
 };
 const atlasLayers={travel:['Travel waypoints','bloom,bonfire'],wild:['Wild Aniimo','bloom,bonfire'],flow:['Prismana Flows','prismana_flow'],all:['All markers','']};
 const worldNames={plains:'Breezy Plains',isles:'Whisperwake Isles'};
 function liveAddress(world,area,layer,full=false,pin=null){
  const url=new URL(full?liveFull:liveEmbed),center=pin?.center?[pin.center,pin.zoom||'4.4']:liveAreas[world][area]||[Object.values(liveAreas[world])[0][0],'2'];
  if(center){url.searchParams.set('center',center[0]);url.searchParams.set('zoom',center[1]);}
  if(full&&center?.[2])url.searchParams.set('region',center[2]);
  if(pin?.type||atlasLayers[layer]?.[1])url.searchParams.set('types',pin?.type||atlasLayers[layer][1]);
  return url.href;
 }
 function liveRegionFor(world,name){
  const query=normalize(name).replace(/^the /,'');
  const labels=Object.keys(liveAreas[world]);
  return labels.find(r=>normalize(r)===query)||(!query?labels[0]:'')||'';
 }

 window.aniimoAtlasHasArea=(world,name)=>!!name&&!!liveAreas[world]&&!!liveRegionFor(world,name);
 const pointLinks=Object.fromEntries(plains.slice(0,26).map((p,i)=>[p.name,["https://aniimomap.org/locations/idyll-bloom-brightbough-plateau-f742911ffa6c/", "https://aniimomap.org/locations/idyll-bloom-argent-strait-f96473454288/", "https://aniimomap.org/locations/idyll-bloom-beachside-sandbars-6d2f66705f5d/", "https://aniimomap.org/locations/idyll-bloom-beast-fang-ridge-01fe46b4b551/", "https://aniimomap.org/locations/idyll-bloom-berylline-causeway-62fec6ca4178/", "https://aniimomap.org/locations/idyll-bloom-blitzwood-3e41f14bf651/", "https://aniimomap.org/locations/idyll-bloom-bloomville-891361978d0c/", "https://aniimomap.org/locations/idyll-bloom-crystal-cave-87d7c29ddc8a/", "https://aniimomap.org/locations/idyll-bloom-driftwise-meadow-de912ecd292b/", "https://aniimomap.org/locations/idyll-bloom-echoback-landing-73a15b5612b7/", "https://aniimomap.org/locations/idyll-bloom-forest-of-falling-stars-e48591d245d3/", "https://aniimomap.org/locations/idyll-bloom-forgotten-mine-fad379d680e7/", "https://aniimomap.org/locations/idyll-bloom-freshsprout-hill-84c3d32e2203/", "https://aniimomap.org/locations/idyll-bloom-hot-spring-reef-97f28dfb8cc4/", "https://aniimomap.org/locations/idyll-bloom-mistwoods-b62c2b7fecef/", "https://aniimomap.org/locations/idyll-bloom-mudstone-pass-84f58863744d/", "https://aniimomap.org/locations/idyll-bloom-nimbus-fields-caac632740cd/", "https://aniimomap.org/locations/idyll-bloom-rainbow-woods-d7813547552c/", "https://aniimomap.org/locations/idyll-bloom-rosetower-woods-d90baef3d83e/", "https://aniimomap.org/locations/idyll-bloom-sandcastle-hill-8f00632a880c/", "https://aniimomap.org/locations/idyll-bloom-sea-of-flowers-af31ff5bc5ce/", "https://aniimomap.org/locations/idyll-bloom-sub-idyllian-ruins-cba8dbc84f27/", "https://aniimomap.org/locations/idyll-bloom-tideblossom-coast-11c38b8fc2a9/", "https://aniimomap.org/locations/idyll-bloom-twister-peaks-c0e67e6e4c68/", "https://aniimomap.org/locations/idyll-bloom-whiterose-tower-864c762eae14/", "https://aniimomap.org/locations/idyll-bloom-zephyrus-landbridge-3a4895d4fb86/"][i]]));
 // A card already supplies the world, location and exact form. Only the full Atlas offers browsing controls.
 function openFocused(world,route,context){
  const d=document.createElement('dialog');d.id='bloomAtlasDialog';d.className='atlas-focused atlas-live-mode';
  d.setAttribute('aria-labelledby','bloomAtlasTitle');
  d.innerHTML='<header class="atlas-focus-nav"><button class="btn atlas-focus-back" type="button" autofocus></button><button class="btn atlas-focus-browse" type="button">Open full Atlas <span aria-hidden="true">›</span></button></header><section class="atlas-focus-identity"><div class="atlas-focus-portrait" hidden></div><div><small class="atlas-focus-type"></small><h2 id="bloomAtlasTitle"></h2><div class="atlas-focus-location"></div></div></section><section class="live-atlas-panel" aria-label="Selected encounter map"><div class="atlas-focus-route"><strong class="atlas-focus-precision"></strong><div class="atlas-focus-conditions"></div></div><div class="live-atlas-frame"></div><footer class="atlas-focus-notes"><button class="btn live-wild-coords" type="button" hidden>Copy game coordinates</button><details class="live-wild-sources"><summary>Sources</summary></details><a class="atlas-focus-provider" target="_blank" rel="noopener noreferrer">Map by TH.GL ↗</a></footer></section>';
  const q=s=>d.querySelector(s),back=q('.atlas-focus-back');
  const label=context.fromAcquisition?'Back to Acquisition':'Back to Collection';
  back.textContent='‹ '+(context.fromAcquisition?'Acquisition':'Collection');back.setAttribute('aria-label',label);back.onclick=()=>d.close();
  let browsing=false;
  d.addEventListener('close',()=>{d.remove();if(!browsing)context.onReturn?.()},{once:true});
  q('.atlas-focus-browse').onclick=()=>{
   browsing=true;d.close();d.remove();open(world,route.region,{...context,focused:false,reference:false});
  };
  const area=liveRegionFor(world,route.region),isWild=route.kind==='wild',huntPoint=route.huntPoint;
  const selection=route.pin||{type:isWild&&route.layerType||'__terrain_only__',...(route.areaCenter||huntPoint?{center:huntPoint?.center||route.areaCenter,zoom:huntPoint?'4.4':'3.35'}:{})};
  const layer=isWild?'wild':'flow',hasArea=!!(area||route.areaCenter);
  q('#bloomAtlasTitle').textContent=route.title;
  q('.atlas-focus-type').textContent=isWild?'WILD ENCOUNTER':'PRISMANA HUNT';
  q('.atlas-focus-location').textContent=route.region+(normalize(route.region)!==normalize(worldNames[world])?' · '+worldNames[world]:'');
  q('.atlas-focus-precision').textContent=isWild
   ?route.pin?route.pin.count+' mapped '+(route.pin.count===1?'spot':'spots')
     :route.layerType?(hasArea?'Exact-form layer · no confirmed pin in this area':'Exact-form layer · no verified area zoom')
     :hasArea?'Search area · no verified spawn pin':'Known habitat · no verified map pin or area zoom'
   :huntPoint?huntPoint.label+' · not a spawn pin':hasArea?'Hunt area · no verified Bloom pin':'Hunt overview · no verified area zoom';
  const c=data.creatures.find(x=>x.name===route.creature),src=c&&activePortraitFor(c);
  if(src){
   const holder=q('.atlas-focus-portrait'),img=document.createElement('img');
   img.src=artworkFrameCache.get(src)||src;img.alt='';img.decoding='async';
   img.onerror=()=>{holder.hidden=true};holder.append(img);holder.hidden=false;
  }
  const body=q('.atlas-focus-conditions');
  const steps=window.aniimoEncounterSteps?.(route.detail,route.method)||[];
  if(steps.length){
   const ol=document.createElement('ol');for(const step of steps){const li=document.createElement('li');li.textContent=step;ol.append(li)}body.append(ol);
  }else if(route.detail){
   const p=document.createElement('p');p.textContent=route.detail;body.append(p);
  }
  if(route.status&&['ended','upcoming','unknown','active'].includes(route.status)){
   const status=document.createElement('small');status.textContent={ended:'Event ended',upcoming:'Event not yet open',unknown:'Event availability unverified',active:'Event active'}[route.status];body.append(status);
  }
  const copy=q('.live-wild-coords');
  if(route.coordinates){copy.hidden=false;copy.dataset.copySpawn=route.coordinates.join(', ');copy.textContent='Copy game coordinates · '+copy.dataset.copySpawn;}
  const sources=q('.live-wild-sources');
  for(const [url,label] of [[route.source,'Encounter reference'],[route.pin?.source,'Map point reference']]){
   if(!/^https:\/\/[^\s"'<>]+$/.test(url||''))continue;
   const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label+' ↗';sources.append(a);
  }
  sources.hidden=!sources.querySelector('a');
  const iframe=document.createElement('iframe');
  iframe.title=route.title+' · '+route.region+' interactive map by TH.GL';iframe.referrerPolicy='no-referrer';
  const frame=q('.live-atlas-frame');
  frame.append(iframe);
  if(huntPoint){
   // The iframe has no single-marker filter. Keep this zoomable preview centered
   // on the verified Bloom; its overlay never pretends to track a panned map.
   frame.classList.add('atlas-bloom-preview');
   iframe.tabIndex=-1;iframe.setAttribute('inert','');
   const waypoint=document.createElement('div');waypoint.className='atlas-bloom-waypoint';
   waypoint.innerHTML='<span aria-hidden="true">✦</span><small></small>';
   waypoint.querySelector('small').textContent=huntPoint.label;frame.append(waypoint);
   const buttons=document.createElement('div');buttons.className='atlas-bloom-zoom';buttons.setAttribute('aria-label','Bloom preview zoom');
   const minus=document.createElement('button'),plus=document.createElement('button');minus.type=plus.type='button';minus.textContent='−';plus.textContent='+';
   minus.setAttribute('aria-label','Zoom Bloom preview out');plus.setAttribute('aria-label','Zoom Bloom preview in');
   buttons.append(minus,plus);frame.append(buttons);
   const levels=['2.4','3.4','4.4','5.4'];let level=2;
   const update=()=>{iframe.src=liveAddress(world,area,layer,false,{...selection,zoom:levels[level]});minus.disabled=level===0;plus.disabled=level===levels.length-1;};
   minus.onclick=()=>{if(level>0){level--;update();}};plus.onclick=()=>{if(level<levels.length-1){level++;update();}};
   update();
  }else iframe.src=liveAddress(world,area,layer,false,selection);
  q('.atlas-focus-provider').href=liveAddress(world,area,layer,true,isWild?selection:huntPoint?{center:huntPoint.center,type:huntPoint.type}:null);
  document.body.append(d);d.showModal();
 }
 function open(world='plains',region='',context={}){
  if(document.getElementById('bloomAtlasDialog'))return;
  if(world!=='isles')world='plains';
  if(context.focused&&context.route)return openFocused(world,context.route,context);
  const d=document.createElement('dialog');d.id='bloomAtlasDialog';d.setAttribute('aria-labelledby','bloomAtlasTitle');
  d.innerHTML='<header><div><small>PATHFINDER · WORLD MAP</small><h2 id="bloomAtlasTitle">World atlas</h2></div><button class="btn" type="button" aria-label="Close Bloom atlas" autofocus>×</button></header><div class="bloom-atlas-world" role="group" aria-label="Map region"><button class="btn" data-bloom-world="plains">Breezy Plains</button><button class="btn" data-bloom-world="isles">Whisperwake Isles</button></div><label>Search Bloom or region<input type="search" placeholder="e.g. Beast Fang Ridge"></label><div class="bloom-map-controls"><button class="btn" data-map-zoom="-1" aria-label="Zoom out">−</button><button class="btn" data-map-zoom="1" aria-label="Zoom in">+</button><button class="btn" data-map-fit aria-label="Fit map" title="Fit map">⊡</button><button class="btn" data-map-center aria-label="Center Bloom" title="Center Bloom">⌖</button></div><div class="bloom-atlas-plot" aria-label="Bloom terrain preview. Drag or pinch to zoom."><div class="bloom-map-scene"></div></div><p class="bloom-atlas-caption">✦ Bloom · ◇ Entrance. Approximate waypoints, not Aniimo spawn locations.</p><div class="bloom-atlas-detail" aria-live="polite"></div><div class="bloom-atlas-list" aria-label="Bloom locations"></div>';
  if(context.fromPathfinder||context.fromAcquisition){
   const label=context.fromAcquisition?'Acquisition':'Pathfinder';
   const back=d.querySelector('header button');back.textContent='‹ '+label;back.classList.add('atlas-back');back.setAttribute('aria-label','Back to '+label);
  }
  let leavingPathfinder=false;
  const searchLabel=d.querySelector('label'),controls=d.querySelector('.bloom-map-controls'),map=d.querySelector('.bloom-atlas-plot'),caption=d.querySelector('.bloom-atlas-caption'),panel=d.querySelector('.bloom-atlas-detail'),rows=d.querySelector('.bloom-atlas-list');
  const mapShell=document.createElement('section');mapShell.className='atlas-map-shell';map.before(mapShell);mapShell.append(map,controls,caption);
  const sidebar=document.createElement('section');sidebar.className='atlas-side';mapShell.after(sidebar);sidebar.append(panel);
  const directory=document.createElement('details');directory.className='atlas-directory';directory.open=false;directory.innerHTML='<summary>Bloom locations</summary>';directory.append(rows);sidebar.append(directory);mapShell.before(searchLabel);searchLabel.className='atlas-search';
  const layout=document.createElement('div');layout.className='atlas-layout';mapShell.before(layout);layout.append(mapShell,sidebar);
  const liveControls=document.createElement('div');liveControls.className='live-atlas-options';
  liveControls.innerHTML='<button type="button" class="btn live-atlas-toggle" aria-pressed="false">Bloom directory</button>';
  d.querySelector('.bloom-atlas-world').after(liveControls);
  const livePanel=document.createElement('section');livePanel.className='live-atlas-panel';livePanel.setAttribute('aria-label','Interactive terrain map');
  livePanel.innerHTML='<div class="live-atlas-routes"><label>Jump to area<select aria-label="Jump to map area"></select></label><label>Markers<select aria-label="Map marker layer"></select></label></div><details class="live-wild-browser" hidden><summary>Browse wild Aniimo</summary><label>Search wild encounters<input type="search" placeholder="Search both worlds"></label><small class="live-wild-count" role="status"></small><div class="live-wild-results"></div></details><div class="live-atlas-frame"></div><section class="live-atlas-hunt" aria-label="Selected encounter" hidden><strong></strong><p></p><small></small><button class="btn live-wild-coords" type="button" hidden></button><details class="live-wild-sources" hidden><summary>Sources</summary><a target="_blank" rel="noopener noreferrer">Encounter source ↗</a><a target="_blank" rel="noopener noreferrer">Map points source ↗</a></details></section><div class="live-atlas-credit"><a target="_blank" rel="noopener noreferrer">Map by TH.GL ↗</a></div>';
  searchLabel.before(livePanel);
  const livePicker=livePanel.querySelector('[aria-label="Jump to map area"]'),layerPicker=livePanel.querySelector('[aria-label="Map marker layer"]');
  const credit=livePanel.querySelector('.live-atlas-credit a'),liveToggle=liveControls.querySelector('button');
  const brief=livePanel.querySelector('.live-atlas-hunt'),browser=livePanel.querySelector('.live-wild-browser');
  const wildQuery=browser.querySelector('input'),wildCount=browser.querySelector('.live-wild-count'),wildResults=browser.querySelector('.live-wild-results');
  const find=document.createElement('button');find.type='button';find.className='btn live-atlas-find';find.textContent='Find wild Aniimo';
  liveControls.prepend(find);
  const box=livePanel.querySelector('.live-atlas-frame'),frames={};
  const routeByWorld={plains:null,isles:null};routeByWorld[world]=context.route||null;
  const areaByWorld={plains:liveRegionFor('plains',world==='plains'?region:''),isles:liveRegionFor('isles',world==='isles'?region:'')};
  const layerByWorld={plains:'travel',isles:'travel'};
  if(context.route?.kind==='hunt')layerByWorld[world]='flow';
  if(context.route?.kind==='wild')layerByWorld[world]='wild';
  let legacy=context.reference===true,pickerWorld='';
  layerPicker.append(...Object.entries(atlasLayers).map(([id,[label]])=>new Option(label,id)));
  find.onclick=()=>{
   legacy=false;layerByWorld[world]='wild';browser.open=true;refreshWorldMode();wildQuery.focus({preventScroll:true});
  };
  let wildLimit=16;
  function renderWild(){
   if(browser.hidden||!browser.open)return;
   const q=normalize(wildQuery.value),area=areaByWorld[world],terms=q.split(/\s+/).filter(Boolean);
   const worlds=q?[world,world==='isles'?'plains':'isles']:[world];
   const rows=worlds.flatMap(id=>window.aniimoWildRoutes?.(id)||[]).filter(r=>
    (q||!area||normalize(r.region)===normalize(area))&&terms.every(term=>normalize(r.title+' '+r.region).includes(term)));
   if(q)rows.sort((a,b)=>Number(!terms.every(t=>normalize(a.title).includes(t)))-Number(!terms.every(t=>normalize(b.title).includes(t))));
   else rows.sort((a,b)=>a.title.localeCompare(b.title)||a.region.localeCompare(b.region));
   wildResults.replaceChildren();wildCount.textContent=rows.length?rows.length+' '+(rows.length===1?'encounter':'encounters'):'No wild encounters match this search.';
   for(const r of rows.slice(0,wildLimit)){
    const b=document.createElement('button');b.type='button';b.className='btn live-wild-row';
    const name=document.createElement('strong'),sub=document.createElement('small');name.textContent=r.title;
    sub.textContent=r.region+' · '+(r.pin?'Mapped points':r.layerType?'Exact form layer':'Search area')+(r.world!==world?' · '+worldNames[r.world]:'');
    b.append(name,sub);
    b.onclick=()=>{world=r.world;layerByWorld[world]='wild';routeByWorld[world]=r;areaByWorld[world]=liveRegionFor(world,r.region);browser.open=false;refreshWorldMode();box.scrollIntoView({block:'nearest'});};
    wildResults.append(b);
   }
   if(rows.length>wildLimit){
    const more=document.createElement('button');more.type='button';more.className='btn';more.textContent='Show more encounters';
    more.onclick=()=>{const top=wildResults.scrollTop;wildLimit+=16;renderWild();wildResults.scrollTop=top;};
    wildResults.append(more);
   }
  }
  browser.addEventListener('toggle',renderWild);
  wildQuery.addEventListener('input',()=>{wildLimit=16;renderWild();});
  function refreshWorldMode(){
   const showLive=!legacy;
   d.classList.toggle('atlas-live-mode',showLive);
   livePanel.hidden=!showLive;layout.hidden=searchLabel.hidden=showLive;
   liveToggle.textContent=legacy?'Interactive map':'Bloom directory';
   liveToggle.setAttribute('aria-pressed',String(legacy));
   for(const tab of d.querySelectorAll('[data-bloom-world]'))tab.setAttribute('aria-pressed',String(tab.dataset.bloomWorld===world));
   if(pickerWorld!==world){livePicker.replaceChildren(new Option('Whole world',''),...Object.keys(liveAreas[world]).map(r=>new Option(r,r)));pickerWorld=world;wildQuery.value='';wildLimit=16;}
   const area=areaByWorld[world],layer=layerByWorld[world],route=routeByWorld[world];
   livePicker.value=area;layerPicker.value=layer;
   browser.hidden=!showLive||layer!=='wild';
   brief.hidden=!(route&&((route.kind==='wild'&&layer==='wild')||(route.kind==='hunt'&&layer==='flow'))&&liveRegionFor(world,route.region)===area);
   const pin=brief.hidden?null:route.pin;
   const selection=pin||(!brief.hidden&&route.layerType?{type:route.layerType}:null);
   const address=liveAddress(world,area,layer,false,selection);
   credit.href=liveAddress(world,area,layer,true,selection);
   if(!brief.hidden){
    brief.querySelector('strong').textContent=route.title+' · '+route.region;
    brief.querySelector('p').textContent=route.detail;
    brief.querySelector('small').textContent=route.kind==='wild'?(pin?pin.count+' mapped '+(pin.count===1?'point':'points')+' in this area. Spawn conditions still apply.':route.layerType?(area?'Exact-form map layer. Points appear where mapped.':'World view · exact-form map layer. No verified area jump.'):area?'Search area, not an exact spawn pin.':'World view only. No exact jump for this search area.'):'Bloom waypoints are not spawn pins.';
    const coords=brief.querySelector('.live-wild-coords');coords.hidden=!route.coordinates;coords.textContent=route.coordinates?'Copy reported game coordinates · '+route.coordinates.join(', '):'';coords.dataset.copySpawn=route.coordinates?.join(', ')||'';
    const sources=brief.querySelector('.live-wild-sources'),links=sources.querySelectorAll('a');
    [(route.source||''),(pin?.source||'')].forEach((value,i)=>{links[i].hidden=!/^https:\/\//.test(value);if(!links[i].hidden)links[i].href=value;else links[i].removeAttribute('href');});
    sources.hidden=[...links].every(x=>x.hidden);
    sources.open=false;
   }
   renderWild();
   if(showLive){
    if(frames[world]?.getAttribute('src')!==address){
     frames[world]?.remove();
     const iframe=document.createElement('iframe');
     iframe.title=worldNames[world]+' interactive map by TH.GL';iframe.loading='lazy';
     iframe.referrerPolicy='no-referrer';iframe.src=address;iframe.allowFullscreen=true;
     box.prepend(iframe);frames[world]=iframe;
    }
    for(const [id,frame] of Object.entries(frames))frame.hidden=id!==world;
   }
  }
  livePicker.onchange=()=>{areaByWorld[world]=livePicker.value;routeByWorld[world]=null;wildQuery.value='';wildLimit=16;if(layerByWorld[world]==='wild')browser.open=true;refreshWorldMode();};
  layerPicker.onchange=()=>{layerByWorld[world]=layerPicker.value;if(layerPicker.value==='wild'&&!routeByWorld[world])browser.open=true;refreshWorldMode();};
  liveToggle.onclick=()=>{legacy=!legacy;sync();};
  const q=s=>d.querySelector(s),input=q('input[type=search]'),plot=q('.bloom-atlas-plot'),detail=q('.bloom-atlas-detail'),list=q('.bloom-atlas-list');let selected=null;const scene=q('.bloom-map-scene');let scale=1,dx=0,dy=0;const pointers=new Map();let moved=false;
  function paint(){scene.style.transform='translate('+dx+'px,'+dy+'px) scale('+scale+')';scene.style.setProperty('--pin-scale',1/scale)}
  function clamp(){const w=plot.clientWidth,h=plot.clientHeight;dx=Math.max(-w*(scale-1)/2,Math.min(w*(scale-1)/2,dx));dy=Math.max(-h*(scale-1)/2,Math.min(h*(scale-1)/2,dy));paint()}
  function zoom(v){scale=Math.max(1,Math.min(5,v));clamp()}
  function fit(){scale=1;dx=dy=0;paint()}
  function position(p){return p.world==='isles'?[p.x,p.z]:[.0337043054*p.x+68.9722582,92.7995174-.0426633281*p.z]}
  q('[data-map-fit]').onclick=fit;q('[data-map-center]').onclick=()=>{if(!selected||selected.approximateRegion)return;const [x,y]=position(selected);scale=Math.max(scale,1.5);dx=(50-x)/100*plot.clientWidth*scale;dy=(50-y)/100*plot.clientHeight*scale;clamp()};
  for(const b of d.querySelectorAll('[data-map-zoom]'))b.onclick=()=>zoom(scale*(b.dataset.mapZoom==='1'?1.4:1/1.4));
  plot.addEventListener('pointerdown',e=>{if(e.button!==0)return;if(!pointers.size)moved=false;pointers.set(e.pointerId,[e.clientX,e.clientY]);if(pointers.size>1)moved=true;});
  plot.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;const old=pointers.get(e.pointerId),other=[...pointers.entries()].find(([id])=>id!==e.pointerId);const deltaX=e.clientX-old[0],deltaY=e.clientY-old[1];if(Math.abs(deltaX)+Math.abs(deltaY)>2)moved=true;if(moved&&e.isTrusted&&!plot.hasPointerCapture(e.pointerId)){try{plot.setPointerCapture(e.pointerId)}catch{}}
   if(other){const a=other[1],before=Math.hypot(old[0]-a[0],old[1]-a[1]),after=Math.hypot(e.clientX-a[0],e.clientY-a[1]);if(before>0){const rect=plot.getBoundingClientRect(),cx=(old[0]+a[0])/2-rect.left-rect.width/2,cy=(old[1]+a[1])/2-rect.top-rect.height/2,next=Math.max(1,Math.min(5,scale*after/before)),ratio=next/scale;dx=cx+deltaX/2-(cx-dx)*ratio;dy=cy+deltaY/2-(cy-dy)*ratio;scale=next;clamp()}}else if(scale>1){dx+=deltaX;dy+=deltaY;clamp()}pointers.set(e.pointerId,[e.clientX,e.clientY]);});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])plot.addEventListener(event,e=>pointers.delete(e.pointerId));
  plot.addEventListener('pointerleave',e=>{if(!plot.hasPointerCapture(e.pointerId))pointers.delete(e.pointerId)});
  plot.addEventListener('click',e=>{if(moved){e.stopImmediatePropagation();moved=false}},true);
  input.value=region||'';let initialRegion=normalize(region);directory.open=false;
  const coords=p=>p.world==='isles'?p.x.toFixed(2)+'% across · '+p.z.toFixed(2)+'% down':p.x+', '+p.z;
  function select(p){selected=p;detail.replaceChildren();const title=document.createElement('strong');title.textContent=normalize(p.name)===normalize(p.region)?p.name:p.name+' · '+p.region;const desc=document.createElement('p');desc.textContent=p.approximateRegion?'Exact Bloom coordinates not verified.':(p.entrance?'Approximate entrance coordinates: ':p.world==='isles'?'Approximate map image position: ':'Approximate historical reference coordinates (July snapshot): ')+coords(p);detail.append(title);if(p.note){const n=document.createElement('p');n.textContent=p.note;detail.append(n)}
   const links=document.createElement('div');links.className='bloom-atlas-links';const a=document.createElement('a');a.className='btn';a.href=(!p.approximateRegion&&pointLinks[p.name])||atlasUrl(world);a.target='_blank';a.rel='noopener noreferrer';a.textContent=!p.approximateRegion&&pointLinks[p.name]?'Open reference location ↗':'Open interactive reference map ↗';detail.append(a);
   const source=document.createElement('a');source.href=p.source;source.target='_blank';source.rel='noopener noreferrer';source.textContent='Source ↗';links.append(source);
   if(p.world==='plains'&&!p.approximateRegion){const b=document.createElement('button');b.className='btn';b.textContent='Copy '+(p.entrance?'entrance':'coordinates');b.onclick=async()=>{try{await navigator.clipboard.writeText(coords(p));b.textContent='Copied ✓'}catch{b.textContent=coords(p)}};links.append(b)}
   const info=document.createElement("details");info.className="bloom-map-info";info.innerHTML="<summary>Location details & sources</summary>";info.append(desc,links);detail.append(info);

   
   
   const targets=document.createElement('details');targets.className='bloom-hunt-targets';const summary=document.createElement('summary');const allTargets=regionTargets(p);summary.textContent='Uncaught regional Prismana · '+allTargets.length;targets.append(summary);targets.open=allTargets.length>0;
   const wish=document.createElement('label');wish.className='bloom-hunt-filter';const wc=document.createElement('input');wc.type='checkbox';wish.append(wc,document.createTextNode(' Wishlist only'));targets.append(wish);
   const targetList=document.createElement('div');targetList.className='bloom-hunt-list';targets.append(targetList);
   function drawTargets(){const rows=regionTargets(p,wc.checked);targetList.replaceChildren();if(!rows.length){targetList.textContent='No matching uncaught Prismana targets.';return}for(const {c,source} of rows){const b=document.createElement('button');b.type='button';b.className='btn bloom-hunt-row';const label=document.createElement('strong');label.textContent=(plannerWish.has(c.name)?'★ ':'')+(formFor(c.name)?.species||displayName(c));const meta=document.createElement('small');meta.textContent=(source.kind==='event-bloom'?'Limited Bloom · '+({ended:'Event ended',active:'Available',upcoming:'Upcoming',unknown:'Unverified'}[acquisitionLiveStatus(source)]||'Check availability'):'Permanent Bloom')+' · Not caught';const thumb=document.createElement('img');const src=artFor(c,chosenAppearance(c))||artFor(c,'Basic');if(src)thumb.src=src;thumb.alt='';thumb.loading='lazy';thumb.decoding='async';thumb.onerror=()=>thumb.removeAttribute('src');const copy=document.createElement('span');copy.className='bloom-hunt-copy';copy.append(label,meta);const arrow=document.createElement('span');arrow.textContent='›';arrow.setAttribute('aria-hidden','true');b.append(thumb,copy,arrow);b.onclick=()=>{leavingPathfinder=true;d.close();context.onNavigate?.();openAcquisition(c.name)};targetList.append(b)}}
   wc.onchange=drawTargets;drawTargets();detail.insertBefore(targets,a);
   for(const el of d.querySelectorAll('[data-bloom-name]'))el.setAttribute('aria-pressed',String(el.dataset.bloomName===p.name));
  }
  function render(){const terms=normalize(input.value),all=entries[world],visible=all.filter(p=>normalize(p.name+' '+p.region).includes(terms));scene.replaceChildren();const img=document.createElement('img');img.src=alphaCleanMaps[world];scene.style.backgroundImage='url('+img.src+')';img.alt=world==='isles'?'Whisperwake Isles terrain':'Breezy Plains terrain';img.draggable=false;img.onerror=()=>{scene.style.backgroundImage='none';scene.classList.add('map-fallback');q('.bloom-atlas-caption').textContent='Terrain unavailable. Approximate location diagram; use the source for navigation.'};scene.classList.remove('map-fallback');scene.append(img);plot.dataset.world=world;list.replaceChildren();detail.replaceChildren();directory.hidden=visible.length<=1;for(const b of d.querySelectorAll('[data-bloom-world]'))b.setAttribute('aria-pressed',String(b.dataset.bloomWorld===world));
   for(const p of visible){
    if(!p.approximateRegion){const [x,y]=position(p);
    const pin=document.createElement('button');pin.type='button';pin.className='bloom-atlas-pin';pin.dataset.bloomName=p.name;pin.dataset.bloomRegion=normalize(p.region);if(p.entrance)pin.dataset.bloomEntrance='true';pin.style.left=x+'%';pin.style.top=y+'%';pin.textContent=p.entrance?'◇':'✦';pin.title=p.name;pin.setAttribute('aria-label',p.name+(p.entrance?' entrance':''));pin.onclick=()=>select(p);scene.append(pin);}
    const row=document.createElement('button');row.type='button';row.className='btn bloom-atlas-row';row.dataset.bloomName=p.name;const name=document.createElement('strong');name.textContent=p.name+(p.entrance?' · entrance':'');const sub=document.createElement('small');sub.textContent=p.region;row.append(name);if(normalize(p.name)!==normalize(p.region))row.append(sub);row.onclick=()=>select(p);list.append(row);
   }
   if(!visible.length){detail.textContent='No Blooms match. Clear search or choose another world.';return}
   select((initialRegion&&visible.find(p=>normalize(p.name)===initialRegion))||(initialRegion&&visible.find(p=>normalize(p.region)===initialRegion))||visible.find(p=>normalize(p.name)===terms)||visible.find(p=>p===selected)||visible[0]);initialRegion='';
  }
  function sync(){refreshWorldMode();if(legacy){fit();render();}}
  for(const b of d.querySelectorAll('[data-bloom-world]'))b.onclick=()=>{world=b.dataset.bloomWorld;input.value='';selected=null;initialRegion='';sync();};
  input.addEventListener('input',render);q('header button').onclick=()=>d.close();d.addEventListener('close',()=>{d.remove();if(!leavingPathfinder)context.onReturn?.()},{once:true});document.body.append(d);d.showModal();sync();if(region&&selected)q('[data-map-center]').click();
 }
 window.openBloomAtlas=open;
 window.bloomAtlasEntries=entries;
 function markup(c,rows){const sources=rows.filter(r=>!r.personal&&['permanent-bloom','event-bloom'].includes(r.kind)&&r.location);if(!sources.length)return '';
  return '<section class="codex-bloom-links"><strong>Bloom locations</strong>'+sources.map(r=>{const world=/whisperwake/i.test(r.event||catalogFor(c)[1]||'')?'isles':'plains';const region=r.location;return '<button class="btn" type="button" data-bloom-atlas="'+world+'" data-bloom-region="'+esc(region)+'">✦ View Blooms · '+esc(region)+' ›</button>'}).join('')+'<small>Bloom waypoints are separate from the Aniimo spawn.</small></section>';
 }
 window.aniimoBloomAtlasMarkup=markup;
 window.aniimoBloomCardAction=c=>{
  const rows=acquisitionFor(c.name).filter(r=>!r.personal&&['permanent-bloom','event-bloom'].includes(r.kind)&&r.location);
  if(c.caught||!rows.length)return '';
  const selected=dualBloomLocations[c.name]?selectedBloomRegion(c.name):null;
  const r=selected?(rows.find(row=>/whisperwake/i.test(row.event||'')===(selected==='whisperwake'))||rows[0]):rows[0];
  const world=/whisperwake/i.test(r.event||catalogFor(c)[1]||'')?'isles':'plains';
  return '<button class="btn codex-card-bloom" type="button" data-bloom-atlas="'+world+'" data-bloom-region="'+esc(r.location)+'" data-bloom-creature="'+esc(c.name)+'">✦ Bloom map</button>';
 };
 document.addEventListener('click',e=>{const b=e.target.closest('[data-bloom-atlas]');if(!b)return;e.preventDefault();e.stopPropagation();const {bloomAtlas:world='plains',bloomRegion:region='',bloomCreature}=b.dataset;
  const c=bloomCreature&&data.creatures.find(x=>x.name===bloomCreature);
  const row=c&&acquisitionFor(c.name).find(r=>!r.personal&&['permanent-bloom','event-bloom'].includes(r.kind)&&normalize(r.location)===normalize(region)&&(/whisperwake/i.test(r.event||catalogFor(c)[1]||'')===(world==='isles')));
  const route=row&&window.aniimoAtlasRoute?.(c,row);
  if(route)open(world,region,{route,focused:true,onReturn:()=>b.focus({preventScroll:true})});
  else open(world,region,{reference:true});
 });
})();
/* Concise, verified acquisition context; the location itself remains the single action. */
window.aniimoAcquisitionHint=c=>{
 const r=acquisitionFor(c.name).find(r=>!r.personal&&['permanent-bloom','event-bloom','habitat'].includes(r.kind));
 if(!r)return '';
 const method={'permanent-bloom':'Permanent Bloom','event-bloom':'Seasonal Bloom',habitat:'Wild encounter'}[r.kind];
 const condition=r.kind==='habitat'&&r.detail&&!/documented regional|conditions may vary/i.test(r.detail)?r.detail:'';
 return '<div class="card-acquisition-hint"><span>'+esc(method)+'</span>'+(condition?'<small>'+esc(condition)+'</small>':'')+'</div>';
};
