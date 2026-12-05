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
  page.evaluate("""()=>{closeDialog();document.querySelector('#tabs [data-tab="battle"]').click()}""")
  page.locator('.codex-battle-tabs').wait_for(state='attached',timeout=90000)
  assert page.locator('.codex-battle-tabs button').count()==3
  page.locator('.codex-battle-tabs button').nth(1).evaluate('(b)=>b.click()')
  assert page.locator('.codex-finder').is_visible()
  page.evaluate("""()=>{const c=document.querySelector('#battle [data-owned]');c.checked=false;c.dispatchEvent(new Event('change',{bubbles:true}))}""")
  assert page.locator('#battle [data-results] article').count()<=40
  page.locator('[data-finder-mode=opponent]').evaluate('(b)=>b.click()')
  assert page.locator('.rc52-counter').is_visible()
  page.locator('[data-finder-mode=element]').evaluate('(b)=>b.click()')
  assert page.locator('#battle [data-results]').is_visible()
  assert not errors,errors
  print(f'PASS {width}x{height}: guided finder mode switching and bounded result rendering')
  browser.close()
server.shutdown()
