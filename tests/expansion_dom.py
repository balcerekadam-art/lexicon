"""One-click navigation and exam confirmation; in-memory Chromium only."""
import pathlib, json, mimetypes, shutil
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']); c=b.new_context(viewport={'width':390,'height':844},service_workers='block'); page=c.new_page();page.set_default_timeout(5000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 import re
 html=re.sub(r'<link[^>]+>','',(root/'index.html').read_text()).replace('</head>','<style>'+(root/'app/style.css').read_text()+'</style></head>').replace('<script type="module" src="app/main.js"></script>','');page.set_content(html)
 sources=[]
 for name in ('engine.js','exam-engine.js','exam-ui.js','interface.js','support.js','main.js'):
  sources.append(re.sub(r'^import .*?;\n','',(root/'app'/name).read_text(),flags=re.M).replace('export ','').replace("if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(console.warn)",'void 0'))
 data={n:json.loads((root/'content'/f'{n}.json').read_text()) for n in ('script','grammar','exams','script-expansion')}
 page.evaluate('(data)=>{window.fetch=async path=>({ok:true,json:async()=>data[path.split("/").pop().split(".")[0]]})}',data);page.evaluate('(src)=>{const s=document.createElement("script");s.type="module";s.textContent=src;document.body.appendChild(s)}','\n'.join(sources));page.locator('.home-module').first.wait_for()
 def go(route):
  page.evaluate('(route)=>location.hash=route',route)
  page.locator('.home-shortcut').wait_for()
 def expansion():
  for sem,count in [(3,9),(4,7),(5,6),(7,8)]:
   go(f'semester/{sem}');assert page.locator('.tile').count()==count
   for ch in range(1,count+1):
    uid=f's{sem}-{ch:02}';go('unit/'+uid);assert page.locator('.stage-tile').count()==4;assert page.locator('.back').get_attribute('href')==f'#semester/{sem}';go('vocab/full/'+uid);assert page.locator('.term').count()==(40 if sem==3 and ch==1 else 36 if sem in (3,4,5) else 12);go('vocab/essential/'+uid);assert page.locator('.term').count()==(24 if sem in (3,4,5) else 8);go('test/full/'+uid);assert page.locator('#exam-root').count()==(1 if (sem in (3,4) or (sem==5 and ch==1)) else 0);assert (page.locator('.exam-version').count()==3 if (sem in (3,4) or (sem==5 and ch==1)) else 'Kolokwia w opracowaniu' in page.locator('main').inner_text());go('flash/setup/'+uid);page.locator('[data-action=flash-en]').click();assert page.locator('.flash').count()==1;go('practice/full/'+uid);page.locator('[data-action=start-choice]').click();page.locator('[data-answer]').first.click();assert page.locator('#feedback').inner_text()
  for sem in [2,6]:
   go(f'semester/{sem}');assert page.locator('.tile').count()==0
  go('about');assert 'Designed by Adam Balcerek for Studium Języków Obcych APoż.' in page.locator('main').inner_text();assert 'designed by A.Balcerek' in page.locator('footer').inner_text();page.locator('#language-switch [data-lang=en]').click();assert 'designed by A.Balcerek' in page.locator('footer').inner_text();page.evaluate("location.hash='home'");page.locator('.home-module').first.wait_for();assert 'designed by A.Balcerek' in page.locator('footer').inner_text();assert not errors,errors
  print('PASS: 30 new units, semester Back, vocabulary scopes, flashcards, practice, 51 expansion exam versions, placeholders in other semesters, credit and footer in PL/EN')
 expansion();b.close()
