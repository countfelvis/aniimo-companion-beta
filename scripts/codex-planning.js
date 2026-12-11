(()=>{
 const settings=document.getElementById('settings'),collection=document.getElementById('collection'),upgrades=document.getElementById('upgrades');
 const pref=SAVE_KEY+'::favorite-showcase';
 const control=document.createElement('label');control.className='codex-showcase-setting';control.innerHTML='<input type="checkbox"> Show favorite companions on collection';settings?.querySelector('.settings-card')?.append(control);
 const check=control.querySelector('input');try{check.checked=localStorage.getItem(pref)==='1'}catch{}
 const showcase=document.createElement('section');showcase.id='codex-showcase';showcase.hidden=true;collection?.prepend(showcase);
 function updateShowcase(){
  if(!showcase.isConnected)document.getElementById('collection')?.prepend(showcase);
  if(!control.isConnected)document.getElementById('settings')?.querySelector('.settings-card')?.append(control);
  const favorites=data.creatures.filter(c=>c.favorite&&c.caught&&!hiddenNova(c)).slice(0,4);
  showcase.hidden=!check.checked||!favorites.length;if(showcase.hidden)return;
  const key=favorites.map(c=>c.name+':'+chosenAppearance(c)).join('|');if(showcase.dataset.key===key)return;showcase.dataset.key=key;
  showcase.innerHTML='<div class="codex-showcase-title"><strong>Favorite companions</strong><small>From your caught favorites</small></div><div class="codex-showcase-grid"></div>';
  const grid=showcase.lastElementChild;
  for(const c of favorites){const b=document.createElement('button');b.className='btn';b.type='button';b.innerHTML=caughtChoicePortrait(c)+'<span>'+esc(displayName(c))+'</span>';b.onclick=()=>window.openBuild(c.name);grid.append(b)}
 }
 check.onchange=()=>{try{localStorage.setItem(pref,check.checked?'1':'0')}catch{}updateShowcase()};
 const planner=document.createElement('details');planner.id='codex-farming';planner.innerHTML='<summary>Farm by Alpha source</summary><div class="codex-farming-body"></div><small>Groups missing copies by recorded boss. Drop counts and chances are not guaranteed.</small>';
 upgrades?.querySelector('.upgrade-metrics')?.after(planner);
 function updateFarming(){
  if(!planner.isConnected)document.getElementById('upgrades')?.querySelector('.upgrade-metrics')?.after(planner);
  const rows=scopedRequirements(document.getElementById('includeFutureItems').checked).filter(r=>r.short>0),groups=new Map();
  for(const row of rows){const src=alphaFarmingSources[row.item];if(!src?.boss)continue;const list=groups.get(src.boss)||[];list.push({...row,region:src.region});groups.set(src.boss,list)}
  planner.hidden=!groups.size;if(planner.hidden||!planner.open)return;
  const key=JSON.stringify([...groups]);if(planner.dataset.key===key)return;planner.dataset.key=key;
  const body=planner.querySelector('.codex-farming-body');body.replaceChildren();
  for(const [boss,items] of [...groups].sort((a,b)=>b[1].reduce((n,r)=>n+r.short,0)-a[1].reduce((n,r)=>n+r.short,0)||a[0].localeCompare(b[0]))){
   const card=document.createElement('article');card.className='codex-farm-source';const h=document.createElement('strong');h.textContent='Alpha '+boss;const info=document.createElement('small');info.textContent=items[0].region||'Region not recorded';card.append(h,info);
   for(const item of items){const b=document.createElement('button');b.className='btn codex-farm-item';b.type='button';b.textContent=item.item+' · '+item.short+' needed';b.onclick=()=>window.openEquipmentDetail(encodeURIComponent(item.item));card.append(b)}
   if(alphaMapPhotos[boss]?.image){const b=document.createElement('button');b.className='btn codex-farm-map';b.type='button';b.textContent='Show Alpha location ›';b.onclick=()=>window.openAlphaMapPhoto(boss);card.append(b)}
   body.append(card);
  }
 }
 planner.addEventListener('toggle',updateFarming);
 const old=window.render;window.render=function(...args){const out=old.apply(this,args);try{updateShowcase();updateFarming()}catch(e){console.warn('Codex optional panel failed',e)}return out};
 updateShowcase();updateFarming();
 // Desktop collection rebuilds may replace the children after initialization.
 let attachQueued=false;
 new MutationObserver(()=>{if(attachQueued||(showcase.isConnected&&planner.isConnected&&control.isConnected))return;attachQueued=true;requestAnimationFrame(()=>{attachQueued=false;try{updateShowcase();updateFarming()}catch(e){console.warn('Codex panel reattachment failed',e)}})}).observe(document.body,{childList:true,subtree:true});
 // Add a separately sourced, verified form deep link without copying map assets.
 const wild=window.aniimoWildSpawnMarkup;
 window.aniimoWildSpawnMarkup=(c,rows)=>{
  const markup=wild(c,rows);if(!markup)return markup;
  const urls={'Jabster-rainfall':'https://aniimoguide.com/interactive-map/whisperwake?aniimo=jabster-rainfall','Luminelle-basic':'https://aniimoguide.com/interactive-map?aniimo=luminelle&region=tideblossom+coast'};
  const url=urls[c.name];if(!url)return markup;
  return markup.replace('</section>','<a class="btn codex-form-map" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Open mapped form spawn zones ↗</a><small>Community map: zones may contain multiple potential spawn points.</small></section>');
 };
})();
