/* Verified Nova Prismana only. Stable Collection keys are separate from the game form IDs. */
(()=>{
 const c=globalThis.ANIIMO_CATALOG;
 const season=globalThis.ANIIMO_SEASONS.seasons.find(s=>s.id==='season-2');
 const stat=(ATK,REGEN,BREAK,pdef,mdef,HP)=>({ATK,REGEN,BREAK,'P.DEF':pdef,'M.DEF':mdef,HP});
 const trait=(id,name,e,text)=>[id,name,'Passive trait',e,null,null,null,null,text];
 const attack=e=>['attack','ATK','Basic attack',e,6,0,0.3,null,'A close-range '+(e==='Rock'?'Earth':e)+' strike.'];
 const move=(id,name,e,m,ep,cd,text)=>[id,name,'Combat skill',e,m,ep,cd,null,text];
 const ult=(id,name,e,m,cost,cd,text)=>[id,name,'Ultimate',e,m,null,cd,cost,text];
 const rows=[
  {name:'Frostwingel',entryId:'frostwingel',formId:1042401,role:'DPS',number:null,region:'Seasonal Keepsakes',
   stats:{ATK:129,REGEN:100,BREAK:50,'P.DEF':60,'M.DEF':89,HP:93},
   skills:[
    ['ward','Glacial Ward','Passive trait','Ice',null,null,null,null,'Basic attacks stack Frostmark; detonating marks with skills grants a shield.'],
    ['attack','Attack','Basic attack','Ice',6,0,0.3,null,'A ranged Ice strike.'],
    ['iceburst','Iceburst','Combat skill','Ice',67,20,1,null,'Creates an ice crystal that hits nearby enemies and can detonate Frostscar for extra damage.'],
    ['barrage','Icicle Barrage','Combat skill','Ice',60,20,12,null,'Boosts Ice damage and sends out repeated volleys that apply Frostscar.'],
    ['whiteout','Whiteout','Combat skill','Ice',110,20,15,null,'A blizzard slows enemies. Detonating Frostmark adds damage and can freeze targets.'],
    ['chilling-light','Chilling Light','Combat skill','Light',10,10,25,null,'Fires three radiant spikes that apply Lockdown.'],
    ['squall','Biting Squall','Ultimate','Ice',170,null,10,100,'A damaging squall slows nearby enemies and stacks Frostmark.']
   ]},
  {name:'Malevsera',entryId:'malevsera-prismana',formId:1042302,role:'BREAK',number:113,region:'Whisperwake Isles',
   stats:{ATK:84,REGEN:89,BREAK:106,'P.DEF':70,'M.DEF':98,HP:99},
   skills:[
    ['streak','Vicious Streak','Passive trait','Ice',null,null,null,null,'Break Efficiency rises as HP falls, peaking at half health.'],
    ['attack','Attack','Basic attack','Ice',6,0,null,null,'A close-range Ice strike.'],
    ['claws','Claws Out','Combat skill','Ice',30,10,0.1,null,'Attacks with a series of claw strikes.'],
    ['unmasked','Unmasked','Combat skill','Ice',55,20,10,null,'Enter Umbral to boost Ice damage. Cast again to exit, strike nearby enemies and gain a shield. Skills can consume HP or shield while Umbral is active.'],
    ['fiendish','Fiendish Hustle','Combat skill','Ice',25,10,1,null,'Lunges at the target and strikes.'],
    ['halo','Halo Hustle','Combat skill','Light',15,10,1,null,'Dashes into a Light attack that cuts healing received by enemies hit.'],
    ['verdict',"Fiend's Verdict",'Ultimate','Ice',155,null,8,100,'A flurry of claw strikes. The last hit finishes targets under 10% HP, excluding Alpha and Omega enemies.']
   ]},
  {name:'Scrubbit',entryId:'scrubbit-prismana',formId:1054304,role:'BREAK',number:17,region:'Whisperwake Isles',stats:stat(88,85,107,70,80,112),skills:[
   trait('sludge','Sludge Clearing','Water','The last basic hit marks the far side. Striking that side with a skill removes the mark, deals extra damage and applies Water Debuff.'),
   attack('Water'), move('kicks','Limber-Up Rapid Kicks','Water',30,15,1,'Flying kicks deal damage and restore a little HP.'),
   move('leaf-strike','Back-Pounding Leaf Strike','Water',30,10,3,'A forward rush launches the target.'),
   move('baths','Frogs Love Baths','Water',120,40,1,'A three-hit leaf swing spends Water Debuff for higher Might.'),
   move('lumin','Lumin Leaf Strike','Light',30,10,18,'Rushes forward with a rising slash that stuns targets hit.'),
   ult('shockwave','Bath Shockwave','Water',152,100,8,'Sends waves forward and grants Scrubbit a shield.')]},
  {name:'Squashel',entryId:'squashel-prismana',formId:1051203,role:'BREAK',number:48,region:'Breezy Plains',stats:stat(82,88,108,80,80,110),skills:[
   trait('raging','Raging Fire','Fire','Squashel’s passive trait; see the source for the current effect.'),
   attack('Fire'),move('fruit','Fruit Shot','Fire',38,15,1,'Throws a flaming fruit that scatters fragments and marks targets.'),
   move('tail','Heavy Tail Strike','Fire',40,20,12,'Consumes a Fruit mark for a stronger hit that launches and stuns.'),
   move('fists','Blazing Fist Barrage','Fire',[42,42],[30,0],1,'Two punches can consume a Fruit mark and turn the next basic attack into Punch Rush.'),
   move('emberfruit','Emberfruit Toss','Fire',65,15,8,'Marks nearby enemies on impact and leaves a burning area.'),
   ult('rush','Blazing Rush','Fire',209,100,8,'A heavy strike erupts into waves of flame.')]},
  {name:'Eklue',entryId:'eklue-prismana',formId:1044303,role:'SUPPORT',number:32,region:'Breezy Plains',stats:stat(120,91,49,83,67,100),skills:[
   trait('storm','Judgment Storm','Wind','Applying a debuff with a skill increases the party’s Wind boost.'),
   attack('Wind'),move('arc','Arc Strike','Wind',20,10,15,'Sweeps in an arc and stuns marked targets.'),
   move('detect','Detect Weakness','Wind',0,0,15,'Keep a weak point centered to mark the target and reduce its critical resistance.'),
   move('tactical','Tactical Kick','Wind',45,20,1,'A jumping kick slows the target before Eklue retreats to its starting point.'),
   move('shadow','Swift Shadow Kick','Dark',45,20,18,'Dashes in, kicks, then retreats, draining Energy from the target.'),
   ult('target','Target Weakness','Wind',0,100,8,'Marks targets in view and lowers Wind resistance.')]},
  {name:'Wavwal',entryId:'wavwal-prismana',formId:1046302,role:'REGEN',number:115,region:'Whisperwake Isles',stats:stat(88,105,50,100,89,110),skills:[
   trait('current','Cold Current','Ice','Shielded Ice allies regenerate Energy faster.'),
   ['attack','ATK','Basic attack','Ice',null,0,null,null,'A basic Ice strike.'],move('slam','Slam Shut','Ice',40,15,5,'An area slam traps the target in ice during Wave Surge; recast to dispel it.'),
   move('tusks','Tusks First','Ice',30,0,18,'A knockback charge that grants Wave Surge.'),
   move('snap','Cold Snap','Ice',30,15,1,'Shatters a ring of ice. Wave Surge adds a shield and restores Energy.'),
   move('silence','Silence Falls','Ice',30,15,5,'Leaps and slams; with Wave Surge active, the hit also silences.'),
   ult('weather','Weather the Storm','Ice',0,100,20,'Shields allies and immediately restores Energy.')]},
  {name:'Streap',entryId:'streap-prismana',formId:1067301,role:'SUPPORT',number:122,region:'Whisperwake Isles',stats:stat(108,90,50,88,83,103),skills:[
   trait('furnace','Steam Furnace','Fire','Fire Debuff applied by teammates gives Streap Thermal Pressure stacks.'),
   attack('Fire'),move('cinder','Cinderflame Charge','Fire',20,20,20,'A Fire charge grants a shield when it hits a sufficiently Fire-debuffed target.'),
   move('orb','Searing Orb','Fire',10,10,1,'A rolling Fire orb hits along its path, applies Fire Debuff and builds Thermal Pressure.'),
   move('trail','Flaming Trail','Fire',30,0,20,'Pulls enemies into a Fire burst and spends pressure stacks to boost the party’s Fire damage over time.'),
   move('dazzling','Dazzling Charge','Fire',20,20,20,'A charge stuns targets with enough stacks of Fire Debuff.'),
   ult('rush','Scorching Rush','Fire',100,100,40,'Draws targets along a blazing advance, then explodes, applies Fire Debuff and boosts team Fire damage.')]},
  {name:'Jartillary',entryId:'jartillary-prismana',formId:1066401,role:'DPS',number:120,region:'Whisperwake Isles',stats:stat(121,90,50,60,90,98),skills:[
   trait('assembly','Flexible Assembly','Rock','Changing combat mode grants a temporary damage boost.'),
   attack('Rock'),move('shards','Shards of Fury','Rock',60,20,1,'Suppression Mode: whirling pottery shards hit nearby enemies and reduce Earth resistance.'),
   move('mudfist','Mudfist Flurry','Rock',20,10,5,'Suppression Mode: a spinning attack switches to Bombardment and boosts damage against Broken targets.'),
   move('pottery','Pottery Onslaught','Rock',20,10,5,'Suppression Mode: a stomp switches to Bombardment and boosts damage.'),
   move('dark-pot','Dark Pot Assault','Dark',18,10,12,'Suppression Mode: a Dark stomp switches to Bombardment and grants brief Super Armor.'),
   ult('cannon','Overcharged Pot Cannon','Rock',185,100,8,'Enters Bombardment Mode and fires repeated heavy shots.')]},
  {name:'Stashix',entryId:'stashix-prismana',formId:1068303,role:'BREAK',number:125,region:'Whisperwake Isles',alternateSource:true,stats:stat(85,85,105,80,80,110),skills:[
   trait('gold','Gold Rush','Rock','Alternating skills drops coins; picking them up builds Break Efficiency.'),
   ['attack','ATK','Basic attack','Rock',6,0,null,null,'A close-range Earth strike.'],
   move('coin','Coin Swipe','Rock',25,10,null,'A charging flurry causes targets to drop coins.'),
   move('make-way','Make Way!','Rock',20,20,null,'Leaps and slams down, stunning nearby targets.'),
   move('quarter','No Quarter','Rock',60,20,null,'Sweeps nearby enemies twice or spends Gold Rush stacks to fire coins at a distant target.'),
   move('full-speed','Full Speed Ahead!','Fire',20,20,null,'A ground slam grants a movement and damage boost.'),
   ult('all-hands','All Hands on Deck','Rock',12,null,null,'Summons Tressix that attack and collect coins to increase Break Efficiency.')]},
  {name:'Stromp',entryId:'stromp-prismana',formId:1067401,role:'BREAK',number:123,region:'Whisperwake Isles',alternateSource:true,stats:stat(83,83,106,105,70,100),skills:[
   trait('spin','Blazing Spin','Fire','Skills can start Spin, which damages nearby enemies with Fire.'),
   ['attack','ATK','Basic attack','Fire',6,0,null,null,'A close-range Fire strike.'],
   move('waves','Scorching Wave Surge','Fire',60,20,null,'Sends out heat waves and consumes Spin stacks for extra Break damage.'),
   move('ram','Blazing Ram','Fire',38,15,null,'Charges through targets and can add a Spin stack.'),
   move('fountain','Lava Fountain','Fire',null,20,null,'Grants a Fire shield.'),
   move('thunder','Thunderous Charge','Lightning',38,15,null,'A Lightning charge changes the next Spin hit’s element and can paralyze.'),
   ult('eruption','Molten Eruption','Fire',80,null,null,'Damages nearby enemies and leaves magma pools around Stromp.')]}
 ];
 for(const {name,entryId,formId,role,number,region,stats,skills,alternateSource} of rows){
   const e=season.entries.find(entry=>entry.id===entryId&&entry.status==='verified'&&entry.collectionId===name);
   if(!e)continue; // Preview-only records must not become catchable by accident.
   const slug=name.toLowerCase();
   const source=alternateSource?'https://aniimoguide.com/aniidex/'+slug+'-prismana':'https://aniidex.com/aniimo/'+slug+'/?form='+formId+'&tab=abilities';
   c.base.push([name,null,0]);
   c.companionForms[name]={species:name,label:'Prismana',prismana:true,stage:'Nova',alphaEligible:false,catalogAddedIn:2,elements:[...e.elements],gameFormId:formId,combatRole:role,catalog:[number,region],baseStats:stats};
   c.aniilogCatalog[name]??=[number,region];
   const regional=e.acquisitionKind==='regional',seasonal=e.acquisitionKind==='seasonal';
   const area=regional?season.regions.find(r=>r.id===e.encounter?.regionId)?.name:'';
   c.acquisitionReference[name]=[{kind:regional?'permanent-bloom':seasonal?'event-bloom':e.acquisitionKind,event:regional?'Prismana Flow':seasonal?'Season 2 Part 1 · Vein Abundance':'Season 2 Part 1',
      location:regional?area:seasonal?e.regions.join(' / '):'',
      detail:regional?'Nurture the ecosystem to trigger Prismana Flow. Location is area-level, not an exact spawn pin.':seasonal?'Nurture during this form’s Vein Abundance windows. Requires Student II.':e.detail+' Requires '+e.requirement+'. '+e.start+' to '+e.end+' (Americas server dates).',
      source:regional?e.encounter?.locationSource||e.encounter?.source||e.source:e.source,verification:e.encounter?.locationSource?'community':'official',seasonEntryId:entryId}];
   // Source slots Sparkling I–X, Dazzling, and Shadow on the exact Prismana gallery above.
   const looks=['I','II','III','IV','V','VI','VII','VIII','IX','X','Dazzling','Shadow'];
   c.artManifest[name]={Basic:'assets/portraits-hd/'+slug+'-prismana.webp',
     ...((name==='Frostwingel'||name==='Malevsera')?Object.fromEntries(looks.map((look,i)=>[look,'portrait-packs/season2-v1/'+slug+'-prismana-sparkling-'+String(i+1).padStart(2,'0')+'.webp'])):{})};
   c.aniimoSkillDatabase.forms[name]={formId:name,source,status:'published-form-reference',
    skills:skills.map(([id,skill,category,element,might,ep,cooldown,ultimateCost,description])=>({
      id:slug+'-prismana-'+id,name:skill,category,element,might,ep,cooldown,ultimateCost,description
    }))};
 }
})();
