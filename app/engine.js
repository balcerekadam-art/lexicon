export const normal=s=>String(s).normalize('NFC').trim().toLocaleLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ');
export function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export const correct=(value,answers)=>answers.some(a=>normal(a)===normal(value));
const unique=a=>[...new Map(a.map(x=>[normal(x),x])).values()];
export function lexicalQuestions(terms,mode,limit=10){
 const eligible=terms.filter(t=>mode!=='gap'||t.example.toLowerCase().includes(t.en.toLowerCase()));
 return shuffle(eligible).slice(0,limit).map(t=>{
  const reverse=mode==='translate',gap=mode==='gap',english=reverse||gap;
  const answer=english?t.en:t.pl;
  const answers=unique([answer,...(english?t.variantsEn||[]:t.variants||[])]);
  let prompt=reverse?t.pl:t.en;
  if(gap){const at=t.example.toLowerCase().indexOf(t.en.toLowerCase());prompt=t.example.slice(0,at)+'___'+t.example.slice(at+t.en.length)}
  const distractors=unique(terms.filter(x=>x.id!==t.id).map(x=>english?x.en:x.pl)).filter(x=>!correct(x,answers));
  const options=shuffle([answer,...shuffle(distractors).slice(0,3)]);
  return {id:t.id,prompt,answer,answers,options,hint:gap?t.pl:undefined,feedback:`${t.en} = ${t.pl}. ${t.note||'Przykład: '+t.example}`,typed:reverse};
 });
}
