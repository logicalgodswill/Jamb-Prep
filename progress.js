'use strict';
// A single localStorage replacement commits the complete snapshot or none of it.
// Legacy keys are left untouched for recovery and ignored once a snapshot exists.
const STORE='jamb350:progress:3';
const OLD_KEYS=['jamb350v2','jamb350cbt-v15','jamb350syllabusv2','jamb350analytics-v3','jamb350syllabusv1','jamb350analytics-v2'];
const BACKUP_KEYS=[...OLD_KEYS,'jamb350cbt-run'];
let lastSnapshot;
function storageNotice(text){
  const box=document.getElementById('storageNotice');
  box.hidden=false;
  box.textContent=text;
}
function readSnapshot(){
  const raw=localStorage.getItem(STORE);
  if(lastSnapshot===undefined) lastSnapshot=raw;
  if(raw!==lastSnapshot) throw Error('Progress changed in another tab. Reload before continuing.');
  if(raw===null) return Object.fromEntries(BACKUP_KEYS.map(k=>[k,localStorage.getItem(k)]));
  const keys=JSON.parse(raw);
  requireFields(keys,BACKUP_KEYS);
  return keys;
}
function commitSnapshot(keys){
  const next=JSON.stringify(keys);
  if(localStorage.getItem(STORE)!==lastSnapshot) throw Error('Another tab changed progress. Reload first.');
  localStorage.setItem(STORE,next);
  lastSnapshot=next;
}
function saveChanges(changes){
  try{
    const keys=readSnapshot();
    for(const [key,value] of Object.entries(changes)){
      if(!BACKUP_KEYS.includes(key)) throw Error('Unknown key');
      keys[key]=value===null?null:JSON.stringify(value);
    }
    commitSnapshot(keys);
    return true;
  }catch(e){
    storageNotice('Progress was not saved. Check free space and other open tabs before retrying. '+e.message);
    return false;
  }
}
function safeRead(key,fallback){
  try{return JSON.parse(readSnapshot()[key])??fallback;}
  catch(e){storageNotice('Cannot read saved progress. '+e.message);return fallback;}
}
function ensure(ok){if(!ok)throw Error('Invalid or incompatible progress data.');}
function object(value){return value!==null && typeof value==='object' && !Array.isArray(value);}
function requireFields(value,fields,optional=[]){
  ensure(object(value)&&fields.every(k=>Object.hasOwn(value,k))&&
    Object.keys(value).every(k=>fields.includes(k)||optional.includes(k)));
}
function count(n,max=Number.MAX_SAFE_INTEGER){return Number.isSafeInteger(n)&&n>=0&&n<=max;}
function validateStats(stats,topics){
  ensure(object(stats));
  for(const [key,value] of Object.entries(stats)){
    ensure(topics ? SUBJECTS.some(s=>key.startsWith(s+'::')) && !/[<>&\x00-\x1f]/.test(key.replaceAll(' & ',' ')) : SUBJECTS.includes(key));
    requireFields(value,['right','total']);
    ensure(count(value.total)&&count(value.right,value.total));
  }
}
function validateProgress(key,value){
  if(key==='jamb350v2'){
    requireFields(value,['date','minutes','goal','completed','attempts'],['lessonKeys']);
    if('lessonKeys' in value)ensure(Array.isArray(value.lessonKeys)&&value.lessonKeys.every(k=>typeof k==='string'&&k.length<=500));
    ensure(typeof value.date==='string' && /^\d{4}-\d\d-\d\d$/.test(value.date) &&
      new Date(value.date).toISOString().startsWith(value.date) && count(value.minutes) &&
      count(value.goal,1440)&&value.goal>0 && Array.isArray(value.completed) &&
      value.completed.every(s=>SUBJECTS.includes(s)) && object(value.attempts) &&
      Object.entries(value.attempts).every(([s,n])=>SUBJECTS.includes(s)&&count(n)));
  }else if(key==='jamb350cbt-v15'){
    requireFields(value,['runs','best','last'],['best400','last400','history']);
    ensure(count(value.runs)&&count(value.best,180)&&count(value.last,value.best));
    for(const k of ['last400','best400']) if(k in value) ensure(count(value[k],400));
    if('history' in value) ensure(Array.isArray(value.history)&&value.history.length<=10&&value.history.every(n=>count(n,400)));
  }else if(key.startsWith('jamb350syllabus')){
    ensure(object(value)&&Object.entries(value).every(([k,v])=>k.split('::').length===3&&!/[<>]/.test(k)&&typeof v==='boolean'));
  }else if(key.startsWith('jamb350analytics')){
    requireFields(value,['subjects','topics']);
    validateStats(value.subjects,false);validateStats(value.topics,true);
  }else{
    const restored=decodeRun(value,examSlots,slotIndex);
    ensure(restored);
    return encodeRun(restored,examSlots);
  }
  return value;
}
function validateBackup(payload){
  requireFields(payload,['app','version','createdAt','keys']);
  ensure(payload.app==='JAMB-350+'&&['2.6.0','2.6.1','2.6.2','2.7.0','2.8.0'].includes(payload.version));
  ensure(typeof payload.createdAt==='string'&&Number.isFinite(Date.parse(payload.createdAt)));
  const legacy=payload.version.startsWith('2.6.');
  requireFields(payload.keys,legacy?OLD_KEYS:BACKUP_KEYS);
  const next={};
  for(const [k,raw] of Object.entries(payload.keys)){
    ensure(raw===null||typeof raw==='string');
    next[k]=raw===null?null:JSON.stringify(validateProgress(k,JSON.parse(raw)));
  }
  // Older exports never included a live run. Preserve any local one.
  if(legacy) next[RUN_KEY]=readSnapshot()[RUN_KEY];
  return next;
}
function makeBackup(){
  const keys=readSnapshot();
  if(run&&!finished) keys[RUN_KEY]=JSON.stringify(encodeRun(run,examSlots));
  const payload={app:'JAMB-350+',version:'2.8.0',createdAt:new Date().toISOString(),keys};
  payload.keys=validateBackup(payload);
  return payload;
}
function restoreBackup(payload,approve){
  const next=validateBackup(payload);
  if(!approve())return false;
  commitSnapshot(next);
  return true;
}
