/* Local-only batch scanning. Uses the existing calibrated scanner; never writes a draft. */
(()=>{
 const MAX=20, MB=20*1024*1024;
 const readBytes=file=>new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(r.error||Error('Could not read screenshot'));r.readAsArrayBuffer(file)});
 const norm=v=>String(v||'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const matches=(text,word)=>word&&(' '+text+' ').includes(' '+word+' ');
 const eligible=()=>data.creatures.filter(c=>speciesRules(c).buildEligible!==false&&!isIrisForm(c.name));
 function identify(text,list=eligible()){
  const t=norm(String(text||'').replace(/\b(?:sparkling\s*(?:type\s*)?[:·-]?\s*|(?:active|current|equipped)\s+(?:appearance|look)\s*[:·-]?\s*(?:sparkling\s*)?(?:type\s*)?[:·-]?\s*)(?:VIII|VII|III|VI|IV|IX|II|X|V|I|10|[1-9]|Dazzling|Shadow|Umbral|Default|Basic)\b/gi,''));if(!t)return {target:'',candidates:[]};
  let found=list.filter(c=>matches(t,norm(formFor(c.name)?.species||c.name)));
  // A nickname must never override conflicting canonical species evidence.
  const nick=list.filter(c=>c.customName&&matches(t,norm(c.customName)));
  if(nick.length===1&&(!found.length||found.some(c=>c.name===nick[0].name))){
   if(!found.length)return {target:nick[0].name,candidates:nick.map(c=>c.name)};
  }
  if(!found.length)return {target:'',candidates:nick.map(c=>c.name)};
  const names=new Set(found.map(c=>norm(formFor(c.name)?.species||c.name)));
  if(names.size!==1)return {target:'',candidates:found.map(c=>c.name)};
  const explicit=found.filter(c=>{const label=norm(formFor(c.name)?.label);return label&&(label==='basic'?/\bbasic form\b/.test(t)||t.endsWith(' basic'):matches(t,label))});
  if(explicit.length===1)return {target:explicit[0].name,candidates:found.map(c=>c.name)};
  // Never guess a form when the name is shared.
  return {target:found.length===1?found[0].name:'',candidates:found.map(c=>c.name)};
 }
 function appearanceMatch(text,c){
  if(!c)return '';
  const raw=String(text||'').normalize('NFKC'), options=appearanceOptionsFor(c);
  const found=new Set();
  for(const m of raw.matchAll(/\b(?:sparkling\s*(?:type\s*)?[:·-]?\s*|(?:active|current|equipped)\s+(?:appearance|look)\s*[:·-]?\s*(?:sparkling\s*)?(?:type\s*)?[:·-]?\s*)(VIII|VII|III|VI|IV|IX|II|X|V|I|10|[1-9]|Dazzling|Shadow|Umbral|Default|Basic)\b/gi)){
   const roman=['','I','II','III','IV','V','VI','VII','VIII','IX','X'];
   const token=m[1],v=/^\d+$/.test(token)?roman[Number(token)]:/^(default|basic)$/i.test(token)?'Basic':/^(dazzling|shadow|umbral)$/i.test(token)?token[0].toUpperCase()+token.slice(1).toLowerCase():token.toUpperCase();
   if(options.includes(v))found.add(v);
  }
  // Irisalis names must include the exact set and colour, not a partial colour match.
  const t=norm(raw);
  if(/\b(?:active|current|equipped)\s+(?:appearance|look)\b/i.test(raw)){
   for(const v of options.filter(v=>v.includes(' · ')))if(matches(t,norm(v)))found.add(v);
  }
  return found.size===1?[...found][0]:'';
 }
 function personalityMatch(text,c){
  if(!c||isStarter(c))return '';
  const values=new Set([...String(text||'').matchAll(/\b(?:personality(?:\s+type)?|nature)\s*[:·-]?\s*([IE][NS][TF][JP])\b/gi)].map(m=>m[1].toUpperCase()).filter(v=>personalityTypes.includes(v)));
  return values.size===1?[...values][0]:'';
 }
 function suggestions(row){
  const c=eligible().find(c=>c.name===row.target);
  return {appearance:appearanceMatch(row.profileText||row.identity,c),personality:personalityMatch(row.profileText||row.identity,c)};
 }
 const profileOnly=r=>r.kind==='profile';
 window.aniimoScreenshotGuide=(expanded=false)=>`<details class="scan-example"${expanded?' open':''}><summary>Which screenshot should I use?</summary><figure class="scan-example-frame"><img src="assets/guides/capability-awakening.webp" width="800" height="450" loading="lazy" decoding="async" alt="Fulmintis on the in-game Capability Awakening tab, with six stat dials and the level and CP panel visible."><figcaption>Use the full <b>Capability Awakening</b> screen. Keep the Aniimo’s name, level, CP and all six stat dials in view.</figcaption></figure></details>`;
 function fields(r){return r.caughtOnly?[]:[...(!profileOnly(r)?['capabilities']:[]),...(r.appearance?['appearance']:[]),...(r.personality?['personality']:[])]}
 function conflict(rows){
  const seen=new Set();
  for(const r of rows.filter(r=>r.confirmed||r.saved))for(const f of fields(r)){const key=r.target+'::'+f;if(seen.has(key))return true;seen.add(key)}
  return false;
 }
 function draftFrom(d){
  const vals=Array.from({length:6},(_,i)=>d.values?.[i]??null);
  const gold=Array.from({length:6},(_,i)=>d.spent===0?0:d.arcs?.[i]?.value!=null&&(d.arcs[i].verifiedTotal||d.arcs[i].confidence>=.90)?d.arcs[i].value:null);
  return {vals,gold,bonus:Array.from({length:6},(_,i)=>d.bonus?.[i]??null),level:d.level??null,stars:d.stars??null,spent:d.spent??null,cp:d.cp??null,preferred:d.preferred??null};
 }
 const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
 function validate(row){
  if(!row.target)return 'Choose the exact Aniimo and form.';
  const c=eligible().find(c=>c.name===row.target);
  if(!c)return 'This form cannot receive capability stats.';
  if(isStarter(c)&&(!c.caught||!hasBinding(c,starterFang)))return 'Set up your starter and its bound Fang in the normal editor first.';
  if(row.appearance&&!appearanceOptionsFor(c).includes(row.appearance))return 'Choose a valid appearance for this form.';
  if(row.personality&&(isStarter(c)||!personalityTypes.includes(row.personality)))return 'Choose a valid personality.';
  if(profileOnly(row))return row.appearance||row.personality?'':'Select an appearance or personality to record.';
  const d=row.draft;if(!d)return 'Scan or enter the values first.';
  if(!int(d.level,1,70)||!int(d.stars,1,7)||!int(d.spent,0,82))return 'Confirm level, rank and spent Awakening Points.';
  if(d.cp!==null&&!int(d.cp,1,99999999))return 'Combat power must be a positive whole number.';
  if(!d.vals.every(v=>int(v,0,20))||!d.gold.every(v=>int(v,0,20))||!d.bonus.every(v=>int(v,0,30)))return 'Check the flagged circle, gold, or cyan values.';
  const innate=d.vals.map((v,i)=>v-d.gold[i]);
  if(!innate.every(v=>int(v,0,10)))return 'Circle total minus gold points must be 0–10.';
  const cap=d.level>=60?20:d.level>=55?19:d.level>=50?15:d.level>=40?12:10;
  if(d.vals.some(v=>v>cap))return 'A circle exceeds the level capability cap.';
  if(d.gold.reduce((a,b)=>a+b,0)!==d.spent)return 'Gold points must add up to the spent total.';
  const budget=data.builds?.[c.name]?.budget??autoBudget({level:d.level,stars:d.stars});
  if(budget!==null&&d.spent>budget)return 'Spent points exceed the budget.';
  return '';
 }
 function caughtCandidate(r){
  if(r.saved||r.skip||r.state!=='review'||!r.caughtEvidence||!r.candidates?.includes(r.target)||!validate(r))return;
  return eligible().find(c=>c.name===r.target&&!c.caught&&!isStarter(c));
 }
 function markCaught(c){
  c.caught=true;if(!isStarter(c)&&formFor(c.name)&&!formFor(c.name)?.prismana){data.collectionView ||= {};data.collectionView.formVisibility ||= {};data.collectionView.formVisibility[c.name]=true;}
 }
 function commit(rows,only=null){
  if(only&&!caughtCandidate(only))throw Error('Confirm the exact form first.');
  const selected=only?[only]:rows.filter(r=>r.confirmed&&!r.saved);
  if(!selected.length)throw Error('Confirm at least one screenshot.');
  if(!only&&conflict(rows))throw Error('Two confirmed screenshots update the same form and field. Confirm only one.');
  if(!only)for(const r of selected){const e=validate(r);if(e)throw Error(e);}
  const before=JSON.stringify(data),snap=JSON.parse(before);
  try{
   for(const r of selected){
    const c=data.creatures.find(c=>c.name===r.target),d=r.draft;
    if(only){markCaught(c);continue;}
    if(!profileOnly(r)){const b=buildFor(c.name);
    Object.assign(b,{stars:d.stars,level:d.level,inputMode:'after',innate:d.vals.map((v,i)=>v-d.gold[i]),spent:[...d.gold],bonuses:[...d.bonus],observedSpent:d.spent,userConfirmedBuild:true,buildConfirmedAt:new Date().toISOString()});
    if(d.cp!==null)b.cp=d.cp;
    if(Array.isArray(d.preferred)&&d.preferred.length===6)b.recommended=d.preferred.flatMap((v,i)=>v?[i]:[]);
    delete b.verifiedNote;}
    if(r.appearance){const owned=unlockedLooks(c);c.appearance||={};c.appearance.unlocked=[...new Set([...owned,r.appearance])];c.appearance.variant=r.appearance;c.appearanceReviewed=true;c.appearanceConfirmed=true;}
    if(r.personality)c.personality=r.personality;
    markCaught(c);
   }
   save();if(!rc392Persisted())throw Error('The collection could not be saved. All batch changes were rolled back.');
  }catch(e){rc392RestoreObject(data,snap);throw e;}
  selected.forEach(r=>{r.saved=true;r.confirmed=false;r.caughtOnly=!!only});
  return selected.length;
 }
 const api={identify,draftFrom,validate,commit,appearanceMatch,personalityMatch,conflict};window.aniimoBatchScanner=api;
 function open(quick=false){
  if(document.getElementById('batchScannerDialog'))return;
  const intake=!!document.querySelector('#dialog [data-quick-start="1"]');
  const intakeSelected=intake?[...document.querySelectorAll('#bulklist input:checked')].map(i=>i.dataset.name):[];
  const rows=[],session={worker:null};
  const digest=file=>readBytes(file).then(bytes=>crypto.subtle.digest('SHA-256',bytes)).then(hash=>Array.from(new Uint8Array(hash)).join(','));
  let undo=null,running=false,closed=false,stop=false,opened=null,filter='all',toEquipment=false;
  const d=document.createElement('dialog');d.id='batchScannerDialog';d.setAttribute('aria-labelledby','batchScannerTitle');
  d.innerHTML='<header><div><small>COLLECTION</small><h2 id="batchScannerTitle">Import screenshots</h2></div><button type="button" class="btn" data-batch-close aria-label="Close">✕</button></header><p class="batch-hint">Add up to 20 game screenshots. Review flagged readings, then save the ready ones. Photos stay on this device.</p><label class="batch-upload"><strong>Add screenshots</strong><input type="file" accept="image/*" multiple data-batch-files aria-label="Add screenshots"></label><div class="batch-actions"><button type="button" class="btn" data-batch-start hidden>Resume scanning</button><button type="button" class="btn" data-batch-cancel hidden>Stop after this photo</button></div><p class="batch-progress" data-batch-status role="status">Choose screenshots to start.</p><p class="batch-summary" data-batch-summary></p><div class="batch-filters" role="group" aria-label="Filter results"><button type="button" class="btn" data-filter="all" aria-pressed="true">All</button><button type="button" class="btn" data-filter="review" aria-pressed="false">Needs review</button><button type="button" class="btn" data-filter="ready" aria-pressed="false">Ready</button></div><div data-batch-rows></div><footer><label class="batch-replace" data-batch-replace hidden><input type="checkbox" aria-label="Allow the listed replacements"><span></span></label><button type="button" class="btn primary" data-batch-apply disabled>Save ready results</button><button type="button" class="btn batch-undo" data-batch-undo hidden>Undo last save</button></footer>';
  d.querySelector('.batch-upload').insertAdjacentHTML('beforebegin',window.aniimoScreenshotGuide());
  const q=s=>d.querySelector(s),list=q('[data-batch-rows]'),status=q('[data-batch-status]'),
    start=q('[data-batch-start]'),apply=q('[data-batch-apply]'),replacement=q('[data-batch-replace]'),allow=replacement.firstElementChild;
  const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
  const button=(text,run,cls='btn')=>{const b=el('button',text,cls);b.type='button';b.onclick=run;return b};
  const next=quick?button('Continue to equipment',()=>{toEquipment=true;if(!close())toEquipment=false}):null;
  if(next){next.hidden=true;q('footer').append(next);q('header small').textContent='QUICK START';q('.batch-hint').textContent='For stats, use full landscape Capability Awakening screenshots. Photos stay on this device.';}
  const titleFor=r=>{const c=data.creatures.find(c=>c.name===r.target);return c?displayName(c):''};
  const resolved=r=>r.state==='review'&&!r.skip&&!r.saved;
  const intersects=(a,b)=>a.target===b.target&&fields(a).some(f=>fields(b).includes(f));
  const otherMatches=r=>rows.filter(x=>x!==r&&(x.saved||resolved(x)&&!validate(x))&&intersects(x,r));
  const replacements=r=>{const c=data.creatures.find(c=>c.name===r.target);return !!c&&(
    !profileOnly(r)&&data.builds?.[r.target]?.userConfirmedBuild||r.appearance&&c.appearanceConfirmed&&chosenAppearance(c)!==r.appearance||
    r.personality&&c.personality&&c.personality!==r.personality)};
  const calculate=()=>{const checked=rows.filter(resolved).map(r=>[r,validate(r)]),
    candidates=[...rows.filter(r=>r.saved),...checked.filter(([,why])=>!why).map(([r])=>r)],
    blocked=new Map(checked.map(([r,why])=>[r,why||(candidates.some(x=>x!==r&&intersects(x,r))?'Another result updates this same form. Choose which one to use.':'')]));
    const ready=checked.map(([r])=>r).filter(r=>!blocked.get(r));
    return {blocked,ready,replace:ready.filter(replacements)};
  };
  const badgeText={queued:'Queued',reading:'Scanning',duplicate:'Duplicate',ready:'Ready',review:'Needs review',saved:'Saved',skipped:'Skipped'};
  let computed={blocked:new Map(),ready:[],replace:[]};
  function selectVisual(r){
   if(!r.visual||r.appearance||r.target&&r.target!==r.visual.id)return;
   r.target=r.visual.id;Object.assign(r,suggestions(r));r.appearance||=r.visual.appearance;r.visualDismissed=true;
  }
  function refresh(){
   computed=calculate();
   const {blocked,ready,replace}=computed,allowed=ready.filter(r=>!replacements(r)||allow.checked);
   const key=replace.map(r=>rows.indexOf(r)+':'+r.target+':'+fields(r).join(',')).join('|');
   if(key!==replacement.dataset.set){replacement.dataset.set=key;allow.checked=false;return refresh()}
   replacement.hidden=!replace.length;
   if(replace.length)replacement.lastElementChild.textContent='Include replacements for '+[...new Set(replace.map(titleFor))].join(', ');
   const pending=rows.filter(r=>r.state==='queued').length;
   start.hidden=running||!pending;q('[data-batch-files]').disabled=running;q('[data-batch-cancel]').hidden=!running;
   q('[data-batch-summary]').textContent=rows.length+' photos · '+ready.length+' ready · '+[...blocked.values()].filter(Boolean).length+
     ' to review · '+rows.filter(r=>r.state==='duplicate').length+' duplicate'+(rows.filter(r=>r.state==='duplicate').length===1?'':'s')+' · '+rows.filter(r=>r.saved).length+' saved';
   apply.disabled=running||!allowed.length;apply.textContent=allowed.length?'Save '+allowed.length+' ready result'+(allowed.length===1?'':'s'):'Save ready results';
   q('[data-batch-undo]').hidden=!undo;if(next)next.hidden=running||!rows.some(r=>r.saved);
   for(const r of rows){
    const state=r.saved?'saved':r.skip?'skipped':r.state!=='review'?r.state:blocked.get(r)?'review':'ready';
    r.card.dataset.state=state;r.badge.textContent=badgeText[state];
    r.card.hidden=!(opened===r||filter==='all'||filter===state);
    r.action.hidden=!!r.saved||!['review','skipped','ready'].includes(state);
    r.action.textContent=opened===r?'Done':state==='review'?'Review':state==='skipped'?'Restore':'Edit';
    r.action.setAttribute('aria-expanded',String(opened===r));
    r.remove.hidden=!!r.saved;r.remove.disabled=running;
    r.catchButton.hidden=running||!caughtCandidate(r);
    r.name.textContent=titleFor(r)||r.file.name;
    r.sub.textContent=r.caughtOnly?'Caught · finish stats in Companion Studio':r.target?[!profileOnly(r)&&'Capabilities',r.appearance&&appearanceLabel(r.appearance),r.personality].filter(Boolean).join(' · '):r.state==='duplicate'?'Repeated screenshot':r.visual?'Appearance suggestion available':r.targetHint||'';
    const v=r.visual&&data.creatures.find(c=>c.name===r.visual.id);
    r.matchButton.hidden=!v||!['review','ready'].includes(state)||opened===r||!!r.appearance||r.visualDismissed||!!r.target&&r.target!==v.name;
    if(!r.matchButton.hidden)r.matchButton.textContent='Use '+displayName(v)+' · '+appearanceLabel(r.visual.appearance);
    if(r.notice)r.notice.textContent=blocked.get(r)||'';
   }
  }
  const select=(label,entries,value,set)=>{const l=el('label',label),s=el('select');s.setAttribute('aria-label',label);
    for(const [v,n] of entries)s.append(new Option(n,v));s.value=value;s.onchange=()=>set(s.value);l.append(s);return l};
  const uncertain=(r,key,i,min,max)=>{
    const x=r.draft,value=i==null?x[key]:x[key][i];
    if(!int(value,min,max))return true;
    if(key==='vals'||key==='gold'){
      const v=x.vals[i],g=x.gold[i],cap=x.level>=60?20:x.level>=55?19:x.level>=50?15:x.level>=40?12:10;
      if(key==='vals'&&int(x.level,1,70)&&v>cap||g!=null&&v!=null&&!int(v-g,0,10))return true;
      if(key==='gold'&&x.gold.every(v=>int(v,0,20))&&x.spent!=null&&x.gold.reduce((a,b)=>a+b,0)!==x.spent)return true;
    }
    return key==='spent'&&int(x.level,1,70)&&int(x.stars,1,7)&&x.spent>(data.builds?.[r.target]?.budget??autoBudget(x)??82);
  };
  function edit(r){
   const old=opened;if(old){old.card.querySelector('.batch-editor')?.remove();old.notice=null}
   opened=r===old?null:r;
   if(!opened){refresh();return}
   const panel=el('div',null,'batch-editor');r.card.append(panel);
   const finish=()=>{opened=null;panel.remove();r.notice=null;refresh();r.action.focus()};
   r.notice=el('p',computed.blocked.get(r),'batch-warning');panel.append(r.notice);
   const candidates=(r.candidates||[]).map(id=>data.creatures.find(c=>c.name===id)).filter(Boolean);
   function reopen(){opened=null;panel.remove();edit(r)}
   const choose=value=>{r.target=value;Object.assign(r,suggestions(r));reopen()};
   const visual=r.visual;
   if(visual&&(!r.target||r.target===visual.id)&&!r.appearance&&!r.visualDismissed){
    const v=data.creatures.find(c=>c.name===visual.id),look=appearanceLabel(visual.appearance);
    const use=button('Use '+displayName(v)+' · '+look,()=>{
     selectVisual(r);reopen();
    });
    const img=el('img');img.src=artFor(v,visual.appearance);img.alt='';use.prepend(img);
    const match=el('div',null,'batch-candidates');match.append(el('small','Suggested from screenshot colors'),use);panel.append(match);
   }
   if(!r.target&&candidates.length){
    const choices=el('div',null,'batch-candidates');choices.setAttribute('aria-label','Suggested Aniimo forms');
    for(const c of candidates){const b=button(displayName(c),()=>choose(c.name)),path=artFor(c,'Basic');if(path){const img=el('img');img.src=path;img.alt='';b.prepend(img)}choices.append(b)}panel.append(choices)
   }
   const form=el('details');form.append(el('summary',r.target?'Change Aniimo or form':'Choose a different form'),
    select('Exact Aniimo form',[['','Choose a form'],...eligible().map(c=>[c.name,displayName(c)])],r.target,choose));
   if(!r.target&&!candidates.length)form.open=true;
   panel.append(form);
   if(!r.target){panel.append(button('Done',finish));refresh();return}
   if(r.error)panel.append(el('small',r.error));
   if(otherMatches(r).some(x=>!x.saved))panel.append(button('Use this result',()=>{if(validate(r))return;for(const x of otherMatches(r))if(!x.saved)x.skip=true;reopen()}));
   if(otherMatches(r).some(x=>x.saved))panel.append(el('small','This field was already saved in this session. Undo that save or skip this result.'));
   if(!profileOnly(r)){
    const group=el('div',null,'batch-fields'),crop=el('canvas');
    crop.hidden=true;crop.setAttribute('aria-label','Zoomed reading from this screenshot');
    const img=new Image();img.src=r.url;
    const centers=[[.209,.463],[.521,.694],[.557,.462],[.293,.601],[.629,.611],[.282,.374]];
    function zoom(key,i){
     const box=i==null?{stars:[.75,.246,.115,.165],level:[.89,.18,.19,.24],spent:[.64,.18,.22,.22]}[key]:[...centers[i],.12,.22];
     if(!box||!img.naturalWidth){crop.hidden=true;return}
     const [x,y,w,h]=box,W=img.naturalWidth,H=img.naturalHeight;
     crop.width=320;crop.height=Math.min(200,Math.round(320*h*H/(w*W)));
     crop.getContext('2d').drawImage(img,(x-w/2)*W,(y-h/2)*H,w*W,h*H,0,0,crop.width,crop.height);crop.hidden=false;
    }
    let all=false;
    const fieldsList=[['level','Level',1,70],['stars','Rank',1,7],['spent','Points spent',0,82],['cp','CP (optional)',1,99999999],
      ...capabilityDisplayOrder.flatMap(i=>[['vals',attrs[i]+' · Circle',0,20,i],['gold',attrs[i]+' · Gold',0,20,i],['bonus',attrs[i]+' · Cyan',0,30,i]])];
    const toggle=button('Edit all readings',()=>{all=!all;toggle.textContent=all?'Only flagged readings':'Edit all readings';drawFields()});
    function drawFields(){
     group.replaceChildren();
     for(const [key,label,min,max,i] of fieldsList){
      if(!all&&((key==='cp'&&r.draft.cp===null)||!uncertain(r,key,i,min,max)))continue;
      const l=el('label',label),input=el('input');input.type='number';input.inputMode='numeric';input.min=min;input.max=max;
      input.value=(i==null?r.draft[key]:r.draft[key][i])??'';
      input.onfocus=()=>{zoom(key,i);if(!img.naturalWidth)img.decode().then(()=>{if(document.activeElement===input)zoom(key,i)}).catch(()=>{})};
      input.oninput=()=>{const n=input.value===''?null:Number(input.value);if(i==null)r.draft[key]=n;else r.draft[key][i]=n;refresh()};
      l.append(input);group.append(l);
     }
     if(!group.children.length)group.append(el('small','No unreadable capability values.'));
    }
    const full=el('details');full.append(el('summary','View original screenshot'));
    const pic=el('img');pic.src=r.url;pic.alt='Original selected screenshot';pic.className='batch-original';full.append(pic);
    panel.append(toggle,crop,group,full);drawFields();
   }
   const c=data.creatures.find(c=>c.name===r.target),extras=el('details');
   extras.open=profileOnly(r);extras.append(el('summary','Appearance & personality'),
     select('Appearance',[['','Keep current'],...appearanceOptionsFor(c).map(v=>[v,appearanceLabel(v)])],r.appearance||'',v=>{r.appearance=v;refresh()}));
   if(!isStarter(c))extras.append(select('Personality',[['','Keep current'],...personalityTypes.map(v=>[v,v])],r.personality||'',v=>{r.personality=v;refresh()}));
   panel.append(extras,button('Skip for now',()=>{r.skip=true;finish()}),button('Done',finish));refresh();
  }
  function add(file){
   const r={file,url:URL.createObjectURL(file),state:'queued',card:el('article',null,'batch-row')};
   const h=el('div',null,'batch-row-head'),img=el('img'),text=el('div');img.src=r.url;img.alt='';img.loading='lazy';
   r.name=el('strong',file.name);r.sub=el('small');r.badge=el('span',null,'batch-badge');
   r.action=button('Review',()=>{if(r.skip){r.skip=false;refresh()}else edit(r)});
   r.remove=button('Remove',()=>{if(running)return;rows.splice(rows.indexOf(r),1);if(opened===r)opened=null;r.card.remove();URL.revokeObjectURL(r.url);refresh()},'btn batch-remove');
   r.remove.setAttribute('aria-label','Remove '+file.name);
   r.matchButton=button('Use suggested appearance',()=>{selectVisual(r);refresh()});
   r.matchButton.hidden=true;
   r.catchButton=button('Save caught only',()=>{
    if(running)return;
    const before=JSON.stringify(data);
    try{commit(rows,r);undo={before,after:JSON.stringify(data),selected:[r]};if(opened===r)edit(r);
      status.textContent=titleFor(r)+' added as caught. Stats and appearance were not changed.';refresh()}
    catch(e){status.textContent=e.message}
   });
   r.catchButton.hidden=true;
   text.append(r.name,r.badge,r.sub);h.append(img,text,r.action,r.remove);r.card.append(h,r.matchButton,r.catchButton);list.append(r.card);rows.push(r);
  }
  function statusOnEnd(){status.textContent=stop?'Paused. Resume when you’re ready.':'Scan complete. Review flagged results or save the ready ones.'}
  async function scan(){
   if(running)return;running=true;stop=false;refresh();
   try{for(const [i,r] of rows.entries()){
    if(stop||closed)break;if(r.state!=='queued')continue;
    r.state='reading';refresh();status.textContent='Scanning '+(i+1)+' of '+rows.length+'…';
    try{
     const prev=rows.filter(x=>x!==r&&x.file.size===r.file.size&&['review','duplicate'].includes(x.state));
     if(prev.length){
      let duplicate=false;
      if(globalThis.crypto?.subtle){
       r.hash??=await digest(r.file);for(const x of prev){x.hash??=await digest(x.file);if(x.hash===r.hash){duplicate=true;break}}
      }else{
       const bytes=new Uint8Array(await readBytes(r.file));
       for(const x of prev){const b=new Uint8Array(await readBytes(x.file));if(b.length===bytes.length&&bytes.every((v,k)=>v===b[k])){duplicate=true;break}}
      }
      if(duplicate){r.state='duplicate';refresh();continue}
     }
     const img=new Image();img.src=r.url;await img.decode();
     const result=await scanAniimoScreenshot(img,msg=>{if(!closed)status.textContent=(i+1)+' of '+rows.length+' · '+msg},{identify:true,session});
     if(closed)break;
     r.identity=result.identity||'';r.profileText=result.profileText||r.identity;
     let match=identify(r.identity);if(!match.candidates.length&&r.profileText!==r.identity)match=identify(r.profileText);
     r.target=match.target;r.candidates=match.candidates;
     r.caughtEvidence=result.kind!=='profile'&&result.values?.filter(v=>int(v,0,20)).length>=4&&int(result.level,1,70);
     r.kind=result.kind==='profile'?'profile':'build';Object.assign(r,suggestions(r));r.draft=draftFrom(result);
     const hasLookLabel=/\b(?:sparkling\s+type|(?:active|current|equipped)\s+(?:appearance|look))\b/i.test(r.profileText);
     if(r.kind==='build'&&!hasLookLabel&&!r.appearance&&r.candidates.length&&result.spent!=null&&result.values?.filter(v=>v!=null).length>=4){
      r.visual=await window.aniimoSparklingMatch?.(img,r.target?[r.target]:r.candidates);
     }
    }catch(e){r.error='Could not read this photo. Review it manually or skip it.';r.draft=draftFrom({})}
    if(closed)break;
    r.state='review';refresh();
   }}finally{
    if(session.worker){try{await session.worker.terminate()}catch{}session.worker=null}
    running=false;if(!closed){statusOnEnd();refresh()}
   }
  }
  q('[data-batch-files]').onchange=e=>{
   if(running)return;
   let accepted=0,skipped=0;
   for(const file of e.target.files){if(rows.length>=MAX||!file.type.startsWith('image/')||file.size>MB){skipped++;continue}add(file);accepted++}
   e.target.value='';refresh();
   q('.batch-hint').textContent=skipped?skipped+' skipped. Use image files under 20 MB, up to 20 photos.':'Photos stay on this device. Save only after you review the results.';
   if(accepted)scan();
  };
  d.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
   filter=b.dataset.filter;d.querySelectorAll('[data-filter]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));refresh();
  });
  start.onclick=scan;allow.onchange=refresh;
  q('[data-batch-cancel]').onclick=()=>{stop=true;status.textContent='Pausing after this photo…'};
  apply.onclick=()=>{
   try{
    const before=JSON.stringify(data),selected=calculate().ready.filter(r=>!replacements(r)||allow.checked);
    if(running||!selected.length)return;
    selected.forEach(r=>r.confirmed=true);
    const n=commit(rows);undo={before,after:JSON.stringify(data),selected};
    if(opened?.saved)edit(opened);
    status.textContent=n+' result'+(n===1?'':'s')+' saved. Review any remaining photos.';refresh();
   }catch(e){rows.forEach(r=>r.confirmed=false);status.textContent=e.message;refresh()}
  };
  q('[data-batch-undo]').onclick=()=>{
   if(!undo)return;
   if(JSON.stringify(data)!==undo.after||!rc392Persisted()){status.textContent='Collection changed since import. Use Backup & recovery instead.';return}
   const current=JSON.parse(undo.after);
   try{rc392RestoreObject(data,JSON.parse(undo.before));save();if(!rc392Persisted())throw Error('Undo could not be saved.');
    for(const r of undo.selected){r.saved=false;r.confirmed=false;r.caughtOnly=false}
    undo=null;status.textContent='Last save undone. The photos are ready to review again.';refresh();
   }catch(e){rc392RestoreObject(data,current);status.textContent=e.message}
  };
  function close(){if(running){status.textContent='Pause scanning first.';return false}if(rows.some(r=>!r.saved&&r.state!=='duplicate')&&!confirm('Discard the remaining unsaved photos?'))return false;closed=true;d.close();return true}
  q('[data-batch-close]').onclick=close;d.addEventListener('cancel',e=>{e.preventDefault();close()});
  d.addEventListener('close',()=>{closed=true;rows.forEach(r=>URL.revokeObjectURL(r.url));d.remove();
   if(rows.some(r=>r.saved))setTimeout(()=>{try{
    if(quick){rc485Write('equipment',{caught:data.creatures.filter(c=>c.caught).map(c=>c.name)});closeDialog();render();if(toEquipment)openBulkInventory(true);return}
    render();if(intake){
    rc485Write('collection',{caught:[...new Set([...intakeSelected,...rows.filter(r=>r.saved).map(r=>r.target)])]});openCaughtChecklist(true)
   }}catch(e){console.error('Batch saved; refresh failed',e)}},200)
  },{once:true});
  document.body.append(d);d.showModal();refresh();if(quick)q('[data-batch-files]').click();
 }
 window.openAniimoBatchScanner=open;
 document.addEventListener('click',e=>{const b=e.target.closest('[data-open-batch-scan]');if(b){e.preventDefault();open(b.hasAttribute('data-quick-upload'))}});
})();
