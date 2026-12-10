/* Season 2 alternate Nova forms. Form-specific references, never inherited from Prismana. */
(()=>{
 const c=globalThis.ANIIMO_CATALOG;
 const stat=(HP,ATK,REGEN,BREAK,pdef,mdef)=>({HP,ATK,REGEN,BREAK,'P.DEF':pdef,'M.DEF':mdef});
 const rows=[
  ['Malevsera','Seacliff',1042301,['Ice','Lightning'],'BREAK',113,'Frostbound Reaches','',
   'Evolve Seacliff Malangel on the Icewind Coast at level 62 with 1 Freeze Stone.'],
  ['Wavwal','Tempest',1046301,['Ice','Rock'],'REGEN',115,'Icewind Coast','Look for it during a windstorm.',
   'Raise Tempest Cheekie to level 62, use Cheekie to defeat another Cheekie, and evolve during stormy weather with 1 Freeze Stone.'],
  ['Tempelody','Coraldune',1064301,['Water'],'REGEN',117,'Sunset Shoals','Use Area Rewind at a Vein Coral to return to the earlier Sunset Shoals.',
   'Raise Coraldune Tempecho to level 62, restore a Vein Coral, and use 1 Wave Stone.'],
  ['Jargoyle','Snowfield',1066301,['Rock','Ice'],'SUPPORT',119,'Tidehaze Isle','Look for it in snowy weather or snowy terrain.',
   'Evolve Snowfield Jarley in snowy weather at level 62 with 1 Loam Stone.'],
  ['Stashix','Coraldune',1068301,['Water','Rock'],'BREAK',125,'Sunset Shoals','Use Area Rewind at a Vein Coral to return to the earlier Sunset Shoals.',
   'Raise Coraldune Tressix to level 62, defeat an Alpha Stashix, and use 1 Loam Stone.'],
  ['Stashix','Nighttime',1068302,['Dark','Rock'],'BREAK',125,'Sunset Shoals','Look for it at night.',
   'Raise Nighttime Tressix to level 62, defeat an Alpha Stashix, and evolve at night with 1 Loam Stone.'],
 ];
 const trait=(name,element,description)=>['trait',name,'Passive trait',element,null,null,null,null,description];
 const attack=(element,cooldown=0.3)=>['attack','ATK','Basic attack',element,6,0,cooldown,null,element==='Water'?'Strikes from range with Water.':'Strikes at close range with '+(element==='Rock'?'Earth':element)+'.'];
 const move=(id,name,element,might,ep,cooldown,description)=>[id,name,'Combat skill',element,might,ep,cooldown,null,description];
 const ult=(name,element,might,cooldown,description,cost=100)=>['ultimate',name,'Ultimate',element,might,null,cooldown,cost,description];
 const stashixCommon=[
  trait('Gold Rush','Rock','Alternating attacks drops coins. Picking them up stacks a BREAK efficiency bonus.'),
  attack('Rock'),
  move('coin-swipe','Coin Swipe','Rock',25,10,1,'Charges in for three slashes and drops three coins from targets it hits.'),
  move('make-way','Make Way!','Rock',20,20,15,'Slams the ground and stuns nearby targets for 2.5 seconds.'),
  move('no-quarter','No Quarter','Rock',60,20,1,'Hits twice in a close-range sweep, or spends Gold Rush stacks to fire coins at a distant target.'),
 ];
 const stashixUlt='Calls three Tressix to attack and collect coins that boost Stashix’s BREAK efficiency.';
 const kits={
  1042301:[[99,84,89,106,70,98],[
   trait('Vicious Streak','Ice','Missing HP raises BREAK efficiency by up to 50%; the bonus peaks at half HP.'),
   attack('Ice'),
   move('claws-out','Claws Out','Ice',30,10,0.1,'Strikes repeatedly with its claws.'),
   move('unmasked','Unmasked','Ice',55,20,10,'Enters Umbral for Ice Boost and spends HP or shield charge when casting above half HP. Recast to burst and gain a shield.'),
   move('fiendish-hustle','Fiendish Hustle','Ice',25,10,1,'Lunges at a target and strikes.'),
   move('volt-hustle','Volt Hustle','Lightning',15,10,1,'Lunges forward and slows a hit target by 25% for 5 seconds.'),
   ult("Fiend's Verdict",'Ice',155,8,'A claw combo finishes targets below 10% HP, except Alpha and Omega enemies.')
  ]],
  1046301:[[110,88,105,50,100,89],[
   trait('Cold Current','Ice','Shielded Ice allies recover Energy faster.'),
   attack('Ice'),
   move('slam-shut','Slam Shut','Ice',40,15,5,'Crashes down for area damage. Wave Surge adds an ice prison that lasts up to 8 seconds; recast to remove it.'),
   move('tusks-first','Tusks First','Ice',30,0,18,'Charges through enemies, knocks them back, and grants Wave Surge.'),
   move('sand-surge','Sand Surge','Rock',10,0,18,'Charges and knocks enemies back, clears negative effects, and grants Wave Surge.'),
   move('cold-snap','Cold Snap','Ice',30,15,1,'Shatters a ring of ice; with Wave Surge it also shields Wavwal and restores Energy.'),
   ult('Weather the Storm','Ice',0,20,'Shields allies for 20 seconds and immediately restores Energy.')
  ]],
  1064301:[[100,101,100,50,88,90],[
   trait('Tidal Echo','Water','Water allies’ critical hits build Wavenotes. Tempelody spends notes through skill hits to recover Energy.'),
   attack('Water',null),
   move('call-and-response','Call and Response','Water',20,null,null,'A musical note can bounce up to three times, damaging the target and healing Tempelody on its return.'),
   move('undertow','Undertow','Water',27,10,8,'Pulls targets toward the center of a damaging wave.'),
   move('rippling-riff','Rippling Riff','Water',38,15,12,'Places a note that repeatedly damages nearby enemies.'),
   move('breaking-wave','Breaking Wave','Water',27,10,null,'Slams the ground, sending out a wave that knocks enemies back and leaves a pool of water.'),
   ult("For Old Times' Sake",'Water',null,20,'Restores Energy and creates a Music Hall that boosts Energy Recharge.')
  ]],
  1066301:[[100,107,95,50,76,95],[
   trait('Shard by Shard','Rock','Using a different skill from the previous cast builds Pottery Shards, up to six.'),
   attack('Rock'),
   move('every-piece-counts','Every Piece Counts','Rock',0,0,30,'Spends Pottery Shards to increase the active ally’s Earth damage.'),
   move('jarring-blow','Jarring Blow','Rock',20,10,20,'A charged pot slam spends Pottery Shards for a longer stun.'),
   move('grapple-and-go','Grapple and Go','Rock',28,10,8,'Aims and pulls Jargoyle toward an enemy, hitting anything in its path.'),
   move('freezing-grapple','Freezing Grapple','Ice',10,10,15,'Grapples to the target, freezing it for 2.5 seconds and damaging enemies along the way.'),
   ult('Got You Covered','Rock',50,30,'Knocks enemies back, fills Pottery Shards, and creates a projectile-blocking barrier with an Earth damage boost for allies.')
  ]],
  1068301:[[110,85,85,105,80,80],[
   ...stashixCommon,
   move('rock-the-reef','Rock the Reef','Water',20,20,null,'Leaps into a ground slam that slows nearby enemies by 30% for 10 seconds.'),
   ult('All Hands on Deck','Rock',null,8,stashixUlt)
  ]],
  1068302:[[110,85,85,105,80,80],[
   ...stashixCommon,
   move('youve-been-warned',"You've Been Warned",'Dark',20,20,18,'Leaps into a ground slam that cuts nearby enemies’ damage by 40% for 6 seconds.'),
   ult('All Hands on Deck','Rock',null,8,stashixUlt)
  ]],
 };
 for(const [species,label,gameFormId,elements,combatRole,number,location,condition,evolution] of rows){
  const id=species+'-'+label.toLowerCase(), slug=id.toLowerCase();
  if(Object.hasOwn(c.companionForms,id))throw Error('Duplicate Season 2 variant '+id);
  const reference='https://aniidex.com/aniimo/'+species.toLowerCase()+'/?form='+gameFormId;
  const guide='https://aniimoguide.com/aniidex/'+slug;
  const [stats,skills]=kits[gameFormId];
  c.companionForms[id]={species,label,gameFormId,elements,combatRole,prismana:false,stage:'Nova',alphaEligible:false,catalogAddedIn:2,catalog:[number,'Whisperwake Isles'],baseStats:stat(...stats)};
  c.artManifest[id]={Basic:'assets/portraits-hd/'+slug+'-season2.webp'};
  c.acquisitionReference[id]=[
   {kind:'habitat',location,detail:condition,source:guide,verification:'community'},
   {kind:'evolution',detail:evolution,source:reference,verification:'community'}
  ];
  c.aniimoSkillDatabase.forms[id]={formId:id,source:[1064301,1068301].includes(gameFormId)?guide:reference+'&tab=abilities',status:'published-form-reference',
   skills:skills.map(([key,name,category,element,might,ep,cooldown,ultimateCost,description])=>({id:slug+'-'+key,name,category,element,might,ep,cooldown,ultimateCost,description}))};
 }
})();
