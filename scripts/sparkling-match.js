/* Experimental, local-only Awakening portrait comparison. No screenshot leaves the device. */
(()=>{
 const dials=[[.209,.463],[.521,.694],[.557,.462],[.293,.601],[.629,.611],[.282,.374]];
 const cache=new Map(),bins=18;
 function signature(img,shot=false){
  const w=img.naturalWidth,h=img.naturalHeight;
  if(!w||!h||shot&&(w<900||w/h<2.10||w/h>2.25))return null;
  const c=document.createElement('canvas'),scale=Math.min(240/w,160/h,1);
  c.width=Math.round(scale*w);c.height=Math.round(scale*h);
  const ctx=c.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(img,0,0,c.width,c.height);
  const px=ctx.getImageData(0,0,c.width,c.height).data,colors=[];
  let backdrop=0,tested=0,gainR=1,gainB=1;
  if(shot){
   // The Awakening panel's blue sky is behind the UI, independent of creature color.
   // Use two strips to correct a uniform tint, not the Aniimo's own colors.
   const measure=(x1,x2,y1,y2)=>{
    const red=[],blue=[];
    for(let y=Math.ceil(y1*c.height);y<y2*c.height;y++)for(let x=Math.ceil(x1*c.width);x<x2*c.width;x++){
     const k=(y*c.width+x)*4,r=px[k],g=px[k+1],b=px[k+2];
     if(g>=90&&g<245&&r>75&&b>110){red.push(r/g);blue.push(b/g);}
    }
    if(red.length<20)return null;
    const midpoint=a=>a.sort((x,y)=>x-y)[a.length>>1];
    return [midpoint(red),midpoint(blue)];
   };
   const a=measure(.10,.18,.12,.30),b=measure(.13,.18,.18,.29);
   if(!a||!b||a[0]<.75||a[0]>1.08||a[1]<.95||a[1]>1.38||
      Math.abs(a[0]-b[0])>.045||Math.abs(a[1]-b[1])>.060)return null;
   const correct=(ref,actual)=>Math.abs(ref-actual)<.022?1:ref/actual;
   gainR=correct(.922,a[0]);gainB=correct(1.154,a[1]);
  }
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
   const u=x/c.width,v=y/c.height,i=(y*c.width+x)*4;
   const r=Math.min(255,px[i]*gainR),g=px[i+1],b=Math.min(255,px[i+2]*gainB),a=px[i+3];
   if(shot&&u>.10&&u<.18&&v>.12&&v<.30){tested++;if(b>r+13&&g>r+5&&b>g)backdrop++;}
   if(a<210||shot&&(!(u>.12&&u<.67&&v>.10&&v<.89)||dials.some(([cx,cy])=>Math.abs(u-cx)<.036&&v>cy-.062&&v<cy+.096)||(u>.59&&v<.29)))continue;
   const hi=Math.max(r,g,b),ch=hi-Math.min(r,g,b),sat=ch/hi;
   if(ch<43||sat<.32||hi<34)continue;
   const hue=(((hi===r?(g-b)/ch:hi===g?2+(b-r)/ch:4+(r-g)/ch)+6)%6)/6;
   if(shot&&hue>.55&&hue<.71&&sat<.45)continue;
   colors.push([y,hue*bins,Math.min(1,(sat-.25)*2)]);
  }
  // Don't classify a cropped, blank or different-layout screenshot.
  if(colors.length<(shot?130:55)||shot&&backdrop<tested*.65)return null;
  const lo=colors[Math.floor(colors.length*.04)][0],hi=colors[Math.floor(colors.length*.96)][0];
  if(hi-lo<(shot?21:8))return null;
  const hist=Array.from({length:4},()=>Array(bins).fill(0));
  for(const [y,h,s] of colors){
   const part=1+Math.max(0,Math.min(2,Math.floor(3*(y-lo)/(hi-lo)))),k=Math.floor(h),f=h-k;
   for(const row of [hist[0],hist[part]]){row[k]+=s*(1-f);row[(k+1)%bins]+=s*f;}
  }
  return hist.map(row=>{const total=row.reduce((a,b)=>a+b,0)||1;return row.map(v=>Math.sqrt(v/total))});
 }
 function load(path){
  if(cache.has(path))return cache.get(path);
  const p=(async()=>{
   const img=new Image();img.src=path;
   let timeout;
   try{await Promise.race([img.decode(),new Promise((_,fail)=>{timeout=setTimeout(fail,2200)})]);return signature(img);}
   catch{return null}finally{clearTimeout(timeout)}
  })();
  if(cache.size>=700)cache.clear();
  cache.set(path,p);p.then(v=>{if(!v&&cache.get(path)===p)cache.delete(path)});
  return p;
 }
 async function compare(img,ids){
  const input=signature(img,true);
  if(!input||!ids.length||ids.length>4)return null;
  const catalog=[];
  for(const id of ids){
   const c=data.creatures.find(v=>v.name===id);if(!c||id==='Irisalis')return null;
   const options=appearanceOptionsFor(c);if(options.length<13)return null;
   const paths=options.map(v=>builtInArt(c,v));
   // Only curated, same-origin references; no custom pictures or fallback art.
   if(paths.some(p=>!p||!/^(?:assets|portrait-packs)\/[a-z0-9/_.-]+\.webp$/i.test(p))||new Set(paths).size!==options.length)return null;
   options.forEach((v,i)=>catalog.push({id,v,path:paths[i]}));
  }
  const refs=await Promise.all(catalog.map(x=>load(x.path)));
  if(refs.some(x=>!x))return null;
  const scores=catalog.map((ref,i)=>{
   const parts=refs[i].map((row,j)=>row.reduce((sum,v,k)=>sum+v*input[j][k],0));
   return {...ref,parts,score:.57*parts[0]+.43*(parts[1]+parts[2]+parts[3])/3};
  }).sort((a,b)=>b.score-a.score);
  const [best,next]=scores, gap=best.score-next.score;
  // Preview only: strong candidates can be accepted with one tap. Never
  // write a color-based prediction until verified on labeled game captures.
  if(best.score<.82||gap<.022||best.parts.slice(1).filter(v=>v>.75).length<2)return null;
  return {id:best.id,appearance:best.v,score:best.score,margin:gap};
 }
 window.aniimoSparklingMatch=async (...args)=>{try{return await compare(...args)}catch{return null}};
})();
