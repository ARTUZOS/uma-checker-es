import pathlib
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();err=[];g.on('pageerror',lambda e:err.append(str(e)))
    g.goto((pathlib.Path(__file__).parent.parent/'index.html').resolve().as_uri())
    g.fill('#q','Right-Handed ○');g.click('article button');assert 'Factor: 90' in g.inner_text('#tot')
    g.reload();assert 'Factor: 90' in g.inner_text('#tot')
    g.click('#comp');g.select_option('#uma',index=1);g.click('text=+ Plan');g.click('text=Duplicar')
    g.click('text=Support Cards');g.locator('#cartas select').first.select_option(index=1)
    g.select_option('#curso',index=1);g.click('text=Selección automática');g.fill('#bm','Right-Handed ○, 1');g.fill('#tope','500');g.click('#auto')
    assert 'Elegidas:' in g.inner_text('#tot');g.click('text=Extras');g.fill('#qe','hint');assert g.locator('#eventos p').count()
    assert not err,err;print('Interfaz: OK')

with sync_playwright() as p:
    b=p.chromium.launch();u=(pathlib.Path(__file__).parent.parent/'index.html').resolve().as_uri()
    for w in (360,1200):
        g=b.new_page(viewport={'width':w,'height':800});err=[];g.on('pageerror',lambda e:err.append(str(e)));g.goto(u)
        g.click('#elegir');g.locator('.rej button').first.click();assert g.locator('#elegir .img').count()
        g.click('text=Support Cards');g.locator('#cartas select').first.select_option(index=1);g.wait_for_selector('.ficha')
        assert g.locator('article .cab').count() and not err,err
        assert g.evaluate('document.documentElement.scrollWidth<=innerWidth'),w
        g.screenshot(path=f'/tmp/v{w}.png')
    print('Diseño 360/1200: OK')
