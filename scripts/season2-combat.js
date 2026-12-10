/* Egg Heist drafts are device-local and never enter held-item inventory or cloud saves. */
(()=>{
  const season=globalThis.ANIIMO_SEASONS?.seasons?.find(s=>s.id==='season-2');
  if(!season?.systems?.eggHeist||!season.systems.holoBattle)return;
  const egg=season.systems.eggHeist, holo=season.systems.holoBattle;
  const cores=egg.equipmentCoreAttributes, categories=egg.chipCategories;
  const key=n=>'aniimo-egg-heist-draft-v1:s'+n;
  const allowed=(value,options)=>options.includes(value)?value:'';
  function node(tag,text,props={}){
    const e=document.createElement(tag);
    if(text)e.textContent=text;
    for(const [k,v] of Object.entries(props))e.setAttribute(k,v);
    return e;
  }
  function select(name,options){
    const e=node('select','',{'aria-label':name});
    for(const [value,label] of options)e.add(new Option(label,value));
    return e;
  }
  function field(label,input){const e=node('label',label);e.append(input);return e}
  function source(){
    return node('a','Official Season 2 notes ↗',{href:season.sources.patchNotes,target:'_blank',rel:'noopener noreferrer'});
  }
  function mountWorkshop(root){
    if(root.querySelector('.s2-egg-heist'))return;
    const panel=node('details','',{class:'s2-combat-panel s2-egg-heist'});
    panel.append(node('summary','Egg Heist loadout notes'));
    const content=node('div','',{class:'s2-combat-content'});
    const form=node('form','',{class:'s2-combat-fields'});
    const seasonField=select('Egg Heist gear season',[['1','Season 1 gear'],['2','Season 2 gear']]);
    seasonField.value='2';
    const gear=node('input','',{type:'text',maxlength:'96',placeholder:'Gear name or label'});
    const core=select('Equipment core',[['','Not recorded'],...cores.map(x=>[x,x]),['other','Other observed core']]);
    const coreLabel=field('Equipment core',core);
    const chip=select('Chip category',[['','Not recorded'],...categories.map(x=>[x,x])]);
    const notes=node('textarea','',{maxlength:'1000',rows:'2',placeholder:'Chip names, Ability Tree upgrades, or materials'});
    const status=node('p','',{role:'status',class:'s2-combat-status'});
    const guidance=node('p','');
    let storageReadable=true;
    function read(n){
      try {
        const raw=localStorage.getItem(key(n));
        const result=raw?JSON.parse(raw):{};
        if(!result||typeof result!=='object'||Array.isArray(result))throw Error('Invalid draft');
        return result;
      } catch {storageReadable=false;return {}}
    }
    const drafts={1:read(1),2:read(2)};
    const shortText=(v,max)=>typeof v==='string'?v.slice(0,max):'';
    function load(){
      const n=seasonField.value, d=drafts[n];
      gear.value=shortText(d.gear,96);
      core.value=n==='2'?allowed(d.core,[...cores,'other']):'';
      coreLabel.hidden=core.disabled=n==='1';
      chip.value=allowed(d.chip,categories);
      notes.value=shortText(d.notes,1000);
      guidance.textContent=n==='1'
        ?'Season 1 gear stays usable without a core. Season 1 chips work with both seasons’ gear.'
        :'New Season 2 gear rolls a random core. Record the one you observed. The Season 2 Ability Tree uses new upgrade materials.';
      status.textContent=storageReadable?'':'Existing notes couldn’t be read. Changes will only last until you leave this page.';
    }
    const save=node('button','Save notes',{type:'submit',class:'btn'});
    function draft(n){
      return {gear:gear.value,core:n==='2'?core.value:'',chip:chip.value,notes:notes.value};
    }
    let currentSeason=seasonField.value;
    seasonField.addEventListener('change',()=>{
      drafts[currentSeason]=draft(currentSeason);
      load();
      currentSeason=seasonField.value;
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      drafts[currentSeason]=draft(currentSeason);
      if(!storageReadable){status.textContent='Kept on this page only; existing notes weren’t overwritten.';return}
      try {
        localStorage.setItem(key(currentSeason),JSON.stringify(drafts[currentSeason]));
        status.textContent='Season '+currentSeason+' notes saved on this device.';
      } catch {status.textContent='Couldn’t save on this device. Your notes are still on this page.'}
    });
    form.append(field('Gear season',seasonField),field('Gear',gear),coreLabel,field('Chip category',chip),field('Ability Tree and loadout notes',notes),save,status);
    content.append(node('p','Plan Egg Heist equipment here without changing held items or bindings. Each season has its own draft on this device.'),guidance,form,source());
    panel.append(content);
    (root.querySelector('.section-intro')||root.firstElementChild)?.after(panel);
    load();
  }
  function mountBattle(root){
    const enemy=root.querySelector('select[data-enemy]'), second=root.querySelector('select[data-second]');
    const workspace=enemy?.closest('.rc514-pane');
    if(!workspace||!enemy||!second||root.querySelector('.s2-holo-battle'))return;
    const panel=node('details','',{class:'s2-combat-panel s2-holo-battle'});
    panel.append(node('summary','Holo-Battle Sim · Season 2'));
    const content=node('div','',{class:'s2-combat-content'}), stages=node('div','',{class:'s2-holo-stages'});
    const feedback=node('p','',{role:'status',class:'s2-combat-status'});
    for(const raw of holo.elements){
      const label=raw==='Lightning'?'Electric':raw;
      const matching=[...enemy.options].find(o=>o.value===label||label==='Electric'&&o.value==='Lightning');
      const b=node('button',label,{type:'button',class:'btn','aria-label':'Check '+label+' matchups'});
      if(!matching)b.disabled=true;
      else b.addEventListener('click',()=>{
        enemy.value=matching.value;
        second.value='';
        enemy.dispatchEvent(new Event('change',{bubbles:true}));
        feedback.textContent='Showing '+label+' type matchups.';
      });
      stages.append(b);
    }
    content.append(node('p','Choose a stage element to check type matchups. This does not simulate stage bonuses.'),stages,feedback,node('p',holo.assaultAlpha+' gains an Alpha Transformation in Assault, where Basic Attacks are boosted. This is not a separate Collection form.'),source());
    panel.append(content);workspace.prepend(panel);
  }
  const workshop=document.getElementById('items');
  if(workshop){
    // Don't wake global layout observers by building a hidden panel during Collection startup.
    const mountWhenVisible=()=>{
      if(workshop.classList.contains('hide'))return;
      observer.disconnect();
      mountWorkshop(workshop);
    };
    const observer=new MutationObserver(mountWhenVisible);
    observer.observe(workshop,{attributes:true,attributeFilter:['class']});
    mountWhenVisible();
  }
  const battle=document.getElementById('battle');
  if(battle){
    mountBattle(battle);
    new MutationObserver(()=>mountBattle(battle)).observe(battle,{childList:true});
  }
})();
