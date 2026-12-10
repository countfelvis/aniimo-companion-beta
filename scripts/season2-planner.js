/* Season 2 planning, deliberately independent of saved collection schema. */
(()=>{
 const season=globalThis.ANIIMO_SEASONS?.seasons?.find(s=>s.id==='season-2');
 if(!season)return;
 const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!=null)x.textContent=txt;return x};
 const serverZone='Etc/GMT+4';
 const serverDate=new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:serverZone});
 const launchTime=Date.parse(season.americaStartsAt);
 const partEnd=Date.parse(season.entries.find(e=>e.id==='frostwingel')?.endsBefore);
 const windows=e=>e.windows||(e.startsAt&&e.endsBefore?[e]:[]);
 const inWindow=(w,t)=>t>=Date.parse(w.startsAt)&&t<Date.parse(w.endsBefore);
 function status(e,t){const w=windows(e);return w.some(x=>inWindow(x,t))?'In season':w.some(x=>t<Date.parse(x.startsAt))?'Upcoming':w.length?'Ended':'Regional · check in game'}
 const windowLabel=w=>serverDate.format(new Date(w.startsAt))+' – '+serverDate.format(new Date(Date.parse(w.endsBefore)-60000))+(w.regions?.length?' · '+w.regions.join(' / '):'');
 const phase=(now=Date.now())=>now<launchTime?'Upcoming':now<partEnd?'Part I live':'Season guide';
 globalThis.aniimoSeasonSchedule=Object.freeze({phase,status:(e,now=Date.now())=>status(e,now),windows,windowLabel});
 function simulate(values,rec){
  if(values.length!==6||values.some(v=>!Number.isInteger(v)||v<0||v>9)||rec.length!==2||new Set(rec).size!==2||rec.some(i=>!Number.isInteger(i)||i<0||i>5))throw Error('Enter six innate values from 0 to 9 and select two recommended attributes.');
  const v=values.slice(),steps=[];
  while(rec.some(i=>v[i]<9)){
   const next=v.slice(),capped=rec.filter(i=>v[i]===9);
   for(const i of rec)if(v[i]<9)next[i]++;
   if(capped.length){const low=Math.min(...v),choices=v.map((n,i)=>n===low&&next[i]<9?i:-1).filter(i=>i>=0);if(!choices.length)return {values:v,steps,cost:steps.length*4,tie:v.map((n,i)=>n===low?i:-1).filter(i=>i>=0),nextCost:4};if(choices.length!==1)return {values:v,steps,cost:steps.length*4,tie:choices,nextCost:4};next[choices[0]]++}
   steps.push(next.slice());v.splice(0,6,...next);
  }return {values:v,steps,cost:steps.length*4};
 }
 globalThis.aniimoPrismanaMarkPreview=simulate;
 const names=['ATK','REGEN','BREAK','P.DEF','M.DEF','HP'];
 function planner(initialName=''){
  if(document.querySelector('.s2-mark-dialog'))return;
  const d=el('dialog','s2-mark-dialog');d.setAttribute('aria-label','Prismana Mark planner');
  const close=el('button','btn','Close');close.type='button';close.onclick=()=>d.close();
  const h=el('h2','','Prismana Mark planner'),note=el('p','muted','Use starting innate potential only, excluding Capafruit and allocated points. This preview does not change your collection.');
  const select=el('select');select.setAttribute('aria-label','Load saved companion stats');select.append(new Option('Enter values manually',''));
  for(const c of data.creatures.filter(c=>c.caught&&formFor(c.name)?.prismana&&speciesRules(c).buildEligible!==false))select.append(new Option(displayName(c),c.name));
  const grid=el('div','s2-mark-grid'),inputs=[],checks=[];
  names.forEach(n=>{const row=el('label','s2-mark-row');const label=el('span','',n),input=el('input'),check=el('input');input.type='number';input.min=0;input.max=9;input.step=1;input.setAttribute('aria-label',n+' innate potential');check.type='checkbox';check.setAttribute('aria-label',n+' recommended attribute');row.append(label,input,check);grid.append(row);inputs.push(input);checks.push(check)});
  const result=el('div','s2-mark-result');result.setAttribute('aria-live','polite');
  function update(){try{if(inputs.some(i=>i.value===''))throw Error('Enter all six starting innate values.');const v=inputs.map(i=>Number(i.value)),rec=checks.flatMap((c,i)=>c.checked?[i]:[]),r=simulate(v,rec);result.textContent=r.tie?('Confirmed preview: '+r.cost+' marks for '+r.steps.length+' upgrades. Next upgrade costs 4 marks; lowest-stat tie: '+r.tie.map(i=>names[i]).join(', ')+'. In-game tie behavior is unverified.'):r.cost?('Total: '+r.cost+' marks · '+r.steps.length+' upgrades. Projected innate: '+names.map((n,i)=>n+' '+r.values[i]).join(' · ')):'Both recommended attributes are already capped.'}catch(e){result.textContent=e.message}}
  select.onchange=()=>{const b=data.builds?.[select.value];inputs.forEach((x,i)=>x.value=b&&(!b.capafruit||b.inputMode==='before')?(b.innate?.[i]??''):'');const rec=b?recommendedIndices(b):[];checks.forEach((x,i)=>x.checked=rec.includes(i));update()};grid.addEventListener('input',update);
  d.append(h,note,select,el('small','muted','Attribute · innate value · recommended'),grid,result,close);document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});d.showModal();if(initialName&&[...select.options].some(o=>o.value===initialName)){select.value=initialName;select.onchange()}else update();
 }
 function mount(){const root=document.getElementById('season2Preview');if(!root||root.dataset.seasonPlanner)return;root.dataset.seasonPlanner='1';const content=root.querySelector('.season2-content');if(!content)return;
  const badge=root.querySelector('.season2-badge');
  content.replaceChildren();
  const toolbar=el('div','s2-season-toolbar');
  const filterLabel=el('label','s2-season-filter','Acquisition method');
  const filter=el('select');filter.setAttribute('aria-label','Filter seasonal acquisition');
  [['all','All acquisition methods'],['seasonal','Seasonal Prismana'],['regional','Regional Prismana'],['handbook','Companion Handbook'],['achievement','Season Achievement'],['legendary-journey','Legendary Journey'],['event','Seasonal events']].forEach(([v,t])=>filter.append(new Option(t,v)));
  filterLabel.append(filter);toolbar.append(filterLabel,el('small','muted','Americas server time · UTC−4'));content.append(toolbar);
  const grid=el('div','season2-grid');content.append(grid);
  const shortDate=new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric',timeZone:serverZone});
  const shortWindow=w=>shortDate.format(new Date(w.startsAt))+' – '+shortDate.format(new Date(Date.parse(w.endsBefore)-60000));
  const expanded=new Set();
  function draw(){
    const now=Date.now();if(badge)badge.textContent=phase(now);
    grid.replaceChildren();for(const e of season.entries.filter(e=>filter.value==='all'||e.acquisitionKind===filter.value)){
      const card=el('details','s2-season-entry'),summary=el('summary','s2-season-row'),heading=el('span','s2-season-heading');
      const schedule=windows(e),label=status(e,now),current=schedule.find(w=>inWindow(w,now))||schedule.find(w=>now<Date.parse(w.startsAt))||schedule.at(-1);
      const region=e.encounter&&season.regions.find(r=>r.id===e.encounter.regionId);
      const context=current?shortWindow(current):region?.name;
      heading.append(el('strong','',e.name),el('small','',e.label));
      const meta=el('span','s2-season-meta'),state=el('small','s2-season-status',label.startsWith('Regional')?'Regional':label);
      state.dataset.status=label==='In season'?'live':label==='Upcoming'?'upcoming':label==='Ended'?'ended':'regional';
      meta.append(state);if(context)meta.append(el('small','s2-season-context',context));
      const chevron=el('span','s2-season-card-chevron','›');chevron.setAttribute('aria-hidden','true');
      summary.append(heading,meta,chevron);card.dataset.seasonEntry=e.id;card.open=expanded.has(e.id);
      card.addEventListener('toggle',()=>card.open?expanded.add(e.id):expanded.delete(e.id));
      const body=el('div','s2-season-details');
      if(schedule.length){const list=el('ul','s2-season-windows');for(const w of schedule)list.append(el('li','',windowLabel(w)));body.append(list)}
      if(e.encounter)body.append(el('p','',e.encounter.trigger+' · '+(region?.name||'Exact area not confirmed')));
      if(e.requirement)body.append(el('p','','Requires '+e.requirement));
      if(e.detail)body.append(el('p','',e.detail));
      if(!schedule.length&&!e.encounter&&!e.requirement&&!e.detail)body.append(el('p','','Check in-game availability.'));
      card.append(summary,body);grid.append(card);
    }
  }
  filter.onchange=draw;root.addEventListener('toggle',event=>{if(event.target===root&&root.open)draw()});draw();
  const actions=el('div','s2-season-actions');
  const regions=el('button','btn','Whisperwake Isles routes');regions.type='button';regions.onclick=()=>openPathfinder('season');actions.append(regions);
  const mark=el('button','btn','Prismana Mark planner');mark.type='button';mark.onclick=()=>planner();actions.append(mark);content.append(actions);
  const notes=el('details','s2-season-notes'),notesBody=el('div','s2-season-notes-body');
  notes.append(el('summary','','Collection status and sources'),notesBody);
  const progress=el('p','s2-season-progress');progress.setAttribute('aria-live','polite');
  notesBody.append(progress,el('p','muted','Announced forms without verified data are listed in this guide before they appear in the Collection.'));
  for(const [label,url] of [['Official Season 2 patch notes ↗',season.sources.patchNotes],['Known issues and balance changes ↗',season.sources.knownIssues]]){if(!url)continue;const link=el('a','',label);link.href=url;link.target='_blank';link.rel='noopener noreferrer';notesBody.append(link)}
  content.append(notes);
 }
 globalThis.openPrismanaMarkPlanner=planner;
 const match=e=>data.creatures.find(c=>c.name===(e.collectionId||e.name)&&formFor(c.name)?.prismana);
 function updateProgress(){
  const p=document.querySelector('#season2Preview .s2-season-progress');if(!p)return;
  const forms=season.entries.filter(e=>e.label.startsWith('Prismana')).map(match),verified=forms.filter(Boolean),caught=verified.filter(c=>c.caught).length,pending=forms.length-verified.length;
  const next=(verified.length?caught+' of '+verified.length+' catalogued seasonal Prismana caught.':'No seasonal Prismana have verified collection cards yet.')+(pending?' '+pending+' announced '+(pending===1?'form is':'forms are')+' awaiting verification.':'');
  if(p.textContent!==next)p.textContent=next;
 }
 function attachStudio(){const root=document.getElementById('dialog');if(!root)return;const setup=root.querySelector('#companionSetup');if(!setup||root.querySelector('.s2-studio-mark'))return;const key=setup.dataset.companionName;const c=data.creatures.find(x=>x.name===key);if(!c?.caught||!formFor(c.name)?.prismana||speciesRules(c).buildEligible===false)return;const b=el('button','btn s2-studio-mark','Plan Prismana Mark upgrades ›');b.type='button';b.onclick=()=>planner(c.name);setup.after(b);}
 mount();updateProgress();
 let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;mount();attachStudio();updateProgress()})}).observe(document.body,{childList:true,subtree:true});
})();
