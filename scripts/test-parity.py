from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
import threading
from playwright.sync_api import sync_playwright
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(Path.cwd())))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 browser=p.chromium.launch()
 page=browser.new_page(viewport={'width':390,'height':844})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) or r.request.url.startswith('data:') else r.abort())
 page.goto(url,wait_until='domcontentloaded',timeout=90000)
 page.locator('#discordLogin').wait_for(state='attached',timeout=90000)
 assert page.evaluate("SAVE_KEY==='aniimo-companion-v1'")
 assert page.locator('#discordLogin').count()==1
 page.evaluate("""()=>{window.__saves=0;window.addEventListener('aniimo:collection-saved',()=>window.__saves++);data.creatures.find(c=>c.name==='Scorchhowl').caught=true;save()}""")
 assert page.evaluate("window.__saves===1")
 assert page.evaluate("JSON.parse(localStorage.getItem(SAVE_KEY)).creatures.find(c=>c.name==='Scorchhowl').caught")
 page.reload(wait_until='domcontentloaded',timeout=90000)
 page.locator('#discordLogin').wait_for(state='attached',timeout=90000)
 assert page.evaluate("data.creatures.find(c=>c.name==='Scorchhowl').caught")
 assert page.evaluate("returningBetaUser")
 assert page.evaluate("typeof openBloomAtlas==='function' && typeof openAniimoBatchScanner==='function'")
 assert not errors,errors
 print('PASS beta guest fallback, original save namespace, save event, reload, Bloom and scanner APIs')
 browser.close()
server.shutdown()
