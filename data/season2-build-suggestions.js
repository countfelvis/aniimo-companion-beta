/* Reviewed starting points. They are not inventory, recorded bindings, or selected personalities. */
(()=>{
 const c=globalThis.ANIIMO_CATALOG, picks={};
 const feather='Spirited Feather',horn='Gargantuan Horn',fang='Ferocious Fang',ring='Ring of Tidal Surge',shield='Waveguard Shield';
 function add(names,item,type,why,alternate='',preview=false){
  for(const name of names.split(' ')){
   const form=c.companionForms[name];
   if(form?.catalogAddedIn!==2||form.stage!=='Nova'||!Object.hasOwn(c.initialItems,item))continue;
   picks[name]={item,type,basis:'kit-test',why,alternate,preview,source:c.aniimoSkillDatabase.forms[name]?.source||''};
  }
 }
 add('Frostwingel',shield,'ESTP','Test whether Glacial Ward gives Waveguard enough shield uptime to beat unconditional damage.',fang);
 add('Frostwingel-basic',fang,'ESTP','Start with damage you do not need to trigger. Compare Waveguard only if Glacial Ward reliably activates it.',shield);
 add('Malevsera Malevsera-basic Malevsera-seacliff',horn,'ESTP','Vicious Streak favors breaking quickly below half HP. Compare gauge time, not raw damage.');
 add('Squashel Squashel-valley Squashel-coastal',horn,'ESTP','Start with BREAK for the skill-to-stronger-basic rotation. Check gauge time against a damage build.');
 add('Eklue Eklue-snowfield Eklue-coastal',feather,'INTJ','Faster energy supports repeated Wind debuffs. Use the form’s own Ice, Water or Dark moves, rather than copying its sibling’s loadout.');
 add('Wavwal',ring,'ISFJ','Compare one Ring wearer for team utility. Use Feather if the priority is Wavwal’s own rotation.',feather);
 add('Wavwal-basic Wavwal-tempest',feather,'ISFJ','Build around reliable Cold Current and energy or shield support. Compare one Ring wearer if the form qualifies.',ring);
 add('Streap Streap-basic',feather,'ISFJ','Prioritize repeat Fire support casts. One shield window does not establish Waveguard uptime.');
 add('Tempelody-basic Tempelody-coraldune',feather,'ISFJ','Support energy and sustain around Wavenotes. Normal Water crits do not establish a reliable Ocean’s Call trigger.',ring);
 add('Jargoyle-basic Jargoyle-snowfield',feather,'ISTJ','Keep Pottery Shard support and control available. Its projectile barrier does not prove a shield proc.');
 add('Jartillary-basic',fang,'ESTP','Use unconditional damage through Flexible Assembly and the Bombardment payoff.');
 add('Stashix-basic Stashix-coraldune Stashix-nighttime',horn,'ESTP','Coin pickups already help Break Efficiency. Compare actual time to break rather than assuming an item changes coin count.');
 add('Stromp-basic',horn,'ESTP','Build around the Break payoff for spending Spin. A shield skill alone does not establish Waveguard uptime.');
 add('Coraliz-grotto',feather,'INFJ','Test support uptime on a team that can actually meet the Earth teammate condition for entry energy.');
 add('Pouchwisp-coraldune Pouchwisp-snowfield',feather,'INFJ','Use the helper’s Energy recovery and test with Dark teammates to benefit from the team condition.');
 add('Sugarslime-mountain Sugarslime-springwater',feather,'INTJ','Energy pickups depend on allied Ice debuffs. Check how often the team reliably creates them.');
 add('Jabster-reefspire',horn,'ENTP','Charged hits generate Strike Points. Horn supports the Break role without assuming a crit trigger.');
 add('Buffby-valley Buffby-springwater',horn,'ENTP','Honeydew helps BREAK at extra energy cost. Try Feather only if that cost is starving the rotation.',feather);
 add('Gachapus-coastal',fang,'ESFJ','Start with general damage. Jackpot supports attacks but does not establish a guaranteed Water crit.');
 add('Dewple-snowfield Dewple-coastal',feather,'ESFJ','Keep Water debuff support available while preserving a hybrid damage and HP personality option.');
 add('Scrubbit',horn,'ESTP','Try a BREAK-first build. Bath Shockwave’s shield alone is not enough to assume good Waveguard uptime.','',true);
 add('Jartillary',fang,'ESTP','Start with unconditional damage through Flexible Assembly and the Bombardment payoff.','',true);
 add('Stashix',horn,'ESTP','Compare actual gauge break time in a coin-collection rotation. No assumed item interaction with coin count.','',true);
 add('Stromp',horn,'ESTP','Test Scorching Wave Surge’s Break payoff when spending Spin. Lava Fountain alone does not justify Waveguard.','',true);
 // Use the established Season 1 reference for returning lines, not a player's equipping choices.
 for(const [reference,forms] of [
  ['Scrubbit-basic','Scrubbit'],
  ['Squashel-basic','Squashel Squashel-valley Squashel-coastal'],
  ['Eklue-basic','Eklue Eklue-snowfield Eklue-coastal'],
  ['Coraliz-basic','Coraliz-grotto'],
  ['Jabster-basic','Jabster-reefspire'],
  ['Sugarslime-basic','Sugarslime-mountain Sugarslime-springwater'],
  ['Buffby-basic','Buffby-valley Buffby-springwater'],
  ['Gachapus-basic','Gachapus-coastal'],
  ['Pouchwisp-basic','Pouchwisp-coraldune Pouchwisp-snowfield'],
  ['Dewple-basic','Dewple-snowfield Dewple-coastal'],
 ])for(const name of forms.split(' '))if(picks[name])picks[name].inherits=reference;
 c.season2BuildSuggestions=Object.freeze(picks);
})();
