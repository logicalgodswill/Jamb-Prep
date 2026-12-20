'use strict';
/* Scientific calculator for the JAMB 350+ Study Companion.
   Own expression parser (no eval). Works offline. Disabled during a CBT test, because the real UTME does not allow calculators. */
const CalcEngine=(()=>{
  function tokenize(src){
    const s=src.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/\s+/g,'');
    const out=[];let i=0;
    while(i<s.length){
      const ch=s[i];
      if(/[0-9.]/.test(ch)){let j=i;while(j<s.length&&/[0-9.]/.test(s[j]))j++;if(/[eE]/.test(s[j]||'')&&/[0-9+-]/.test(s[j+1]||'')&&/[0-9]/.test(s[j+(/[+-]/.test(s[j+1])?2:1)]||'')){j+=2;while(j<s.length&&/[0-9]/.test(s[j]))j++;}
        const t=s.slice(i,j);if((t.match(/\./g)||[]).length>1)throw new Error('num');out.push({t:'num',v:parseFloat(t)});i=j;}
      else if(/[a-z]/i.test(ch)){let j=i;while(j<s.length&&/[a-z]/i.test(s[j]))j++;out.push({t:'id',v:s.slice(i,j).toLowerCase()});i=j;}
      else if('+-*/^'.includes(ch)){out.push({t:'op',v:ch});i++;}
      else if(ch==='('||ch===')'){out.push({t:ch});i++;}
      else if(ch==='!'||ch==='%'){out.push({t:'post',v:ch});i++;}
      else throw new Error('char');
    }
    return out;
  }
  function evaluate(src,{deg=true,ans=0}={}){
    const tk=tokenize(src);let p=0;
    const peek=()=>tk[p],next=()=>tk[p++];
    const toRad=x=>deg?x*Math.PI/180:x,fromRad=x=>deg?x*180/Math.PI:x;
    const clean=x=>Math.abs(x)<1e-12?0:x;
    const fact=n=>{if(n<0||n!==Math.floor(n)||n>170)throw new Error('fact');let r=1;for(let k=2;k<=n;k++)r*=k;return r;};
    const F={sin:x=>clean(Math.sin(toRad(x))),cos:x=>clean(Math.cos(toRad(x))),tan:x=>{const c=Math.cos(toRad(x));if(Math.abs(c)<1e-12)throw new Error('tan');return clean(Math.sin(toRad(x))/c);},
      asin:x=>fromRad(Math.asin(x)),acos:x=>fromRad(Math.acos(x)),atan:x=>fromRad(Math.atan(x)),log:x=>Math.log10(x),ln:x=>Math.log(x),sqrt:x=>Math.sqrt(x),abs:Math.abs};
    const startsFactor=t=>t&&(t.t==='num'||t.t==='id'||t.t==='(');
    function expr(){let v=term();while(peek()&&peek().t==='op'&&(peek().v==='+'||peek().v==='-')){const o=next().v;const r=term();v=o==='+'?v+r:v-r;}return v;}
    function term(){let v=unary();for(;;){const t=peek();if(t&&t.t==='op'&&(t.v==='*'||t.v==='/')){next();const r=unary();if(t.v==='/'&&r===0)throw new Error('div0');v=t.v==='*'?v*r:v/r;}else if(startsFactor(t)){v*=unary();}else break;}return v;}
    function unary(){const t=peek();if(t&&t.t==='op'&&(t.v==='-'||t.v==='+')){next();const v=unary();return t.v==='-'?-v:v;}return power();}
    function power(){const b=postfix();const t=peek();if(t&&t.t==='op'&&t.v==='^'){next();return Math.pow(b,unary());}return b;}
    function postfix(){let v=primary();while(peek()&&peek().t==='post'){const o=next().v;v=o==='!'?fact(v):v/100;}return v;}
    function primary(){
      const t=next();if(!t)throw new Error('end');
      if(t.t==='num')return t.v;
      if(t.t==='('){const v=expr();if(peek()&&peek().t===')')next();return v;}
      if(t.t==='id'){
        if(t.v==='pi')return Math.PI;if(t.v==='e')return Math.E;if(t.v==='ans')return ans;
        if(F[t.v]){let arg;if(peek()&&peek().t==='('){next();arg=expr();if(peek()&&peek().t===')')next();}else arg=unary();const r=F[t.v](arg);if(!isFinite(r))throw new Error('domain');return r;}
      }
      throw new Error('syntax');
    }
    const v=expr();if(p<tk.length)throw new Error('syntax');
    if(!isFinite(v))throw new Error('range');
    return v;
  }
  function format(x){
    if(x===0)return '0';
    const a=Math.abs(x);
    if(a>=1e10||a<1e-6){return Number(x.toPrecision(10)).toExponential().replace('e+','×10^').replace('e-','×10^-');}
    return String(Number(x.toPrecision(10)));
  }
  return {evaluate,format};
})();

(function mountCalculator(){
  if(typeof document==='undefined'||!document.body||!document.createElement)return;
  const FULL=[
   ['deg','DEG','fn'],['sin','sin','fn'],['cos','cos','fn'],['tan','tan','fn'],['ac','AC','clr'],
   ['sq','x²','fn'],['pow','xʸ','fn'],['sqrt','√','fn'],['log','log','fn'],['del','DEL','clr'],
   ['(','(','fn'],[')',')','fn'],['π','π','fn'],['ln','ln','fn'],['ans','Ans','fn'],
   ['7','7','num'],['8','8','num'],['9','9','num'],['÷','÷','op'],['!','n!','fn'],
   ['4','4','num'],['5','5','num'],['6','6','num'],['×','×','op'],['%','%','fn'],
   ['1','1','num'],['2','2','num'],['3','3','num'],['−','−','op'],['e','e','fn'],
   ['0','0','num'],['.','.','num'],['exp','×10ˣ','fn'],['+','+','op'],['=','=','eq']
  ];
  // Basic keypad, modelled on the simple on-screen calculator JAMB builds into the UTME software.
  const BASIC=[
   ['ac','AC','clr'],['del','DEL','clr'],['sqrt','√','fn'],['÷','÷','op'],
   ['7','7','num'],['8','8','num'],['9','9','num'],['×','×','op'],
   ['4','4','num'],['5','5','num'],['6','6','num'],['−','−','op'],
   ['1','1','num'],['2','2','num'],['3','3','num'],['+','+','op'],
   ['0','0','num'],['.','.','num'],['%','%','fn'],['=','=','eq']
  ];
  let expr='',ansVal=0,deg=true,justEval=false,resultText='',ctx='full';
  const fab=document.createElement('button');fab.type='button';fab.className='calc-fab';fab.setAttribute('aria-label','Open calculator');fab.textContent='🖩';
  const sheet=document.createElement('div');sheet.className='calc-sheet';sheet.hidden=true;sheet.setAttribute('role','dialog');sheet.setAttribute('aria-label','Calculator');
  sheet.innerHTML='<div class="calc-head"><b>Calculator</b><span class="calc-mode" id="calcMode"></span><button type="button" class="calc-close" aria-label="Close calculator">✕</button></div><div class="calc-screen"><div class="calc-expr" id="calcExpr"></div><div class="calc-result" id="calcResult">0</div></div><div class="calc-grid"></div><p class="calc-note" id="calcNote"></p>';
  document.body.appendChild(fab);document.body.appendChild(sheet);
  const grid=sheet.querySelector('.calc-grid'),exprEl=sheet.querySelector('#calcExpr'),resEl=sheet.querySelector('#calcResult'),modeEl=sheet.querySelector('#calcMode'),noteEl=sheet.querySelector('#calcNote');
  const getCtx=()=>typeof calcContext==='function'?calcContext():'full';
  function build(){
    grid.innerHTML='';grid.classList.toggle('basic',ctx==='basic');
    (ctx==='basic'?BASIC:FULL).forEach(([k,label,kind])=>{const b=document.createElement('button');b.type='button';b.className='ck ck-'+kind;b.dataset.k=k;b.textContent=label;grid.appendChild(b);});
    noteEl.textContent=ctx==='basic'?'CBT mode: basic calculator only (+ − × ÷ √ %), like the on-screen calculator in the real UTME. Not available in English.':'Study mode: scientific calculator. During a CBT test it switches to the basic version.';
  }
  function preview(){
    if(!expr){resEl.textContent=resultText||'0';return;}
    if(justEval){resEl.textContent=resultText;return;}
    try{resEl.textContent=CalcEngine.format(CalcEngine.evaluate(expr,{deg,ans:ansVal}));resEl.classList.remove('err');}catch{resEl.textContent='';}
  }
  function draw(){exprEl.textContent=expr||'';modeEl.textContent=ctx==='basic'?'CBT · BASIC':(deg?'DEG':'RAD');const d=grid.querySelector('[data-k="deg"]');if(d)d.textContent=deg?'DEG':'RAD';preview();}
  function clearAll(){expr='';resultText='';justEval=false;resEl.classList.remove('err');}
  function put(s,isOp){if(justEval){expr=isOp?'Ans':'';justEval=false;resultText='';}expr+=s;draw();}
  function equals(){
    if(!expr)return;
    try{const v=CalcEngine.evaluate(expr,{deg,ans:ansVal});ansVal=v;resultText=CalcEngine.format(v);resEl.classList.remove('err');exprEl.textContent=expr+' =';justEval=true;resEl.textContent=resultText;}
    catch{resEl.textContent='Error';resEl.classList.add('err');justEval=false;}
  }
  function press(k){
    switch(k){
      case 'ac':clearAll();draw();break;
      case 'del':if(justEval){expr='';justEval=false;}else{expr=expr.replace(/(sin\(|cos\(|tan\(|log\(|ln\(|√\(|Ans|π|.)$/,'');}draw();break;
      case 'deg':deg=!deg;draw();break;
      case '=':equals();break;
      case 'sin':case 'cos':case 'tan':case 'log':case 'ln':put(k+'(');break;
      case 'sqrt':put('√(');break;
      case 'sq':put('^2',true);break;
      case 'pow':put('^',true);break;
      case 'exp':put('×10^',true);break;
      case 'ans':put('Ans');break;
      case '!':case '%':put(k,true);break;
      case '+':case '−':case '×':case '÷':put(k,true);break;
      default:put(k);
    }
  }
  grid.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)press(b.dataset.k);});
  function toast(msg){const n=document.createElement('div');n.className='calc-toast';n.textContent=msg;document.body.appendChild(n);setTimeout(()=>n.remove(),3500);}
  function sync(){
    const now=getCtx();
    if(now!==ctx){ctx=now;if(ctx!=='off'){clearAll();build();}if(!sheet.hidden)draw();}
    fab.classList.toggle('off',ctx==='off');
    if(ctx==='off'&&!sheet.hidden){sheet.hidden=true;fab.hidden=false;}
  }
  function open(){sync();if(ctx==='off'){toast('The calculator is not available in the English section of the CBT, as in the real UTME.');return;}if(!grid.children.length)build();sheet.hidden=false;fab.hidden=true;draw();}
  function close(){sheet.hidden=true;fab.hidden=false;}
  fab.addEventListener('click',open);sheet.querySelector('.calc-close').addEventListener('click',close);
  document.addEventListener('keydown',e=>{
    if(sheet.hidden)return;
    const k=e.key,basic=ctx==='basic';
    if(k==='Escape'){close();return;}
    const hit=f=>{f();e.preventDefault();};
    if(/^[0-9.]$/.test(k))hit(()=>press(k));
    else if(!basic&&/^[()]$/.test(k))hit(()=>press(k));
    else if(k==='+')hit(()=>press('+'));else if(k==='-')hit(()=>press('−'));
    else if(k==='*')hit(()=>press('×'));else if(k==='/')hit(()=>press('÷'));
    else if(k==='%')hit(()=>press('%'));
    else if(!basic&&(k==='^'))hit(()=>press('pow'));else if(!basic&&k==='!')hit(()=>press('!'));
    else if(k==='Enter'||k==='=')hit(()=>press('='));else if(k==='Backspace')hit(()=>press('del'));
  });
  build();sync();setInterval(sync,700);
})();
if(typeof module!=='undefined')module.exports={CalcEngine};
