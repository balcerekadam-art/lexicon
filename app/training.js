import {shuffle,lexicalQuestions} from './engine.js';
import {memory,memorySaved,updatePrefs,statusOf,makePassport,parsePassport,applyPassport,markExport} from './memory.js';
import {revisionSnapshot} from './support.js';
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=s=>'<span data-training-ui>'+e(s)+'</span>';
const button=(s,a,primary=false)=>'<button type="button" class="'+(primary?'primary':'')+'" data-training-action="'+a+'">'+t(s)+'</button>';
const language=()=>document.documentElement.lang==='pl'?'pl':'en';
const tr=(pl,en)=>language()==='pl'?pl:en;
const vocabKey=(u,id)=>'v:'+u.id+':'+id;
const worldOf=(grammar,q)=>grammar.worlds.find(w=>w.topics.includes(q.group)||q.group===w.id+'-review')?.id||(q.group==='mixed'?'tenses':'all');
const worlds={all:'All worlds',tenses:'World of Tenses',conditionals:'World of Conditionals',passive:'World of Passive Voice',modals:'World of Modals',reported:'World of Reported Speech',structures:'World of Structures'};
export function candidatePool(units,grammar,arena,p=memory().prefs){
 const pool=[];
 if(p.area!=='grammar')for(const u of units){
  if(p.semester!=='all'&&String(u.semester||1)!==p.semester||p.unit!=='all'&&u.id!==p.unit)continue;
  const terms=u.terms.filter(x=>p.scope==='full'||x.essential);
  for(const term of terms){
   const key=vocabKey(u,term.id);const rank={weak:0,due:1,new:2,reinforce:3};const r=statusOf(key,'recognition'),pr=statusOf(key,'production');const mode=p.difficulty==='auto'?(rank[r]<=rank[pr]?'recognition':'production'):p.difficulty;
   pool.push({key,mode,kind:'vocab',build:()=>{const q=lexicalQuestions(terms,mode==='production'?'translate':'choice',terms.length).find(x=>x.id===term.id);return {...q,revisionUnit:u.id,memoryKey:key,memoryMode:mode}}});
  }
 }
 if(p.area!=='vocab'){
  for(const q of grammar.questions){const mode=q.typed?'production':'recognition',key='g:'+q.id;
   if(p.world!=='all'&&worldOf(grammar,q)!==p.world||p.difficulty!=='auto'&&p.difficulty!==mode)continue;
   pool.push({key,mode,kind:'grammar',build:()=>({...q,memoryKey:key,memoryMode:mode})});
  }
  for(const q of arena.questions){const mode=q.mode==='battle'?'recognition':'production',key='a:'+q.id;
   if(p.world!=='all'&&p.world!==q.world||p.difficulty!=='auto'&&p.difficulty!==mode)continue;
   pool.push({key,mode,kind:'grammar',build:()=>({...q,typed:mode==='production',options:q.options||[],prompt:q.mode==='build'?q.prompt+' · '+shuffle(q.tokens).join(' / '):q.prompt,memoryKey:key,memoryMode:mode})});
  }
 }
 return pool;
}
export function selectTraining(pool,count=15,kind='daily'){
 const groups={weak:[],due:[],reinforce:[],new:[]};
 for(const c of shuffle(pool))groups[statusOf(c.key,c.mode)].push(c);
 if(kind==='revision')return [...groups.weak,...groups.due].slice(0,count).map(c=>c.build());
 if(kind==='custom')return shuffle(pool).slice(0,count).map(c=>c.build());
 const picked=[];const quota=[6,4,3,2];Object.keys(groups).forEach((k,i)=>picked.push(...groups[k].splice(0,Math.floor(count*quota[i]/15))));
 for(const g of Object.values(groups))while(picked.length<count&&g.length)picked.push(g.shift());
 return shuffle(picked).map(c=>c.build());
}
function options(values,selected){return values.map(([v,label])=>'<option data-training-ui value="'+e(v)+'" '+(String(v)===String(selected)?'selected':'')+'>'+e(label)+'</option>').join('')}
function field(id,label,values,selected){return '<label for="tc-'+id+'">'+t(label)+'</label><select id="tc-'+id+'">'+options(values,selected)+'</select>'}
function stats(){const a=Object.values(memory().items).flatMap(i=>Object.values(i));return {seen:Object.keys(memory().items).length,due:a.filter(c=>c.level===1||c.due<=Date.now()).length,attempts:a.reduce((n,c)=>n+c.correct+c.wrong,0)}}
function passportPanel(){return '<section class="panel tc-passport"><h2>LEXICON Passport</h2><p>'+t('Your progress belongs to you. Save a profile file and restore it on another device. No account needed.')+'</p><p class="muted">'+t(memorySaved()?'Progress is saved on this browser.':'Local storage is unavailable. Download your profile before closing this page.')+'</p>'+((!memory().lastExport||Date.now()-memory().lastExport>7*86400000)&&stats().attempts?'<p class="tc-reminder">'+t('Time to back up your profile.')+'</p>':'')+'<div class="actions">'+button('Save profile','export',true)+button('Load profile','import')+'</div><input id="tc-import" type="file" accept=".json,application/json" hidden><div id="tc-import-preview" role="status"></div></section>'}
function download(p,backup=false){const url=URL.createObjectURL(new Blob([JSON.stringify(p,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='LEXICON-'+(backup?'backup-':'Passport-')+new Date(p.exportedAt).toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
function settings(units){const p=memory().prefs;return '<section class="panel tc-settings"><h2>'+t('Custom training')+'</h2><div class="tc-fields">'+field('area','Learning area',[['mixed','Mixed'],['vocab','Vocabulary'],['grammar','Grammar']],p.area)+field('semester','Semester',[['all','All semesters'],...['1','3','4','5','7'].map(n=>[n,'Semester '+n])],p.semester)+field('unit','Unit',[['all','All units'],...units.map(u=>[u.id,u.title])],p.unit)+field('scope','Vocabulary scope',[['essential','Essential'],['full','Full']],p.scope)+field('world','Grammar world',Object.entries(worlds),p.world)+field('difficulty','Answer mode',[['auto','Automatic'],['recognition','Recognition'],['production','Production']],p.difficulty)+field('count','Number of questions',[5,10,15,30].map(n=>[n,String(n)]),p.count)+'</div><p class="muted">'+t('Semester and unit affect vocabulary only. Grammar world affects grammar only.')+'</p>'+button('Start custom training','custom',true)+'</section>'}
export function mountTraining(root,units,grammar,arena,start,progress=false){
 const s=stats();const p=memory().prefs;
 root.innerHTML=progress?'<div class="eyebrow">LEXICON / MEMORIA</div><h1>My Progress</h1><div class="unit-stats"><div><strong>'+s.seen+'</strong>'+t('Items practised')+'</div><div><strong>'+s.attempts+'</strong>'+t('Answers recorded')+'</div><div><strong>'+s.due+'</strong>'+t('Skills to review')+'</div></div><section class="panel"><h2>'+t('Recent results')+'</h2>'+(memory().history.length?memory().history.slice(-15).reverse().map(h=>'<div class="tc-result"><strong>'+t({training:'Training Centre',vocabulary:'Vocabulary',grammar:'Grammar',arena:'Grammaticus Arena','lexical-exam':'Vocabulary examination','grammar-exam':'Grammar examination'}[h.kind])+'</strong><span>'+h.score+' / '+h.total+'</span><small>'+e(new Date(h.at).toISOString().slice(0,10))+'</small></div>').join(''):'<p>'+t('Complete a practice session to see your results here.')+'</p>')+'<p class="muted">'+t('These are practice results, not official grades or a measure of language proficiency.')+'</p></section><a class="support-link" href="#training">'+t('Training Centre')+'</a>'+passportPanel():
 '<div class="eyebrow">LEXICON / TRAINING</div><h1>Training Centre</h1><p>'+t('A little practice every day. Build confidence at your own pace.')+'</p><section class="panel tc-hero"><div><small>'+t('YOUR DAILY PRACTICE')+'</small><h2>'+t('Daily training')+'</h2><p>'+t('15 questions: difficult, due, reinforcement and new material.')+'</p></div>'+button('Start daily training','daily',true)+'</section>'+(!s.attempts?'<section class="panel"><h2>'+t('Optional starting check')+'</h2><p>'+t('Try 15 mixed questions to establish a starting point. You can skip this and begin any training.')+'</p>'+button('Start diagnostic','diagnostic')+'</section>':'')+'<div class="tc-grid"><section class="panel"><h2>'+t('My revision')+'</h2><p><strong class="tc-number">'+s.due+'</strong> '+t('Skills to review')+'</p>'+button('Review now','revision')+'</section><section class="panel"><h2>'+t('Quick challenge')+'</h2><p>'+t('Five questions when time is short.')+'</p>'+button('Start challenge','quick')+'</section></div>'+settings(units)+passportPanel();
 let pending=null;
 const message=(pl,en)=>{root.querySelector('#tc-import-preview').textContent=tr(pl,en)};
 function readPrefs(){return Object.fromEntries(['area','semester','unit','scope','world','difficulty','count'].map(k=>[k,k==='count'?Number(root.querySelector('#tc-'+k).value):root.querySelector('#tc-'+k).value]))}
 if(!progress){
  root.addEventListener('change',ev=>{if(!ev.target.id.startsWith('tc-')||ev.target.id==='tc-import')return;const semester=root.querySelector('#tc-semester').value,unit=root.querySelector('#tc-unit');for(const opt of unit.options){const u=units.find(x=>x.id===opt.value);opt.hidden=!!u&&semester!=='all'&&String(u.semester||1)!==semester;opt.disabled=opt.hidden}if(unit.selectedOptions[0]?.disabled)unit.value='all';updatePrefs(readPrefs())});
  root.querySelector('#tc-semester').dispatchEvent(new Event('change',{bubbles:true}));
 }
 root.addEventListener('click',ev=>{const action=ev.target.closest('[data-training-action]')?.dataset.trainingAction;if(!action)return;
  if(action==='export'){const p=makePassport(language(),revisionSnapshot());download(p);markExport(p.exportedAt);message('Plik profilu został przygotowany do pobrania. Zachowaj go w bezpiecznym miejscu.','Your profile file is ready to download. Keep it somewhere safe.');return}
  if(action==='import'){root.querySelector('#tc-import').click();return}
  if(action==='cancel-import'){pending=null;message('Anulowano.','Cancelled.');return}
  if(action==='confirm-import'&&pending){try{download(makePassport(language(),revisionSnapshot()),true);applyPassport(pending);location.reload()}catch{message('Nie udało się zapisać profilu. Obecne dane pozostają bez zmian.','Unable to save profile. Current data has not been replaced.')}return}
  if(progress)return;
  const prefs=readPrefs();updatePrefs(prefs);const filters=action==='diagnostic'?{...prefs,area:'mixed',unit:'all',world:'all',difficulty:'auto'}:action==='custom'?prefs:action==='revision'?{...prefs,area:'mixed',semester:'all',unit:'all',scope:'full',world:'all',difficulty:'auto'}:{...prefs,area:'mixed',unit:'all',world:'all',difficulty:'auto'};
  const pool=candidatePool(units,grammar,arena,filters);
  const qs=selectTraining(pool,action==='quick'?5:action==='custom'?prefs.count:15,action==='revision'?'revision':action==='custom'||action==='diagnostic'?'custom':'daily');
  if(!qs.length){root.querySelector('#tc-no-questions')?.remove();const p=document.createElement('p');p.id='tc-no-questions';p.setAttribute('role','status');p.textContent=tr('Brak zadań w tym zakresie. Zmień ustawienia lub wybierz trening dzienny.','No questions in this selection. Change filters or try daily training.');ev.target.closest('section')?.append(p);return}
  start(qs,'training','Training Centre');
 });
 root.querySelector('#tc-import').addEventListener('change',async ev=>{const file=ev.target.files[0];ev.target.value='';if(!file)return;try{if(file.size>3000000)throw Error('size');pending=parsePassport(await file.text());root.querySelector('#tc-import-preview').innerHTML='<p>'+t('Profile ready to restore')+' · '+Object.keys(pending.profile.items).length+' '+t('Items practised')+' · '+pending.profile.history.length+' '+t('Recent results')+'</p><p>'+t('This replaces local progress. A backup of your current profile will be downloaded first.')+'</p><div class="actions">'+button('Replace profile','confirm-import',true)+button('Cancel','cancel-import')+'</div>'}catch{pending=null;message('Nieprawidłowy lub nieobsługiwany plik profilu. Nie zmieniono danych.','Invalid or unsupported profile file. No data was changed.')}});
}
