'use strict';
// Non-security content fingerprint. Reject collisions when indexing the bank.
function itemID(item) {
  const key = JSON.stringify([item.subject,item.p || '',item.q,item.o.slice().sort()]);
  let a=2166136261, b=5381;
  for (let i=0;i<key.length;i++) {
    const code=key.charCodeAt(i);
    a=Math.imul(a^code,16777619);
    b=Math.imul(b,33)^code;
  }
  return 'q'+(a>>>0).toString(36)+'-'+(b>>>0).toString(36);
}
// Corrections that leave canonical choice ranks unchanged keep the historical ID.
const revisedIDs = new Map([
  ['qk0357-7oae0b','q1luy2z9-13etf0j'],
  ['q4obrw6-13mw68m','q1hvkpds-s7t7ru'],
  ['qu6hu8g-10mdxuy','qi4kh5u-3orp0m'],
  ['q1kgajob-igmqq9','q1jhl9k-7urf8c'],
  ['q10jj0yf-k20n2p','qvgtire-10xxjr4'],
  ['qbh4jmb-1o5ru6p','qcopffb-1t5udyd'],
  ['qz4v89s-10kb30i','qgtivr0-1grtvfi'],
  ['q119gs03-1qqskyp','qjndkme-5l58n2'],
  ['q1rd6foi-nbn6aa','q1fjkxy-1t2252e'],
  ['q15fyhox-1dx1qyd','q748879-1ouhe95'],
  ['q391dit-10xhyf5','q1v4v1cr-1tq132z'],
  ['qk9dzrr-kybb1','q4vl8rb-12z0rt5'],
  ['qvz18pa-1rls1gy','q13sfy5l-n8x7k9'],
  ['q133th0q-wxbtp8','qfuo7i8-1m3cis2'],
  ['qqoff7i-2tjrpo','qllqvjc-1889wau'],
  ['q1co9afo-6rr73i','q1rv0y8z-npje5x']
]);
function identify(item) {
  const sorted=item.o.slice().sort();
  const id=itemID(item);
  item.id=revisedIDs.get(id)||id;
  item.choices=item.o.map(text=>'c'+sorted.indexOf(text));
  if(new Set(item.choices).size!==4) throw Error('Invalid choices '+item.id);
}

// Runtime positions are disposable. Persist identities in bank order and
// choice IDs in displayed order, just like the original picks and flags.
function encodeRun(r, slots) {
  return {
    format:3, revision:1, ids:r.ids.map(i=>slots[i].id), order:r.order, flags:r.flags,
    picks:r.picks.map((p,i)=>p===null?null:slots[r.ids[r.order[i]]].choices[p]),
    pos:r.pos, endAt:r.endAt
  };
}
function decodeRun(record, slots, index) {
  if (!record || typeof record!=='object') return null;
  const {ids,order,picks,flags,pos,endAt,format,bankVersion}=record;
  if (![ids,order,picks,flags].every(a=>Array.isArray(a)&&a.length===180) ||
      !Number.isInteger(pos)||pos<0||pos>=180||!Number.isSafeInteger(endAt)||endAt<=0 ||
      !flags.every(x=>typeof x==='boolean') || new Set(order).size!==180 ||
      !order.every(i=>Number.isInteger(i)&&i>=0&&i<180)) return null;
  const legacy=format===undefined;
  if(legacy ? ![undefined,'2.6.0','2.6.1','2.6.2'].includes(bankVersion) : format!==3) return null;
  if (legacy && !ids.every(i=>Number.isInteger(i)&&i>=0&&i<legacySlots.length)) return null;
  const codes=legacy?ids.map(i=>legacySlots[i].split(':')):null;
  const resolved=ids.map((id,i)=>index.get(legacy?codes[i][0]:id));
  if (new Set(resolved).size!==180 || resolved.includes(undefined)) return null;
  const split={};
  for(const i of resolved) {
    const subject=slots[i].subject;
    split[subject]=(split[subject]||0)+1;
  }
  if(split.English!==60||split.Mathematics!==40||split.Physics!==40||split.Chemistry!==40)return null;
  const answers=[];
  for(let i=0;i<180;i++) {
    const p=picks[i], j=order[i], item=slots[resolved[j]];
    if(p===null){answers.push(null);continue;}
    if(legacy && (!Number.isInteger(p)||p<0||p>3)) return null;
    // The old Integration prompt had three equivalent correct options.
    if(legacy && bankVersion!=='2.6.2' && ids[j]===1412 && [0,2].includes(p)){
      answers.push(item.a);continue;
    }
    if(legacy && ids[j]===5724 && p===2){
      answers.push(item.a);continue; // 6√18 was equivalent to 18√2 in 2.6.x
    }
    // Prior cloze gap 4 accepted both 'much' and 'most' in ordinary usage.
    if(item.id==='q13sfy5l-n8x7k9' && (legacy?p===3:record.revision===undefined&&p==='c3')){
      answers.push(item.a);continue;
    }
    const choice=item.choices.indexOf(legacy?'c'+codes[j][1][p]:p);
    if(choice<0) return null;
    answers.push(choice);
  }
  return {bankVersion:'2.8.0',ids:resolved,order,picks:answers,flags,pos,endAt};
}
