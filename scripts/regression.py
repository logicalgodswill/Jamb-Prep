"""Run with Python 3, Playwright and Chromium. Uses disposable local origins only."""
import csv
import hashlib
import json
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check_bank(page):
    # Reconstruct snapshots predating the corrected concave mirror key.
    def before_mirror_fix(rows):
        assert rows[6109]==['q1kpxb9m-1fa3zie',['c1','c0','c2','c3'],0]
        rows[6109][1]=['c3','c0','c2','c1']
        return rows
    # The 300 C and 600 C options changed positions at slot 6353.
    # Check the new key first, then reconstruct the pre-correction snapshots.
    historical=before_mirror_fix(page.evaluate('examSlots.slice(0,6878).map(q=>[q.id,q.choices,q.a])'))
    assert historical[6353]==['qhokxs-1ygn6c4',['c3','c0','c2','c1'],0]
    historical[6353][1]=['c1','c0','c2','c3']
    prior=historical[:6515]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='0fc18e85aa8e2ab54110b0f71605fcf0af261a9c11f5d36c74631712ac73c532'
    prior=historical[:6561]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='491ba1bd14dcd1e4e2b2f39f33d20f9460ead3cc8ab42c8096a74efacd8e9813'
    prior=historical[:6597]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='a9ffbb2c5c53f8c00c013d666c3d101ace6d9b00baf3dbbf2feabc677485be79'
    prior=historical[:6605]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='2f79186a1621e1e6fab9df6f5bff73416db1a19ff4124019b969e057acce974f'
    prior=historical[:6620]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='e9ec9e23c57cd373e522df5f3c6d2261e99781581985c679139d2c8b50f62111'
    prior=historical[:6624]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='2260a44100d1ae1cfdc36e6378b573687f00da52bb07a164756ce950ee7595b7'
    prior=historical[:6637]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='a6e1bbf23deeb987ed8b36fbac0c39dfc866d1440037031b784ada356cf738de'
    prior=historical[:6655]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='92f3c213ed6e023292370e31b0a97908d17a6c6b8a83633a872b2d3b04685863'
    prior=historical[:6674]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='5c79c937a123d36cc55b0ad799effdae84cecf2173802fd00409c1faaa9ef87f'
    prior=historical[:6694]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='0411f0648540c2408a3e990e4f7b2e51b591f4490a7d2583327acd80fd45da35'
    prior=historical[:6713]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='8fd7d6b218ad5f462393624da4c89b1e5c220bcc8e873c97b5163502bccb15f1'
    prior=historical[:6748]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='c97a572d0650b4902956384e7a5958003e2a091bbe3b8a05187ce4b0da56f416'
    prior=historical[:6761]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='18e2df09c7db950498669652923721e89da65d04a050a120fca7e03e3d8ffa08'
    prior=historical[:6792]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='09325bdc346ff9e79846139e71c103f10133096f1b5364e861ef662878bc4c1d'
    prior=historical[:6807]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='fb378a08e6ccad1c5b86782c83216660510d8e1405372d6feb419c7efd158694'
    prior=historical[:6812]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='d9ea7f306d9877a894dd13c094daab49a7bd52828d8ea20dd2984ef87e5cbb4b'
    prior=historical[:6820]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='c44a886ee7df8de4c7b8563bab554fac287d662b381ea2b2ecf32900dec1e8fa'
    prior=historical[:6836]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='de3fb1c204a8fc1af362be47d0392d5256d2a5e071fa16e0fc8aa5b4ce9e8aba'
    prior=historical[:6842]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='4b8444af9b78ee9f7a23ca42804666679cd56deebd729046d021c54b1446b9a5'
    prior=historical[:6861]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='40d309ef8728b3b7a8aab9ef82a6594e3ac382c009ad512915b50c8612d6b50c'
    prior=historical[:6867]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='54d9a277ca775d8a64de51fc57b74cb49ae28930842a08e54237eff9c1f78d46'
    prior=historical[:6878]
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='528874cacb1e30920a3d9ecdcbd47c6930b385b93c7ae9383f6400d7b83815bf'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6888).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='45963aebd77c90d36341f42fbb5f76aab19e5e5394dd756c985eb00429d3720f'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6898).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='dc8f0000d086d9be32c1310faea0893756a210e79db7286c6040ff01999ff967'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6904).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='5fdcc4848ecf694fb25ff6e79f4be51b385934d60a6a8f5d6fa3501ac3d16ae6'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6917).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='cf573d715bdc1be450b29ca4ccab2ee56a753adf8883d75914bc868ec07948ac'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6929).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='cae3ef5a93df1f84aeb4ceeb8d8cc205515238475acbf9b7d12968cf4f3192d0'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6934).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='d81c0ab96a4770ae288ed2aa316b5973aa4b495d3176af1cf3f016988b3a31ac'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6944).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='da975a5a2c92907a479812ff9762c53788dae9afb92d10d7abac761c84267039'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6952).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='7bd5cc3087a1763001293821d5140c7406da59999c00c06af8a08071e37a57b2'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6955).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='d2c8ec413ab83797364168b24fb60d6530c6372e3287cadb2a1c3c2c6dd2abb0'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6960).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='6ed78a932d7da36b0163dfeeeb35bb37a5aae7f30bb4e81632ecd0aa68bff4c4'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6968).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='12220cae65eb8cbef19dd2eeae830222543094ce1ea0e6bf9d3825d3ffa0ba26'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6972).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='edd03613864e7ac340d52f230f9413abde8ebafce6d7bffeb0a3ef968c5f5561'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,6987).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='bf0e6beb288e0224cd91545b878f5781440f5c91edcea08fa76eb016af4a0572'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,7002).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='114ff29cad5bf94d65db5dd8c2f2c796026f6c975608272ae1e70c47bb193588'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,7019).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='02eca45db311f3e6196df4a5100718cc8904183c7440a0fca070e78034cda3a9'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,7030).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='eeeebeb551e2c89f8c902bb881a07379a9f0259cf1dc8d797c8268951ca06420'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,7035).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='d62cc66653f052fd42a073746d3d669502f9a1984ee377960bffd5de47bd6b53'
    prior=before_mirror_fix(page.evaluate('examSlots.slice(0,7051).map(q=>[q.id,q.choices,q.a])'))
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='7e9c94bad2e5a58998dc5adece38cb1272dcb9970af2cef41b74299754508897'
    prior=page.evaluate('examSlots.slice(0,7061).map(q=>[q.id,q.choices,q.a])')
    assert hashlib.sha256(json.dumps(prior,separators=(',',':')).encode()).hexdigest()=='312c3215be5024ae08188c437e543302888eb7265c96104b7cbcdee2fc9b1d1c'
    phase3=page.evaluate('examSlots.slice(0,7072).map(q=>[q.id,q.choices,q.a])')
    assert hashlib.sha256(json.dumps(phase3,separators=(',',':')).encode()).hexdigest()=='042732cb202a74eaa9bfdf450abae71812071cae96a159e24f7706742f36a377'
    original=historical[:6474]
    assert hashlib.sha256(json.dumps(original,separators=(',',':')).encode()).hexdigest()=='f58bc5c79271523935fa9a7f8dd588dd639726a3bb78a8f560eca4e211702abb'
    # dc8af5b includes the first 18 Phase 3 additions.
    frozen = historical[:6443]
    assert hashlib.sha256(json.dumps(frozen,separators=(',',':')).encode()).hexdigest() == '6be11e5623c02511b4f9f736a198e7c802c5fd56e84131dca1c5a096aa013840'
    # d2a2cc8 slot identities, including every answer index and passage.
    slots = page.evaluate('''legacySlots.slice(0,6414).map(code=>{
        const [id,order]=code.split(':'), q=examSlots[slotIndex.get(id)];
        return [q.subject,q.topic,q.p,q.q,order.indexOf(q.choices[q.a][1])];
    })''')
    # Preserve the historical checksum and assert the intentional clarification.
    for index,(old,new) in json.loads((ROOT/'curriculum/legacy-stems.json').read_text()).items():
        assert slots[int(index)][3]==new
        slots[int(index)][3]=old
    assert slots[6109][4]==3
    slots[6109][4]=0
    assert slots[6353][4]==3
    slots[6353][4]=0
    snapshot = json.dumps(slots, ensure_ascii=False, separators=(',', ':')).encode()
    assert hashlib.sha256(snapshot).hexdigest() == '57e169674a83517c5a0594264a96ceadd298e80c3cb35f198709c60afe9f2a81'
    page.evaluate("""() => {
      const check = (ok,msg) => {if(!ok) throw Error(msg)};
      const identity = q => JSON.stringify([q.subject,q.p,q.q,q.o.slice().sort()]);
      check(legacySlots.every(code=>slotIndex.has(code.split(':')[0])),'legacy slot map');
      check(examSlots.every(q=>new Set(q.choices).size===4 && itemID(q)===itemID({...q,o:q.o.slice().reverse()})),'option identities');
      for(const [key,items] of practicePools){
        if(key.includes('::'))check(items.every(q=>q.subject+'::'+q.topic===key),'practice index');
      }
      const expected = {
        English:[28,244,951], Mathematics:[29,415,1886],
        Physics:[45,633,3052], Chemistry:[30,345,1495]
      };
      for(const s of SUBJECTS){
        const lessons=[courses[s],...expandedCourses[s]];
        const counts=[lessons.length,lessons.reduce((n,x)=>n+x.questions.length,0),
                      practiceBank.filter(q=>q.subject===s).length];
        check(String(counts)===String(expected[s]),s+' inventory '+counts);
      }
      check([CURATED,EXTRA_BANK,GENERATED,LESSON_BANK].map(b=>b.length).join()==='180,167,5179,1865','bank sizes');
      check(new Set(practiceBank.map(identity)).size===practiceBank.length,'duplicate practice');
      for(const i of retiredSlots){
        const old=examSlots[i], copy=practiceBank.find(q=>identity(q)===identity(old));
        check(copy && copy.o[copy.a]===old.o[old.a],'retired slot '+i);
      }
      check(practiceBank.every(q=>new Set(q.o.map(o=>o.trim())).size===4 && q.o[q.a] && q.e),'options');
      check(examSlots[1412].o[3]==='y = 2x²','legacy key');
      check(baseSkills.length===14 && new Set(baseSkills.flat()).size===89,'skill coverage');
      check(baseSkills.flat().every(id=>slotIndex.has(id)),'review pool identity');
      document.getElementById('baseReview').click();
      check(practiceItems.length===14 && practiceItems.every((q,i)=>baseSkills[i].includes(q.id)),'skill order');
      check([...reviewedSlots].every(i=>!retiredSlots.has(i)&&![4762,6073,6077].includes(i)),'ineligible reviewed slot');
      check(readingBlocks.length===15 && readingBlocks.flat().length===90,'complete reviewed blocks');
      document.getElementById('extendedReading').click();
      const longSet=extendedRound();
      check(longSet.length===20 && new Set(longSet.map(q=>q.p)).size===3,'three reading texts');
      for(let i=0;i<20;i++){
        const q=longSet[i], words=q.p.split(' ').length;
        check(q===practiceItems[i] && reviewedSlots.has(slotIndex.get(q.id)),'reviewed reading order');
        check(words>=180 && words<=220 && q.p===longSet[i<5?0:i<10?5:10].p,'reading length and grouping');
        if(i>=10)check(document.querySelector('#practiceArea mark')?.textContent==='['+(i-9)+']','gap focus');
        practiceIndex++;drawPractice();
      }
      document.getElementById('restartPractice').click();
      check(practiceItems[0]===longSet[0] && practiceIndex===0,'restart three passages');
      document.getElementById('readingPractice').click();
      const passageOrder=practiceItems.map(q=>q.id).join();
      for(let n=0;n<15;n++){
        check(practiceItems.length===15 && practiceItems[n].p===practiceItems[n<5?0:5].p,'passage placement');
        check(practiceItems.map(q=>q.id).join()===passageOrder,'ordered reading');
        practiceIndex++;
        drawPractice();
      }
      document.getElementById('restartPractice').click();
      check(practiceIndex===0 && practiceItems.length===15 && practiceItems[5].topic==='Cloze test','restart reading');
      document.getElementById('reviewedPractice').click();
      check(practiceItems.length===Object.values(reviewedGroups).reduce((n,g)=>n+Object.keys(g).length,0) && new Set(practiceItems.map(q=>q.id)).size===practiceItems.length,'reviewed mix');
      for(const s of SUBJECTS)check(reviewedRound(s,'All').every(q=>q.subject===s),'reviewed subject');
      check(reviewedRound('English','Consonants and consonant clusters').length===2,'consonant review');
      check(reviewedRound('Physics','Unknown topic').length===0,'empty reviewed topic');
      for(const [name,groups] of Object.entries(reviewedGroups)){
        const actual=reviewedRound('All',name);
        check(actual.length===Object.keys(groups).length && actual.every(q=>q.topic===name),'review scope '+name);
      }
      // Preserve the actual response in unsubmitted papers, including
      // non-key picks. Completed results remain unchanged in storage.
      {
        const ids=sampleTestIds().filter(i=>i!==6353);
        if(ids.length===180)ids.splice(140,1);
        ids.splice(140,0,6353);
        const order=ids.map((_,i)=>179-i);
        const item=examSlots[6353];
        check(item.o[item.a]==='600 C','charge key');
        for(const [oldPick,answer] of ['300 C','10 C','60 C','600 C'].entries()){
          const picks=Array(180).fill(null);
          picks[39]=item.o.indexOf(answer);
          const save=encodeRun({ids,order,picks,pos:39,flags:Array(180).fill(false),endAt:Date.now()+50000},examSlots);
          check(save.picks[39]===['c1','c0','c2','c3'][oldPick],'charge choice ID');
          const restored=decodeRun(save,examSlots,slotIndex);
          check(item.o[restored.picks[39]]===answer,'charge answer retained');
        }
      }
      {
        const ids=sampleTestIds().filter(i=>i!==6109);
        if(ids.length===180)ids.splice(100,1);
        ids.splice(100,0,6109);
        const order=ids.map((_,i)=>179-i);
        const item=examSlots[6109];
        check(item.o[item.a]==='real, inverted and magnified','mirror key');
        for(const [oldPick,answer] of ['virtual, erect and magnified','real, inverted and diminished','virtual, erect and diminished','real, inverted and magnified'].entries()){
          const picks=Array(180).fill(null);
          picks[79]=item.o.indexOf(answer);
          const save=encodeRun({ids,order,picks,pos:79,flags:Array(180).fill(false),endAt:Date.now()+50000},examSlots);
          check(save.picks[79]===['c3','c0','c2','c1'][oldPick],'mirror choice ID');
          const restored=decodeRun({...save,revision:20},examSlots,slotIndex);
          check(item.o[restored.picks[79]]===answer,'mirror answer retained');
        }
      }
      // The old cubic had three roots among the choices. The grouping
      // exercise offered an equivalent intermediate factorisation.
      for(const [slot,choices] of [[3024,[0]],[4724,[1]],[4726,[3]],[3785,[3]],[3607,[3]],[2958,[3]],[5750,[1,2]],[5762,[1]],[4750,[3]],[4827, [2]], [4856, [1]], [4859, [1, 3]], [4860, [2]], [4861, [0]]]){
        const ids=sampleTestIds().filter(i=>i!==slot);
        const pos=slot===3024||slot===3785||slot===3607||slot===2958?100:slot<5526?140:60;
        if(ids.length===180)ids.splice(pos,1);
        ids.splice(pos,0,slot);
        const order=ids.map((_,i)=>179-i);
        for(const pick of choices){
          const picks=Array(180).fill(null);
          picks[179-pos]=pick;
          const save=encodeRun({ids,order,picks,pos:179-pos,flags:Array(180).fill(false),endAt:Date.now()+50000},examSlots);
          const recover=r=>decodeRun(r,examSlots,slotIndex).picks[179-pos];
          check(recover({...save,revision:slot===3024?20:slot===4724||slot===4726?19:slot===3785?18:slot===3607?17:slot===2958?16:slot===4750?14:slot<5526?15:13})===examSlots[slot].a,'prior revised option credit');
          check(recover(save)===pick && pick!==examSlots[slot].a,'revised revised option credit');
        }
      }
      const random=Math.random, original=questionBank, sets=new Set(), texts=new Set(), gaps=new Set();
      let seed=123;
      Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
      try {
        for(let j=0;j<1000;j++){
          const ids=sampleTestIds();
          check(![4762,6073,6077].some(i=>ids.includes(i)),'extension in CBT');
          check(ids.length===180 && new Set(ids).size===180,'paper size');
          check(ids.every(i=>!retiredSlots.has(i)),'retired slot sampled');
          for(const groups of [baseSkills,locusSkills,forceSkills,airSkills]){
            for(const group of groups)check(group.filter(id=>ids.includes(slotIndex.get(id))).length<=1,'same skill repeated');
          }
          questionBank=ids.map(i=>examSlots[i]);
          check(new Set(questionBank.map(q=>q.id)).size===180,'duplicate ID');
          const order=makeOrder(), paper=order.map(i=>questionBank[i]);
          check(new Set(order).size===180 && order.length===180,'order');
          for(const s of SUBJECTS) check(paper.filter(q=>q.subject===s).length===expectedSplit[s],'split');
          check(paper.every(q=>q.topic!=='Approved reading text'),'novel');
          sets.add(ids.slice(0,60).sort().join());
          for(const family of [[25,5221,5602],[26,5222,5224,5605],[27,5223],[5225,5227,5604],[5233,5601],[5603,5606]]){
            check(family.filter(i=>paper.includes(examSlots[i])).length<=1,'repeated interpretation family');
          }
          const passages=paper.filter(q=>q.p);
          check(passages.length===15,'passage count');
          for(const size of [5,10]){
            const block=passages.filter(q=>(q.topic==='Cloze test')===(size===10));
            check(block.length===size && block.every((q,i)=>q.p===block[0].p &&
              paper.indexOf(q)===paper.indexOf(block[0])+i),'split passage');
            if(size===10) check(block.every((q,i)=>q.q.includes('['+(i+1)+']')),'cloze order');
            (size===10?gaps:texts).add(block[0].p);
          }
        }
        const checkedPapers=new Set(), rotations=new Map(), readings=new Set();
        const expectedEnglish={
    'Synonyms':5, 'Antonyms':5, 'Sentence interpretation':9,
    'Concord (agreement)':3, 'Mood, tense, aspect and number':2,
    'Degree and question tags':2, 'Word classes and their functions':1,
    'Clause and sentence patterns':1, 'Mechanics: spelling and punctuation':1,
    'Vowels (monophthongs, diphthongs, triphthongs)':2,
    'Consonants and consonant clusters':2, 'Rhymes and homophones':2,
    'Word stress':2, 'Emphatic stress':2,
    'Ordinary, figurative and idiomatic usage':6
  };
        const checkedTopics=new Set(), exposure=new Map();let lastChecked=new Set();
        for(let n=0;n<1000;n++){
          const ids=sampleTestIds(true,lastChecked);
          check(ids.every(i=>!lastChecked.has(i)),'consecutive question reuse');
          for(const i of ids)exposure.set(i,(exposure.get(i)||0)+1);
          lastChecked=new Set(ids);
          for(const i of ids.slice(60))checkedTopics.add(examSlots[i].subject+'|'+examSlots[i].topic);
          check(![4762,6073,6077].some(i=>ids.includes(i)),'extension in CBT');
          check(ids.length===180 && ids.every(i=>reviewedSlots.has(i)&&!retiredSlots.has(i)),'unchecked item');
          const qs=ids.map(i=>examSlots[i]);
          check(new Set(qs.map(q=>q.id)).size===180,'duplicate checked key');
          for(const subject of SUBJECTS)check(qs.filter(q=>q.subject===subject).length===expectedSplit[subject],'checked split');
          for(const size of [5,10]){
            const block=ids.slice(size===5?0:5,size===5?5:15);
            check(readingBlocks.some(g=>g.join()===block.join()),'checked passage');
          }
          check(qs.filter(q=>q.topic==='Sentence interpretation').length===9,'checked interpretation');
          check(qs.every(q=>q.topic!=='Approved reading text'),'novel');
          for(const [topic,count] of Object.entries(expectedEnglish)){
            const picks=ids.slice(15,60).filter(i=>examSlots[i].topic===topic);
            check(picks.length===count,'English quota '+topic);
            if(!rotations.has(topic))rotations.set(topic,new Set());
            rotations.get(topic).add(picks.sort().join());
          }
          readings.add(ids[0]); readings.add(ids[5]);
          checkedPapers.add(ids.join());
        }
        for(const [subject,topics] of Object.entries(scienceTopics)){
          for(const [name,slots] of Object.entries(topics)){
            if(slots.some(i=>reviewedSlots.has(i)))check(checkedTopics.has(subject+'|'+name),'missing reviewed topic '+name);
          }
        }
        check(readings.size===readingBlocks.length,'reading variety');
        for(const [t,v] of rotations)check(v.size>1,'fixed category '+t);
        check(checkedPapers.size===1000,'checked rotation');
        check(Math.max(...exposure.values())<1000,'fixed question');
        check(examSlots.slice(7072).every((q,i)=>exposure.has(i+7072)),'unreachable Phase 4 question');
      } finally { Math.random=random; questionBank=original; }
      check(sets.size===1000 && gaps.size===3 && texts.size>=8,'rotation '+[sets.size,gaps.size,texts.size]);
    }""")
    print('PASS baseline slots, inventory, deduplication and 1,000 seeded papers per pool')


def check_browser(browser, url):
    ctx = browser.new_context(viewport={'width':360,'height':720}, has_touch=True)
    p = ctx.new_page()
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('dialog', lambda d: d.accept())
    p.set_default_timeout(10000)
    p.goto(url)
    p.wait_for_function("navigator.serviceWorker.controller !== null")
    assets = p.evaluate("""async () => {
      const cache=await caches.open((await caches.keys()).find(k=>k.includes('jamb350-v2.8.0')));
      return (await cache.keys()).map(r=>new URL(r.url).pathname.slice(1));
    }""")
    assert len(assets)==18 and all(icon['src'] in assets for icon in json.loads((ROOT/'manifest.webmanifest').read_text())['icons'])
    ctx.set_offline(True)
    p.close()
    p = ctx.new_page()
    p.set_default_timeout(5000)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('dialog', lambda d: d.accept())
    p.goto(url)
    assert p.evaluate("async paths => (await Promise.all(paths.map(async x=>(await fetch('./'+x)).ok))).every(Boolean)",assets)
    p.wait_for_function("document.querySelector('#networkStatus').dataset.ready==='true'")
    p.click("[data-tab=learn]")
    p.emulate_media(color_scheme='dark')
    p.wait_for_function("document.documentElement.dataset.theme==='dark'")
    p.select_option('#theme','light')
    p.reload()
    assert p.evaluate("document.documentElement.dataset.theme")== 'light'
    p.select_option('#theme','system')
    with (ROOT/'curriculum/teaching-evidence.csv').open() as evidence:
        headings=list(csv.DictReader(evidence))
    assert p.evaluate("""rows=>{
      for(const {Topic,Heading} of rows){
        $('topicSearch').value=Heading;
        searchLessons();
        // Subjects can share a heading (e.g. Isotopes). Require the exact path
        // and section on the first page, including when another subject ranks first.
        const results=[...$('matches').querySelectorAll('.studyRow')];
        if(!results.some(b=>b.querySelector('small').textContent.endsWith(' › '+Topic)
            && b.textContent.endsWith(' · '+Heading)))
          throw Error('Unreachable lesson section '+Heading);
      }
      $('topicSearch').value='';
      searchLessons();
      return new Set(SUBJECTS.flatMap(s=>paths(s).map(c=>lessonKey(s,c)))).size===132;
    }""",headings)
    print('PASS offline retrieval of',len(headings),'teaching evidence headings and 132 unique lesson keys')
    for term in ['density','specific gravity','ρ = m/V','rho=m/v']:
        p.fill('#topicSearch',term)
        assert 'Physics › Liquids at rest' in p.locator('#matches button').first.inner_text(),term
    p.locator('#matches button').first.click()
    assert p.evaluate("document.activeElement.matches('.lesson-body') && activeCourse.topic==='Liquids at rest'")
    p.go_back()
    p.wait_for_selector('#topicSearch')
    p.fill('#topicSearch','')
    p.click('[data-subject="Physics"]')
    p.locator('.studyRow').filter(has_text='Liquids at rest').first.click()
    p.locator('#learningPanel .studyRow').first.click()
    assert p.evaluate("route.view==='lesson' && !$('roadmap').offsetHeight")
    p.select_option("#sectionJump","2")
    assert p.evaluate("document.activeElement.matches('.lesson-body') && document.activeElement.textContent.includes('specific gravity')")
    p.go_back()
    p.wait_for_function("route.section==null")
    y=p.evaluate("learnPage.scrollTop=150")
    p.evaluate("document.querySelector('#learningPanel .studyRow:last-child').click()")
    p.go_back()
    p.wait_for_function("activeCourse.topic==='Liquids at rest' && learnPage.scrollTop===150")
    p.locator('.crumbs button').nth(1).click()
    p.click('#resumeLesson')
    assert p.evaluate("route.view==='lesson'")
    p.emulate_media(color_scheme='light')
    print('PASS offline theme persistence, density aliases, deep link, history, scroll and resume')
    p.evaluate("""()=>{
      $('beginQuiz').click();
      for(const q of activeCourse.questions){
        document.querySelector('[data-answer]').click();
        $('nextLesson').click();
      }
      if(!completedLesson(activeSubject,activeCourse))throw Error('Lost lesson completion');
    }""")
    assert p.evaluate('''() => {
      for(const s of SUBJECTS){
        openCourse(s,6);
        showLessonQuestion(0);
        document.querySelector('[data-answer]').click();
        if(!$('lessonFeedback').textContent)return false;
      }
      for(const [subject,start,label] of [['Chemistry','Chemical bonding and shapes','Three metal atoms'],['Physics','Motion','Top view. A coin']]){
        const course=expandedCourses[subject].find(c=>c.topic?.startsWith(start));
        openCourse(subject,lessonIndex(subject,course.topic));
        const graphic=$('learningPanel').querySelector('svg[aria-label^="'+label+'"]');
        if(!graphic || !graphic.getBoundingClientRect().width ||
            graphic.getBoundingClientRect().width>graphic.parentElement.clientWidth+1)return false;
        for(const line of graphic.querySelectorAll('text')){
          const box=line.getBBox();
          if(box.x<0 || box.x+box.width>graphic.viewBox.baseVal.width)return false;
        }
      }
      for(const [subject,topic] of [['Mathematics','Euclidean geometry and construction'],['Mathematics','Mensuration'],['Mathematics','Coordinate geometry'],['Mathematics','Trigonometry'],['Physics','Motion'],['Physics','Equilibrium of forces'],['Physics','Current electricity'],['Physics','Simple a.c. circuits'],
          ['Chemistry','Organic compounds: nomenclature and hydrocarbons'],['Chemistry','Acids, bases and salts'],['Chemistry','Solubility, solutions and colloids'],['Chemistry','Energy changes'],['Chemistry','Chemical combination and the mole']]){
        openCourse(subject,lessonIndex(subject,topic));
        const graph=$('learningPanel').querySelector('svg[role="img"][aria-label][viewBox="0 0 320 190"]');
        if(!graph || graph.querySelectorAll('path').length<3 || !graph.querySelector('text'))return false;
      }
      document.querySelector('.calc-fab').click();
      for(const id of examFigures.keys()){
        const q=examSlots[slotIndex.get(id)];
        if(!q || !reviewedSlots.has(slotIndex.get(id)))return false;
        const template=document.createElement('template');
        template.innerHTML=passageHTML(q);
        const diagram=template.content.querySelector('svg[role="img"][aria-label]');
        if(!diagram || !diagram.querySelector('path') || diagram.querySelectorAll('text').length<4)return false;
      }
      for(const k of ['2','+','3','='])document.querySelector('[data-k="'+k+'"]').click();
      const answer=$('calcResult').textContent;
      document.querySelector('.calc-close').click();
      return answer.includes('5');
    }''')
    check_bank(p)
    for tab in ['learn','practice','progress','home']:
        p.click('[data-tab='+tab+']')
        assert p.locator('.nav-tab.active').get_attribute('data-tab') == tab
    session = ctx.new_cdp_session(p)
    for start,end,tab in [(300,90,'learn'),(90,300,'home')]:
        p.wait_for_timeout(400)
        for event,x in [('touchStart',start),('touchMove',end),('touchEnd',None)]:
            session.send('Input.dispatchTouchEvent',dict(type=event,touchPoints=[] if x is None else [dict(x=x,y=350)]))
        p.wait_for_function("tab=>location.hash==='#'+tab",arg=tab)
    print('PASS cold offline launch, 18 cached assets, tabs, left/right swipe')
    p.evaluate("""() => {
      $('practiceSubject').value='Mathematics';fillTopicSelect();
      $('practiceTopic').value=encodeURIComponent('Integration');startPractice();
      const seen=new Set();
      while(practiceIndex<practiceItems.length){
        const item=practiceItems[practiceIndex];
        if(seen.has(item.id)||item.topic!=='Integration')throw Error('Practice repeated an item');
        seen.add(item.id);practiceIndex++;drawPractice();
      }
      if(seen.size!==topicQuestionCount('Mathematics','Integration'))throw Error('Practice count mismatch');
      $('practiceSubject').value='All';fillTopicSelect();
      $('dailyGoal').value='180'; $('dailyGoal').dispatchEvent(new Event('change'));
      document.querySelector('input[data-topic]').click();
      startPractice(); document.querySelector('[data-pick]').click();
      $('cbtPool').value='checked';
      $('startCbt').click();
      if(!run.ids.every(i=>reviewedSlots.has(i)))throw Error('reviewed pool control');
      document.querySelector('[data-choice]').click(); $('cbtFlag').click();
    }""")
    saved = p.evaluate('run')
    assert saved['flags'][0] and saved['picks'][0] == 0
    p.reload()
    assert p.evaluate("data.goal===180 && Object.values(topicDone).includes(true) && Object.values(loadAnalytics().subjects)[0].total===1")
    assert p.evaluate('startTest();run') == saved
    p.evaluate((ROOT/'scripts/storage-tests.js').read_text())
    p.reload()
    assert p.evaluate('startTest();run') == saved
    assert p.evaluate("""() => {
      for (const corrupt of [r=>r.ids[1]=r.ids[0],r=>r.flags[0]=1,
          r=>r.order[1]=r.order[0],r=>r.picks[0]=4,r=>r.ids[0]=99999]){
        const copy=structuredClone(run); corrupt(copy);
        saveChanges({[RUN_KEY]:copy});
        if(savedRun()) return false;
      }
      const legacy=structuredClone(run);
      delete legacy.bankVersion;
      legacy.ids=Array.from({length:180},(_,i)=>i);
      legacy.ids[61]=5724; legacy.picks[legacy.order.indexOf(61)]=2;
      legacy.ids[60]=1412; legacy.ids[100]=2738;
      const pos=legacy.order.indexOf(60);
      for(const answer of [0,1,2,3,null]){
        legacy.picks[pos]=answer;
        saveChanges({[RUN_KEY]:legacy});
        const restored=savedRun();
        if(restored.picks[legacy.order.indexOf(61)]!==1 || restored.ids[100]!==2738 || restored.picks[pos]!==([0,2].includes(answer)?3:answer)) return false;
      }
      saveRun();
      run.picks=run.order.map(i=>questionBank[i].a);
      submitTest(false);
      return cbtRecord.last400===400 && !savedRun();
    }""")
    p.reload()
    assert p.evaluate('cbtRecord.last400===400')
    p.evaluate("sessionStorage.setItem(rotationKey,'bad rotation data')")
    assert p.evaluate('lastPaper().size===0')
    assert p.evaluate('startNewRun();run.endAt=Date.now()-1000;tick();cbtRecord.last400===0 && !savedRun()')
    assert p.evaluate('''() => {
      startNewRun();
      run.picks=run.order.map(i=>(questionBank[i].a+1)%4);
      submitTest(false);
      if(cbtRecord.last400!==0||cbtRecord.last!==0)return false;
      startNewRun();
      run.picks=run.order.map((i,j)=>j%2===0?questionBank[i].a:null);
      submitTest(false);
      return cbtRecord.last400===200 && cbtRecord.last===90 && cbtRecord.best400===400;
    }''')
    assert p.evaluate('lastPaper().size===180 && run.ids.every(i=>lastPaper().has(i))')
    with p.expect_download() as event:
        p.evaluate('downloadBackup()')
    backup = event.value.path().read_bytes()
    assert json.loads(backup)['version']=='2.8.0'
    p.evaluate("data.goal=240;save()")
    with p.expect_navigation():
        p.set_input_files('#importProgress', {'name':'backup.json','mimeType':'application/json','buffer':backup})
    assert p.evaluate('data.lessonKeys.length===1 && data.goal===180 && cbtRecord.runs===4 && Object.values(topicDone).includes(true)')
    assert not errors, errors
    print('PASS goal, syllabus, analytics, recovery, corrupt saves, legacy picks, scoring, timeout and backup round trip')
    ctx.close()


if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT))) as http:
        threading.Thread(target=http.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or which('chromium'))
            check_browser(browser, 'http://127.0.0.1:%d/' % http.server_port)
            browser.close()
        http.shutdown()
