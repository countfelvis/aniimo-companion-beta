/* Same-origin static resources only. Never intercept authentication or cloud data. */
const VERSION='aniimo-beta-codex-124',PREFIX='aniimo-beta-codex-';
const CORE=['index.html','data/acquisition.js','data/aniimo.js','data/artwork.js','data/forms.js','data/held-items.js','data/personalities.js','data/portrait-quality.js','data/portrait-tones.js','data/seasons.js','data/skills.js','scripts/batch-scanner.js','scripts/companion-refinement.js','scripts/wild-spawns.js','scripts/codex-polish.js','styles/batch-scanner.css','styles/companion-refinement.css','styles/codex-intake.css','styles/codex-polish.css','scripts/codex-planning.js','styles/codex-planning.css','styles/codex-encounters.css','scripts/bloom-atlas.js','styles/codex-bloom.css'];
const scope=new URL(self.registration.scope);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(VERSION);await c.addAll(CORE.map(p=>new Request(new URL(p,scope),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==VERSION)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);
 if(q.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname)||u.search||q.headers.has('authorization'))return;
 const path=u.pathname.slice(scope.pathname.length);
 const nav=q.mode==='navigate'&&(path===''||path==='index.html');
 if(!nav&&!CORE.includes(path)&&!/^assets\/(artwork|portraits-hd|items)\/[a-zA-Z0-9._-]+$/.test(path))return;
 e.respondWith((async()=>{const c=await caches.open(VERSION);const key=nav?new URL('index.html',scope):q;
  if(!nav&&path.startsWith('assets/')){const cached=await c.match(key);if(cached)return cached}
  try{const res=await fetch(q);if(res.ok&&res.type==='basic')await c.put(key,res.clone());return res}catch(err){const previous=await c.match(key);if(previous)return previous;throw err}
 })());
});
