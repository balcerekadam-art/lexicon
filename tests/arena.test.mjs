import assert from 'node:assert/strict';
import fs from 'node:fs';
import {arenaCorrect,arenaGrade,arenaNormal} from '../app/arena.js';
const read=n=>JSON.parse(fs.readFileSync(new URL('../content/'+n+'.json',import.meta.url)));
const a=read('arena'),g=read('grammar');const qs=a.questions, modes=['battle','build','error','translate'];
assert.equal(qs.length,120);assert.equal(new Set(qs.map(q=>q.id)).size,120);
const byId=new Map(qs.map(q=>[q.id,q]));
for(const w of g.worlds)for(const m of modes)assert.equal(qs.filter(q=>q.world===w.id&&q.mode===m).length,5);
let variants=0;
for(const q of qs){assert(g.worlds.find(w=>w.id===q.world).topics.includes(q.topic));assert(q.feedback&&q.prompt);assert(q.answers.includes(q.answer));assert(arenaCorrect(q,q.answer.toUpperCase().replace(/[.!?]$/,'')));assert(!arenaCorrect(q,''));assert(!arenaCorrect(q,'nonsense'));assert.equal(new Set(q.answers.map(arenaNormal)).size,q.answers.length);for(const v of q.answers){assert(arenaCorrect(q,v));variants++}if(q.mode==='battle'){assert.equal(q.options.length,2);assert.equal(q.options.filter(o=>arenaCorrect(q,o)).length,1)}if(q.mode==='build'){assert.equal(q.tokens.join(' '),q.answer);for(const v of q.answers){assert.deepEqual(arenaNormal(v).split(' ').sort(),arenaNormal(q.answer).split(' ').sort())}}}
assert.equal(a.papers.length,9);assert.equal(new Set(a.papers.map(p=>p.id)).size,9);const mixed=new Set();
for(const p of a.papers){const items=p.questions.map(id=>byId.get(id));assert.equal(items.length,20);assert.equal(new Set(p.questions).size,20);assert.equal(new Set(items.map(q=>arenaNormal(q.answer))).size,20);for(const m of modes)assert.equal(items.filter(q=>q.mode===m).length,5);if(p.id.startsWith('mixed-')){assert.equal(new Set(items.map(q=>q.world)).size,6);for(const q of items){assert(!mixed.has(q.id));mixed.add(q.id)}}else assert(items.every(q=>q.world===p.id));const full=arenaGrade(items,Object.fromEntries(items.map(q=>[q.id,q.answer])));assert.equal(full.score,40);assert.equal(full.blank,0);assert.equal(arenaGrade(items,{}).blank,20);assert.equal(arenaGrade(items,{}).score,0);const half=arenaGrade(items,Object.fromEntries(items.slice(0,10).map(q=>[q.id,q.answer])));assert.equal(half.score,20);assert.equal(half.blank,10);}
console.log(`PASS: 120 Arena items, ${variants} accepted answers, 24 world/mode pools, 9 papers, 60 distinct mixed questions; full/partial/blank scoring.`);
