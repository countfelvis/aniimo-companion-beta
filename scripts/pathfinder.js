/* Read-only adventure planning: derive objectives from canonical collection records. */
(()=>{
 const normalize=v=>String(v??'').toLowerCase().trim();
 const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
 const button=(txt,fn,cls='btn')=>{const b=node('button',cls,txt);b.type='button';b.onclick=fn;return b};
 const seasonTwo=()=>globalThis.ANIIMO_SEASONS?.seasons?.find(s=>s.id==='season-2');
 const seasonRegion=name=>seasonTwo()?.regions.find(r=>[r.name,...(r.aliases||[])].some(label=>normalize(label)===normalize(name)));
 const worldOf=(region,detail='')=>seasonRegion(region)||seasonRegion(detail)||/whisperwake|crescent bay|rosy mirelands|wildwater gorge|cloudreach falls/i.test(region+' '+detail)?'isles':/breezy plains/i.test(region)?'plains':'other';
 function regionRoutes(region){
  const schedule=globalThis.aniimoSeasonSchedule;
  return (seasonTwo()?.entries||[]).flatMap(entry=>{
   if(entry.encounter?.regionId===region.id)return [{entry,status:'Prismana Flow',source:entry.encounter.locationSource||entry.encounter.source,windows:[]}];
   const windows=(schedule?.windows(entry)||[]).filter(w=>w.regions?.includes(region.name));
   return windows.length?[{entry,status:schedule.status({...entry,windows}),source:entry.source,windows}]:[];
  });
 }
 const eligible=c=>!isAlpha(c)&&!hiddenStarter(c)&&!hiddenNova(c);
 const wish=c=>!!(c.favorite||plannerWish.has(c.name));
 const bloomKey=p=>p.world+':'+p.name;
 function inventoryNeeds(){
  const groups=new Map();
  for(const c of data.creatures){if(!eligible(c)||!c.caught||!c.ideal||isIrisForm(c.name)||hasBinding(c,c.ideal))continue;
   const entry=groups.get(c.ideal)||{item:c.ideal,creatures:[],available:Math.max(0,available(c.ideal))};entry.creatures.push(c);groups.set(c.ideal,entry)}
  return [...groups.values()].map(r=>({...r,short:Math.max(0,r.creatures.length-r.available)})).sort((a,b)=>b.short-a.short||a.item.localeCompare(b.item));
 }
 function snapshot(){
  const blooms=Object.values(window.bloomAtlasEntries||{}).flat(),creatures=data.creatures.filter(eligible),prism=creatures.filter(c=>formFor(c.name)?.prismana),needs=inventoryNeeds(),profiles=creatures.filter(c=>c.caught).map(c=>({c,pending:profileChecklist(c).filter(t=>!t.done)})).filter(r=>r.pending.length);
  return {done:new Set(blooms.map(bloomKey)),blooms,creatures,prism,needs,profiles};
 }
 function atlasRows(s){
  const rows=[];
  for(const region of seasonTwo()?.regions||[]){
   const routes=regionRoutes(region);
   rows.push({id:'s2-region:'+region.id,kind:'region',title:region.name,region:'Whisperwake Isles',world:'isles',detail:routes.map(({entry})=>entry.name).join(' · ')||'Season 2 area',searchText:region.aliases?.join(' '),done:false,action:trigger=>{atlasOrigin=trigger.dataset.pfRecord;show('season',region.id)},inDialog:true});
  }
  for(const p of s.blooms)rows.push({id:'b:'+bloomKey(p),kind:'bloom',title:p.name,region:p.region,world:p.world,detail:p.entrance?'Entrance only · '+p.note:p.world==='isles'?'Recorded map position':'Community game coordinates',done:s.done.has(bloomKey(p)),favorite:false,weather:false,source:p.source,action:()=>window.openBloomAtlas(p.world,p.name,{reference:true})});
  for(const c of data.creatures){
   for(const [i,r] of acquisitionFor(c.name).entries()){
    if(r.personal||!r.location||!['habitat','permanent-bloom','event-bloom'].includes(r.kind))continue;
    const kind=r.kind==='habitat'?'wild':'hunt',status=acquisitionLiveStatus(r),native=window.aniimoAtlasRoute?.(c,r),world=native?.world||worldOf(r.event||catalogFor(c)[1]||'',r.location);
    const trigger=(window.aniimoWildTriggers?.(c.name)||[]).some(t=>normalize(t.area)===normalize(r.location)&&t.trigger===r.detail);
    rows.push({id:'c:'+c.name+':'+i,kind,title:displayName(c),region:r.location,world,detail:native?.detail||r.detail,trigger,creature:c.name,pin:native?.pin,layerType:native?.layerType,coordinates:native?.coordinates,done:!!c.caught,favorite:wish(c),weather:/\brain\b|rainfall|storm|snow|night/i.test(r.detail),status,source:r.source,action:()=>openAcquisition(c.name)});
   }
  }
  for(const b of rows.filter(r=>r.kind==='bloom'))b.favorite=rows.some(r=>r.kind==='hunt'&&!r.done&&r.favorite&&r.world===b.world&&normalize(r.region).replace(/^the /,'')===normalize(b.region).replace(/^the /,''));
  const bosses=new Map();
  for(const [item,r] of Object.entries(alphaFarmingSources)){
   if(!r?.boss)continue;const e=bosses.get(r.boss)||{boss:r.boss,region:r.region||alphaMapPhotos[r.boss]?.region||'Location not recorded',items:[]};e.items.push(item);bosses.set(r.boss,e);
  }
  for(const r of bosses.values()){
   const missing=s.needs.filter(n=>n.short>0&&r.items.includes(n.item));rows.push({id:'a:'+r.boss,kind:'alpha',title:'Alpha '+r.boss,region:r.region,world:worldOf(alphaMapPhotos[r.boss]?.region||r.region),detail:r.items.join(' · '),done:missing.length===0,favorite:missing.some(n=>n.creatures.some(wish)),weather:false,missing:missing.reduce((n,x)=>n+x.short,0),action:()=>alphaMapPhotos[r.boss]?.image?openAlphaMapPhoto(r.boss):openEquipmentDetail(encodeURIComponent(r.items[0]))});
  }
  for(const item of Object.keys(data.items)){
   const r=s.needs.find(n=>n.item===item)||{item,creatures:[],available:Math.max(0,available(item)),short:0};
   const src=alphaFarmingSources[r.item];rows.push({id:'e:'+r.item,kind:'gear',title:r.item,region:src?.region||'Source not recorded',world:worldOf(alphaMapPhotos[src?.boss]?.region||src?.region),detail:r.short?r.short+' more needed'+(src?.boss?' · Alpha '+src.boss:''):r.creatures.length+' suggested bindings · '+r.available+' available',done:r.short===0,favorite:r.creatures.some(wish),weather:false,missing:r.short,action:()=>openEquipmentDetail(encodeURIComponent(r.item))});
  }
  return rows;
 }
 const kindLabel={region:'Season 2 area',bloom:'Bloom waypoint',wild:'Wild encounter',hunt:'Prismana hunt',alpha:'Alpha boss',gear:'Equipment'};
 const kindIcon={region:'⌖',bloom:'✦',wild:'⌖',hunt:'◇',alpha:'⚔',gear:'◆',profile:'✓'};
 const statusText=r=>r.kind==='region'?'Area guide':r.kind==='bloom'?(r.detail.startsWith('Entrance only')?'Entrance':'Map reference'):r.kind==='alpha'||r.kind==='gear'?(r.missing?r.missing+' needed':'No shortage'):(r.done?'Caught':r.status==='ended'?'Event ended':r.status==='upcoming'?'Upcoming':r.status==='unknown'?'Availability unverified':'Not caught');
 let d,body,atlasFilters,atlasOrigin;
 function terrain(world,trigger,region="",route=null){
  const parent=d;
  trigger.focus();
  window.openBloomAtlas(world,region,{fromPathfinder:true,route,onNavigate:()=>parent.close(),onSearch:()=>{show('atlas');body.querySelector('input[type=search]')?.focus()},onReturn:()=>trigger.focus({preventScroll:true})});
 }
 function focusRecord(record){
  if(!record)return;
  record.focus({preventScroll:true});record.scrollIntoView({block:'nearest'});
 }
 const closeThen=fn=>{d.close();fn()};
 function row(r,desc=r.detail,activate=null){
  const b=button('',()=>activate?activate(b):r.inDialog?r.action(b):closeThen(r.action),'btn pf-row');b.dataset.pfRecord=r.id||'';const mark=node('span','pf-mark pf-'+r.kind,kindIcon[r.kind]||'✦');mark.setAttribute('aria-hidden','true');
  const text=node('span','pf-row-copy');text.append(node('strong','',r.title),node('small','',r.region||desc||''));if(desc&&r.region&&desc!==r.region)text.append(node('small','pf-detail',desc));
  const tail=node('span','pf-row-tail');tail.append(node('small',r.done?'pf-completed':'',r.kind==='profile'?'Incomplete':statusText(r)),node('span','pf-arrow','›'));b.append(mark,text,tail);return b;
 }
 function metric(value,label){const n=node('div','pf-metric');n.append(node('strong','',value),node('span','',label));return n}
 function journal(){
  const s=snapshot(),all=atlasRows(s);body.replaceChildren();
  const metrics=node('div','pf-metrics');metrics.append(metric(s.prism.filter(c=>c.caught).length+'/'+s.prism.length,'Prismana caught'),metric(s.needs.reduce((n,r)=>n+r.short,0),'Gear copies needed'));body.append(metrics);
  const intro=node('p','pf-muted','Explore known locations and find available encounters. Collection objectives use your recorded data.');body.append(intro);
  const heading=node('h3','','Recommended objectives');body.append(heading);
  const candidates=[];
  const activeHunts=all.filter(r=>r.kind==='hunt'&&!r.done&&['permanent','active'].includes(r.status)).sort((a,b)=>Number(b.favorite)-Number(a.favorite)||a.title.localeCompare(b.title));
  if(activeHunts[0])candidates.push({...activeHunts[0],title:'Hunt '+activeHunts[0].title});
  const gear=all.filter(r=>r.kind==='gear'&&r.missing>0).sort((a,b)=>b.missing-a.missing)[0];if(gear)candidates.push({...gear,title:'Obtain '+gear.title});
  const bind=s.needs.find(r=>r.short===0);if(bind){const gearRow=all.find(r=>r.id==='e:'+bind.item);if(gearRow)candidates.push({...gearRow,title:'Review '+gearRow.title+' bindings'})}
  const p=s.profiles.sort((a,b)=>Number(wish(b.c))-Number(wish(a.c))||a.pending.length-b.pending.length)[0];if(p)candidates.push({kind:'profile',title:'Complete '+displayName(p.c)+' profile',region:p.pending[0].label,detail:p.pending.length+' steps remaining',action:()=>openBuild(p.c.name)});
  if(!candidates.length)body.append(node('p','pf-empty','No outstanding objectives in your recorded collection.'));
  else candidates.forEach(r=>body.append(row(r)));
  body.append(button('Explore all locations and sources ›',()=>show('atlas'),'btn pf-primary'));
  const offline=node('div','pf-season');offline.append(node('strong','','Offline portraits'),node('small','','Keep the active artwork of your caught Aniimo available on this device. Maps and screenshot OCR still require a connection.'));
  const offlineStatus=node('small');offlineStatus.setAttribute('aria-live','polite');
  const prepare=button('Cache caught portraits',async()=>{
   const controller=navigator.serviceWorker?.controller;
   if(!controller||!window.caches){offlineStatus.textContent='Offline cache not ready. Reload while online and try again.';return}
   const paths=[...new Set(s.creatures.filter(c=>c.caught).map(c=>artFor(c,chosenAppearance(c))).filter(v=>typeof v==='string'&&/^(?:assets\/(?:artwork|portraits-hd|items)|portrait-packs\/season2-v1)\/[a-zA-Z0-9._-]+$/.test(v)))];
   if(!paths.length){offlineStatus.textContent='No caught portraits to cache yet.';return}
   prepare.disabled=true;let saved=0;
   for(const path of paths){if(!offline.isConnected)break;try{const response=await fetch(path);if(response.ok&&await caches.match(new URL(path,location.href).href))saved++}catch{}offlineStatus.textContent=saved+' / '+paths.length+' portraits cached';}
   prepare.disabled=false;
  });offline.append(prepare,offlineStatus);body.append(offline);
  const summary=node('div','pf-season pf-season-callout');summary.append(node('strong','','Season 2 · Echoes of the Singing Sea'),node('small','','Check what’s available and when the next hunt opens.'));summary.append(button('Season 2 field guide ›',()=>show('season')));body.insertBefore(summary,body.firstChild);
 }
 function atlas(){
  const s=snapshot(),all=atlasRows(s);body.replaceChildren();
  const controls=node('div','pf-filter');const search=node('input');search.type='search';search.placeholder='Find an Aniimo or location';search.setAttribute('aria-label','Search exploration atlas');
  const select=(label,choices)=>{const e=node('select');e.setAttribute('aria-label',label);for(const [v,t] of choices)e.append(new Option(t,v));return e};
  const world=select('World',[['all','All worlds'],['plains','Breezy Plains'],['isles','Whisperwake Isles'],['other','Other / unspecified']]);
  const kind=select('Location type',[['all','All sources'],...Object.entries(kindLabel)]);
  const status=select('Objective filter',[['all','All records'],['todo','Not completed / shortage'],['favorite','Favorites & wishlist'],['weather','Weather / time encounters'],['trigger','Spawn trigger required'],['missing','Missing equipment']]);
 const filterGrid=node('div','pf-filter-grid');filterGrid.append(world,kind,status);
  const filters=node('details','pf-filter-menu');const filterLabel=node('summary','','Filters');filters.append(filterLabel,filterGrid);
  const active=()=>[world,kind,status].filter(e=>e.value!=='all').length;
  controls.append(search);body.append(controls);
  const links=node('div','pf-map-links');
  const mapButton=button('',()=>terrain(world.value==='isles'?'isles':'plains',mapButton),'btn pf-primary');
  const reset=button('Clear filters',()=>{search.value='';world.value=kind.value=status.value='all';draw();search.focus()});
  links.append(mapButton,filters);filterGrid.after(reset);controls.append(links);
  const count=node('p','pf-count');count.setAttribute('aria-live','polite');const list=node('div','pf-list');body.append(count,list);
  search.value=atlasFilters.search;world.value=atlasFilters.world;kind.value=atlasFilters.kind;status.value=atlasFilters.status;
  filters.open=!!atlasFilters.filtersOpen;filters.ontoggle=()=>{atlasFilters.filtersOpen=filters.open};
  let limit=atlasFilters.limit||40,expanded=null;
  function encounter(r){
   const item=node('article','pf-encounter'),panel=node('div','pf-hunt-brief');
   const key='hunt-'+r.id;panel.id=key;panel.hidden=true;
   const title=node('strong','',r.trigger?'Before you go':'Encounter details');
   const copy=node('p','',r.detail);
   const labels=node('div','pf-hunt-labels');
   const uncertain=/not confirmed|unverified|unknown/i.test(r.detail);
   labels.append(node('span','',r.kind==='wild'?(r.pin?'Mapped spawn points':r.layerType?'Exact form layer':'Search area, not a pin'):'Bloom area'));
   if(uncertain)labels.append(node('span','',r.trigger?'Trigger partly verified':'Details unverified'));
   const actions=node('div','pf-hunt-actions');
   const detail=button('Full acquisition',()=>closeThen(r.action));
   const b=row(r,(r.trigger?'Spawn trigger required':kindLabel[r.kind])+' · '+r.detail,btn=>{
    const open=panel.hidden;
    if(expanded&&expanded!==item){expanded.lastChild.hidden=true;expanded.firstChild.setAttribute('aria-expanded','false')}
    panel.hidden=!open;btn.setAttribute('aria-expanded',String(open));expanded=open?item:null;
   });
   b.setAttribute('aria-controls',key);b.setAttribute('aria-expanded','false');
   if(r.world==='plains'||r.world==='isles'){
    const supported=!!r.pin||window.aniimoAtlasHasArea?.(r.world,r.region);
    const map=button(r.pin?'Show spawn points on map':supported?'Show area on map':'Open world map',()=>terrain(r.world,map,r.region,r),'btn pf-primary');actions.append(map);
    if(!supported)actions.append(node('small','pf-map-precision','No exact map jump for this area.'));
   }
   actions.append(detail);panel.append(labels,title,copy,actions);item.append(b,panel);return item;
  }
  function draw(resetLimit=true){
   if(resetLimit)limit=40;const q=normalize(search.value),terms=q.split(/\s+/).filter(Boolean);const rows=all.filter(r=>(world.value==='all'||world.value===r.world)&&(kind.value==='all'||kind.value===r.kind)&&(!q||terms.every(t=>normalize([r.title,r.region,r.detail,r.searchText,kindLabel[r.kind]].join(' ')).includes(t)))&&(status.value==='all'||status.value==='todo'&&!r.done||status.value==='favorite'&&r.favorite||status.value==='weather'&&r.weather||status.value==='trigger'&&r.trigger||status.value==='missing'&&r.missing>0));
   if(q){const rank=r=>terms.every(t=>normalize(r.title).includes(t))?0:terms.every(t=>normalize(r.region).includes(t))?1:2;rows.sort((a,b)=>rank(a)-rank(b))}
   atlasFilters={search:search.value,world:world.value,kind:kind.value,status:status.value,limit,filtersOpen:filters.open};expanded=null;
   mapButton.textContent=world.value==='isles'?'Whisperwake map':world.value==='plains'?'Breezy Plains map':'Open map';filterLabel.textContent=active()?'Filters · '+active():'Filters';
   reset.disabled=!(search.value||[world,kind,status].some(e=>e.value!=='all'));
   count.textContent=rows.length+' matching '+(rows.length===1?'record':'records');list.replaceChildren();
   if(!rows.length)list.append(node('p','pf-empty','No matching locations. Clear filters to see all records.'));
   rows.slice(0,limit).forEach(r=>list.append(r.creature?encounter(r):row(r,kindLabel[r.kind]+' · '+r.detail)));
   if(rows.length>limit)list.append(button('Show '+Math.min(40,rows.length-limit)+' more',()=>{limit+=40;draw(false)}));
  }
  search.addEventListener('input',()=>draw());for(const e of [world,kind,status])e.onchange=()=>draw();draw(false);
  if(atlasOrigin){focusRecord([...list.querySelectorAll('[data-pf-record]')].find(n=>n.dataset.pfRecord===atlasOrigin));atlasOrigin=null}
 }
 function seasonGuide(regionId){
  const season=seasonTwo();body.replaceChildren();if(!season)return;
  const schedule=globalThis.aniimoSeasonSchedule;
  const hero=node('section','pf-season-hero');hero.append(node('small','','SEASON 2 · '+(schedule?.phase()||'Field guide').toUpperCase()),node('h3','',season.name),node('p','',season.announcedCount+' new Aniimo in Part I'));body.append(hero);
  body.append(node('p','pf-muted','Times use the Americas server clock (UTC−4). Unverified forms do not count toward your collection.'));
  body.append(node('h3','','Whisperwake Isles routes'));
  body.append(node('p','pf-muted','The interactive map shows community-marked locations. The routes below describe encounter areas, not guaranteed spawns.'));
  const tools=node('div','pf-map-links');
  const map=button('Open Whisperwake map ›',()=>terrain('isles',map),'btn pf-primary');
  tools.append(map);
  if(atlasOrigin)tools.append(button('‹ Back to Atlas results',()=>show('atlas')));
  body.append(tools);
  const regions=node('div','pf-season-regions');let selected;
  for(const r of season.regions||[]){
   const n=node('section','pf-season-entry pf-region-route');n.dataset.regionRoute=r.id;n.tabIndex=-1;
   if(r.id===regionId)selected=n;
   const regionMap=button('View on map ›',()=>terrain('isles',regionMap,r.name),'btn pf-season-jump');
   regionMap.setAttribute('aria-label','Open '+r.name+' on the map');n.append(node('strong','',r.name),regionMap);
   if(r.aliases?.length)n.append(node('small','','Also called '+r.aliases.join(', ')));
   const routes=regionRoutes(r);
   for(const {entry,status,source,windows} of routes){
    const route=node('div','pf-region-encounter');
    const action=button('Prismana '+entry.name,()=>focusRecord([...body.querySelectorAll('[data-pf-season-entry]')].find(n=>n.dataset.pfSeasonEntry===entry.id)),'btn pf-season-jump');
    const link=node('a','','Source ↗');link.href=source;link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label','Source for Prismana '+entry.name);
    const top=node('div','pf-encounter-top');top.append(action,link);
    route.append(top,node('small','',status+(windows.length?' · Vein Abundance':'')));
    for(const w of windows)route.append(node('small','',schedule.windowLabel({...w,regions:[]})));
    n.append(route);
   }
   if(!routes.length)n.append(node('small','','No area-level encounter verified yet'));
   regions.append(n);
  }
  body.append(regions);
  body.append(node('h3','','Acquisition guide'));
  for(const e of season.entries){
   const n=node('article','pf-season-entry');n.dataset.pfSeasonEntry=e.id;n.tabIndex=-1;n.append(node('strong','',e.name),node('small','',e.label),node('small','',schedule?.status(e)||'Check the official schedule'));
   for(const w of schedule?.windows(e)||[])n.append(node('small','',schedule.windowLabel(w)));
   if(e.requirement)n.append(node('small','','Requires '+e.requirement));
   if(e.detail)n.append(node('small','',e.detail));
   if(e.encounter){
    const r=season.regions.find(r=>r.id===e.encounter.regionId);
    n.append(node('small','',e.encounter.trigger+' · '+(r?.name||'Exact area not confirmed')));
   }
   body.append(n);
  }
  const links=node('div','pf-season');for(const [key,label] of [['patchNotes','Official patch notes ↗'],['knownIssues','Known issues and balance changes ↗']]){if(!season.sources?.[key])continue;const a=node('a','btn',label);a.href=season.sources[key];a.target='_blank';a.rel='noopener noreferrer';links.append(a)}body.append(links);
  body.append(button('Export collection backup',()=>exportBackup(),'btn pf-primary'));
  focusRecord(selected);
 }
 function show(tab,regionId){d.scrollTop=0;for(const b of d.querySelectorAll('[data-pf-tab]'))b.setAttribute('aria-pressed',String(b.dataset.pfTab===tab));tab==='atlas'?atlas():tab==='season'?seasonGuide(regionId):journal()}
 window.openPathfinder=function(tab='journal',focusSearch=false){
  if(document.getElementById('pathfinderDialog'))return;
  atlasFilters={search:'',world:'all',kind:'all',status:'all',limit:40};atlasOrigin=null;
  d=node('dialog','pf-dialog');d.id='pathfinderDialog';d.setAttribute('aria-labelledby','pfTitle');
  const h=node('header','pf-header'),copy=node('div');copy.append(node('small','','ANIIMO COMPANION · FIELD GUIDE'),node('h2','','Pathfinder'));copy.lastChild.id='pfTitle';const close=button('×',()=>d.close());close.setAttribute('aria-label','Close Pathfinder');close.autofocus=true;h.append(copy,close);
  const tabs=node('div','pf-tabs');for(const [id,label] of [['journal','Journal'],['atlas','Atlas'],['season','Season 2']]){const b=button(label,()=>show(id));b.dataset.pfTab=id;tabs.append(b)}
  body=node('div','pf-body');d.append(h,tabs,body);const opened=d;d.addEventListener('close',()=>opened.remove(),{once:true});document.body.append(d);show(tab);d.showModal();if(focusSearch)body.querySelector('input[type=search]')?.focus();
 };
 window.pathfinderSnapshot=snapshot;window.pathfinderAtlasRows=()=>atlasRows(snapshot());
 document.addEventListener('click',e=>{const b=e.target.closest('[data-open-pathfinder]');if(!b)return;e.preventDefault();openPathfinder(b.dataset.openPathfinder||'journal')});
})();
