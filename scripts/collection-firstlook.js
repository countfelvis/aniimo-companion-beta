/* One-time discovery, independent of caught status and cloud saves. */
(()=>{
 const key='aniimo-companion:seen-season-2-forms:v1:'+location.pathname.replace(/(?:index\.html)?$/,'');
 const seen=new Set();
 try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))for(const id of saved)if(typeof id==='string')seen.add(id)}catch{}
 const el=(tag,className,label)=>{const n=document.createElement(tag);if(className)n.className=className;if(label)n.textContent=label;return n};
 const remember=ids=>{for(const id of ids)seen.add(id);try{localStorage.setItem(key,JSON.stringify([...seen]))}catch{}};
 const isNew=c=>{
  const f=formFor(c.name);
  if(f?.stage!=='Nova'||f.catalogAddedIn!==2||seen.has(c.name))return false;
  const routes=acquisitionFor(c.name).filter(r=>!r.personal);
  return !routes.length||!routes.every(r=>['upcoming','ended'].includes(acquisitionLiveStatus(r)));
 };
 const rank=c=>Number(formFor(c.name).prismana)*2+Number(!!c.caught);
 const colors={Fire:'#d97959',Water:'#5595ce',Ice:'#89cbec',Grass:'#65aa86',Lightning:'#c29fdc',Wind:'#73bfb0',Rock:'#c4a570',Light:'#eac995',Dark:'#a093db'};
 const color=(type,fallback)=>Object.hasOwn(colors,type)?colors[type]:fallback;
 // Generated from exact local alpha silhouettes with release/measure-shelf-portraits.py.
 const defaults={"Buffby-springwater":[318,306,11,17,302,279],"Buffby-valley":[316,303,14,17,305,276],"Coraliz-grotto":[365,281,11,10,327,273],"Dewple-coastal":[424,424,87,27,364,424],"Dewple-snowfield":[424,424,84,27,368,424],"Eklue":[544,544,10,41,401,512],"Eklue-coastal":[377,285,74,69,308,273],"Eklue-snowfield":[378,284,72,69,315,274],"Frostwingel":[544,544,19,81,524,462],"Frostwingel-basic":[544,544,33,24,511,519],"Gachapus-coastal":[424,424,72,27,379,424],"Jabster-reefspire":[424,424,27,32,424,419],"Jargoyle-basic":[544,544,24,80,519,464],"Jargoyle-snowfield":[500,500,20,78,480,421],"Jartillary":[544,544,80,23,464,522],"Jartillary-basic":[544,544,77,24,467,519],"Malevsera":[544,544,100,19,443,524],"Malevsera-basic":[544,544,120,24,424,519],"Malevsera-seacliff":[223,368,22,15,211,358],"Pouchwisp-coraldune":[424,424,27,64,424,387],"Pouchwisp-snowfield":[424,424,27,61,424,390],"Scrubbit":[544,544,5,57,457,489],"Squashel":[544,544,29,22,515,522],"Squashel-coastal":[317,356,30,8,282,347],"Squashel-valley":[318,356,31,8,283,347],"Stashix":[544,544,22,139,522,405],"Stashix-basic":[544,544,24,137,519,407],"Stashix-coraldune":[500,500,20,105,480,395],"Stashix-nighttime":[500,500,20,108,480,392],"Streap":[544,544,5,29,534,509],"Streap-basic":[544,544,33,24,510,519],"Stromp":[544,544,68,22,475,522],"Stromp-basic":[544,544,68,24,475,519],"Sugarslime-mountain":[424,424,73,27,378,424],"Sugarslime-springwater":[424,424,78,27,374,424],"Tempelody-basic":[544,544,24,30,519,514],"Tempelody-coraldune":[500,500,20,40,480,459],"Wavwal":[544,544,23,23,520,522],"Wavwal-basic":[544,544,24,66,519,479],"Wavwal-tempest":[500,500,20,79,480,420]};
 function fit(art,shape){
  if(!shape)return;
  const [w,h,l,t,r,b]=shape, bw=r-l,bh=b-t;
  if(!(w>0&&h>0&&bw>0&&bh>0&&l>=0&&t>=0&&r<=w&&b<=h))return;
  for(const [key,value] of Object.entries({ratio:bw/bh,width:w/bw,height:h/bh,x:-(l+r)*50/w+'%',y:-(t+b)*50/h+'%'}))
   art.style.setProperty('--shelf-fit-'+key,value);
  art.dataset.shelfFit='measured';
 }

 let signature='',resize=null;
 window.aniimoFirstLook=function(q){
  const ids=new Set(),root=document.getElementById('season2FirstLook');
  if(!root)return ids;
  const filterActive=q||data.collectionView.region!=='all'||data.collectionView.favoritesOnly||multiFilters.collection.length||multiFilters.matchup.element;
  const list=filterActive?[]:data.creatures.filter(isNew).sort((a,b)=>rank(b)-rank(a)||displayName(a).localeCompare(displayName(b)));
  root.hidden=!list.length;for(const c of list)ids.add(c.name);
  const next=[...ids].join('|');
  if(!list.length||next===signature)return ids;
  signature=next;
  const oldPos=root.querySelector('.first-look-strip')?.scrollLeft||0,header=el('div','first-look-header');
  const title=el('h2','','New in Season 2');title.id='season2FirstLookTitle';
  const clear=el('button','btn','Mark all seen');clear.type='button';clear.onclick=()=>{
   remember(ids);render();document.getElementById('search')?.focus({preventScroll:true});
  };
  const heading=el('div','first-look-heading'), emblem=el('span','first-look-emblem','✦');
  emblem.setAttribute('aria-hidden','true');
  const count=el('span','first-look-count',String(list.length));count.setAttribute('aria-label',list.length+' unseen forms');
  heading.append(emblem,title,count);header.append(heading,clear);
  const strip=el('div','first-look-strip');strip.setAttribute('aria-label','New Nova forms');
  for(const [i,c] of list.entries()){
   const tile=el('button','first-look-tile');tile.type='button';tile.dataset.form=c.name;
   const form=formFor(c.name),art=el('span','first-look-art'),look=c.caught?chosenAppearance(c):'Basic',src=activePortraitFor(c,look),pendingCopy=look==='Basic'?'Artwork pending':appearanceLabel(look)+' art pending';
   const [primary,secondary]=form.elements||[];
   const tint=color(primary,'#95a2da');
   tile.style.setProperty('--discovery-tint',tint);tile.style.setProperty('--discovery-accent',color(secondary,tint));
   if(src){
    const photo=el('img');
    if(!appearanceOf(c).images?.[look]){
     if(look==='Basic')fit(art,defaults[c.name]);
     else {
      const bounds=window.aniimoAppearanceBounds?.(c.name,look);
      if(bounds)photo.addEventListener('load',()=>{
       const w=photo.naturalWidth,h=photo.naturalHeight;
       fit(art,[w,h,bounds[0]*w,bounds[1]*h,bounds[2]*w,bounds[3]*h]);
      },{once:true});
     }
    }
    photo.alt='';photo.loading=i<5?'eager':'lazy';photo.fetchPriority='low';photo.decoding='async';photo.onerror=()=>{photo.remove();art.classList.add('is-pending');art.append(el('span','first-look-pending',pendingCopy));};photo.src=src;art.append(photo);
   }else{art.classList.add('is-pending');art.append(el('span','first-look-pending',pendingCopy))}
   tile.append(art,el('strong','',form.species),el('small','',form.label));
   tile.setAttribute('aria-label','View '+displayName(c));
   tile.onclick=()=>{
    remember([c.name]);render();openAcquisition(c.name);
   };
   strip.append(tile);
  }
  const rail=el('div','first-look-rail');rail.append(strip);
  const cue=()=>rail.classList.toggle('can-swipe',strip.scrollLeft+strip.clientWidth+3<strip.scrollWidth);
  strip.addEventListener('scroll',cue,{passive:true});resize?.disconnect();resize=typeof ResizeObserver==='function'?new ResizeObserver(cue):null;resize?.observe(strip);
  root.replaceChildren(header,rail);strip.scrollLeft=oldPos;cue();
  return ids;
 };
})();
