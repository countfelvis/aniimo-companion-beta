/* Community atlas links are species/region filters, not proof of exact form coordinates. */
(()=>{
 const slug=s=>String(s||'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 const source='https://dailyaniimo.com/guides/whisperwake-isles';
 const exact={
  'Jabster-rainfall':{point:[971,-1839],condition:'Rain · waterfall'},
  'Dewlop-waterfall':{point:[919,-2230],condition:'Any time · northwestern waters'},
  'Dewple-waterfall':{point:[1065,-2299],condition:'Use Pound on the pond rock'},
  'Jeburst-tempest':{point:[1232,-2378],condition:'Storm · near the listed coordinates'},
  'Reefish-rainfall':{condition:'Rain · southern shores · one at a time'},
  'Coraliz-rainfall':{condition:'Rain · boulder south of the bubble lake'},
  'Glameep-tempest':{condition:'Storm · giant bubble on lake island · one per storm'},
  'Scrubbit-rainfall':{condition:'Rain · tree northwest of the Rosy Mirelands Bloom'},
  'Jeglid-tempest':{condition:'Storm · one at a time'}
 };
 window.aniimoWildSpawnMarkup=(c,rows)=>{
  const habitats=rows.filter(r=>!r.personal&&(r.kind==='habitat'||(r.kind==='permanent-bloom'&&r.source&&/\(\s*-?\d+\s*,\s*-?\d+\s*\)/.test(r.detail))));if(!habitats.length)return '';
  const form=formFor(c.name),species=form?.species||c.name,record=exact[c.name];
  // Only use a coordinate pair actually written in a sourced, non-personal habitat record.
  const coordinateRow=habitats.find(r=>r.source&&r.verification!=='unverified'&&/\(\s*-?\d{1,5}\s*,\s*-?\d{1,5}\s*\)/.test(r.detail));
  const pair=record?.point||coordinateRow?.detail.match(/\(\s*(-?\d{1,5})\s*,\s*(-?\d{1,5})\s*\)/)?.slice(1).map(Number);
  const conditionText=habitats.filter(r=>r.source&&r.verification!=='unverified').map(r=>r.detail).join(' ');
  const conditions=[];
  if(/rain/i.test(conditionText)&&!/rainfall form/i.test(conditionText))conditions.push('Rain');
  if(/thunderstorm/i.test(conditionText))conditions.push('Thunderstorm');
  else if(/(?:during a storm|storm;|storm ·)/i.test(conditionText))conditions.push('Storm');
  if(/\bsnow\b|snowy/i.test(conditionText))conditions.push('Snow');
  if(/nighttime|at night/i.test(conditionText))conditions.push('Night');
  if(/one (?:at a time|per storm|spawn per Flow)|no respawn|single encounter/i.test(conditionText))conditions.push('Limited encounter');
  if(/Prismana Flow/i.test(conditionText))conditions.push('Prismana Flow');
  if(/consecutive .*?(?:catches|Skippy)|catch 15/i.test(conditionText))conditions.push('Capture streak');
  if(/use Pound/i.test(conditionText))conditions.push('Pound required');
  const chips=conditions.length?'<div class="codex-encounter-chips" aria-label="Recorded encounter conditions">'+conditions.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>':'';
  const coordMarkup=pair?'<div class="codex-coordinates"><small>Community-reported game coordinates · not a guaranteed spawn</small><strong>'+pair.join(', ')+'</strong><button type="button" class="btn" data-copy-spawn="'+esc(pair.join(', '))+'">Copy coordinates</button></div>':'';
  const links=habitats.map(r=>{
   const region=r.event||catalogFor(c)[1],isles=/whisperwake/i.test(region||'');
   const base='https://www.aniimoverse.com/map'+(isles?'/whisperwake-isles':'');
   const params=new URLSearchParams({aniimo:slug(species),markers:'none'});
   if(r.location&&!/unknown|unverified|multiple|varies|not recorded/i.test(r.location)&&!/[;,/]/.test(r.location))params.set('region',slug(r.location));
   return '<a class="btn codex-map-link" target="_blank" rel="noopener noreferrer" href="'+esc(base+'?'+params)+'">Open interactive map · '+esc(r.location||region||species)+' ↗</a>';
  }).join('');
  return '<section class="codex-wild" aria-label="Wild spawn map"><div class="codex-wild-heading"><span>⌖</span><strong>Wild spawn map</strong></div>'+(record?'<p class="codex-condition">'+esc(record.condition)+'</p>':'')+chips+coordMarkup+links+'<p class="hint">The atlas opens filtered to the species and habitat. Select the exact form and check time or weather conditions on its pins. A habitat alone does not establish an exact spawn. If you have caught this form, open the in-game Aniilog → Habitats to track its markers.</p>'+(record?'<a href="'+source+'" target="_blank" rel="noopener noreferrer">Spawn condition source ↗</a>':'')+'</section>';
 };
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy-spawn]');if(!b)return;const value=b.dataset.copySpawn;try{await navigator.clipboard.writeText(value);b.textContent='Copied ✓'}catch{b.textContent=value+' · copy manually'}});
})();
