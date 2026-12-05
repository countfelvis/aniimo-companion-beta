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
  context=browser.new_context(viewport={'width':width,'height':height})
  page=context.new_page()
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) or r.request.url.startswith('data:') else r.abort())
  page.goto(url,wait_until='commit')
  page.locator('#creatures .creature').first.wait_for(state='attached',timeout=90000)
  page.locator('#codex-offline-status').wait_for(state='attached',timeout=90000)
  page.evaluate("""()=>{const c=data.creatures.find(c=>c.name==='Scorchhowl');c.caught=true;data.items[c.ideal]=2;openBulkInventory(true)}""")
  assert page.locator('.codex-recommended').count()>=1
  assert 'Explosive Gauntlet' in page.locator('.inventory-rc2-row').first.inner_text()
  page.evaluate("""()=>document.querySelector('#itemWizardQuantityForm').requestSubmit()""")
  page.locator('[data-confirm-recommendation]').first.wait_for(state='attached',timeout=90000)
  assert page.evaluate("data.creatures.find(c=>c.name==='Scorchhowl').bound !== 'Explosive Gauntlet'")
  page.locator('[data-confirm-recommendation]').first.evaluate("(b)=>b.click()")
  assert page.locator('.quick-binding-status').first.inner_text().startswith('Pending')
  assert page.evaluate("data.creatures.find(c=>c.name==='Scorchhowl').bound !== 'Explosive Gauntlet'")
  page.evaluate("document.getElementById('itemWizardSave').click()")
  assert page.evaluate("hasBinding(data.creatures.find(c=>c.name==='Scorchhowl'),'Explosive Gauntlet')")
  assert page.evaluate("rc392Persisted()")
  page.evaluate("closeDialog()")
  page.wait_for_function("navigator.serviceWorker.controller !== null", timeout=90000)
  assert page.evaluate("caches.keys().then(k=>k.includes('aniimo-codex-118'))")
  context.set_offline(True)
  page.reload(wait_until='commit',timeout=90000)
  page.locator('#creatures .creature').first.wait_for(state='attached',timeout=90000)
  assert page.evaluate("hasBinding(data.creatures.find(c=>c.name==='Scorchhowl'),'Explosive Gauntlet')")
  assert not errors,errors
  print(f'PASS {width}x{height}: recommended equipment, explicit binding confirmation, persistence, offline reload')
  browser.close()
server.shutdown()
