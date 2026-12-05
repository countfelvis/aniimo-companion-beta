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
  page.goto(url,wait_until='commit')
  page.locator('#creatures .creature').first.wait_for(state='attached',timeout=90000)
  page.locator('#codex-showcase').wait_for(state='attached',timeout=90000)
  page.evaluate("closeDialog();openBloomAtlas()")
  d=page.locator('#bloomAtlasDialog')
  assert d.locator('.bloom-atlas-pin').count()==27
  d.locator('.bloom-atlas-row').filter(has_text='Beast Fang Ridge').first.evaluate('(b)=>b.click()')
  assert '-1285.95, 1224.32' in d.locator('.bloom-atlas-detail').text_content()
  d.locator('[data-bloom-world=isles]').evaluate('(b)=>b.click()')
  assert d.locator('.bloom-atlas-pin').count()==9
  d.locator('input[type=search]').fill('Wildwater')
  assert d.locator('.bloom-atlas-row').count()==1
  assert '15.32% across' in d.locator('.bloom-atlas-detail').text_content()
  d.locator('header button').evaluate('(b)=>b.click()')
  page.evaluate("openAcquisition('Scorchhowl')")
  assert page.locator('.codex-bloom-links button').count()>=1
  page.locator('.codex-bloom-links button').first.evaluate('(b)=>b.click()')
  assert page.locator('#bloomAtlasDialog .bloom-atlas-row').count()==2
  page.locator('#bloomAtlasDialog header button').evaluate('(b)=>b.click()')
  page.evaluate("closeDialog();document.querySelector('#tabs [data-tab=settings]').click()")
  assert page.locator('.batch-settings-action').is_visible()
  assert page.locator('.batch-settings-action strong').text_content()=='Scan screenshots'
  assert page.locator('.batch-settings-action strong').evaluate('(e)=>e.getBoundingClientRect().width')>100
  assert page.locator('.batch-settings-action').evaluate('(e)=>e.getBoundingClientRect().height')<100
  page.evaluate("""()=>{document.querySelector('#tabs [data-tab="battle"]').click();const c=data.creatures.find(c=>c.name==='Scorchhowl');c.caught=true;render()}""")
  page.locator('.rc521-empty-slot').first.wait_for(state='attached',timeout=90000)
  page.locator('.rc521-empty-slot').first.evaluate('(b)=>b.click()')
  assert page.locator('.team-pick-dialog').is_visible()
  if width<750: assert page.evaluate("document.activeElement!==(document.querySelector('.team-pick-dialog input'))")
  page.locator('.team-pick-dialog header button').evaluate('(b)=>b.click()')
  assert not errors,errors
  print(f'PASS {width}x{height}: Bloom locations, acquisition map, settings label, touch-friendly roster picker')
  browser.close()
server.shutdown()
