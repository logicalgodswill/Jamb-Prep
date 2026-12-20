const $=id=>document.getElementById(id);
const today=new Date().toISOString().slice(0,10);
const defaults={date:today,minutes:0,goal:120};
let data=JSON.parse(localStorage.getItem("jamb350")||"null")||defaults;
if(data.date!==today)data={...defaults,goal:data.goal||120};
function save(){localStorage.setItem("jamb350",JSON.stringify(data));render();}
function fmt(m){const h=Math.floor(m/60),r=m%60;return h?`${h}h ${r}m`:`${r}m`;}
function render(){const pct=Math.min(100,Math.round(data.minutes/data.goal*100));$("studiedTime").textContent=fmt(data.minutes);$("goalTime").textContent=fmt(data.goal);$("remainingTime").textContent=fmt(Math.max(0,data.goal-data.minutes));$("progressPercent").textContent=pct+"%";$("progressBar").style.width=pct+"%";$("dailyGoal").value=String(data.goal);$("todayLabel").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"short",day:"numeric"});}
render();
function network(){ $("networkStatus").textContent=navigator.onLine?"Online":"Offline mode"; }
window.addEventListener("online",network);window.addEventListener("offline",network);network();
$("dailyGoal").addEventListener("change",e=>{data.goal=Number(e.target.value);save();});
$("resetDay").addEventListener("click",()=>{if(confirm("Reset today's study time?")){data.minutes=0;save();}});
let remaining=25*60,interval=null,running=false;
function showTimer(){$("timerDisplay").textContent=String(Math.floor(remaining/60)).padStart(2,"0")+":"+String(remaining%60).padStart(2,"0");}
$("sessionLength").addEventListener("change",e=>{pause();remaining=Number(e.target.value)*60;showTimer();});
function pause(){if(interval)clearInterval(interval);interval=null;running=false;}
$("startTimer").addEventListener("click",()=>{if(running)return;running=true;interval=setInterval(()=>{remaining--;showTimer();if(remaining<=0){pause();data.minutes+=Number($("sessionLength").value);save();alert("Focus session complete. Take a short break.");remaining=Number($("sessionLength").value)*60;showTimer();}},1000);});
$("pauseTimer").addEventListener("click",pause);
$("resetTimer").addEventListener("click",()=>{pause();remaining=Number($("sessionLength").value)*60;showTimer();});
showTimer();
const outlines={
"English":["Comprehension and summary","Lexis and structure","Oral forms","Sentence interpretation","Literary appreciation"],
"Mathematics":["Number and numeration","Algebra and processes","Geometry and trigonometry","Calculus","Statistics and probability"],
"Physics":["Measurement and units","Motion and forces","Energy and work","Waves and sound","Electricity and magnetism","Modern physics"],
"Chemistry":["Atomic structure","Chemical combination and bonding","Stoichiometry","Acids, bases and salts","Organic chemistry","Electrochemistry"]
};
document.querySelectorAll(".subject").forEach(btn=>btn.addEventListener("click",()=>{const name=btn.dataset.subject,p=$("subjectPanel");p.hidden=false;p.innerHTML=`<h3>${name}: learning outline</h3><p>We will build each topic from foundations to JAMB-level practice. This is a starter outline; the complete syllabus-aligned lessons and question bank will be added in later versions.</p><ul>${outlines[name].map(x=>`<li>${x}</li>`).join("")}</ul>`;}));
$("subjectsNav").addEventListener("click",()=>document.querySelector(".subjects").scrollIntoView({behavior:"smooth"}));
$("studyNav").addEventListener("click",()=>document.getElementById("timerDisplay").scrollIntoView({behavior:"smooth"}));
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.error));}
