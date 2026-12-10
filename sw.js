/* Same-origin static resources only. Never intercept authentication or cloud data. */
const VERSION='aniimo-beta-season2-release33-branding',PREFIX='aniimo-beta-season2-';
const CORE=['index.html','data/acquisition.js','data/aniimo.js','data/artwork.js','data/forms.js','data/held-items.js','data/personalities.js','data/portrait-quality.js','data/portrait-tones.js','data/seasons.js','data/skills.js','data/season2-cards.js','data/season2-nova.js','data/season2-variants.js','data/season2-returning.js','data/season2-build-suggestions.js','data/season2-skill-art.js','assets/portraits-hd/frostwingel-prismana.webp','assets/portraits-hd/malevsera-prismana.webp','scripts/sparkling-match.js','scripts/batch-scanner.js','assets/guides/capability-awakening.webp','scripts/companion-refinement.js','scripts/wild-spawns.js','scripts/codex-polish.js','styles/batch-scanner.css','styles/companion-refinement.css','styles/codex-intake.css','styles/codex-polish.css','scripts/codex-planning.js','styles/codex-planning.css','styles/codex-encounters.css','scripts/bloom-atlas.js','styles/codex-bloom.css','scripts/pathfinder.js','styles/pathfinder.css','styles/season2-design.css','scripts/season2-planner.js','scripts/season2-combat.js','scripts/workshop-compare.js','styles/workshop-compare.css','scripts/battle-fight-plan.js','styles/battle-fight-plan.css','styles/season2-combat.css'];
const scope=new URL(self.registration.scope);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(VERSION);await c.addAll(CORE.map(p=>new Request(new URL(p,scope),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==VERSION)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);
 if(q.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname)||u.search||q.headers.has('authorization'))return;
 const path=u.pathname.slice(scope.pathname.length);
 const pack=/^portrait-packs\/season2-v1\/[a-z-]+-prismana-sparkling-\d{2}\.webp$/.test(path);
 const legacy=path.match(/^assets\/portraits-hd\/((?:malevsera|frostwingel)-prismana-sparkling-\d{2}\.webp)$/);
 const nav=q.mode==='navigate'&&(path===''||path==='index.html');
 if(!nav&&!pack&&!CORE.includes(path)&&!/^assets\/(artwork|portraits-hd|items)\/[a-zA-Z0-9._-]+$/.test(path))return;
 e.respondWith((async()=>{const c=await caches.open(VERSION);const key=nav?new URL('index.html',scope):legacy?new URL('portrait-packs/season2-v1/'+legacy[1],scope):q;
  if(!nav&&(pack||path.startsWith('assets/'))){const cached=await c.match(key);if(cached)return cached}
  try{const res=await fetch(legacy?key:q,{cache:'no-cache'});if(res.ok&&res.type==='basic')await c.put(key,res.clone());return res}catch(err){const previous=await c.match(key);if(previous)return previous;throw err}
 })());
});
