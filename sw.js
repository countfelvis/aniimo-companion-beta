/* Beta rollback: cache only the read-only recovery shell. Never touches saves. */
const PREFIX='aniimo-beta-season2-';
const VERSION=PREFIX+'recovery1';
const SCOPE=new URL(self.registration.scope);
const INDEX=new URL('index.html',SCOPE);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const r=await fetch(INDEX,{cache:'reload'});
 if(!r.ok||!(await r.clone().text()).includes('name="aniimo-beta-recovery" content="1"'))throw Error('Recovery shell not deployed');
 const c=await caches.open(VERSION);await c.put(INDEX,r);await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==VERSION)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||r.mode!=='navigate'||u.origin!==SCOPE.origin||![SCOPE.pathname,INDEX.pathname].includes(u.pathname)||r.headers.has('authorization'))return;
 e.respondWith((async()=>{
  try{const res=await fetch(r,{cache:'reload'});if(res.ok)return res}catch{}
  return (await (await caches.open(VERSION)).match(INDEX))||Response.error();
 })());
});
