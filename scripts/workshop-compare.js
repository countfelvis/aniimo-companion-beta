/* Read-only Workshop preview. Never writes equipment, inventory, or saves. */
(()=>{
 const root=$('items'),dash=root?.querySelector('.equipment-dashboard');
 if(!dash)return;
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
 const make=(label)=>{const l=el('label',label),s=el('select','','input');l.append(s);return [l,s]};
 const ref='https://aniimoguide.com/held-items/';
 const shield='Waveguard Shield',ring='Ring of Tidal Surge',ocean="Ocean's Call";
 const gear={
  [shield]:['Hits can trigger an Ice Spike while the wearer is shielded.','waveguard-shield'],
  [ring]:['Benefits deployed Support or Regen Aniimo. At Legendary +15, its team bonus does not stack.','ring-of-tidal-surge'],
  [ocean]:['A guaranteed Water crit can make the wearer’s next skill crit. High crit rate alone does not qualify.','oceans-call'],
  'Spirited Feather':['A general REGEN option; no elemental trigger to maintain.','spirited-feather'],
  'Gargantuan Horn':['Straightforward BREAK investment without a shield condition.','gargantuan-horn'],
  'Ferocious Fang':['General damage option without a specific skill trigger.','ferocious-fang'],
  'Miraculous Fleece':['Healing option; look for a kit that regularly overheals.','miraculous-fleece']
 };
 const pick=c=>{
  const t=season2BuildSuggestions[c.name];
  return t?[t.item,(t.preview?'Provisional: ':'')+t.why,t.alternate]:null;
 };
 const box=el('details','','workshop-compare');
 box.append(el('summary','Compare held items'));
 const body=el('div','','workshop-compare-body'),fields=el('div','','workshop-compare-fields'),out=el('div','','workshop-compare-grid');
 const [whoLabel,who]=make('Aniimo form'),[ownLabel,own]=make('Owned alternative');
 fields.append(whoLabel,ownLabel);
 out.setAttribute('aria-live','polite');
 body.append(el('p','Preview only. Nothing is equipped or bound here.','muted'),fields,out);
 box.append(body);dash.before(box);
 const label=c=>displayName(c);
 const get=()=>data.creatures.find(c=>c.name===who.value);
 function card(k,item,c,note){
  const n=el('article','','workshop-compare-card');
  n.append(el('small',k,'muted'),el('strong',item||'None'));
  if(item){
   const owned=Number(data.items[item]||0),count=Math.max(0,available(item));
   const stock=hasBinding(c,item)?'Bound to this Aniimo':count?count+' free · '+owned+' owned':owned?'All copies bound elsewhere':'Not owned';
   n.append(el('span',stock,'workshop-compare-stock'));
   const info=gear[item];
   if(info)n.append(el('p',info[0]));
   if(note)n.append(el('p',note,'muted'));
   if(!info&&!note)n.append(el('p','Check the item’s in-game trigger before switching.','muted'));
   if(info){const a=el('a','Item details ↗');a.href=ref+info[1];a.target='_blank';a.rel='noopener noreferrer';n.append(a);}
  }else if(note)n.append(el('p',note,'muted'));
  return n;
 }
 function draw(){
  const c=get();if(!c)return;
  const rec=pick(c),suggested=rec?.[0]||c.ideal||'';
  const current=displayBinding(c)||'';
  out.replaceChildren(card('Current binding',current,c,current?'':'No held item recorded for this form.'),
   card('Suggested to try',suggested,c,rec?.[1]||(!suggested?'No recommendation for this form yet.':'')),
   card('Owned alternative',own.value,c,own.value?'':'Choose a different owned item to compare.'));
 }
 function choices(keep=''){
  const c=get();if(!c)return;
  const rec=pick(c),suggested=rec?.[0]||c.ideal;
  const current=displayBinding(c);
  const items=Object.keys(data.items).filter(i=>data.items[i]>0&&i!==current&&i!==suggested).sort((a,b)=>
   Number(available(b)>0||hasBinding(c,b))-Number(available(a)>0||hasBinding(c,a))||a.localeCompare(b));
  const selected=items.includes(keep)?keep:items.includes(rec?.[2])&&(available(rec[2])>0||hasBinding(c,rec[2]))?rec[2]:'';
  own.replaceChildren(new Option(items.length?'Choose an item':'No other owned gear',''),...items.map(i=>new Option(i,i)));
  own.disabled=!items.length;own.value=selected;draw();
 }
 function init(){
  const keep=who.value,eligible=data.creatures.filter(c=>!isIrisForm(c.name));
  const group=(name,list)=>{const g=el('optgroup');g.label=name;for(const c of list)g.append(new Option(label(c),c.name));return g};
  const sort=(a,b)=>label(a).localeCompare(label(b));
  const caught=eligible.filter(c=>c.caught).sort(sort),remaining=eligible.filter(c=>!c.caught).sort(sort);
  who.replaceChildren(...(caught.length?[group('Caught',caught)]:[]),group('Other forms',remaining));
  who.value=eligible.some(c=>c.name===keep)?keep:caught.find(c=>formFor(c.name)?.species==='Frostwingel')?.name||'Frostwingel';
  if(!who.value&&eligible.length)who.value=eligible[0].name;
  choices(own.value);
 }
 who.onchange=()=>choices();own.onchange=draw;
 box.addEventListener('toggle',()=>{if(box.open)init()});
 const list=$('itemlist');
 let pending=false;
 new MutationObserver(()=>{if(!box.open||pending)return;pending=true;requestAnimationFrame(()=>{pending=false;if(box.open)init()})}).observe(list,{childList:true});
})();
