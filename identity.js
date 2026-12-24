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
  ['qegihq-10mmiku','q4mh5vz-7avbzf'],
  ['qpu02lq-1ujb8bo','q8bcqcg-sg9fvq'],
  ['qy03u3y-1cr5b0e','q1qhqbgq-cbmpd0'],
  ['q1juiqz9-k17ehd','qsgmk8g-1flf0xc'],
  ['q1c2tlrc-i0kbve','q4au9dr-vukgn9'],
  ['q1wkwo5v-1ckf10r','qx859rs-1g53vd0'],
  ['q1dgz2pt-1y7pf89','qbsvh3p-11ngzwb'],
  ['qh4h1fy-19k8h26','q1kbjk0w-18n5u04'],
  ['qtq9r4p-7qzfmd','qnhywtg-1trhfqm'],
  ['q1mlm233-78vu6n','q1j8xkdo-46a048'],
  ['q73i7d5-kr0caj','q1w0n4hu-1j3lh5i'],
  ['qbypkvv-odgsab','qk79601-1oe0zbf'],
  ['q1bnbf0z-risqfr','qr4iw3h-1o0ul59'],
  ['q179l6o0-ikem1i','q1tcpnf-bzie5j'],
  ['qlvwr77-1lo0a3x','q1tgc90d-6fqo9h'],
  ['qq8guc-1tq1njc','q1or0ren-1ymis57'],
  ['qd6v2fl-9xff7h','q1faapn5-25p305'],
  ['qvjunnu-1gfcl4a','q9yz5gw-1iz76ha'],
  ['q37kcwe-1qhzyn2','q1789ht-dvbmmv'],
  ['q1nt4b7y-171vrzm','q1y7hq0i-moryei'],
  ['qe4plux-1igwor1','q1sjgst-ixo70x'],
  ['qetmoz0-1fpb52k','qwu9r3o-1uoxqjw'],
  ['qdal2j-y6yff3','q8mjise-4747k8'],
  ['q1tkzplx-13j78h1','qd7jb0p-dhte3h'],
  ['qrhjaz9-1er74un','q4cfto5-wf0403'],
  ['q167baow-15hckxg','qe8n5oq-1b4edze'],
  ['qkw2t6o-1o71wwc','q1jp9l5j-18sh50r'],
  ['qr6dfgj-1o9v7cn','q86tzqh-14vi771'],
  ['q12fjgqc-vluwi6','qbyvyak-105uq4y'],
  ['q1oe9qzb-18uoeff','qjix80z-1ytlq7l'],
  ['q19kij7i-ovc93c','q1w79e06-1f8tqvo'],
  ['qr3rc8-1s3kq66','q14l5xe7-smrwsj'],
  ['qzwmhsq-hh7xcm','qj8vmwn-15elok5'],
  ['q11pguxu-18r3w4o','q1dnfy02-wplctk'],
  ['q2vjsk8-th8h9e','q88w6f3-wf0lzz'],
  ['qnt3rhd-19x8wfp','q12t9ebt-dyvifj'],
  ['q3sr6l4-l5d6o2','q14j2r4n-a60fy1'],
  ['qg7c5rb-3uf2w5','q1rvsti1-fa11pj'],
  ['qxfqkan-18qq0uj','q18vaxqn-pk84y5'],
  ['q1hu5pwz-1cxbc5n','q1t9dvun-3v4lrl'],
  ['qr9cq65-p5ed79','qab6p4s-1eirbd8'],
  ['q1mykf3d-vqook1','qh4anej-dp168j'],
  ['qa2f4ox-tap6lf','qo0zqhf-79nd8n'],
  ['q9vzmab-1vq2lot','q14i02g-1rmr7gy'],
  ['qwh07qo-10orbj4','q6nkir2-h49t16'],
  ['qefuq86-hvtw2g','q1hp4wsx-m7ksnp'],
  ['qwjhvlo-1l3vney','q1xafl47-1lgtknn'],
  ['qoverxy-48fhxi','q1y108c-hpauys'],
  ['q8y2wyn-1gl6ggb','q3bkokv-nnaozx'],
  ['qzu2uc4-sesus0','q1kx3fef-1p0dq2r'],
  ['q1sobng6-12eldk0','q8tm708-1pe5ia'],
  ['q1vnpejx-19ew4tv','q8b8ta4-1nibyk4'],
  ['qr86200-1y1tsk8','q1s62663-1uc3r2t'],
  ['q1f59fw6-1r7t7pc','qgn8i61-1ylvd8t'],
  ['q1utk0j8-1ranr42','q5nlpmo-3qex4c'],
  ['qjoetxe-ci1js2','q1ks14pi-sfyt1o'],
  ['q11p14qx-o37t11','qfmkweb-90vn3v'],
  ['qwao01s-417pn6','q19aurh8-ihwzwc'],
  ['qs3rdsb-d9t4e1','q9bootx-z9qt5'],
  ['q1q8x28x-1e4kivx','q1oahvvj-16y3l47'],
  ['qmjb80c-eg9t56','q3smgqv-3q8i93'],
  ['q1u4sy56-jnor52','q5d23qa-8fbd5w'],
  ['q1u8go8j-6yhif','q155dmvj-vhenp9'],
  ['qsuzudu-108sote','qvf4j00-1t2lu98'],
  ['q35y1pk-o4jjq0','q6v8xoo-139lx8w'],
  ['q1axt0n8-abt16u','qrxmzm5-1sxddjd'],
  ['q6pc2qf-zb7ot1','q1s14fc8-o8xwvq'],
  ['q1d1aqxf-1g4haxh','qgqe1fc-1ogxjzm'],
  ['q1ahvvki-4lyula','qypjvsd-1o4jh9j'],
  ['qfa0vv8-ssga4','q7cgpbu-1mia3sg'],
  ['q2fne3z-1nijukv','qpvpq5b-1ezoj5z'],
  ['qsfk5ue-r9zfu','qxe2jn1-1thkjx7'],
  ['q3zp6ho-147fdce','q9froe2-1pt9qam'],
  ['q1l4aqaz-hj9kj','qlb72p-l84grb'],
  ['q1wleobn-m3qbv5','q1g4ktd9-1a4lytv'],
  ['qph085f-lipoyp','qw6vx2w-1k2mejo'],
  ['q911304-knksmu','q16exogn-1qxvzkt'],
  ['q1ia6x9-kw134j','qnjmf8v-kr255p'],
  ['q7svjd4-olkj4s','q1kfeh53-1is23f9'],
  ['qyrcjy-vlemu','qh2mudl-obqhxv'],
  ['q5aimv2-crxy6k','qxv493k-1raaevk'],
  ['q1gfld92-sdr8mm','q55pegg-14grepq'],
  ['qrczuvk-4pwhwy','q1iy7f8e-39mlko'],
  ['qkbfmh0-a8t7nu','q7goz7j-16e6lbv'],
  ['q1xzuh31-rmerwd','q1rrv6ow-1i2xq6u'],
  ['quxqlyx-1bvhbe1','qqdhqoh-lszljf'],
  ['q7wklfv-jj76ud','q115azy5-n4zn5x'],
  ['q404sgi-n5i296','q18fwd2f-628env'],
  ['q1x11lx0-151988','qcpg8kw-5sw04e'],
  ['qx1yqsl-1n0atv9','q1bfzui9-1yu64oh'],
  ['q1tss7gc-1evmste','q2idfyq-1gnh2q'],
  ['qytirt6-1k09yty','q1vvfio7-19i5id3'],
  ['q1ansb6g-v72lbu','q1c4oopw-qq1w2w'],
  ['q1gkxszb-1inukqh','q1ejdnwp-hs78sr'],
  ['qil3egm-1vfutw','qqk2l14-oponiq'],
  ['q18wlo5d-1coxp4n','qs2nahc-tizevq'],
  ['q18ts05u-1si2922','q14w5tnl-es024h'],
  ['q1cpajlq-eajbjg','q1nkd9kq-1w2lhcs'],
  ['q66ojz4-1qho67q','qswqtrf-unmzk7'],
  ['q95c0e8-o2lop0','q1rm9z09-1ictut'],
  ['q1286lt0-147mz78','q3w8w7u-11hqrp2'],
  ['q9su43x-vikmc3','qzst1i4-7m1ema'],
  ['q1jnta09-1tc8uyz','qnoh104-14glin6'],
  ['qv50kyx-ac8vs3','qhdssby-1n07wk2'],
  ['q12bnekg-13zsexs','q1mvpdzt-10pyo51'],
  ['qw4o6cj-er2upx','qxsl4lp-1k4ca6x'],
  ['q1gru1fa-2qzsa','q16l35w8-nn7x1q'],
  ['q1fuwkbu-1vtf212','q19kvest-10skf7b'],
  ['q1qax0hk-11s2y5w','q1t8j2pl-17iphk5'],
  ['qdhe89y-1ozbs3e','q107j854-1mmrlu'],
  ['q1c2de0c-55g7ky','q1khkpc0-1qa7126'],
  ['q1facxmy-kn8s1q','q15v7apg-sy1u4c'],
  ['q2k6xta-t731f8','qpobs3l-s2dao5'],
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
// Preserve saved choice IDs when revised distractors change lexical rank.
const priorRanks=new Map([
  ['q1789ht-dvbmmv','0132'],
  ['q1y7hq0i-moryei','2013'],
  ['qwu9r3o-1uoxqjw','1032'],
  ['q8mjise-4747k8','0213'],
  ['qd7jb0p-dhte3h','3012'],
  ['qe8n5oq-1b4edze','0132'],
  ['q1jp9l5j-18sh50r','0213'],
  ['q14l5xe7-smrwsj','3021'],
  ['qj8vmwn-15elok5','0132'],
  ['q88w6f3-wf0lzz','1023'],
  ['q1rvsti1-fa11pj','2013'],
  ['q18vaxqn-pk84y5','3012'],
  ['qab6p4s-1eirbd8','2013'],
  ['qo0zqhf-79nd8n','0132'],
  ['q14i02g-1rmr7gy','0312'],
  ['q1xafl47-1lgtknn','3012'],
  ['q3bkokv-nnaozx','3012'],
  ['q1kx3fef-1p0dq2r','2013'],
  ['q1s62663-1uc3r2t','0132'],
  ['qgn8i61-1ylvd8t','1023'],
  ['qypjvsd-1o4jh9j','3012'],
  ['q7cgpbu-1mia3sg','3012'],
  ['qxe2jn1-1thkjx7','3012'],
  ['q9froe2-1pt9qam','3012'],
  ['qxv493k-1raaevk','3012'],
  ['q55pegg-14grepq','3012'],
  ['q7goz7j-16e6lbv','3012'],
  ['q1bfzui9-1yu64oh','1023'],
  ['q2idfyq-1gnh2q','3012'],
  ['q1vvfio7-19i5id3','1023'],
  ['q1c4oopw-qq1w2w','0132'],
  ['q1ejdnwp-hs78sr','3012'],
  ['qqk2l14-oponiq','0132'],
  ['q14w5tnl-es024h','3120'],
  ['q1nkd9kq-1w2lhcs','1032'],
  ['q1rm9z09-1ictut','0132'],
  ['q3w8w7u-11hqrp2','0132'],
  ['q1mvpdzt-10pyo51','0231'],
  ['qxsl4lp-1k4ca6x','1230'],
  ['q16l35w8-nn7x1q','2013'],
  ['q19kvest-10skf7b','0312'],
  ['q1t8j2pl-17iphk5','0312'],
  ['q107j854-1mmrlu','0312'],
  ['q1khkpc0-1qa7126','0231'],
  ['q15v7apg-sy1u4c','0132'],
  ['qpobs3l-s2dao5','0213'],
]);
function identify(item) {
  const sorted=item.o.slice().sort();
  const id=itemID(item);
  item.id=revisedIDs.get(id)||id;
  const ranks=priorRanks.get(item.id)||'0123';
  item.choices=item.o.map(text=>'c'+ranks[sorted.indexOf(text)]);
  if(new Set(item.choices).size!==4) throw Error('Invalid choices '+item.id);
}

// Runtime positions are disposable. Persist identities in bank order and
// choice IDs in displayed order, just like the original picks and flags.
function encodeRun(r, slots) {
  return {
    format:3, revision:4, ids:r.ids.map(i=>slots[i].id), order:r.order, flags:r.flags,
    picks:r.picks.map((p,i)=>p===null?null:slots[r.ids[r.order[i]]].choices[p]),
    pos:r.pos, endAt:r.endAt
  };
}
const previousKeys = {
  "q4mh5vz-7avbzf": [
    "c1",
    "c3"
  ],
  "q8bcqcg-sg9fvq": [
    "c3"
  ],
  "q1qhqbgq-cbmpd0": [
    "c1",
    "c0"
  ],
  "qsgmk8g-1flf0xc": [
    "c1",
    "c0"
  ],
  "q4au9dr-vukgn9": [
    "c3",
    "c1",
    "c0"
  ],
  "qx859rs-1g53vd0": [
    "c2",
    "c3"
  ],
  "qbsvh3p-11ngzwb": [
    "c0"
  ],
  "q1kbjk0w-18n5u04": [
    "c2"
  ],
  "qnhywtg-1trhfqm": [
    "c2"
  ],
  "q1w0n4hu-1j3lh5i": [
    "c2"
  ],
  "qr4iw3h-1o0ul59": [
    "c2"
  ],
  "q1faapn5-25p305": [
    "c2"
  ]
};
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
    // Preserve historical credit for valid modes and ambiguous science prompts.
    if((legacy || record.revision===undefined || [1,2,3].includes(record.revision)) &&
       previousKeys[item.id]?.includes(legacy?'c'+codes[j][1][p]:p)){
      answers.push(item.a);continue;
    }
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
    // "Withheld" is also correctly spelt in pre-revision-2 papers.
    if(item.id==='q5d23qa-8fbd5w' && (legacy?p===1:(record.revision===undefined||record.revision===1)&&p==='c1')){
      answers.push(item.a);continue;
    }
    // Older gas-use prompts admitted more than one real application.
    const code=legacy?'c'+codes[j][1][p]:p;
    if((legacy||record.revision===undefined||[1,2].includes(record.revision)) &&
       ((item.id==='q9bootx-z9qt5' && code==='c3') ||
        (item.id==='q1oahvvj-16y3l47' && code==='c1') ||
        (item.id==='q3smgqv-3q8i93' && item.choices.includes(code)))){
      answers.push(item.a);continue;
    }
    const choice=item.choices.indexOf(legacy?'c'+codes[j][1][p]:p);
    if(choice<0) return null;
    answers.push(choice);
  }
  return {bankVersion:'2.8.0',ids:resolved,order,picks:answers,flags,pos,endAt};
}
