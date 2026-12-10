/* Released Basic Nova forms. Route and combat references follow the exact form, not its Prismana sibling. */
(()=>{
 const c=globalThis.ANIIMO_CATALOG;
 const stat=(ATK,REGEN,BREAK,pdef,mdef,HP)=>({ATK,REGEN,BREAK,'P.DEF':pdef,'M.DEF':mdef,HP});
 const habitat=(location,detail='')=>({kind:'habitat',location,detail});
 const evolve=detail=>({kind:'evolution',detail});
 const move=(id,name,element,might,ep,cooldown,description)=>({id,name,category:'Combat skill',element,might,ep,cooldown,description});
 const trait=(id,name,element,description)=>({id,name,category:'Passive trait',element,description});
 const attack=(element,description)=>({id:'attack',name:'ATK',category:'Basic attack',element,might:6,ep:0,cooldown:0.3,description});
 const ult=(id,name,element,might,cooldown,description)=>({id,name,category:'Ultimate',element,might,cooldown,ultimateCost:100,description});
 const official='https://www.aniimo.com/newslist/detail/100386';
 const rows=[
  ['Frostwingel',1042400,null,'Ice','DPS',[
    {kind:'handbook',event:'Season 2 Part 1',detail:'Companion Handbook rewards include Frostwingel. The Advanced Handbook’s Perfect Potential Prismana is a separate form.', source:official, seasonEntryId:'frostwingel'},
    evolve('Raise Malangel to level 62 and obtain a Frostwingel Soul.')
   ],'chilling-light'],
  ['Malevsera',1042300,113,'Ice','BREAK',[habitat('Tidehaze Isle'),evolve('Evolve Malangel at level 62 with 1 Freeze Stone.')],'halo'],
  ['Wavwal',1046300,115,'Ice','REGEN',[habitat('Icewind Coast'),evolve('Raise Cheekie to level 62, defeat another Cheekie with it, and use 1 Freeze Stone.')],'silence'],
  ['Jartillary',1066400,120,'Rock','DPS',[habitat('Tidehaze Isle','Look for it at low tide at night once the fog clears.'),evolve('Raise Jarley to level 62, defeat an Alpha Jartillary, and use 1 Loam Stone.')],'dark-pot'],
  ['Streap',1067300,122,'Fire','SUPPORT',[habitat('Frostbound Reaches'),evolve('Raise Stroop to level 62, use Scalding Steam three times, and use 1 Blaze Stone.')],'dazzling'],
  ['Stromp',1067400,123,'Fire','BREAK',[evolve('Raise Stroop to level 62 and defeat an Omega Stromp.')],'thunder'],
  ['Stashix',1068300,125,'Rock','BREAK',[habitat('Sunset Shoals'),evolve('Raise Tressix to level 62 and defeat an Alpha Stashix.')],'full-speed'],
  ['Jargoyle',1066300,119,'Rock','SUPPORT',[habitat('Tidehaze Isle'),evolve('Evolve Jarley at level 62 with 1 Loam Stone.')],null,stat(107,95,50,76,95,100),[
    trait('shards','Shard by Shard','Rock','Alternating skills across the party builds Pottery Shards.'),
    attack('Rock','A close-range Earth strike.'),
    move('piece','Every Piece Counts','Rock',0,0,30,'Spends Pottery Shards to boost the active ally’s Earth damage.'),
    move('blow','Jarring Blow','Rock',20,10,20,'A charged pot slam spends Pottery Shards to stun.'),
    move('grapple','Grapple and Go','Rock',28,10,8,'Aim and grapple toward a target, striking enemies along the way.'),
    ult('cover','Got You Covered','Rock',50,30,'Builds a projectile-blocking barrier that knocks enemies back, grants max Pottery Shards, and boosts Earth damage for allies inside.')
   ]],
  ['Tempelody',1064300,117,'Water','REGEN',[evolve('Raise Tempecho to level 62 and restore a Vein Coral as part of its evolution route.')],null,stat(101,100,50,88,90,100),[
    trait('echo','Tidal Echo','Water','Water allies’ critical hits build Wavenotes; hitting enemies with skills spends notes to restore Energy.'),
    attack('Water','A ranged Water strike.'),
    move('response','Call and Response','Water','30 / segment',0,18,'A bouncing note damages its target and heals Tempelody when it returns.'),
    move('undertow','Undertow','Water',27,10,8,'Draws enemies toward the center of a damaging wave.'),
    move('riff','Rippling Riff','Water',38,15,12,'Places a note that deals area damage in repeated ripples.'),
    ult('old-times',"For Old Times' Sake",'Water',0,20,'Restores Energy and creates a Music Hall that boosts Energy Recharge.')
   ]]
 ];
 for(const [name,gameFormId,number,element,combatRole,acquisition,uniqueId,baseStats,skills] of rows){
   const slug=name.toLowerCase(), id=name+'-basic';
   if(Object.hasOwn(c.companionForms,id))throw Error('Duplicate Basic Nova form '+id);
   const sibling=c.companionForms[name];
   const baseline=name==='Stashix'?'https://aniimoguide.com/aniidex/stashix':'https://aniidex.com/aniimo/'+slug+'/';
   const source=name==='Stashix'?baseline:baseline+'?tab=abilities';
   c.companionForms[id]={species:name,label:'Basic',prismana:false,stage:'Nova',alphaEligible:false,catalogAddedIn:2,elements:[element],gameFormId,combatRole,
    catalog:[number,name==='Frostwingel'?'Seasonal Keepsakes':'Whisperwake Isles'],baseStats:baseStats||sibling.baseStats};
   c.artManifest[id]={Basic:'assets/portraits-hd/'+slug+'-season2-basic.webp'};
   c.acquisitionReference[id]=acquisition.map(r=>({source:baseline,verification:'community',...r}));
   const changes=name==='Stromp'?{waves:{cooldown:1},ram:{cooldown:1},fountain:{might:0,cooldown:12},eruption:{ultimateCost:100,cooldown:15}}
     :name==='Wavwal'||name==='Malevsera'?{attack:{might:6,cooldown:0.3}}:{};
   const inherited=skills||c.aniimoSkillDatabase.forms[name].skills.filter(s=>s.id!==slug+'-prismana-'+uniqueId).map(s=>{
       const key=s.id.replace(slug+'-prismana-','');
       return {...s,...changes[key],id:key};
   });
   c.aniimoSkillDatabase.forms[id]={formId:id,source,status:'published-form-reference',skills:inherited.map(s=>({...s,id:slug+'-basic-'+s.id}))};
 }
})();
