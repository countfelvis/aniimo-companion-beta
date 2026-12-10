/* Qualitative fight plan, using only saved roster members and equipped moves. */
(()=>{
 const add=(tag,copy,cls)=>{const n=document.createElement(tag);if(copy)n.textContent=copy;if(cls)n.className=cls;return n};
 const might=m=>parseFloat(m?.might)||0;
 const name=c=>displayName(c);
 function analyze(c,enemy){
  const typing=elementsFor(c), role=(personalityRole(c.name)||'').toUpperCase();
  const seen=matchupLoadout(c);
  const value=m=>rc52CounterScore(typing,enemy,elementChart,[m.element]);
  const moves=seen.moves.filter(m=>might(m)>0).flatMap(m=>{const v=value(m);return v?[{m,c,edge:v.attack}]:[]});
  const attack=moves.length?Math.max(...moves.map(x=>x.edge)):null;
  const danger=rc52CounterScore(typing,enemy,elementChart)?.danger;
  return {c,role,seen,moves,attack,danger};
 }
 const bText=m=>/\b(?:deals?|extra|additional|bonus|increases?)\b[^.!?]{0,50}\bbreak (?:damage|efficiency|buildup)\b/i.test(m.description||'');
 function swap(current,enemy){
  const count=(xs,test)=>xs.filter(test).length;
  const metrics=xs=>[count(xs,x=>x.attack>0),count(xs,x=>x.danger>0),count(xs,x=>x.role==='BREAK'&&x.moves.some(y=>y.m.category==='Combat skill'&&y.edge>=0))];
  const before=metrics(current);
  if(before[0]&&before[1]<2&&before[2])return null;
  const ids=new Set(current.map(x=>x.c.name));
  const candidates=data.creatures.filter(c=>c.caught&&!ids.has(c.name)&&!isIrisForm(c.name)).map(c=>analyze(c,enemy)).filter(x=>x.danger!=null&&x.attack!=null);
  let best=null;
  for(const incoming of candidates){
   for(const outgoing of current.length<4?[null]:current){
    const next=current.filter(x=>x!==outgoing).concat(incoming),after=metrics(next);
    if(after[0]<before[0]||after[2]<before[2]||after[1]>before[1])continue;
    const gain=(!before[0]&&after[0]?4:0)+(!before[2]&&after[2]?3:0)+(before[1]>=2?(before[1]-after[1])*2:0);
    if(!gain)continue;
    const lost=outgoing&&outgoing.role&&!next.some(x=>x.role===outgoing.role)?outgoing.role:'';
    const score=gain-(lost?0.75:0);
    if(best&&score<=best.score)continue;
    const why=[];
    if(!before[0]&&after[0])why.push('adds favorable equipped offense');
    if(!before[2]&&after[2])why.push('adds a Break-role Aniimo with a usable attack');
    if(before[1]>after[1])why.push('reduces vulnerable members from '+before[1]+' to '+after[1]);
    const trade=outgoing?(lost?'You lose your only '+lost+' slot.':'Keeps your role coverage; you give up '+name(outgoing.c)+' and its loadout.'):'Uses an empty slot; no team member is removed.';
    best={score,title:outgoing?'Try '+name(incoming.c)+' for '+name(outgoing.c):'Try adding '+name(incoming.c),why:why.join('; '),trade};
   }
  }
  return best;
 }
 window.aniimoFightPlan=(result,roster,foes)=>{
  if(foes.length!==1||!roster?.members?.length||roster.members.length>4||new Set(roster.members).size!==roster.members.length)return;
  const enemy=foes[0],team=roster.members.map(id=>data.creatures.find(c=>c.name===id&&c.caught)).filter(Boolean).map(c=>analyze(c,enemy.el));
  const known=team.filter(x=>x.danger!=null);
  if(!known.length)return;
  const panel=add('section','','fight-plan');panel.setAttribute('aria-label','Fight plan');panel.dataset.roster=JSON.stringify(roster);
  panel.append(add('h3','Fight plan'),add('p',roster.name+' vs. '+enemy.label,'muted'));
  const grid=add('ol','','fight-plan-steps');
  const step=(label,title,detail)=>{const li=add('li');li.append(add('small',label,'muted'),add('strong',title),add('p',detail));grid.append(li)};
  const lead=[...known].sort((a,b)=>a.danger-b.danger||(b.attack??-3)-(a.attack??-3))[0];
  step('Lead',name(lead.c),lead.danger>0?'All known leads are vulnerable. Start with the least exposed option.':lead.danger<0?'Resists the selected opponent typing best among your roster.':'No net weakness to the selected opponent typing.');
  const acts=known.flatMap(x=>x.moves).filter(x=>/combat skill/i.test(x.m.category)&&x.edge>=0);
  const breakers=acts.filter(x=>bText(x.m)||known.find(k=>k.c===x.c).role==='BREAK')
   .sort((a,b)=>Number(bText(b.m))-Number(bText(a.m))||b.edge-a.edge||might(b.m)-might(a.m));
  const hit=breakers[0];
  step('Build Break',hit?hit.m.name:'No clear Break move recorded',hit?name(hit.c)+(bText(hit.m)?' · equipped skill lists a Break effect.':' · equipped attack on a Break-role Aniimo.'):'Check your Breaker’s saved combat skills. Resisted moves aren’t suggested here.');
  const burst=known.flatMap(x=>x.moves).filter(x=>x.edge>=0).sort((a,b)=>b.edge-a.edge||Number(b.m.category==='Ultimate')-Number(a.m.category==='Ultimate')||might(b.m)-might(a.m))[0];
  step('During Break',burst?burst.m.name:'No reliable burst pick',burst?name(burst.c)+' · '+(burst.edge>0?'favorable element':'neutral element')+'. Use when '+(burst.m.category==='Ultimate'?'your Ultimate is ready.':'the skill is ready.'):'Record a non-resisted damage skill or Ultimate to see a pick.');
  panel.append(grid);
  const gapNote=team.length!==roster.members.length||known.length!==roster.members.length;
  const pending=known.some(x=>!x.seen.hasGuide||x.seen.missingSlots);
  const change=!gapNote&&swap(known,enemy.el);
  if(change){
   const box=add('div','','fight-plan-swap');
   box.append(add('small','Optional roster change','muted'),add('strong',change.title),add('p','Gain: '+change.why+'.'),add('p',change.trade,'muted'));panel.append(box);
  }else if(!gapNote&&!pending){
   panel.append(add('p','No clearly better swap from your caught Aniimo’s recorded loadouts.','muted'));
  }
  if(gapNote||pending)panel.append(add('p','Some roster members or skill slots are unrecorded. The plan only uses known data.','muted'));
  panel.append(add('p','Uses enemy typing and your saved loadouts, not simulated damage. Preview only.','muted'));
  result.append(panel);
 };
})();
