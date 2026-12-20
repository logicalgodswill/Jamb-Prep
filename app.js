const $=id=>document.getElementById(id);
const today=new Date().toISOString().slice(0,10);
const defaults={date:today,minutes:0,goal:120,completed:[],attempts:{}};
let data=JSON.parse(localStorage.getItem("jamb350v2")||"null")||defaults;
if(data.date!==today)data={...data,date:today,minutes:0,goal:data.goal||120};
data.completed=data.completed||[];data.attempts=data.attempts||{};
function save(){localStorage.setItem("jamb350v2",JSON.stringify(data));render();}
function fmt(m){let h=Math.floor(m/60),r=m%60;return h?`${h}h ${r}m`:`${r}m`;}
function render(){let pct=Math.min(100,Math.round(data.minutes/data.goal*100));$("studiedTime").textContent=fmt(data.minutes);$("goalTime").textContent=fmt(data.goal);$("remainingTime").textContent=fmt(Math.max(0,data.goal-data.minutes));$("progressPercent").textContent=pct+"%";$("progressBar").style.width=pct+"%";$("dailyGoal").value=String(data.goal);$("todayLabel").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"short",day:"numeric"});}
render();
function net(){$("networkStatus").textContent=navigator.onLine?"Online":"Offline mode";}addEventListener("online",net);addEventListener("offline",net);net();
$("dailyGoal").onchange=e=>{data.goal=+e.target.value;save();};
$("resetDay").onclick=()=>{if(confirm("Reset today's study time?")){data.minutes=0;save();}};
let remaining=1500,interval=null,running=false;
function showTimer(){$("timerDisplay").textContent=String(Math.floor(remaining/60)).padStart(2,"0")+":"+String(remaining%60).padStart(2,"0");}
function pause(){clearInterval(interval);interval=null;running=false;}
$("sessionLength").onchange=e=>{pause();remaining=+e.target.value*60;showTimer();};
$("startTimer").onclick=()=>{if(running)return;running=true;interval=setInterval(()=>{remaining--;showTimer();if(remaining<=0){pause();data.minutes+=+$("sessionLength").value;save();alert("Focus session complete. Take a short break.");remaining=+$("sessionLength").value*60;showTimer();}},1000);};
$("pauseTimer").onclick=pause;$("resetTimer").onclick=()=>{pause();remaining=+$("sessionLength").value*60;showTimer();};showTimer();
const courses={
"Mathematics":{title:"Number foundations: integers and signs",duration:"15–20 min",body:[
["1. What is an integer?","An integer is a whole number, its negative, or zero. Examples include −5, −1, 0, 3 and 12. Fractions such as ½ and decimals such as 2.5 are not integers."],
["2. The number line","Numbers farther to the right are greater. Therefore, +3 is greater than −2. A negative number is not automatically greater because its digits look larger: −8 is less than −3."],
["3. Adding integers","When signs are the same, add the magnitudes and keep the sign: (−4)+(−3)=−7. When signs differ, subtract the smaller magnitude from the larger and keep the sign of the number with the larger magnitude: (−8)+5=−3."],
["4. Subtracting integers","Subtracting a number is the same as adding its opposite. For example, 6−(−2)=6+2=8. The two minus signs have different roles: the first means subtraction; the second identifies a negative number."]
],example:"Think of a number line: moving right increases the value; moving left decreases it. This picture helps explain why −2 is greater than −5.",questions:[
{q:"Which of these is an integer?",o:["2.5","−7","⅓","4.8"],a:1,e:"−7 is an integer because integers include negative whole numbers, zero and positive whole numbers."},
{q:"Evaluate: (−6) + 9.",o:["−15","−3","3","15"],a:2,e:"The signs differ, so subtract 6 from 9. Keep the positive sign because 9 has the greater magnitude. Answer: 3."},
{q:"Evaluate: 5 − (−4).",o:["1","−1","9","−9"],a:2,e:"Subtracting a negative is adding its opposite: 5−(−4)=5+4=9."}
]},
"Physics":{title:"Physical quantities: scalars and vectors",duration:"15–20 min",body:[
["1. Physical quantities","A physical quantity is a property that can be measured and expressed with a number and a unit. Examples include length (metre), mass (kilogram) and time (second)."],
["2. Scalars","A scalar has magnitude only. Magnitude means size or amount. Examples include mass, time, temperature, distance, speed and energy."],
["3. Vectors","A vector has both magnitude and direction. Examples include displacement, velocity, acceleration and force. Saying '5 metres' gives a distance; saying '5 metres east' gives a directed displacement."],
["4. Why direction matters","If you walk 3 m east and then 3 m west, your total distance is 6 m, but your displacement is zero because you finish where you started."]
],example:"Distance tells how much ground you covered. Displacement tells how far and in what direction you are from your starting point.",questions:[
{q:"Which quantity is a vector?",o:["Mass","Time","Speed","Force"],a:3,e:"Force has magnitude and direction, so it is a vector."},
{q:"A person walks 4 m east, then 4 m west. What is the displacement?",o:["8 m east","8 m west","0 m","4 m east"],a:2,e:"The person ends at the starting point. The net change in position is zero, so displacement is 0 m."},
{q:"Which statement describes a scalar?",o:["It has magnitude and direction","It has magnitude only","It must be measured in metres","It is always positive"],a:1,e:"A scalar is described by magnitude only; it does not require a direction."}
]},
"Chemistry":{title:"Matter and its particle model",duration:"15–20 min",body:[
["1. What is matter?","Matter is anything that has mass and occupies space. Air, water, stone and cooking oil are all matter."],
["2. The particle model","Matter is made of tiny particles. These particles are in constant motion, and there are spaces between them. The arrangement and movement of particles help explain the different states of matter."],
["3. Solids, liquids and gases","In a solid, particles are close together and mainly vibrate around fixed positions. In a liquid, particles remain close but can move past one another. In a gas, particles are far apart and move freely."],
["4. Changes of state","Melting changes a solid to a liquid; freezing changes a liquid to a solid; evaporation or boiling changes a liquid to a gas; condensation changes a gas to a liquid. A change of state is a physical change, not automatically a chemical reaction."]
],example:"Perfume spreading through a room is diffusion: gas particles move and mix through the available space.",questions:[
{q:"Which statement best defines matter?",o:["Anything that gives off light","Anything that has mass and occupies space","Anything that can be seen","Anything that is solid"],a:1,e:"Matter has mass and occupies space. Gases such as air are matter even though they may be invisible."},
{q:"What happens during melting?",o:["Liquid changes to gas","Gas changes to liquid","Solid changes to liquid","Liquid changes to solid"],a:2,e:"Melting is the change of state from solid to liquid."},
{q:"In which state are particles generally farthest apart?",o:["Solid","Liquid","Gas","All are equally spaced"],a:2,e:"Gas particles are generally much farther apart and move freely."}
]},
"English":{title:"Parts of speech: nouns, verbs and adjectives",duration:"15–20 min",body:[
["1. Why word classes matter","Words perform different jobs in sentences. Recognising their functions helps with grammar, comprehension and sentence interpretation."],
["2. Nouns","A noun names a person, place, thing or idea. Examples: student, Enugu, phone, honesty. In 'The student reads', student is a noun."],
["3. Verbs","A verb expresses an action or a state. Examples: write, repair, think, is and seem. In 'The student reads', reads is the verb."],
["4. Adjectives","An adjective describes or gives more information about a noun or pronoun. In 'The careful technician repaired the phone', careful describes technician."]
],example:"In 'The intelligent student solved the difficult question', intelligent describes student and difficult describes question. Both are adjectives.",questions:[
{q:"Which word is the verb in: 'The technician repaired the phone'?",o:["technician","repaired","phone","the"],a:1,e:"Repaired expresses the action performed. It is the verb."},
{q:"Which word is an adjective in: 'She bought a durable phone'?",o:["bought","she","durable","phone"],a:2,e:"Durable describes the noun phone, so it is an adjective."},
{q:"Which of these is an abstract noun?",o:["Table","Honesty","Lagos","Teacher"],a:1,e:"Honesty names an idea or quality that cannot be physically touched. It is an abstract noun."}
]}
};
let activeSubject=null,activeQuestion=0,answered=false;
function openSubject(name){activeSubject=name;const c=courses[name],panel=$("learningPanel");panel.hidden=false;panel.innerHTML=`<div class="lesson-meta">${name.toUpperCase()} · FOUNDATION LESSON · ${c.duration}</div><h3>${c.title}</h3>${c.body.map(([h,p])=>`<div class="lesson-body"><p><b>${h}</b><br>${p}</p></div>`).join("")}<div class="callout"><b>Remember:</b> ${c.example}</div><div class="lesson-actions"><button class="primary" id="beginQuiz">I understand — practise</button><button class="secondary" id="closeLesson">Close</button></div>`;$("beginQuiz").onclick=()=>showQuestion(0);$("closeLesson").onclick=()=>{panel.hidden=true;};panel.scrollIntoView({behavior:"smooth",block:"start"});}
function showQuestion(i){activeQuestion=i;answered=false;const c=courses[activeSubject],q=c.questions[i],panel=$("learningPanel");panel.innerHTML=`<div class="lesson-meta">${activeSubject.toUpperCase()} · CHECK YOUR UNDERSTANDING · QUESTION ${i+1} OF ${c.questions.length}</div><h3>${q.q}</h3><div id="options">${q.o.map((o,j)=>`<button class="quiz-option" data-index="${j}">${String.fromCharCode(65+j)}. ${o}</button>`).join("")}</div><div id="feedback"></div><div class="lesson-actions"><button class="secondary" id="backLesson">Back to lesson</button><button class="primary" id="nextQuestion" hidden>${i===c.questions.length-1?"Finish practice":"Next question"}</button></div>`;document.querySelectorAll(".quiz-option").forEach(b=>b.onclick=()=>chooseAnswer(+b.dataset.index));$("backLesson").onclick=()=>openSubject(activeSubject);$("nextQuestion").onclick=()=>i===c.questions.length-1?finishQuiz():showQuestion(i+1);panel.scrollIntoView({behavior:"smooth",block:"start"});}
function chooseAnswer(choice){if(answered)return;answered=true;const q=courses[activeSubject].questions[activeQuestion],correct=choice===q.a;data.attempts[activeSubject]=(data.attempts[activeSubject]||0)+1;document.querySelectorAll(".quiz-option").forEach((b,j)=>{b.disabled=true;if(j===q.a)b.classList.add("correct");if(j===choice&&!correct)b.classList.add("wrong");});$("feedback").innerHTML=`<div class="feedback"><b>${correct?"Correct!":"Not quite."}</b> ${q.e}</div>`;$("nextQuestion").hidden=false;save();}
function finishQuiz(){if(!data.completed.includes(activeSubject)){data.completed.push(activeSubject);save();}const p=$("learningPanel");p.innerHTML=`<h3>Practice complete</h3><p class="muted">You have finished the starter ${activeSubject} check. Review the explanation for every question, including the ones you answered correctly.</p><div class="lesson-actions"><button class="primary" id="reviewLesson">Review lesson</button><button class="secondary" id="chooseAnother">Choose another subject</button></div>`;$("reviewLesson").onclick=()=>openSubject(activeSubject);$("chooseAnother").onclick=()=>{$("subjects").scrollIntoView({behavior:"smooth"});p.hidden=true;};}
document.querySelectorAll(".subject").forEach(b=>b.onclick=()=>openSubject(b.dataset.subject));


// v0.5 syllabus roadmap: a trackable topic structure, clearly marked as a working map.
(()=>{
 const map={
  'English':[
   ['Comprehension and summary',['Reading comprehension','Summary writing','Inference, tone and attitude']],
   ['Lexis and structure',['Vocabulary and word meaning','Synonyms and antonyms','Sentence interpretation','Grammar and usage','Sentence completion and error recognition']],
   ['Oral forms and registers',['Vowels and consonants','Stress and intonation','Rhyme and sound patterns','Registers and specialised vocabulary']]
  ],
  'Mathematics':[
   ['Number and numeration',['Number bases','Fractions, decimals and percentages','Indices, logarithms and surds','Approximation and standard form','Ratio, proportion and rates']],
   ['Algebra and functions',['Algebraic expressions and factorisation','Linear and quadratic equations','Inequalities and simultaneous equations','Sequences and series','Functions and graphs']],
   ['Geometry and mensuration',['Angles and polygons','Circle geometry','Perimeter, area and volume','Coordinate geometry','Loci and construction']],
   ['Trigonometry and calculus',['Trigonometric ratios and identities','Sine and cosine rules','Differentiation','Integration']],
   ['Statistics and probability',['Data presentation and averages','Measures of dispersion','Probability','Sets and Venn diagrams']]
  ],
  'Physics':[
   ['Measurement and mechanics',['Physical quantities and units','Scalars and vectors','Motion and graphs','Projectile and circular motion','Newton\'s laws and equilibrium','Work, energy and power','Momentum and collisions','Gravitation']],
   ['Properties of matter and heat',['Density and pressure','Elasticity and surface tension','Temperature and thermal expansion','Heat transfer and gas laws','Change of state']],
   ['Waves and optics',['Wave motion and properties','Sound waves','Reflection and refraction of light','Optical instruments']],
   ['Electricity, magnetism and modern physics',['Electrostatics and capacitors','Electric circuits and resistance','Magnetic fields and electromagnetic induction','Alternating current and transformers','Atomic and nuclear physics']]
  ],
  'Chemistry':[
   ['Basic concepts and atomic structure',['Separation of mixtures','Particle theory and states of matter','Atomic structure and isotopes','Periodic table and periodicity','Chemical bonding']],
   ['Chemical calculations and reactions',['Chemical formulae and equations','Mole concept and stoichiometry','Gas laws','Acids, bases and salts','Oxidation and reduction','Rates of reaction and equilibrium']],
   ['Inorganic chemistry',['Non-metals and their compounds','Metals and their compounds','Water, air and environmental chemistry']],
   ['Organic chemistry and practical chemistry',['Introduction to organic chemistry','Hydrocarbons and functional groups','Organic reactions and polymers','Qualitative and quantitative analysis']]
  ]
 };
 const storageKey='jamb350syllabusv1';
 let done={};
 try{done=JSON.parse(localStorage.getItem(storageKey)||'{}')||{};}catch(e){done={};}
 const groups=$('syllabusGroups'),progress=$('syllabusProgress');
 if(!groups||!progress)return;
 const flat=Object.entries(map).flatMap(([subject,sections])=>sections.flatMap(([section,topics])=>topics.map(topic=>`${subject}::${section}::${topic}`)));
 function renderMap(){
  const count=flat.filter(k=>done[k]).length;
  progress.innerHTML=`<div><strong>${count}/${flat.length}</strong><small>topics marked studied</small></div><div class="syllabus-track"><span style="width:${flat.length?count/flat.length*100:0}%"></span></div>`;
  groups.innerHTML=Object.entries(map).map(([subject,sections])=>`<details class="syllabus-subject"><summary><span>${subject}</span><small>${sections.flatMap(s=>s[1]).filter(topic=>done[`${subject}::${sections.find(s=>s[1].includes(topic))[0]}::${topic}`]).length} topics checked</small></summary>${sections.map(([section,topics])=>`<div class="syllabus-section"><h3>${section}</h3>${topics.map(topic=>{const key=`${subject}::${section}::${topic}`;return `<label class="topic-check"><input type="checkbox" data-topic="${encodeURIComponent(key)}" ${done[key]?'checked':''}><span>${topic}</span></label>`;}).join('')}</div>`).join('')}</details>`).join('');
  groups.querySelectorAll('[data-topic]').forEach(input=>input.addEventListener('change',()=>{const key=decodeURIComponent(input.dataset.topic);if(input.checked)done[key]=true;else delete done[key];localStorage.setItem(storageKey,JSON.stringify(done));renderMap();}));
 }
 renderMap();
})();

// v0.4: timed, navigable mixed-subject CBT using the currently available lesson questions.
(()=>{
 const start=$('startCbt'),area=$('cbtArea'); if(!start||!area)return;
 const bank=Object.entries(courses).flatMap(([subject,c])=>c.questions.map((q,i)=>({subject,q,index:i})));
 let picks=[],position=0,seconds=720,clock=null,finished=false,flags=[];
 const fmtClock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
 function startTest(){picks=bank.map(()=>null);flags=bank.map(()=>false);position=0;seconds=720;finished=false;start.hidden=true;area.hidden=false;draw();clearInterval(clock);clock=setInterval(()=>{seconds--;const el=$('cbtClock');if(el)el.textContent=fmtClock(seconds);if(seconds<=0)submit(true);},1000);}
 function draw(){if(finished)return;const item=bank[position],q=item.q;area.innerHTML=`<div class="cbt-top"><span class="cbt-badge">${item.subject.toUpperCase()} · ${position+1}/${bank.length}</span><span class="cbt-clock" id="cbtClock">${fmtClock(seconds)}</span></div><div class="cbt-grid">${bank.map((_,i)=>`<button type="button" class="cbt-number ${i===position?'current':''} ${picks[i]!==null?'answered':''} ${flags[i]?'flagged':''}" data-go="${i}" aria-label="Go to question ${i+1}">${i+1}</button>`).join('')}</div><div class="cbt-question">${q.q}</div><div>${q.o.map((option,j)=>`<button type="button" class="quiz-option ${picks[position]===j?'selected':''}" data-choice="${j}">${String.fromCharCode(65+j)}. ${option}</button>`).join('')}</div><div class="cbt-actions"><button class="secondary" id="cbtPrev" ${position===0?'disabled':''}>Previous</button><button class="secondary" id="cbtFlag">${flags[position]?'Unmark review':'Mark for review'}</button><button class="primary" id="cbtNext">${position===bank.length-1?'Review answers':'Next'}</button></div><p class="muted tiny">Green numbers are answered; orange underline means marked for review.</p>`;
  area.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{position=+b.dataset.go;draw();});
  area.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{picks[position]=+b.dataset.choice;draw();});
  $('cbtPrev').onclick=()=>{position--;draw();};$('cbtNext').onclick=()=>position===bank.length-1?confirmSubmit(): (position++,draw());$('cbtFlag').onclick=()=>{flags[position]=!flags[position];draw();};
 }
 function confirmSubmit(){const unanswered=picks.filter(v=>v===null).length;if(confirm(`You have ${unanswered} unanswered question(s). Submit this test?`))submit(false);}
 function submit(auto){if(finished)return;finished=true;clearInterval(clock);clock=null;const score=bank.reduce((n,item,i)=>n+(picks[i]===item.q.a?1:0),0);area.innerHTML=`<div class="lesson-meta">${auto?'TIME EXPIRED':'TEST SUBMITTED'}</div><h3>Test result: ${score}/${bank.length}</h3><p class="muted">${Math.round(score/bank.length*100)}% · ${bank.length-picks.filter(v=>v===null).length} answered · ${picks.filter(v=>v===null).length} unanswered</p><div class="bar"><div style="width:${score/bank.length*100}%"></div></div><h3 style="margin-top:18px">Answer review</h3>${bank.map((item,i)=>`<div class="cbt-review"><b>${i+1}. ${item.subject}: ${item.q.q}</b><span class="${picks[i]===item.q.a?'':'wrong'}">Your answer: ${picks[i]===null?'Not answered':item.q.o[picks[i]]}</span><br><span>Correct answer: ${item.q.o[item.q.a]}</span><p class="muted">${item.q.e}</p></div>`).join('')}<button class="primary" id="retryCbt">Try again</button>`;$('retryCbt').onclick=startTest;}
 start.onclick=startTest;
})();
if("serviceWorker"in navigator&&location.protocol!=="file:")addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.error));
// v0.5 navigation: script now loads after the nav markup; use pixel offsets for each page.
(()=>{
 const keys=['home','learn','practice','progress'];
 const viewport=$('tabViewport'),track=$('tabTrack');
 if(!viewport||!track)return;
 let current=0,startX=0,startY=0,tracking=false;
 function paint(){
  track.style.transform=`translate3d(${-current*viewport.clientWidth}px,0,0)`;
  document.querySelectorAll('.nav-tab').forEach((button,index)=>{
   const active=index===current;
   button.classList.toggle('active',active);
   button.setAttribute('aria-current',active?'page':'false');
  });
 }
 function activate(index,updateHash=true){
  current=Math.max(0,Math.min(keys.length-1,index));
  paint();
  if(updateHash)history.replaceState(null,'','#'+keys[current]);
 }
 // Bind after the navigation buttons have been parsed (app.js is loaded after </nav>).
 document.querySelectorAll('.nav-tab').forEach(button=>{
  button.addEventListener('click',()=>activate(keys.indexOf(button.dataset.tab)));
 });
 viewport.addEventListener('touchstart',event=>{
  if(event.target.closest('button,a,input,select,textarea,label'))return;
  if(event.touches.length!==1)return;
  startX=event.touches[0].clientX;startY=event.touches[0].clientY;tracking=true;
 },{passive:true});
 viewport.addEventListener('touchend',event=>{
  if(!tracking)return;tracking=false;
  const touch=event.changedTouches[0],dx=touch.clientX-startX,dy=touch.clientY-startY;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25)activate(current+(dx<0?1:-1));
 },{passive:true});
 document.addEventListener('keydown',event=>{
  if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return;
  if(event.key==='ArrowRight')activate(current+1);
  if(event.key==='ArrowLeft')activate(current-1);
 });
 addEventListener('resize',paint);
 addEventListener('popstate',()=>{const index=keys.indexOf(location.hash.slice(1));if(index>=0)activate(index,false);});
 const initial=keys.indexOf(location.hash.slice(1));
 activate(initial>=0?initial:0,false);
 const progressPage=document.querySelector('[data-page="progress"]');
 const summary=document.createElement('section');summary.className='card';
 summary.innerHTML='<p class="eyebrow">LEARNING RECORD</p><h2>Subject progress</h2><div id="subjectProgress"></div>';
 progressPage.insertBefore(summary,progressPage.firstChild);
 function updateProgress(){const target=$('subjectProgress');if(!target)return;target.innerHTML=['English','Mathematics','Physics','Chemistry'].map(name=>`<div class="progress-subject"><span>${name}</span><b>${data.completed.includes(name)?'Completed':'Not completed'}</b></div>`).join('');}
 const originalRender=render;window.render=function(){originalRender();updateProgress();};updateProgress();
})();
