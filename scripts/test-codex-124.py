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
  page=browser.new_page(viewport={'width':width,'height':height},has_touch=width<750,is_mobile=width<750)
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) or r.request.url.startswith('data:') else r.abort())
  page.goto(url,wait_until='domcontentloaded',timeout=90000)
  page.locator('#creatures .creature').first.wait_for(state='attached',timeout=90000)
  page.locator('#codex-showcase').wait_for(state='attached',timeout=90000)
  page.evaluate("closeDialog();openBloomAtlas('plains','Beast Fang Ridge')")
  d=page.locator('#bloomAtlasDialog')
  assert d.locator('.bloom-atlas-row').count()==2
  assert d.locator('[data-bloom-progress]').text_content()=='0 / 27 Blooms activated'
  d.locator('.bloom-discovered').evaluate('(b)=>b.click()')
  assert d.locator('[data-bloom-progress]').text_content()=='1 / 27 Blooms activated'
  assert page.evaluate("portableSnapshot36().optionalFeatures['bloom-progress-v1'].includes('plains:Beast Fang Ridge')")
  assert page.evaluate("()=>{try{validateExtras34({'bloom-progress-v1':['fake:invalid']});return false}catch{return true}}")
  d.locator('[data-bloom-unvisited]').check()
  assert d.locator('.bloom-atlas-row').count()==1
  d.locator('[data-bloom-unvisited]').uncheck()
  d.locator('.bloom-atlas-row').first.evaluate('(b)=>b.click()')
  assert d.locator('.bloom-hunt-row').filter(has_text='Scorchhowl').count()>=1
  assert d.locator('.bloom-region-progress').count()==1
  d.locator('header button').evaluate('(b)=>b.click()')
  page.wait_for_function("!document.getElementById('bloomAtlasDialog')")
  page.evaluate("openBloomAtlas('plains','Beast Fang Ridge')")
  assert d.locator('[data-bloom-progress]').text_content()=='1 / 27 Blooms activated'
  assert not errors,errors
  print(f'PASS {width}x{height}: Bloom progress, validated portable backup, regional targets and filter')
  browser.close()
server.shutdown()
