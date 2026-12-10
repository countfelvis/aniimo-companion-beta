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
  header.append(title,clear);
  const strip=el('div','first-look-strip');strip.setAttribute('aria-label','New Nova forms');
  for(const [i,c] of list.entries()){
   const tile=el('button','first-look-tile');tile.type='button';tile.dataset.form=c.name;
   const form=formFor(c.name),art=el('span','first-look-art'),src=artFor(c,'Basic');
   if(src&&!/^data:|^blob:/i.test(src)){
    const photo=el('img');photo.alt='';photo.loading=i<5?'eager':'lazy';photo.fetchPriority='low';photo.decoding='async';photo.onerror=()=>photo.remove();photo.src=src;art.append(photo);
   }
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
