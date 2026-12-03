"""In-memory Chromium smoke test. Does not verify HTTP, real module fetch, or service workers."""
import json, pathlib, re, shutil, os
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']);page=b.new_page(viewport={'width':820,'height':1180});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 html=(root/'index.html').read_text();html=re.sub(r'<link[^>]+>','',html).replace('</head>','<style>'+(root/'app/style.css').read_text()+'</style></head>').replace('<script type="module" src="app/main.js"></script>','');page.set_content(html)
 engine=(root/'app/engine.js').read_text().replace('export ','');app=(root/'app/main.js').read_text().split('\n',1)[1].replace("if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(console.warn)","void 0")
 data={n:json.loads((root/'content'/f'{n}.json').read_text()) for n in ('script','grammar')};page.evaluate('(data)=>{window.fetch=async path=>({ok:true,json:async()=>data[path.split("/").pop().split(".")[0]]})}',data);page.evaluate('(src)=>{const s=document.createElement("script");s.type="module";s.textContent=src;document.body.appendChild(s)}',engine+'\n'+app);page.get_by_role('heading',name='SCRIPT',exact=True).wait_for()
 result=page.evaluate('''async units=>{
 const check=(v,m)=>{if(!v)throw Error(m)};const el=s=>document.querySelector(s);const click=s=>{check(el(s),s);el(s).click()};const go=async h=>{if(location.hash==='#'+h)return;await new Promise(resolve=>{window.addEventListener('hashchange',()=>resolve(),{once:true});location.hash=h})};const count=s=>document.querySelectorAll(s).length;
 await go('semester/1');check(count('.tile')===6,'units');let completed=0,practice=0;
 for(const u of units){let i=u.id;await go('unit/'+i);check(el('h1').textContent===u.title,'title '+i);
 for(const scope of ['full','essential']){await go('vocab/'+scope+'/'+i);check(count('.term')===(scope==='full'?u.terms.length:u.terms.filter(t=>t.essential).length),'terms '+i+' '+scope);el('#search').value=u.terms[0].en;el('#search').dispatchEvent(new Event('input',{bubbles:true}));check(count('.term:not([hidden])')>0,'search');}
 for(const d of ['en','pl']){await go('flash/'+d+'/'+i);let text=el('.flash').innerText;click('.flash');check(text!==el('.flash').innerText,'flash');click('[data-action=next]')}
 for(const scope of ['essential','full']){for(const mode of ['choice','match','gap','translate']){await go('unit/'+i);await go('practice/'+scope+'/'+i);click('[data-action=start-'+mode+']');if(mode==='translate'){el('#answer').value='incorrect';el('#answerform').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))}else click('[data-answer]');check(el('#feedback').textContent.includes('Correct answer'),'feedback');practice++}
 await go('test/'+scope+'/'+i);for(let n=0;n<15;n++){if(el('#answer')){el('#answer').value='incorrect';el('#answerform').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))}else click('[data-answer]');click('[data-action=continue]')}check(el('h1').textContent==='Session complete','unit test '+i);completed++;click('[data-action=finish]');await new Promise(r=>setTimeout(r,15));check(el('h1').textContent===u.title,'return '+i)} }
 await go('compare');click('[data-action=grammar-mixed]');for(let n=0;n<10;n++){click('[data-answer]');click('[data-action=continue]')}check(el('h1').textContent==='Session complete','grammar');await go('semester/1');return {completed,practice};}''',data['script']['units'])
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert not errors,errors
 if os.getenv('LEXICON_SCREENSHOT_DIR'):page.screenshot(path=str(pathlib.Path(os.environ['LEXICON_SCREENSHOT_DIR'])/'mobile.png'),full_page=True)
 print('PASS: in-memory Chromium DOM, six units, full/essential search, bidirectional flashcards, '+str(result['practice'])+' practice paths, '+str(result['completed'])+' complete 15-question tests, grammar regression, mobile width. HTTP/offline not tested.');b.close()
