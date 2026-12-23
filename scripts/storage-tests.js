() => {
  function check(ok,msg){ if(!ok) throw Error(msg); }
  const original=makeBackup(), before=localStorage.getItem(STORE);
  const rejects=(change)=>{
    const bad=structuredClone(original);
    change(bad);
    let failed=false;
    try{restoreBackup(bad,()=>true);}catch{failed=true;}
    check(failed&&localStorage.getItem(STORE)===before,'invalid backup wrote data');
  };
  for(const change of [
    b=>b.version='3.0.0', b=>delete b.keys[AN_KEY], b=>b.keys.unknown='{}',
    b=>b.keys[AN_KEY]='{', b=>b.keys[AN_KEY]='{"subjects":{"English":{"right":5,"total":3}},"topics":{}}',
    b=>b.keys[SYL_KEY]='{"bad":"true"}', b=>b.keys.jamb350v2='[]',
    b=>b.keys['jamb350cbt-v15']='{"runs":1,"best":900,"last":0}',
    b=>b.keys[RUN_KEY]='{}', b=>b.keys[RUN_KEY]='{"format":4}'
  ]) rejects(change);
  check(!restoreBackup(original,()=>false),'cancelled restore');
  const set=Storage.prototype.setItem;
  try{
    Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')};
    let failed=false;
    try{restoreBackup(original,()=>true);}catch{failed=true;}
    check(failed&&localStorage.getItem(STORE)===before,'quota rollback');
    submitTest(false);
    check(!finished && localStorage.getItem(STORE)===before && savedRun(),'lost run on failed submit');
  }finally{Storage.prototype.setItem=set;}
  // Simulate reopening after interruption immediately before the commit.
  check(JSON.stringify(savedRun())===JSON.stringify(run),'precommit interrupted');
  for(const version of ['2.6.0','2.6.1','2.6.2']){
    const legacy=structuredClone(original);
    legacy.version=version;
    delete legacy.keys[RUN_KEY];
    restoreBackup(legacy,()=>true);
    check(savedRun().endAt===run.endAt,'legacy deadline');
  }
  saveChanges({[RUN_KEY]:null});
  check(!savedRun(),'clear');
  restoreBackup(original,()=>true);
  check(JSON.stringify(savedRun())===JSON.stringify(run),'active roundtrip');
}
