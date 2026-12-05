from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import threading
from playwright.sync_api import sync_playwright

server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(Path.cwd())))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"
with sync_playwright() as p:
    for width, height in [(1440, 900), (390, 844)]:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": width, "height": height})
        errors = []
        missing = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda response: missing.append(response.url) if response.status >= 400 and ("/assets/" in response.url or "/data/" in response.url or "/styles/" in response.url or "/scripts/" in response.url) else None)
        page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(url) or route.request.url.startswith("data:") else route.abort())
        page.goto(url, wait_until="commit", timeout=30000)
        page.locator("#season2Preview").wait_for(state="attached", timeout=90000)
        page.locator("#creatures .creature").first.wait_for(state="attached", timeout=90000)
        page.wait_for_timeout(3000)
        assert page.locator("#season2Preview").count() == 1
        page.locator("#season2Preview").evaluate("(el)=>el.open=true")
        assert page.locator("#season2Preview article").count() == 3
        assert page.locator("#creatures .creature").count() > 0, "Collection did not render"
        assert page.evaluate("Object.keys(ANIIMO_CATALOG).length") >= 20
        assert page.evaluate("Object.keys(ANIIMO_PORTRAITS_HD).length") >= 100
        assert page.evaluate("ANIIMO_SEASONS.seasons[0].announcedCount") == 69
        assert page.evaluate("document.documentElement.dataset.portraitFocus") == "on"
        assert page.locator("#creatures .portrait-focus").count() > 0
        assert page.evaluate("""()=>{const node=document.querySelector('#creatures .creature-art');return node && getComputedStyle(node).filter.includes('contrast')}""")
        page.evaluate("""()=>{const c=document.getElementById('portraitFocus');c.checked=false;c.dispatchEvent(new Event('change',{bubbles:true}))}""")
        assert page.evaluate("document.documentElement.dataset.portraitFocus") == "off"
        assert page.evaluate("Object.keys(localStorage).some(k=>k.endsWith('::portrait-focus')&&localStorage.getItem(k)==='off')")
        page.evaluate("""()=>{const c=document.getElementById('portraitFocus');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))}""")
        page.wait_for_function("document.querySelector('[data-portrait-choice=focus]')?.hasAttribute('aria-pressed')", timeout=90000)
        assert page.locator("[data-portrait-choice]").count() == 3
        page.evaluate("document.querySelector('[data-portrait-choice=basic]').click()")
        assert page.evaluate("document.documentElement.dataset.portraitBackgrounds") == "off"
        page.evaluate("document.querySelector('[data-portrait-choice=focus]').click()")
        assert page.evaluate("document.documentElement.dataset.portraitBackgrounds") == "on"
        assert page.evaluate("document.documentElement.dataset.portraitFocus") == "on"
        # Exercise each detailed card template regardless of the default layout or initial filters.
        assert page.evaluate("""()=>{const c=data.creatures.find(c=>c.name==='Inferlupa');if(!c)return false;return ['large','cards','desktop'].every(mode=>{const el=document.createElement('div');el.innerHTML=premiumCard({...c,caught:false},mode);return !!el.querySelector('.premium-location button')&&!el.querySelector('.premium-next-step')})}""")
        assert page.locator("#upgradeFocusSelect option").count() == 6
        assert not errors, errors
        assert not missing, missing
        # Load one actual extracted image from each file type.
        for ext in ("webp","jpg","svg"):
            file = next(Path("assets/artwork").glob("*."+ext))
            assert page.evaluate("""src => new Promise(resolve => { const img=new Image(); img.onload=()=>resolve(img.naturalWidth>0); img.onerror=()=>resolve(false); img.src=src; })""", file.as_posix()), file
        hd = next(Path("assets/portraits-hd").glob("*.webp"))
        assert page.evaluate("""src => new Promise(resolve => { const img=new Image(); img.onload=()=>resolve(img.naturalWidth>=384 || img.naturalHeight>=384); img.onerror=()=>resolve(false); img.src=src; })""", hd.as_posix()), hd
        print(f"PASS {width}x{height}: Collection rendered; upcoming list; local artwork loaded.")
        page.close()
        browser.close()
server.shutdown()
