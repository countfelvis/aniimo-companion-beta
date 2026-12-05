from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import threading, os
from playwright.sync_api import sync_playwright
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(Path.cwd())))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 for width,height in [(390,844),(1440,900)]:
  browser=p.chromium.launch(executable_path=os.environ.get("ANIIMO_CHROMIUM") or None,args=["--no-sandbox"])
  page=browser.new_page(viewport={'width':width,'height':height})
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) or r.request.url.startswith('data:') else r.abort())
  page.goto(url,wait_until='commit')
  page.locator('#creatures .creature').first.wait_for(state='attached',timeout=90000)
  page.evaluate('openCaughtChecklist(true)')
  assert page.locator('#intakePrismGallery .bulk-choice').count()>20
  assert page.locator('#intakeOther .bulk-choice').count()>0
  assert page.locator('#dialog [data-open-batch-scan]').count()==1
  page.evaluate('document.querySelector("[data-intake-select=\\\"1\\\"]").click()')
  assert page.locator('#intakePrismGallery input:checked').count()>20
  assert page.locator('#bulklist input[data-starter]:checked').count()==0
  page.evaluate('document.querySelector("[data-intake-select=\\\"0\\\"]").click()')
  assert page.locator('#intakePrismGallery input:checked').count()==0
  page.evaluate("openAcquisition('Dewple-waterfall')")
  assert page.locator('.codex-wild').count()==1
  assert '1065, -2299' in page.locator('.codex-wild').inner_text()
  assert 'aniimo=dewple' in page.locator('.codex-map-link').first.get_attribute('href')
  page.evaluate("openAcquisition('Scorchhowl')")
  assert page.locator('.codex-wild').count()==0
  assert not errors,errors
  print(f'PASS {width}x{height}: intake gallery, select/clear, scanner entry, verified wild coordinate and nonwild exclusion')
  browser.close()
server.shutdown()
