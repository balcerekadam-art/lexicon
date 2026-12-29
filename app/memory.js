// Local-first learning memory. No account, external requests or personal identifiers.
export const MEMORY_KEY='lexicon-passport-v1';
export const LEGACY_KEY='lexicon-revision-v1';
const DAY=86400000, MAX=500, levels=[0,0,1,3,7,21];
const defaults=()=>({schemaVersion:1,items:{},history:[],prefs:{semester:'all',area:'mixed',scope:'essential',world:'all',difficulty:'auto',count:15,unit:'all'},lastExport:0});
const safeKey=k=>typeof k==='string'&&/^(v:[\w-]+:[\w-]+|g:[\w-]+|a:[\w-]+)$/.test(k)&&k.length<160;
const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const validTime=v=>integer(v,0,8640000000000000);
const channel=()=>({level:0,due:0,last:0,correct:0,wrong:0});
function readStorage(key,fallback){try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}}
let durable=true;
let state=defaults();
export function validateProfile(raw){
 if(!object(raw)||raw.schemaVersion!==1||!object(raw.items)||!Array.isArray(raw.history)||!object(raw.prefs))throw Error('format');
 if(Object.keys(raw.items).length>10000||raw.history.length>MAX)throw Error('size');
 const clean=defaults();
 for(const [key,item] of Object.entries(raw.items)){
  if(!safeKey(key)||!object(item))throw Error('item');
  const next={};
  for(const name of ['recognition','production']){
   const c=item[name];if(c===undefined)continue;
   if(!object(c)||!integer(c.level,0,5)||!validTime(c.due)||!validTime(c.last)||!integer(c.correct,0,10000000)||!integer(c.wrong,0,10000000))throw Error('channel');
   next[name]={level:c.level,due:c.due,last:c.last,correct:c.correct,wrong:c.wrong};
  }
  clean.items[key]=next;
 }
 for(const h of raw.history){
  if(!object(h)||!['training','vocabulary','grammar','arena','lexical-exam','grammar-exam'].includes(h.kind)||!validTime(h.at)||!integer(h.total,1,1000)||!integer(h.score,0,h.total)||!integer(h.seconds,0,86400))throw Error('history');
  clean.history.push({kind:h.kind,at:h.at,total:h.total,score:h.score,seconds:h.seconds});
 }
 const p=raw.prefs;
 for(const [k,allowed] of Object.entries({semester:['all','1','3','4','5','7'],area:['mixed','vocab','grammar'],scope:['essential','full'],world:['all','tenses','conditionals','passive','modals','reported','structures'],difficulty:['auto','recognition','production'],count:[5,10,15,30]})){if(!allowed.includes(p[k]))throw Error('prefs');clean.prefs[k]=p[k]}
 if(typeof p.unit!=='string'||!/^([\w-]{1,60})$/.test(p.unit))throw Error('unit');clean.prefs.unit=p.unit;
 if(!validTime(raw.lastExport))throw Error('export');clean.lastExport=raw.lastExport;
 return clean;
}
function persist(){try{localStorage.setItem(MEMORY_KEY,JSON.stringify(state));durable=true}catch{durable=false}return durable}
try{const existing=readStorage(MEMORY_KEY,null);if(existing)state=validateProfile(existing);else{
 const legacy=readStorage(LEGACY_KEY,{});
 for(const r of Object.values(legacy)){if(!r||!safeKey('v:'+r.unitId+':'+r.termId))continue;state.items['v:'+r.unitId+':'+r.termId]={production:{...channel(),level:1,wrong:Math.max(1,Math.min(10000000,Number(r.errors)||1))}}}
 persist();
}}catch{durable=false}
export const memory=()=>state;
export const memorySaved=()=>durable;
export function updatePrefs(prefs){state.prefs=validateProfile({...state,prefs:{...state.prefs,...prefs}}).prefs;persist()}
export function recordAttempt(key,mode,ok,now=Date.now()){
 if(!safeKey(key)||!['recognition','production'].includes(mode))return;
 const item=state.items[key]??(state.items[key]={});const c=item[mode]??(item[mode]=channel());
 if(ok){c.correct=Math.min(10000000,c.correct+1);if(c.level<2||now>=c.due&&Math.floor(now/DAY)>Math.floor(c.last/DAY))c.level=Math.min(5,Math.max(2,c.level+1));}
 else{c.wrong=Math.min(10000000,c.wrong+1);c.level=1;}
 if(!ok||c.due===0||now>=c.due||c.level===2&&c.last===0)c.due=now+levels[c.level]*DAY;
 c.last=now;persist();
}
export function recordResult(kind,score,total,seconds=0){if(!total)return;const h={kind,score,total,seconds:Math.min(86400,Math.max(0,Math.round(seconds))),at:Date.now()};state.history.push(h);state.history=state.history.slice(-MAX);persist()}
export function makePassport(language,legacy,now=Date.now()){
 const profile=validateProfile({...state,lastExport:now});
 return {format:'LEXICON Passport',schemaVersion:1,language:language==='en'?'en':'pl',exportedAt:now,profile,legacy:validateLegacy(legacy)};
}
function validateLegacy(raw){
 if(!object(raw)||Object.keys(raw).length>10000)throw Error('legacy');
 const result={};for(const [k,r] of Object.entries(raw)){if(!object(r)||k!==r.unitId+':'+r.termId||!safeKey('v:'+k)||!integer(r.errors,0,10000000)||!integer(r.streak,0,1))throw Error('legacy');result[k]={unitId:r.unitId,termId:r.termId,errors:r.errors,streak:r.streak}}return result;
}
export function parsePassport(text){
 if(typeof text!=='string'||text.length>3000000)throw Error('size');
 const r=JSON.parse(text);if(!object(r)||r.format!=='LEXICON Passport'||r.schemaVersion!==1||!['pl','en'].includes(r.language)||!validTime(r.exportedAt))throw Error('format');
 return {format:r.format,schemaVersion:1,language:r.language,exportedAt:r.exportedAt,profile:validateProfile(r.profile),legacy:validateLegacy(r.legacy)};
}
export function markExport(now){state.lastExport=now;persist()}
export function applyPassport(passport){const p=parsePassport(JSON.stringify(passport));const keys=[MEMORY_KEY,LEGACY_KEY,'lexicon-interface-language'];const previous=keys.map(k=>localStorage.getItem(k));
 try{localStorage.setItem(MEMORY_KEY,JSON.stringify(p.profile));localStorage.setItem(LEGACY_KEY,JSON.stringify(p.legacy));localStorage.setItem(keys[2],p.language)}catch(e){keys.forEach((k,i)=>{try{previous[i]===null?localStorage.removeItem(k):localStorage.setItem(k,previous[i])}catch{}});throw e}
 state=p.profile;durable=true;return p;
}
export function statusOf(key,mode,now=Date.now()){
 const c=state.items[key]?.[mode];if(!c)return 'new';if(c.level===1)return 'weak';if(c.due<=now)return 'due';return 'reinforce';
}
