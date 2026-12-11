/* Released Season 2 variants of returning Nova lines. Names, stats, and routes are form-specific. */
(()=>{
 const c=globalThis.ANIIMO_CATALOG;
 const moves=[["Arc Strike","Sweeps ahead and stuns targets carrying a Weakness Mark.",null],
  ["Bee-Powered Tackle","Charges into the target.",null],
  ["Blazing Fist Barrage","Spends Fruit Mark on a two-hit combo that powers up the next basic attack.",null],
  ["Blazing Rush","Raises a cascade of flame for heavy damage.",null],
  ["Boulder Toss","An Earth explosion locks down targets longer when they are low on HP.","Rock"],
  ["Bubble Barrage","Fires a five-second stream of Gacha bubbles that count as basic attack damage.",null],
  ["Chilling Gale Toss","An Ice explosion freezes targets longer when they are low on HP.","Ice"],
  ["Coin Boost","Marks a target; breaking or defeating it transfers the mark and grants Energy.",null],
  ["Coral Prison","Damages and briefly stuns enemies in front, then restores Energy.",null],
  ["Coral Spike Growth","Marks a target. Earth hits during the mark add damage and restore Energy when it ends.",null],
  ["Coral Thicket","Plants a damaging coral patch that stacks Earth debuffs for five seconds.",null],
  ["Current Jet","Hits in a line, spending Water debuff stacks for extra damage.",null],
  ["Darktide Dewdrop","Pulls enemies into a Dark field that damages and reduces their outgoing damage.","Dark"],
  ["Detect Weakness","Aim its sonar at a weak point to apply a mark and lower critical resistance.",null],
  ["Enhanced Bubble","Orange splashes, blue restores Energy, and purple boosts damage. Gold and rainbow combine them.",null],
  ["Enthusiastic Feeding","Rapidly throws Sweet Blobs. Recast to end early.",null],
  ["Fruit Shot","A flaming fruit bursts into three fragments and applies Fruit Mark.",null],
  ["Gale Force","Slams into an enemy and deals extra damage to shields.",null],
  ["Gold-Siphon Nali","Pulls enemies in for area damage and slows them.",null],
  ["Golden Patronage","Summons a helper that marks the team’s last target and returns Energy.",null],
  ["Heavy Tail Strike","Spends Fruit Mark for a more powerful hit, launch, and brief stun.",null],
  ["Ice Arc Strike","An Ice sweep that freezes targets carrying a Weakness Mark.","Ice"],
  ["Icebreaker Shatter Punch","A heavy lunge that applies six Ice debuff stacks and builds Strike Points.",null],
  ["Iceburst Droplet","Pulls enemies into an Ice field that damages and slows for six seconds.","Ice"],
  ["Majestic Stance","Damages nearby enemies and grants a short shield.",null],
  ["Mighty Boulder Toss","Slams a huge boulder into the target.","Rock"],
  ["Quicksand Trap","Creates a damaging quicksand trap and stuns enemies for three seconds.",null],
  ["Raging Tide Ram","A charging hit that clears negative effects.","Water"],
  ["Rigged Draw","Spends the rarest bubble color to strengthen the next shot and force the most common color.",null],
  ["Rockbreaker Spring Fist","Three chargeable punches; the first hit stuns for three seconds.","Rock"],
  ["Salt Vortex","Creates a sea-salt zone that heals allies inside over 2.5 seconds.",null],
  ["Shadow Fruit Shot","A Dark fruit marks targets and halves their healing received for 20 seconds.","Dark"],
  ["Shadow Trap","Places a five-second Dark field that damages and drains Energy every second.","Dark"],
  ["Showhand","Throws an exploding Coinwisp that hits harder against low-HP targets.",null],
  ["Sludge Vortex","A mud burst lowers the magic damage dealt by affected enemies.","Rock"],
  ["Spring Combo","A moving flurry that hits harder against Ice-debuffed enemies. Charging adds hits.",null],
  ["Spring Fist","Three punches that build Strike Points; charging adds reach, damage and knockback.",null],
  ["Springloaded Hammer Strike","A slowing slam that can spend five Ice debuff stacks to freeze targets.",null],
  ["Sugar-Rush Tackle","Charges, stacks Ice debuffs, and drops two Energy-restoring Sweet Blobs.",null],
  ["Sugary Downpour","Deals area damage, slows enemies, and drops four Sweet Blobs.",null],
  ["Sugary Gravity","Creates a slowing zone that prevents jumps, then pulls enemies into area damage.",null],
  ["Super Jackpot","Launches a large rainbow bubble and boosts basic attack damage for 15 seconds.",null],
  ["Super Mega Spin-Bee","Spins with two Puffby to deal repeated damage and drop Honeydew.",null],
  ["Super Water Overload","Damages a wide area ahead and applies multiple Water debuff stacks.",null],
  ["Tactical Kick","Dashes in, kicks and retreats, slowing its target.",null],
  ["Target Weakness","Marks visible enemies and lowers their Wind resistance.",null],
  ["Tide Resonance","Boosts the team’s Water damage and applies Water debuffs to nearby enemies.",null],
  ["Warning Bubble","A Water shot that sharply reduces healing received for ten seconds.",null],
  ["Water Arc Strike","A Water sweep that steals 10 Energy from marked targets.","Water"],
  ["Whirlpool Dewdrop","Pulls targets into a whirlpool that repeatedly damages and stacks Water debuffs.",null],
  ["Windfruit Toss","A Wind fruit marks targets and reduces shielding they receive for 20 seconds.","Wind"]];
 const traits={"Coraliz":["Coral Cluster Reef","Regains Energy on entry for each Earth Aniimo in its party."],"Jabster":["Knuckle Burst","Attack hits build Strike Points faster when charged. Six points unlock a short window for enhanced skills without charging."],"Eklue":["Judgment Storm","Landing a debuff grants the party a Wind damage boost for 20 seconds."],"Squashel":["Raging Fire","After a skill, the next basic attack skips to the stronger finishing hit."],"Sugarslime":["Sugary Sharing","Party Ice debuffs drop a Sweet Blob that restores Energy when collected."],"Buffby":["Honeydew Hauling","Skill hits drop Honeydew. Four pickups boost BREAK damage but make skills cost more Energy."],"Gachapus":["Bubble Gachapon","Basic attacks roll a bubble color; corresponding colors can trigger Jackpot effects."],"Pouchwisp":["The More, the Merrier","Dark allies increase the whole party’s Energy recovery rate."],"Dewple":["Dewtide Surge","Water attacks against heavily debuffed targets gain Water damage from their Water debuff stacks."]};
 const rows=[
  ["Coraliz","Grotto",1038301,["Rock","Dark"],"REGEN","Rock",2,"Whisperwake Isles",[97,105,82,101,90,50],[["Sunset Shoals","Check the Sunset Shoals cavern."],["Tidehaze Isle","Check the Tidehaze Isle cavern at night."]],"Evolve Grotto Reefish at level 62 in Sunset Shoals.",[[9,10,null,false],[10,67,20,false],[26,28,20,false],[32,67,20,false],[8,70,null,true]]],
  ["Jabster","Reefspire",1040301,["Ice","Rock"],"BREAK","Ice",26,"Whisperwake Isles",[99,88,92,86,70,107],[["Frostbound Reaches",""]],"Evolve Reefspire Prawnch at level 64 in Frostbound Reaches.",[[36,62,20,false],[35,66,20,false],[37,40,20,false],[29,30,10,false],[22,160,null,true]]],
  ["Eklue","Snowfield",1044301,["Wind","Ice"],"SUPPORT","Wind",32,"Breezy Plains",[100,120,83,91,67,49],[["Sunset Shoals","Look in snowy terrain or weather."],["Icewind Coast","Look in snowy terrain or weather."]],"Evolve Snowfield Eko at level 25 in snowy weather.",[[0,20,10,false],[13,null,null,false],[44,45,20,false],[21,20,10,false],[45,null,null,true]]],
  ["Eklue","Coastal",1044302,["Wind","Water"],"SUPPORT","Wind",32,"Breezy Plains",[100,120,83,91,67,49],[],"Evolve Coastal Eko at level 25 on Tidehaze Isle. The form guide also lists Sanctum: Soaring Glide.",[[0,20,10,false],[13,null,null,false],[44,45,20,false],[48,20,10,false],[45,null,null,true]]],
  ["Squashel","Valley",1051201,["Fire","Dark"],"BREAK","Fire",48,"Breezy Plains",[110,82,80,88,80,108],[],"Evolve Valley Squarrel at level 47 in the Squarrel arena in Sunset Shoals.",[[16,38,15,false],[31,45,15,false],[20,40,20,false],[2,85,30,false],[3,209,null,true]]],
  ["Squashel","Coastal",1051202,["Fire","Wind"],"BREAK","Fire",48,"Breezy Plains",[110,82,80,88,80,108],[["Tidehaze Isle",""]],"Evolve Coastal Squarrel at level 47 in the Squarrel arena on Tidehaze Isle.",[[16,38,15,false],[50,45,15,false],[20,40,20,false],[2,85,30,false],[3,209,null,true]]],
  ["Sugarslime","Mountain",1059301,["Ice","Rock"],"REGEN","Ice",14,"Whisperwake Isles",[90,109,70,115,81,56],[["Tidehaze Isle",""]],"Evolve Mountain Sugarfish at level 62 on Tidehaze Isle.",[[40,52,20,false],[34,52,20,false],[38,30,null,false],[15,48,null,false],[39,100,null,true]]],
  ["Sugarslime","Springwater",1059302,["Ice"],"REGEN","Ice",14,"Whisperwake Isles",[90,109,70,115,81,56],[["Frostbound Reaches",""]],"Evolve Springwater Sugarfish at level 62 in Frostbound Reaches.",[[40,52,20,false],[38,30,null,false],[15,48,null,false],[30,null,20,false],[39,100,null,true]]],
  ["Buffby","Valley",1061301,["Wind"],"BREAK","Wind",21,"Whisperwake Isles",[126,88,75,73,77,103],[],"Evolve Valley Puffby at level 62 at Cloudrift Crater in Sunset Shoals.",[[25,95,30,false],[1,25,10,false],[17,20,10,false],[24,20,20,false],[42,150,null,true]]],
  ["Buffby","Springwater",1061302,["Wind","Water"],"BREAK","Wind",21,"Whisperwake Isles",[126,88,75,73,77,103],[["Frostbound Reaches",""]],"Evolve Springwater Puffby at level 62 at the Puffby nest in Steamfall Cliffs.",[[25,95,30,false],[1,25,10,false],[27,15,10,false],[24,20,20,false],[42,150,null,true]]],
  ["Gachapus","Coastal",1062301,["Water"],"DPS","Water",12,"Whisperwake Isles",[96,124,68,95,72,51],[["Tidehaze Isle","At low tide after dark, once the fog has cleared."]],"Raise Coastal Popapus to level 62 and defeat an Aniimo from the Sparki family on Tidehaze Isle.",[[28,null,5,false],[5,140,40,false],[14,43,20,false],[47,15,10,false],[41,165,null,true]]],
  ["Pouchwisp","Coraldune",1063301,["Dark","Rock"],"REGEN","Dark",8,"Whisperwake Isles",[101,110,80,109,70,50],[["Sunset Shoals","Use Area Rewind at a Vein Coral to visit the earlier Sunset Shoals."]],"Evolve Coraldune Coinwisp at level 57 with 1 Night Stone.",[[7,null,null,false],[33,24,10,false],[4,20,10,false],[18,33,20,false],[19,100,null,true]]],
  ["Pouchwisp","Snowfield",1063302,["Dark","Ice"],"REGEN","Dark",8,"Whisperwake Isles",[101,110,80,109,70,50],[["Icewind Coast",""]],"Evolve Snowfield Coinwisp at level 57 on the Icewind Coast.",[[7,null,null,false],[33,24,10,false],[6,20,10,false],[18,33,20,false],[19,100,null,true]]],
  ["Dewple","Snowfield",1065302,["Water","Ice"],"SUPPORT","Water",6,"Whisperwake Isles",[105,115,80,90,75,50],[["Frostbound Reaches",""]],"Evolve Snowfield Dewlop at level 57 in Frostbound Reaches.",[[46,null,null,false],[49,20,10,false],[11,25,10,false],[23,20,10,false],[43,100,null,true]]],
  ["Dewple","Coastal",1065303,["Water","Dark"],"SUPPORT","Water",6,"Whisperwake Isles",[105,115,80,90,75,50],[["Tidehaze Isle","At low tide after dark, once the fog has cleared."]],"Evolve Coastal Dewlop at level 57 on Tidehaze Isle.",[[46,null,null,false],[49,20,10,false],[11,25,10,false],[12,20,10,false],[43,100,null,true]]],
 ];
 for(const [species,label,gameFormId,elements,combatRole,base,number,book,stats,areas,evolution,kit] of rows){
  const id=species+'-'+label.toLowerCase(), slug=id.toLowerCase();
  if(Object.hasOwn(c.companionForms,id))throw Error('Duplicate Season 2 form '+id);
  const reference='https://aniimoguide.com/aniidex/'+slug;
  const [HP,ATK,pdef,REGEN,mdef,BREAK]=stats,[traitName,traitDescription]=traits[species];
  c.companionForms[id]={species,label,gameFormId,elements,combatRole,prismana:false,stage:'Nova',alphaEligible:false,catalogAddedIn:2,catalog:[number,book],baseStats:{HP,ATK,'P.DEF':pdef,REGEN,'M.DEF':mdef,BREAK}};
  c.artManifest[id]={Basic:'assets/portraits-hd/'+slug+'-season2.webp'};
  c.acquisitionReference[id]=[
   ...areas.map(([location,detail])=>({kind:'habitat',location,detail,source:reference,verification:'community'})),
   {kind:'evolution',detail:evolution,source:reference,verification:'community'}
  ];
  c.aniimoSkillDatabase.forms[id]={formId:id,source:reference,status:'published-form-reference',skills:[
   {id:slug+'-trait',name:traitName,category:'Passive trait',element:base,description:traitDescription},
   {id:slug+'-attack',name:'ATK',category:'Basic attack',element:base,might:6,description:'Basic elemental attack.'},
   ...kit.map(([key,might,ep,ultimate])=>{
    const [name,description,element]=moves[key];
    return {id:slug+'-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name,category:ultimate?'Ultimate':'Combat skill',element:element||base,might,ep,description};
   })
  ]};
 }
})();

/* Exact Season 2 gallery renders, keyed by game form ID from Aniidex's public image manifest.
   Numbered files 01–10 are I–X; 11 and 12 are Dazzling and Shadow; Umbral is separate.
   Fetch only when a look is shown. Keep local default art and the existing local packs. */
(()=>{
 const c=globalThis.ANIIMO_CATALOG;
 const hashes={
  1054304:'cdae8ab4103535cafddeb2e2a19c0caf90511b46e8dfe6b134bf2e9d2a4b712a593185dab99d026d938b54f9d7f47330f488890b2e48e41e927b9ac2b56d301635acdc7e845ed45f',
  1051203:'9a4557d04b34e4d112bc56af76a7f8e41224e0f1c53a249424f6ce098cd85fb16cdadd4b1a4a164e2dddbb0fad92731ea9ad35028e85ef12c06ee8cd5482d2b7d810c14b650289ed',
  1044303:'4f129f76836c9ff8c99f3981c7438ad9c65bf70f75e08293d14d66c3df81532bfa08267f47ec04fc90fb34b5156c1ae43c0fdc773a992bf0492eff6c90a9ab6e08a368b84814ad71',
  1046302:'16630d76bb3998d3655e1549bf29a6f25cb37e6cbc4ff0945fdc34276e73709bee59fa9630ed5ce08320a9c51546297c3bf8b12070962d2f3ac64b5a5de53530b873d15013df6428',
  1067301:'e94632314964bfd404a965f9dc6f2ac3affa547edf0746e73b4268d9558e24fb72a2efdd2c3ca76db94626c17ee68339c2b02e6dda667000e238da4e54b336bb3c15a5fbe3cd0096',
  1066401:'9220e56365f2b180548ede106b3e58193607f6a81854da4d85979b1c049363d88f00cbb9a1878a2902a2b04bf106b2da9fa276bce98d694268f197152fcd2645199d1f80c79ceb92',
  1068303:'f08f4767ecca885778b61621e880828d99bd1245a00d854598af8bff5b4ee19b2bca3c29ac3112ad4c0801889915348b38e79d5551824c061855adec1e7c59e5310bb5b858836ebe',
  1067401:'4c134ff52ce936bdf1a9238ff10e3ab16595bbbe82c3692e21d8ecee485ee9835d13e939fa2082fdd33895a515072776cf10e7240b32430ed6ccd0a51aa0ee83451438de3f9384f8',
  1042400:'d0500c077e7cba808df4737cc189b49ba13d058a478d7a9d8a26cddb10586608ad60930856211be3e94ff97ac7879a0b3951a57297e1174ae063818c7df9bebcf58198862069f49338cfbcd87c27',
  1042300:'7cfdbbb3335eadb06cca22c40e0d3807ef37f20aa0bf2faebecd821f88918c8fbd7f6d18149b70606a67fc3830c7bf7c5538c7a6e3f429c0604686f439a836fc9cfd60f14e423abfb492220a1b37',
  1046300:'afafd4bfbe4120067ae874975d7be10a527c41a7aa883af47470be57db7e137a202b8e80f31f3071655442b30a4c0df1e45599ed4ff724c0ef25f8ac06210b596f4d6feec50cc5773132e6210955',
  1066400:'dab112eb729e81de8358c540eb78e89f2c7cafca1c410d7dead4114af212fbd22f56e92b1609227459837785d6b8841b8c157664e9f3b90391d7f8dc7faa4015566b355c6d09c33f49fa53c88da5',
  1067300:'bfdd20c49405d28510c0f9f9eeeca9f8d650935bb54de60ebe2d759a43640fd2ce6e396dc924d012c158fed7986a4b49fe9dfca02258f178782d22133ed759559ce18e874914d21f0fd1ca927c05',
  1067400:'875eaddc8a2398633d81e0c740f59accdd8ec17908ee423bde156b02932630a82a3252c2a468d526dd517e78830afd0eddd14edf04ab8d521a59256b3e51ebebd874aafdce4402d51ede440eadf5',
  1068300:'a91e9c53e48e598c2632de84baa0a54012b5387621cc64513e154976ab57213c4bdcaba8a5ee6406414d77a2ad08d12410cb8f165efc831f1afbf681cf1775d809e35db96ed826eb75cfc30a8db2',
  1066300:'55720b0c8a1dc73bf3887cfb32fe128f6122be49f68334b332354932ebf5f41ec525252014cf5d7cd2f7042c5e7c806023baf11bea636c3a8b726da534842e99542022ec2ace86ea746f5ab87e38',
  1064300:'eb9a2e8505c085ddbf60c46d0c252208ca7759c8bdc886135bd8892ddf23295f25d9fcb402c4d03fd934285f12997d9676712618160c1a029f53d1629610eed68a99d803307b3b75ef98aba5689e',
  1046301:'84fcd4710350e71f1f3bb180b0177e1a5d4bb4105f44d491433241a666815bc8d75c4a2c394b6c2a3179da896e20408dba7ba9b048ba49d8e0313cacc804e797b004e345d1e5a43e69bbda09e4cd',
  1064301:'5fb8e4e4cb6f0297ae3a2f8fef4633f387d0c864cee205055877dfce0523467a3d7d632ee2d0bc7f8185752af2541062dc77b36fa01d2dc7ce742f0132f698af80c7a607b403a19257f591626a6a',
  1066301:'aa025d336cdd18ec546273124501c1254c5199e07d9aecc6a1b58d60ffe392975fcfcbc97245751d4fd7bbbbf93db738a293add848de8dbc1559443f0189d72049c3fb07c767ad33dc9f1c95d3e1',
  1068301:'545e844588fc6e06606db12af9ab5cd751a7175eb4620dc98b837e9ddad647d60253d42e721a35e7fc3079337195921cac1f0db2792ba062661741497b5c12a219b2bc3e91596e032e6ecf3cf727',
  1068302:'e52a3108be47d41b09582eb090f9c4d9dc42bb1713017ce26a42fb0692d1c92012187bede40a0721d217546f9272f7a4f84ff4e4f6f9d75a811b89b450d322aefa4717322e1ea919cd3d3154a068',
  1038301:'11d11d8db53d0793372a3b5622301c07fd1195dc3bea29f2dd8b6653784033946c0889a7313c949bab9502d368c29d3cc7c2dcd5b5f9ae7b1b994df138b02453161913af157059c31de270046898',
  1040301:'cc6102a795e6bd768b93b1c31268e8a87668140d9e352adc66196dca958fbdc24ba592ce3f33e4c23119a5a885f8f21cffad4a334a8d1137d6c2b274aa86e3318ba155c12473bc5e59f79cb8a712',
  1044301:'1d0195270d365420d0880a4b45e5bae593e068e23fa014612946c1087155fca860125f0e9c28540cb9879f0b72de6af727bc5fe28df410857cad24b2b0907119f06dd02fef36446e162ddc476b61',
  1044302:'2c9eed7cbdc25702e70e5a72654b7c85eacb02a8e0cedb48a8dbec563d4fd7e1ff6477e9ab3b5476422fa7bf7c82b70c3babc669e1ee1411b40e2b6a6fe14be4cd1b7b8546427edfa92ef292f80e',
  1059301:'56f25f0411c6d63ff71a3097c15595523735461a0614a31f6ff0569d484b06c5d41ccb8d3f838b9ef3e19711190c88f3ad98bab4ee5a9d6d89f21f035ab993563a4ef9b98772fc007736f9e8077b',
  1059302:'e783d4ce05441a17f8b12035da8dcbd3c6453c84c955bcc5f3888d1f128fdf029b53ec255bdf7007b22e7325b367ba7403b04b8a13177780b5888c7a6ca5a182e2c29c52e850f6b101777c7f6645',
  1062301:'fd120c25a13347a0450cebdcba8229368131f1b41b3b89189180d3565fde2bc46efd35e0455c3baa5960a43606939ea0fe8cef96dd6dc970b147dbdaa8787fe3d270b3a37303d0ecc3eb0060bbda',
  1063301:'d0e6eeff7e962950de66976adf74be86514eb26da9794314ca75a8d7270fd9664ffcca24743923716c5a963531ea2d25ee3b67e1efb2540ed606ecce2eb92ca40d2aceb23af15a144efeb3d646e4',
  1063302:'7080eca4ee8fecbc21c991caa27adbd77fe3f29824390a762bf751bea300f3071bfdd854d453ce584c638ca8bb76d3313ba59e645c7a6a1aae92bd70e193df34c143c27a9e1858cf0ca124f76b8e',
  1065302:'c70cd0576e1c0749612bc8d0a638a0636bf079ac54ba21da6b971a60fcc4d179b451c866b961778f68528bcef7bbe0fed18d033010f5b3f0341f3e8e79b43b5b28aae0a029294796cb742b415800',
  1065303:'8e43061a25b92dddda41487b947b3b6045da6bca721e9ad79eaf86595a4aa833e74dcf72a96e1532643011bb784b86e6d615082bab884ee33f24edb19a5e96697e4ff9acd79ecd12eff100b08538',
 };
 const looks=['I','II','III','IV','V','VI','VII','VIII','IX','X','Dazzling','Shadow','Umbral'];
 for(const [id,form] of Object.entries(c.companionForms)){
  const chunks=hashes[form.gameFormId]?.match(/.{12}/g),art=c.artManifest[id];
  if(form.catalogAddedIn!==2||form.stage!=='Nova'||!art||!chunks||chunks.length!==(form.prismana?12:13))continue;
  chunks.forEach((hash,i)=>{
   const file=i===12?'umbral':'sparkling-'+String(i+1).padStart(2,'0');
   art[looks[i]]??='https://aniidex.com/_ipx/q_75&fit_inside&s_544x544/images/aniimo/full-body-shadow/'+form.gameFormId+'/'+file+'.'+hash+'.webp';
  });
 }
})();

/* Alpha-silhouette framing for exact Season 2 images. Local default and on-demand poses each have measured bounds. */
(()=>{
 const catalog=globalThis.ANIIMO_CATALOG,abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
 const looks=['I','II','III','IV','V','VI','VII','VIII','IX','X','Dazzling','Shadow','Umbral'];
 const frames={"1038301":"BC5-QPvr","1040301":"EF_-MKzw","1042300":"ODtySIty","1042302":"MDv1QDz1","1042400":"EDwtNLyv","1042401":"DK5uDK5uKDK5v","1044301":"MP19QGv0","1044302":"MP09SIty","1044303":"RFu1RFu1","1046300":"DJ7vJN2rLJN2sMJO2r","1046301":"KK8vKO1s","1046302":"DD8yLN0tLMNzt","1051203":"DD05KF21HKF11IJF21JKF11KJF11","1054304":"KH1zKB1z","1059301":"LE4_QIwy","1059302":"ME4_QIvy","1062301":"cEw5WIry","1063301":"HK2nLQ0q","1063302":"IJ3oLQ0q","1064300":"DE44JH2z","1064301":"DF32IH3z","1065302":"WErzXKqw","1065303":"VEq0XKpw","1066300":"DJ2uKO1s","1066301":"EK3tIN3t","1066400":"JDw0OGx0","1066401":"JDu0OGx0","1067300":"ED12LH0z","1067301":"CE92CE92","1067400":"ID21LG00","1067401":"ID32JE22","1068300":"DQ8vKR1p","1068301":"DN8yKP1r","1068302":"JO8sNRyp","1068303":"DQ8vLS0o"};
 globalThis.aniimoAppearanceBounds=(name,look)=>{
  const f=frames[catalog.companionForms[name]?.gameFormId];
  if(!f||!catalog.artManifest[name]?.[look])return null;
  let b=f.slice(look==='Basic'?0:4,look==='Basic'?4:8);
  if(look!=='Basic'){const k=abc[looks.indexOf(look)];for(let i=8;i<f.length;i+=5)if(f[i]===k){b=f.slice(i+1,i+5);break;}}
  return Array.from(b,v=>abc.indexOf(v)/63);
 };
 globalThis.aniimoAppearanceFrame=(name,look)=>{
  const box=globalThis.aniimoAppearanceBounds(name,look);
  if(!box)return '';
  const [left,top,right,bottom]=box;
  const z=Math.min(.80/(right-left),.75/(bottom-top));
  return `--look-x:${(50-z*(left+right)*50).toFixed(2)}%;--look-y:${(87-z*bottom*100).toFixed(2)}%;--look-scale:${z.toFixed(4)}`;
 };
})();
