"""Run from any directory. Requires Python playwright and Chromium (or playwright install chromium)."""
import functools, http.server, json, os, pathlib, shutil, threading, sys, re
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
handler=functools.partial(Quiet,directory=str(root))
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
dom_only='--dom-only' in sys.argv
units=json.loads((root/'content/script.json').read_text())['units']
try:
 with sync_playwright() as p:
  exe=shutil.which('chromium') or shutil.which('chromium-browser'); b=p.chromium.launch(executable_path=exe,args=['--no-sandbox']); c=b.new_context(viewport={'width':820,'height':1180}); page=c.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)));
  if dom_only:
   # In-memory DOM exercise only: no HTTP, no service-worker test, no claim of deployed parity.
   html=(root/'index.html').read_text();html=re.sub(r'<link[^>]+>', '', html);html=html.replace('</head>','<style>'+(root/'app/style.css').read_text()+'</style></head>');html=html.replace('<script type="module" src="app/main.js"></script>','');page.set_content(html)
   engine='\n'.join(re.sub(r'^import .*?;\n','',(root/'app'/n).read_text(),flags=re.M).replace('export ','') for n in ('engine.js','exam-engine.js','exam-ui.js','interface.js','support.js'));app=re.sub(r'^import .*?;\n','',(root/'app/main.js').read_text(),flags=re.M);app=app.replace("if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(console.warn)", "void 0")
   data={name:json.loads((root/'content'/f'{name}.json').read_text()) for name in ['script','grammar','exams']};page.evaluate('(data) => {window.fetch = async path => ({ok:true,json:async()=>data[path.split("/").pop().split(".")[0]]})}',data);page.evaluate('(src)=>{const s=document.createElement("script");s.type="module";s.textContent=src;document.body.appendChild(s)}',engine+'\n'+app)
  else:page.goto(base)
  def go(route):
   if dom_only:page.evaluate('(route)=>location.hash=route',route)
   else:page.goto(base+'#'+route)
  page.locator('.home-module').first.wait_for(timeout=10000);page.locator('#language-switch [data-lang=en]').click();page.get_by_role('heading',name='SCRIPT',exact=True).wait_for(timeout=10000)
  if os.getenv('LEXICON_SCREENSHOT_DIR'):page.screenshot(path=str(pathlib.Path(os.environ['LEXICON_SCREENSHOT_DIR'])/'home.png'))
  page.locator('.home-module[href="#script"]').click();page.get_by_role('link',name='Semester 1 Foundations').click();page.get_by_role('heading',name='Semester 1',exact=True).wait_for();assert page.locator('.tile').count()==6
  if os.getenv('LEXICON_SCREENSHOT_DIR'):page.screenshot(path=str(pathlib.Path(os.environ['LEXICON_SCREENSHOT_DIR'])/'semester.png'),full_page=True)
  for u in units:
   i=u['id'];page.locator(f'a[href="#unit/{i}"]').click();page.get_by_role('heading',name=u['title'],exact=True,level=1).wait_for();assert page.locator('.stage-tile').count()==4
   page.locator(f'a.stage-tile[href="#vocab/essential/{i}"]').click();page.locator('.term').first.wait_for();assert page.locator('.term').count()==sum(t['essential'] for t in u['terms']);page.get_by_role('link',name='Full',exact=True).click();page.wait_for_function('(n)=>document.querySelectorAll(".term").length===n',arg=len(u['terms']));page.locator('#search').fill(u['terms'][0]['en']);assert page.locator('.term:visible').count()>=1;page.locator('.back').click()
   for scope in ['essential','full']:
    page.locator(f'a.stage-tile[href="#flash/setup/{i}"]').click();page.locator('#flash-scope').select_option(scope)
    for direction in ['en','pl','mixed']:
     page.locator(f'button[data-action="flash-{direction}"]').click();before=page.locator('.flash').inner_text();page.locator('.flash').click();assert before!=page.locator('.flash').inner_text();page.get_by_role('button',name='Next').click();page.locator('[data-action=flash-settings]').click();assert page.locator('#flash-scope').input_value()==scope
    page.locator('.back').click()
   page.locator(f'a.stage-tile[href="#practice/essential/{i}"]').click()
   for scope in ['essential','full']:
    if scope=='full':page.get_by_role('link',name='Full',exact=True).click()
    for mode in ['match','choice','gap','translate']:
     page.locator(f'button[data-action="start-{mode}"]').click()
     if mode=='translate':page.locator('#answer').fill('incorrect');page.get_by_role('button',name='Check').click()
     else:page.locator('[data-answer]').first.click()
     assert page.locator('#feedback').inner_text();page.locator('.back').click()
    page.locator('[data-action=start-mixed]').click()
    for _ in range(15):
     if page.locator('#answer').count():page.locator('#answer').fill('incorrect');page.get_by_role('button',name='Check').click()
     else:page.locator('[data-answer]').first.click()
     page.get_by_role('button',name='Continue').click()
    page.get_by_role('heading',name='Session complete').wait_for();page.get_by_role('button',name='Back to learning').click();page.get_by_role('heading',name='Vocabulary Practice',exact=True,level=1).wait_for()
   page.locator('.back').click();page.locator(f'a[href="#test/full/{i}"]').click();page.locator('[data-exam-action=version-A]').click();assert page.locator('#exam-form [name]').count()==36;page.locator('#exam-submit').click();assert page.locator('#exam-warning').is_visible();page.locator('#exam-submit').click();assert page.locator('.exam-review').count()==36;page.locator('.back').click();page.locator('.back').click()
  go('compare');page.get_by_role('button',name='Start mixed test').click()
  for _ in range(10):page.locator('[data-answer]').first.click();page.get_by_role('button',name='Continue').click()
  page.get_by_role('heading',name='Session complete').wait_for();page.get_by_role('button',name='Back to learning').click();page.get_by_role('heading',name='The World of Tenses').wait_for()
  if not dom_only:
   page.goto(base+'#unit/1');page.evaluate('navigator.serviceWorker.ready');page.reload();page.wait_for_function('navigator.serviceWorker.controller !== null');c.set_offline(True);page.reload();page.get_by_role('heading',name='Fire University',exact=True,level=1).wait_for();page.locator('a.stage-tile[href="#vocab/essential/1"]').click();page.get_by_role('link',name='Full',exact=True).click();page.wait_for_function('document.querySelectorAll(".term").length===71');c.set_offline(False)
  page.set_viewport_size({'width':390,'height':844});go('semester/1');page.get_by_role('heading',name='Semester 1').wait_for();assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert not errors,errors
  if os.getenv('LEXICON_SCREENSHOT_DIR'):page.screenshot(path=str(pathlib.Path(os.environ['LEXICON_SCREENSHOT_DIR'])/'mobile.png'),full_page=True)
  print('PASS: Chromium '+('in-memory DOM (HTTP/offline NOT tested)' if dom_only else 'HTTP + offline reload')+': six units, both vocabulary sets, search, flashcards, all 48 practice entry paths, 12 mixed sessions and 6 full papers, grammar regression, mobile width; no page errors');b.close()
finally: server.shutdown()
