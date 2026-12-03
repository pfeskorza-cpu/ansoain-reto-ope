/* Pure learning logic. No network, UI or secrets. */
(function(root){
'use strict';
const DAY=86400000;
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/\s+/g,' ').toLowerCase();
const equalSets=(a,b)=>Array.isArray(a)&&a.length===b.length&&new Set(a).size===b.length&&b.every(x=>a.includes(x));
function grade(q,answer){
 let correct=false,parts=0,total=1;
 switch(q.type){
 case 'single_choice': case 'multiple_choice':correct=equalSets(answer,q.solution.option_ids);break;
 case 'true_false':correct=typeof answer==='boolean'&&answer===q.solution.value;break;
 case 'fill_gap':correct=q.solution.gaps.every(g=>g.accepted.some(a=>norm(a)===norm(answer?.[g.id])));break;
 case 'matching':total=q.solution.pairs.length;parts=q.solution.pairs.filter(p=>answer?.[p.left_id]===p.right_id).length;correct=parts===total;break;
 case 'classification':total=q.solution.assignments.length;parts=q.solution.assignments.filter(p=>answer?.[p.item_id]===p.category_id).length;correct=parts===total;break;
 case 'ordering':correct=Array.isArray(answer)&&answer.length===q.solution.ordered_ids.length&&answer.every((id,i)=>id===q.solution.ordered_ids[i]);break;
 default:return {correct:false,manual:true,parts:0,total:0};
 }
 return {correct,parts:total===1?(correct?1:0):parts,total};
}
function shuffle(a,rng=Math.random){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function latestByQuestion(attempts){const m={};for(const a of attempts){if(!m[a.questionId]||a.at>=m[a.questionId].at)m[a.questionId]=a;}return m;}
function schedule(attempts,now=Date.now()){
 let stage=0,lastCredit=0,lastAt=0;
 for(const a of [...attempts].sort((a,b)=>a.at-b.at)){
  lastAt=a.at;
  if(!a.correct||a.hinted){stage=0;lastCredit=0;}
  else if(!lastCredit||a.at-lastCredit>=DAY){stage=Math.min(stage+1,5);lastCredit=a.at;}
 }
 const intervals=[1,1,3,7,14,30];
 const dueAt=lastAt?lastAt+intervals[stage]*DAY:0;
 return {stage,dueAt,due:!!lastAt&&dueAt<=now};
}
function retained(unit,attempts){
 const mature=unit.question_ids.filter(id=>{
  const a=attempts.filter(x=>x.questionId===id).sort((a,b)=>a.at-b.at);
  if(!a.length||!a.at(-1).correct||a.at(-1).hinted)return false;
  const clean=a.filter(x=>x.correct&&!x.hinted);
  return clean.some(x=>clean.some(y=>y.at-x.at>=DAY&&x.sessionId!==y.sessionId));
 });
 return {count:mature.length,total:unit.question_ids.length,retained:mature.length>=Math.ceil(unit.question_ids.length*.75)};
}
function createState(version){return {schema:2,contentVersion:version,createdAt:Date.now(),xp:0,units:{},attempts:[],favorites:[],cases:{},active:null,lastResult:null,finals:[],awards:{},settings:{minutes:5,examMinutes:0,dark:false,reducedMotion:false}};}
function finalQuestions(data,rng=Math.random){
 return shuffle(data.units.flatMap(u=>shuffle(data.questions.filter(q=>u.question_ids.includes(q.id)&&q.type==='single_choice'),rng).slice(0,2).map(q=>q.id)),rng);
}
function finalOutcome(data,responses){
 const good=responses.filter(r=>r.correct&&!r.hinted).length;
 const byUnit=data.units.map(u=>({unitId:u.id,correct:responses.filter(r=>u.question_ids.includes(r.questionId)&&r.correct&&!r.hinted).length,total:2}));
 return {correct:good,total:20,percent:Math.round(good/20*100),byUnit,passed:good>=16&&byUnit.every(u=>u.correct>=1)};
}
function validBackup(file,data){
 if(!file||file.app!=='ansoain-reto-ope'||file.schema!==2)throw Error('Esta copia no pertenece a esta versi\u00f3n de Reto OPE.');
 const s=file.state;
 if(!s||s.contentVersion!==data.content_version)throw Error('La versi\u00f3n del contenido no coincide. No se ha modificado tu progreso.');
 const qids=new Set(data.questions.map(q=>q.id));const uids=new Set(data.units.map(u=>u.id));
 if(!Array.isArray(s.attempts)||s.attempts.length>20000||!Number.isFinite(s.xp)||s.xp<0||s.xp>10000000)throw Error('La copia contiene datos de progreso no v\u00e1lidos.');
 for(const a of s.attempts)if(!qids.has(a.questionId)||typeof a.correct!=='boolean'||typeof a.hinted!=='boolean'||!Number.isFinite(a.at)||typeof a.sessionId!=='string')throw Error('La copia contiene intentos no v\u00e1lidos.');
 if(!s.units||typeof s.units!=='object'||Array.isArray(s.units))throw Error('Misiones no v\u00e1lidas.');
 for(const [id,v] of Object.entries(s.units))if(!uids.has(id)||!v||typeof v!=='object'||(v.passedAt&&!Number.isFinite(v.passedAt)))throw Error('Misi\u00f3n no v\u00e1lida.');
 if(!Array.isArray(s.favorites)||s.favorites.some(id=>!qids.has(id)))throw Error('Favoritas no v\u00e1lidas.');
 if(s.active){
  const a=s.active;
  if(!Array.isArray(a.ids)||a.ids.length>80||!a.ids.length||a.ids.some(id=>!qids.has(id))||!Array.isArray(a.responses)||a.responses.length>a.ids.length||!Number.isInteger(a.index)||a.index<0||a.index>=a.ids.length||!['mission','practice','review','exam'].includes(a.mode))throw Error('Sesi\u00f3n guardada no v\u00e1lida.');
 }

 const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 const time=v=>Number.isFinite(v)&&v>=0&&v<=8640000000000000;
 const fail=()=>{throw Error('La estructura interna de la copia no es v\u00e1lida. No se ha modificado tu progreso.');};
 const responseOK=r=>obj(r)&&qids.has(r.questionId)&&typeof r.correct==='boolean'&&typeof r.hinted==='boolean'&&time(r.at);
 for(const a of s.attempts)if(!time(a.at)||a.sessionId.length>200)fail();
 for(const v of Object.values(s.units))if(typeof v.read!=='boolean'||(v.passedAt!==null&&v.passedAt!==undefined&&!time(v.passedAt))||(v.best!==undefined&&(!Number.isFinite(v.best)||v.best<0||v.best>100)))fail();
 if(!time(s.createdAt)||!obj(s.cases)||!obj(s.awards)||!Array.isArray(s.finals)||s.finals.length>20000)fail();
 for(const [id,c] of Object.entries(s.cases)){
  const origin=data.cases.find(x=>x.id===id);
  if(!origin||!obj(c)||typeof c.draft!=='string'||c.draft.length>20000||!Array.isArray(c.rubric)||c.rubric.some(i=>!Number.isInteger(i)||i<0||i>=origin.solution.rubric.length))fail();
  if(c.reviewed!==undefined&&typeof c.reviewed!=='boolean')fail();
  if(c.revealed!==undefined&&typeof c.revealed!=='boolean')fail();
 }
 for(const [k,v] of Object.entries(s.awards))if(!data.questions.some(q=>q.family_id===k)||!time(v))fail();
 const unitScoresOK=v=>Array.isArray(v)&&v.length===data.units.length&&new Set(v.map(x=>x?.unitId)).size===data.units.length&&v.every(x=>obj(x)&&uids.has(x.unitId)&&Number.isInteger(x.correct)&&x.correct>=0&&x.correct<=2&&x.total===2);
 for(const f of s.finals)if(!obj(f)||typeof f.passed!=='boolean'||!time(f.at)||!Number.isFinite(f.percent)||f.percent<0||f.percent>100||!unitScoresOK(f.byUnit))fail();
 if(s.active){
  const a=s.active;
  if(!obj(a)||typeof a.id!=='string'||!time(a.startedAt)||(a.deadline!==null&&!time(a.deadline))||!obj(a.drafts)||!obj(a.orders)||!obj(a.hints)||new Set(a.ids).size!==a.ids.length)fail();
  if(a.mode==='mission'&&!uids.has(a.unitId))fail();
  if(a.mode==='mission'&&!equalSets(a.ids,data.units.find(u=>u.id===a.unitId).question_ids))fail();
  if(a.responses.some(r=>!responseOK(r)||!a.ids.includes(r.questionId))||new Set(a.responses.map(r=>r.questionId)).size!==a.responses.length)fail();
  if(a.mode==='exam'&&(a.ids.length!==20||data.units.some(u=>a.ids.filter(id=>u.question_ids.includes(id)).length!==2)||a.ids.some(id=>data.questions.find(q=>q.id===id).type!=='single_choice')))fail();
  for(const [id,v] of Object.entries(a.hints))if(!a.ids.includes(id)||typeof v!=='boolean')fail();
  for(const [id,order] of Object.entries(a.orders)){
   const q=data.questions.find(q=>q.id===id);if(!q||!a.ids.includes(id)||!Array.isArray(order))fail();
   const items=q.payload.options||q.payload.right||q.payload.categories||q.payload.items||[];
   if(!equalSets(order,items.map(x=>x.id)))fail();
  }
  for(const [id,v] of Object.entries(a.drafts)){
   const q=data.questions.find(q=>q.id===id);if(!q||!a.ids.includes(id))fail();
   if(['single_choice','multiple_choice'].includes(q.type)&&(!Array.isArray(v)||v.some(x=>!q.payload.options.some(o=>o.id===x))||new Set(v).size!==v.length))fail();
   if(q.type==='true_false'&&typeof v!=='boolean')fail();
   if(q.type==='fill_gap'&&(!obj(v)||typeof v.g1!=='string'||v.g1.length>2000))fail();
   if(['matching','classification'].includes(q.type)){
    const left=q.payload.left||q.payload.items,right=q.payload.right||q.payload.categories;
    if(!obj(v)||Object.entries(v).some(([k,w])=>!left.some(x=>x.id===k)||!(w===''||right.some(x=>x.id===w))))fail();
   }
   if(q.type==='ordering'&&!equalSets(v,q.payload.items.map(x=>x.id)))fail();
  }
 }
 if(s.lastResult){
  const r=s.lastResult;
  if(!obj(r)||!['mission','practice','review','exam'].includes(r.mode)||!Array.isArray(r.responses)||r.responses.some(x=>!responseOK(x))||!time(r.at)||!Number.isFinite(r.percent)||!Number.isFinite(r.xp)||!Number.isInteger(r.total)||r.total<1||r.total>80||r.responses.length!==r.total)fail();
  if(r.mode==='mission'&&!uids.has(r.unitId))fail();
  if(r.mode==='exam'&&(!obj(r.outcome)||!unitScoresOK(r.outcome.byUnit)))fail();
 }
 const clean=createState(data.content_version);
 for(const k of ['createdAt','xp','units','attempts','favorites','cases','active','lastResult','finals','awards'])if(s[k]!==undefined)clean[k]=s[k];
 clean.settings={minutes:[3,5,10,20,0].includes(s.settings?.minutes)?s.settings.minutes:5,examMinutes:[0,10,20,30].includes(s.settings?.examMinutes)?s.settings.examMinutes:0,dark:!!s.settings?.dark,reducedMotion:!!s.settings?.reducedMotion};
 if(!Array.isArray(clean.finals)||!clean.cases||typeof clean.cases!=='object'||!clean.awards||typeof clean.awards!=='object')throw Error('Historial de copia no v\u00e1lido.');
 return clean;
}
const api={DAY,norm,grade,shuffle,latestByQuestion,schedule,retained,createState,finalQuestions,finalOutcome,validBackup};
root.OPE_ENGINE=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
