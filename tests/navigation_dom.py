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
 def home():
  page.locator('.home-shortcut').click();page.locator('.home-module').first.wait_for();assert page.evaluate('location.hash')=='#home';assert page.locator('.home-shortcut').count()==0
 assert page.locator('.home-shortcut').count()==0
 for route in ['script','semester/1','unit/1','unit/6','vocab/full/1','flash/setup/1','practice/full/1','test/full/1','grammar','topic/simple','compare','training','progress','guide','install','about']:
  go(route);assert page.locator('.home-label-text').inner_text()=='Menu główne';assert page.locator('.home-shortcut').bounding_box()['height']>=44;assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');home()
 go('vocab/essential/1');page.locator('.back').click();page.locator('.stage-tile').first.wait_for();assert page.evaluate('location.hash')=='#unit/1';page.locator('#language-switch [data-lang=en]').click();assert page.locator('.home-label-text').inner_text()=='Home';home()
 go('flash/setup/1');page.locator('[data-action=flash-en]').click();page.locator('.flash').wait_for();assert page.locator('.home-shortcut').count()==1;page.locator('[data-action=flash-settings]').click();page.locator('#flash-scope').wait_for();page.locator('[data-action=flash-mixed]').click();home()
 go('practice/essential/1');page.locator('[data-action=start-translate]').click();page.locator('#answer').fill('sample');home()
 go('test/full/1');page.locator('[data-exam-action=version-A]').click();field=page.locator('#exam-form input').first;field.fill('retain this');page.locator('#language-switch [data-lang=pl]').click();messages=[]
 def dismiss(dialog):
  messages.append(dialog.message);dialog.dismiss()
 page.on('dialog',dismiss)
 for link in ['.home-shortcut','.back','.brand']:
  page.locator(link).click();assert field.input_value()=='retain this';assert page.evaluate('location.hash')=='#test/full/1'
 assert len(messages)==3 and all('Opuścić kolokwium?' in m for m in messages)
 page.remove_listener('dialog',dismiss);page.once('dialog',lambda dialog:dialog.accept());home()
 go('test/full/1');page.locator('[data-exam-action=version-B]').click();page.locator('#exam-submit').click();page.locator('#exam-submit').click();page.locator('.exam-result').wait_for();home()
 page.set_viewport_size({'width':320,'height':720});go('flash/setup/1');page.locator('[data-action=flash-en]').click();assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert page.locator('.home-shortcut').bounding_box()['width']<=320;home()
 assert not errors,errors
 print('PASS: 16 routes, PL/EN, Back, Home, flashcards, practice, exam cancel/confirm/after submission, 320/390px, no page errors. In-memory Chromium; HTTP/Safari/offline not exercised.');b.close()
