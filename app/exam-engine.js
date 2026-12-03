import {normal,shuffle,correct} from './engine.js';

// A full test is a practice paper, not a series of instant-feedback flashcards.
export const EXAM_SECTIONS=[
 {id:'A',title:'Vocabulary',points:8,instructions:'Translate the terms. Write four English and four Polish answers. Use the meaning taught in this unit.'},
 {id:'B',title:'Vocabulary in Context',points:12,instructions:'Complete each sentence with the best term from its word bank. Use each term once within each group.'},
 {id:'C',title:'Text Completion',points:8,instructions:'Complete the text with the terms in the word bank. Use each term once.'},
 {id:'D',title:'Reading · True or False',points:4,instructions:'Read the passage and decide whether each statement is true or false according to the text.'},
 {id:'E',title:'Reading Comprehension',points:8,instructions:'Choose the best answer based on the same passage. Each question is worth two points.'}
];
export const examEligible=t=>!(/robocz|weryfikac|zatwierdz|równoważności/i.test(t.note||''));
const uniq=a=>[...new Map(a.map(x=>[normal(x),x])).values()];
const equivalents=(t,direction)=>uniq(direction==='en'?[t.en,...(t.variantsEn||[])]:[t.pl,...(t.variants||[]),...t.pl.split(' / ')]);
const explanation=t=>`${t.en} = ${t.pl}. ${t.note||'Example: '+t.example}`;
const item=(id,section,prompt,answer,options,feedback,points=1,extra={})=>({id,section,prompt,answer,answers:[answer],options,feedback,points,...extra});
export function buildExam(unit,bank,versionId){
 const version=bank.versions.find(v=>v.id===versionId);if(!version)throw Error('Unknown test version');
 const terms=new Map(unit.terms.map(t=>[t.id,t]));const eligible=unit.terms.filter(examEligible);
 const markers=[...version.cloze.matchAll(/\[\[([^\]]+)\]\]/g)].map(m=>m[1]);
 if(markers.length!==8||new Set(markers).size!==8||markers.some(id=>!terms.has(id)||!examEligible(terms.get(id))))throw Error('Invalid cloze');
 const occupied=new Set(markers);const gaps=shuffle(bank.gaps.filter(g=>!occupied.has(g.termId)&&terms.has(g.termId)&&examEligible(terms.get(g.termId)))).slice(0,12);
 if(gaps.length!==12||new Set(gaps.map(g=>g.termId)).size!==12)throw Error('Insufficient contextual items');
 gaps.forEach(g=>occupied.add(g.termId));
 // Avoid a Polish prompt which can point to more than one different entry in the unit.
 const unambiguous=t=>eligible.every(o=>o.id===t.id||!equivalents(t,'pl').some(a=>equivalents(o,'pl').some(b=>normal(a)===normal(b))));
 const translations=shuffle(eligible.filter(t=>!occupied.has(t.id)&&unambiguous(t))).slice(0,8);
 if(translations.length!==8)throw Error('Insufficient translations');
 const a=translations.map((t,i)=>{const dir=i<4?'en':'pl';return item('A'+(i+1),'A',dir==='en'?t.pl:t.en,dir==='en'?t.en:t.pl,[],explanation(t),1,{termId:t.id,direction:dir,answers:equivalents(t,dir)})});
 const groups=[];for(let i=0;i<12;i+=4){const rows=gaps.slice(i,i+4);const words=shuffle(rows.map(g=>terms.get(g.termId).en));groups.push({words,questions:rows.map((g,j)=>{const t=terms.get(g.termId);return item('B'+(i+j+1),'B',g.prompt,t.en,words,explanation(t),1,{termId:t.id})})})}
 const clozeWords=shuffle(markers.map(id=>terms.get(id).en));const c=markers.map((id,i)=>{const t=terms.get(id);return item('C'+(i+1),'C',`Text gap ${i+1}`,t.en,clozeWords,explanation(t),1,{termId:id})});
 const d=version.tf.map((q,i)=>item('D'+(i+1),'D',q.prompt,q.answer,['True','False'],q.feedback));
 const e=version.mc.map((q,i)=>item('E'+(i+1),'E',q.prompt,q.answer,shuffle(q.options),q.feedback,2));
 const questions=[...a,...groups.flatMap(g=>g.questions),...c,...d,...e];
 if(questions.length!==36||questions.reduce((sum,q)=>sum+q.points,0)!==40)throw Error('Incorrect exam total');
 return {unitId:unit.id,unitTitle:unit.title,versionId,versionTitle:version.title,readingTitle:version.readingTitle,reading:version.reading,cloze:version.cloze,clozeWords,a,groups,c,d,e,questions};
}
export function gradeExam(exam,answers){
 const rows=exam.questions.map(q=>{const value=String(answers[q.id]??'').trim();const ok=Boolean(value)&&correct(value,q.answers);return {...q,value,ok,earned:ok?q.points:0}});
 const sections=EXAM_SECTIONS.map(s=>({...s,earned:rows.filter(r=>r.section===s.id).reduce((sum,r)=>sum+r.earned,0)}));
 return {rows,sections,score:rows.reduce((sum,r)=>sum+r.earned,0),max:40,unanswered:rows.filter(r=>!r.value).length};
}
