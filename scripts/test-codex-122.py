from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import threading
from playwright.sync_api import sync_playwright
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(Path.cwd())))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 for width,height in [(390,844),(1440,900)]:
  browser=p.chromium.launch()
  page=browser.new_page(viewport={'width':width,'height':height})
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) or r.request.url.startswith('data:') else r.abort())
  page.goto(url,wait_until='commit')
  page.locator('#creatures .creature').first.wait_for(state='attached',timeout=90000)
  page.locator('#codex-showcase').wait_for(state='attached',timeout=90000)
  page.wait_for_timeout(1000)
  for name,coords,condition in [('Scorchhowl-thunderstorm','-1321, 1318','Thunderstorm'),('Glacy-sea-of-flowers','-165, 765','Capture streak'),('Thornblade','-564, 891','Prismana Flow'),('Hexxin-mountain','-193, 914',None)]:
   page.evaluate("name=>openAcquisition(name)",name)
   assert page.locator('[data-copy-spawn]').get_attribute('data-copy-spawn')==coords,(name,page.locator('.codex-coordinates').text_content(),page.evaluate('name=>acquisitionFor(name)',name))
   assert coords in page.locator('.codex-coordinates').text_content(),name
   if condition: assert condition in page.locator('.codex-encounter-chips').inner_text(),name
   assert page.locator('.codex-map-link').count()>=1
  assert page.evaluate("acquisitionFor('Thornblade').every(r=>r.kind!=='habitat')")
  assert not errors,errors
  print(f'PASS {width}x{height}: sourced encounter locations and conditional Bloom')
  browser.close()
server.shutdown()
