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
  try: page.locator('#codex-showcase').wait_for(state='attached',timeout=90000)
  except Exception: raise AssertionError(f'showcase missing at {width}: {errors}')
  assert page.locator('#codex-showcase').is_hidden()
  page.evaluate("""()=>{const c=data.creatures.find(c=>c.name==='Scorchhowl');c.caught=true;c.favorite=true;const f=document.querySelector('.codex-showcase-setting input');f.checked=true;f.dispatchEvent(new Event('change'));}""")
  assert 'Scorchhowl' in page.locator('#codex-showcase').inner_text()
  page.evaluate("""()=>{document.getElementById('includeFutureItems').checked=true;document.getElementById('codex-farming').open=true;render()}""")
  assert page.locator('.codex-farm-source').count()>0
  page.evaluate("openAcquisition('Jabster-rainfall')")
  assert 'jabster-rainfall' in page.locator('.codex-form-map').get_attribute('href')
  assert not errors,errors
  print(f'PASS {width}x{height}: optional showcase, grouped farm sources, verified form link')
  browser.close()
server.shutdown()
