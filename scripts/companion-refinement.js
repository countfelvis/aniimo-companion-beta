(()=>{const root=document.documentElement;const settings=document.getElementById('settings');const btns=[...settings.querySelectorAll('[data-portrait-choice]')];const bg=document.getElementById('portraitBackgrounds'),focus=document.getElementById('portraitFocus');function updatePortrait(){const active=!bg.checked?'basic':focus.checked?'focus':'thematic';btns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.portraitChoice===active)))}for(const b of btns)b.addEventListener('click',()=>{const v=b.dataset.portraitChoice;bg.checked=v!=='basic';focus.checked=v==='focus';root.dataset.portraitBackgrounds=bg.checked?'on':'off';bg.dispatchEvent(new Event('change',{bubbles:true}));focus.dispatchEvent(new Event('change',{bubbles:true}));updatePortrait()});bg.addEventListener('change',updatePortrait);focus.addEventListener('change',updatePortrait);updatePortrait();
// Keep the original workflow and data intact; remove only duplicated visual summaries.
const footer=settings.querySelector('.pathfinder-footer');if(footer)settings.append(footer);
})();
/* A one-time portrait choice for returning users and the same visual options in Quick Start. */
(()=>{
 const settings=document.getElementById('settings'),root=document.getElementById('collectionPortraitChoices');
 const bg=document.getElementById('portraitBackgrounds'),focus=document.getElementById('portraitFocus');
 const options=[['basic','Basic','Plain backdrop'],['thematic','Thematic','Element-themed scenery'],['focus','Focused','Softened scenery, sharper portrait']];
 const active=()=>!bg.checked?'basic':focus.checked?'focus':'thematic';
 let answered=false;
 const noteKey=()=>SAVE_KEY+'::portrait-style-choice-v1';
 function done(){
  answered=true;
  try{localStorage.setItem(noteKey(),'yes')}catch{}
  if(root)root.hidden=true;
 }
 const update=()=>document.querySelectorAll('[data-portrait-preview]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.portraitPreview===active())));
 window.aniimoPortraitChoices=function(returning=false){
  const src=artFor({name:'Glacy'},'Basic');
  return `<fieldset class="portrait-chooser"><legend>Portrait style</legend>${returning?'<button class="portrait-chooser-later" type="button" data-portrait-later>Keep current</button>':''}
   <div class="portrait-chooser-options">${options.map(([id,title,caption])=>`<button type="button" data-portrait-preview="${id}" aria-pressed="${active()===id}"><span class="portrait-chooser-sample" aria-hidden="true"><img src="${esc(src||'')}" alt="" decoding="async"></span><strong>${title}</strong><small>${caption}</small></button>`).join('')}</div>
   <p>Change this anytime in Settings → Appearance.</p></fieldset>`;
 };
 window.aniimoRefreshPortraitChoices=()=>{
  if(!root)return;
  try{answered||=localStorage.getItem(noteKey())==='yes'}catch{}
  root.hidden=answered;
  if(!answered&&!root.firstChild)root.innerHTML=window.aniimoPortraitChoices(true);
 };
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-portrait-preview],[data-portrait-later]');
  if(!b)return;
  if(b.hasAttribute('data-portrait-later')){done();document.getElementById('search')?.focus({preventScroll:true});return}
  const fromCollection=root?.contains(b);
  settings.querySelector('[data-portrait-choice="'+b.dataset.portraitPreview+'"]')?.click();
  done();update();
  if(fromCollection)document.getElementById('search')?.focus({preventScroll:true});
 });
 bg.addEventListener('change',update);focus.addEventListener('change',update);
})();
