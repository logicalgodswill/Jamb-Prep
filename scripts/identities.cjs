'use strict';
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const root=require('node:path').resolve(__dirname,'..');
const context=vm.createContext({});
for(const name of ['generated-2.6','identity','legacy-slots'])
  vm.runInContext(fs.readFileSync(root+'/'+name+'.js','utf8'),context);
const {legacySlots,identify,decodeRun,encodeRun,frozenRows}=vm.runInContext(
  '({legacySlots,identify,decodeRun,encodeRun,frozenRows})',context);
assert.equal(new Set(legacySlots.map(x=>x.split(':')[0])).size,6425);
const slots=frozenRows.map(([subject,topic,q,o,a,e,p],i)=>{
  const item={subject,topic,q,o,a,e,p};
  identify(item);
  const [id,order]=legacySlots[347+i].split(':');
  assert.equal(item.id,id.split('~')[0]);
  assert.equal(item.choices.map(c=>c[1]).join(''),order);
  item.id=id;
  return item;
});
const indexFor=bank=>new Map(bank.map((q,i)=>[q.id,i]));
const ids=['English','Mathematics','Physics','Chemistry'].flatMap(s=>
  slots.map((_,i)=>i).filter(i=>slots[i].subject===s).slice(0,s==='English'?60:40));
ids[60]=1412-347;
ids[100]=2738-347;
const run={ids,order:ids.map((_,i)=>179-i),picks:ids.map((_,i)=>i%4),flags:ids.map((_,i)=>i%3===0),pos:11,endAt:2000000000000};
const reversed=slots.map(q=>({...q,o:q.o.slice().reverse(),choices:q.choices.slice().reverse(),a:3-q.a})).reverse();
const saved=encodeRun(run,slots);
for(const version of ['2.6.0','2.6.1','2.6.2','2.7.0']){
  const raw=version==='2.7.0'?saved:{...run,bankVersion:version,ids:ids.map(i=>i+347)};
  const restored=decodeRun(raw,reversed,indexFor(reversed));
  assert(restored);
  for(const [i,j] of run.order.entries()){
    const old=slots[ids[j]],current=reversed[restored.ids[j]];
    assert.equal(current.id,old.id);
    // Before revision 6, "stop" could also mean "abandon" without context.
    const alternative=version!=='2.7.0' && ids[j]+347===4941 && run.picks[i]===1;
    assert.equal(current.o[restored.picks[i]],old.o[alternative?old.a:run.picks[i]]);
  }
  assert.equal(restored.endAt,run.endAt);
}
assert.equal(decodeRun(saved,[],new Map()),null);
console.log('PASS 6425 legacy IDs, frozen generated choices, reversed bank and choices, 4 save formats');

// Both earlier answer formats must honour "much", without crediting "numerous".
{
  const ids2=ids.slice();
  ids2[0]=5489-347;
  const r={...run,ids:ids2,picks:run.picks.slice()};
  r.picks[179]=3;
  const current=encodeRun(r,slots);
  for(const raw of [{...current,revision:undefined},{...r,ids:ids2.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[179],reversed[restored.ids[0]].a);
  }
  assert.equal(decodeRun(current,slots,indexFor(slots)).picks[179],3);
  assert.notEqual(slots[ids2[0]].a,3);
}
{
  const ids2=ids.slice();
  ids2[0]=5020-347;
  const r={...run,ids:ids2,picks:run.picks.slice()};
  r.picks[179]=1;
  const current=encodeRun(r,slots);
  for(const raw of [{...current,revision:undefined},{...current,revision:1},{...r,ids:ids2.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[179],reversed[restored.ids[0]].a);
  }
  assert.equal(decodeRun(current,slots,indexFor(slots)).picks[179],1);
  assert.notEqual(slots[ids2[0]].a,1);
}
for (const [slot,option] of [[4226,0],[4229,3],[4230,0],[4230,2],[4230,3]]) {
  const trial={...run,ids:ids.slice(),picks:run.picks.slice()};
  trial.ids[140]=slot-347;
  trial.picks[39]=option;
  const current=encodeRun(trial,slots);
  for(const raw of [{...current,revision:2},{...trial,ids:trial.ids.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[39],reversed[restored.ids[140]].a);
  }
  assert.equal(decodeRun(current,slots,indexFor(slots)).picks[39],option);
  assert.notEqual(slots[trial.ids[140]].a,option);
}

for(const [slot,option] of [[1491,2],[1495,2],[1498,2],[1501,3],[1529,0],[1529,3],[1533,0],[1533,3],[1540,0],[4246,3],[4247,1],[4316,1],[4318,2],[4322,3]]){
  if(slot>=5526)continue; // lesson records exercise the browser path
  const r={...run,ids:ids.slice(),picks:run.picks.slice()};
  const j=slot<1700?61:141;
  r.ids[j]=slot-347;
  r.picks[179-j]=option;
  const save=encodeRun(r,slots);
  for(const raw of [{...save,revision:3},{...r,ids:r.ids.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[179-j],reversed[restored.ids[j]].a);
  }
  assert.equal(decodeRun(save,slots,indexFor(slots)).picks[179-j],option);
}

for(const [slot,option] of [[5435,1],[5435,2],[5435,3],[5436,0],[5436,1],[5436,2],[3901,1]]){
  const r={...run,ids:ids.slice(),picks:run.picks.slice()};
  const j=slot>4900?1:141;
  r.ids[j]=slot-347;
  r.picks[179-j]=option;
  const save=encodeRun(r,slots);
  for(const raw of [{...save,revision:4},{...r,ids:r.ids.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[179-j],reversed[restored.ids[j]].a);
  }
  assert.equal(decodeRun(save,slots,indexFor(slots)).picks[179-j],option);
}

for(const [slot,option] of [[4941,1],[4976,0],[4978,3],[4980,2]]){
  const r={...run,ids:ids.slice(),picks:run.picks.slice()};
  const j=slot===4941?ids.indexOf(4941-347):1;
  r.ids[j]=slot-347;
  r.picks[179-j]=option;
  const save=encodeRun(r,slots);
  for(const raw of [{...save,revision:5},{...r,ids:r.ids.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[179-j],reversed[restored.ids[j]].a);
  }
  assert.equal(decodeRun(save,slots,indexFor(slots)).picks[179-j],option);
}

for(const [slot,option] of [[5746,0],[5746,1],[5746,2],[5074,0],[5074,2],[5074,3],[5064,0],[5064,1],[5064,2],[5058,0],[5058,2],[5058,3]]){
  if(slot>=5526)continue;
  const r={...run,ids:ids.slice(),picks:run.picks.slice()};
  const j=slot>4890?1:141;
  r.ids[j]=slot-347;
  r.picks[179-j]=option;
  const save=encodeRun(r,slots);
  for(const raw of [{...save,revision:6},{...r,ids:r.ids.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[179-j],reversed[restored.ids[j]].a);
  }
  assert.equal(decodeRun(save,slots,indexFor(slots)).picks[179-j],option);
}

for(const [slot,option] of [[4143,2],[4143,3],[4146,2]]){
  if(slot>=5526)continue;
  const r={...run,ids:ids.slice(),picks:run.picks.slice()};
  const j=slot>4890?1:141;
  r.ids[j]=slot-347;
  r.picks[179-j]=option;
  const save=encodeRun(r,slots);
  for(const raw of [{...save,revision:7},{...r,ids:r.ids.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[179-j],reversed[restored.ids[j]].a);
  }
  assert.equal(decodeRun(save,slots,indexFor(slots)).picks[179-j],option);
}

for(const [slot,option] of [[33,1],[198,2],[198,3],[5081,0],[5082,0],[5082,3],[5085,1],[5088,2],[5090,0],[5090,2],[5090,3],[5091,1],[5091,2],[5091,3],[5097,0],[5121,0],[5127,1],[5129,1],[5157,1],[5188,0],[5198,0],[5198,2],[5607,3],[5611,0],[5611,1],[5611,3]]){
  if(slot<347||slot>=5526)continue;
  const r={...run,ids:ids.slice(),picks:run.picks.slice()};
  const j=slot>4890?1:141;
  r.ids[j]=slot-347;
  r.picks[179-j]=option;
  const save=encodeRun(r,slots);
  for(const raw of [{...save,revision:8},{...r,ids:r.ids.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[179-j],reversed[restored.ids[j]].a);
  }
  assert.equal(decodeRun(save,slots,indexFor(slots)).picks[179-j],option);
}

for(const [slot,option] of [[2724,0],[2724,1],[2724,2],[2728,0],[2728,1],[2728,2],[2732,0],[2732,1],[2732,2]]){
  if(slot<347||slot>=5526)continue;
  const r={...run,ids:ids.slice(),picks:run.picks.slice()};
  const j=101;
  r.ids[j]=slot-347;
  r.picks[179-j]=option;
  const save=encodeRun(r,slots);
  for(const raw of [{...save,revision:9},{...r,ids:r.ids.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[179-j],reversed[restored.ids[j]].a);
  }
  assert.equal(decodeRun(save,slots,indexFor(slots)).picks[179-j],option);
}

for(const [slot,option] of [[331,2],[6369,2],[4614,3],[4619,2],[4624,1],[4634,3],[4639,2],[4650,0]]){
  if(slot<347||slot>=5526)continue;
  const r={...run,ids:ids.slice(),picks:run.picks.slice()};
  const j=141;
  r.ids[j]=slot-347;
  r.picks[179-j]=option;
  const save=encodeRun(r,slots);
  for(const raw of [{...save,revision:10},{...r,ids:r.ids.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[179-j],reversed[restored.ids[j]].a);
  }
  assert.equal(decodeRun(save,slots,indexFor(slots)).picks[179-j],option);
}

for(const [slot,option] of [[4406,0],[4429,3]]){
  if(slot<347||slot>=5526)continue;
  const r={...run,ids:ids.slice(),picks:run.picks.slice()};
  const j=141;
  r.ids[j]=slot-347;
  r.picks[179-j]=option;
  const save=encodeRun(r,slots);
  for(const raw of [{...save,revision:11},{...r,ids:r.ids.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[179-j],reversed[restored.ids[j]].a);
  }
  assert.equal(decodeRun(save,slots,indexFor(slots)).picks[179-j],option);
}

for(const [slot,option] of [[412,0],[423,1],[433,0],[452,0]]){
  if(slot<347||slot>=5526)continue;
  const r={...run,ids:ids.slice(),picks:run.picks.slice()};
  const j=61;
  r.ids[j]=slot-347;
  r.picks[179-j]=option;
  const save=encodeRun(r,slots);
  for(const raw of [{...save,revision:12},{...r,ids:r.ids.map(i=>i+347),bankVersion:'2.6.2'}]){
    const restored=decodeRun(raw,reversed,indexFor(reversed));
    assert.equal(restored.picks[179-j],reversed[restored.ids[j]].a);
  }
  assert.equal(decodeRun(save,slots,indexFor(slots)).picks[179-j],option);
}

// Exercise every ratio and unit value supported by the source generator.
{
  const make=vm.runInNewContext(fs.readFileSync(root+'/gen-math.js','utf8')+
    "\nGEN_MATHS['Fractions, decimals, approximations and percentages'][5]");
  const amount=s=>Number(s.replace(/[₦,]/g,''));
  let count=0;
  for(let a=1;a<=5;a++)for(let b=2;b<=6;b++)for(let c=3;c<=7;c++){
    for(const unit of [200,300,400,500,600,800,1000]){
      const parts=[a,b,c];
      const [,key,wrong,explanation]=make({int:()=>parts.shift(),pick:()=>unit});
      const target=unit*Math.max(a,b,c);
      assert.equal(amount(key),target);
      assert.equal(new Set([key,...wrong.slice(0,3)].map(amount)).size,4);
      assert(explanation.includes('largest share = '+Math.max(a,b,c)+'/'));
      count++;
    }
  }
  console.log('PASS',count,'largest-share cases');
}
