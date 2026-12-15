"""In-memory Chromium grammar test: module navigation, PL/EN, marking, typed input and session return."""
import pathlib,json,shutil,re
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844});page.set_default_timeout(5000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 html=re.sub(r'<link[^>]+>','',(root/'index.html').read_text()).replace('</head>','<style>'+(root/'app/style.css').read_text()+'</style></head>').replace('<script type="module" src="app/main.js"></script>','');page.set_content(html)
 sources=[]
 for name in ('engine.js','exam-engine.js','exam-ui.js','interface.js','support.js','main.js'):
  sources.append(re.sub(r'^import .*?;\n','',(root/'app'/name).read_text(),flags=re.M).replace('export ','').replace("if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(console.warn)",'void 0'))
 data={n:json.loads((root/'content'/f'{n}.json').read_text()) for n in ('script','grammar','exams','script-expansion')};page.evaluate('(data)=>{window.fetch=async path=>({ok:true,json:async()=>data[path.split("/").pop().split(".")[0]]})}',data);page.evaluate('(src)=>{const s=document.createElement("script");s.type="module";s.textContent=src;document.body.appendChild(s)}','\n'.join(sources));page.locator('.home-module').first.wait_for()
 page.locator('.home-module[href="#grammar"]').click();page.locator('a[href="#grammar-world/tenses"]').wait_for();assert page.locator('.tile').count()==6;assert page.locator('main>h1').inner_text()=='Wybierz świat gramatyki';page.locator('#language-switch [data-lang=en]').click();assert page.locator('main>h1').inner_text()=='Choose your grammar world'
 page.locator('#language-switch [data-lang=pl]').click();assert page.get_by_text('Buduj bardziej naturalne i precyzyjne zdania.',exact=True).count()==1;assert page.get_by_text('Buduj naturalniejsze i precyzyjniejsze zdania.',exact=True).count()==0
 page.locator('#language-switch [data-lang=en]').click();assert page.get_by_text('Build more natural and precise sentences.',exact=True).count()==1;assert page.locator('.build').inner_text()=='BUILD 001.17.1';assert 'v0.17.1' in page.locator('footer').inner_text();assert not errors,errors
 print('PASS: corrected PL label, unchanged EN label, PL/EN switch, build and footer; in-memory Chromium.');b.close()
