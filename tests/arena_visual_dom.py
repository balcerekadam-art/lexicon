"""Arena in-memory Chromium integration tests."""
import pathlib,json,shutil,re
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844});page.set_default_timeout(5000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 html=re.sub(r'<link[^>]+>','',(root/'index.html').read_text()).replace('</head>','<style>'+(root/'app/style.css').read_text()+'</style></head>').replace('<script type="module" src="app/main.js"></script>','');page.set_content(html)
 sources=[]
 for name in ('engine.js','exam-engine.js','exam-ui.js','interface.js','support.js','arena.js','main.js'):
  sources.append(re.sub(r'^import .*?;\n','',(root/'app'/name).read_text(),flags=re.M).replace('export ','').replace("if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(console.warn)",'void 0'))
 data={n:json.loads((root/'content'/f'{n}.json').read_text()) for n in ('script','grammar','exams','script-expansion','arena')};page.evaluate('(data)=>{window.fetch=async path=>({ok:true,json:async()=>data[path.split("/").pop().split(".")[0]]})}',data);page.evaluate('(src)=>{const s=document.createElement("script");s.type="module";s.textContent=src;document.body.appendChild(s)}','\n'.join(sources));page.locator('.home-module').first.wait_for()
 page.locator('.home-module[href="#grammar"]').click();page.locator('a[href="#arena"]').wait_for();assert page.locator('a[href="#arena"]').inner_text()=='Otwórz Arenę';page.locator('a[href="#arena"]').click();page.locator('[data-arena-action=mode-build]').wait_for();assert page.get_by_text('Zbuduj zdanie',exact=True).count()==1
 for width in (320,390,1024):
  page.set_viewport_size({'width':width,'height':1000});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert page.locator('#arena-root .arena-tile').count()==5;assert all(x['height']>=44 for x in page.locator('#arena-root .arena-tile').evaluate_all('(es)=>es.map(e=>({height:e.getBoundingClientRect().height}))'))
  page.locator('[data-arena-action=exams]').click();assert page.locator('.arena-paper').count()==9;assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.locator('[data-arena-action=paper-mixed-A]').click();assert page.locator('.arena-exam-section .exam-letter').all_text_contents()==list('ABCD');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.once('dialog',lambda d:d.accept());page.locator('[data-arena-action=exams]').click();page.locator('[data-arena-action=menu]').click();page.locator('[data-arena-action=mode-build]').click();page.locator('[data-arena-action=practice]').click();assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.locator('[data-arena-action=menu]').click()
 assert not errors,errors
 print('PASS: Arena card counts, paper sections, touch targets, menu/setup/practice/paper layouts at 320/390/1024 px. In-memory Chromium.');b.close()
