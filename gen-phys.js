'use strict';
/* Physics generators and concept questions (v2.4.0). Uses helpers from gen-math.js. g = 10 m/s² unless stated. */
const SUPD={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sciF=x=>{if(x===0)return '0';const e=Math.floor(Math.log10(Math.abs(x))+1e-12);let m=Math.round(x/10**e*1000)/1000;let ee=e;if(Math.abs(m)>=10){m/=10;ee++;}if(ee===0)return String(m);return `${m} × 10${String(ee).replace(/./g,c=>SUPD[c])}`;};
const sp=u=>u?(u==='°'||u==='%'?u:' '+u):'';
const P=(q,c,u,cands,e)=>{const f=x=>clean(x)+sp(u);return [q,f(c),W(c,cands,f),e];};
const PS=(q,c,u,cands,e)=>{const f=x=>sciF(x)+sp(u);return [q,f(c),W(c,cands,f),e];};
const TRI=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[7,24,25],[20,21,29]];
const DIMS=[['velocity','LT⁻¹'],['acceleration','LT⁻²'],['force','MLT⁻²'],['work (or energy)','ML²T⁻²'],['power','ML²T⁻³'],['pressure','ML⁻¹T⁻²'],['density','ML⁻³'],['momentum','MLT⁻¹'],['frequency','T⁻¹'],['impulse','MLT⁻¹'],['area','L²'],['volume','L³']];

const GEN_PHYS={
'Measurements and units':[
 r=>{const t=r.pick([['cm','m',100,0],['km','m',1000,1],['mm','cm',10,0],['g','kg',1000,0],['ms','s',1000,0],['mg','g',1000,0]]);const x=r.pick([250,400,1200,3500,45,60,750,5000]);const v=t[3]?x*t[2]:x/t[2];return P(`Convert ${x} ${t[0]} to ${t[1]}.`,v,t[1],[v*10,v/10,v*100,v*1000/ (t[3]?1:1)],`${t[3]?'Multiply':'Divide'} by ${t[2]}: ${clean(v)} ${t[1]}.`);},
 r=>{const k=r.int(1,12)*36;const v=k/3.6;return P(`Convert ${k} km/h to m/s.`,v,'m/s',[k*3.6,k/36,k/1000,v*2],`Divide by 3.6 (1000 m ÷ 3600 s): ${clean(v)} m/s.`);},
 r=>{const m=r.pick([4.5,2.5,6.2,7.1,1.2,8.4,3.3]),e=r.pick([-5,-4,-3,-2,3,4,5,6]);const x=m*10**e;const f=(mm,ee)=>`${mm} × 10${String(ee).replace(/./g,c=>SUPD[c])}`;const ans=f(m,e);return [`Express ${e<0?Number(x.toFixed(8)).toString():String(Math.round(x))} in standard form.`,ans,[f(m,-e),f(m,e+1),f(m*10,e-1>0?e-1:e-1)].filter((s,i,a)=>s!==ans&&a.indexOf(s)===i),`Write one non-zero digit before the point and count the places moved: ${ans}.`];},
 r=>{const d=r.pick(DIMS);const others=DIMS.filter(x=>x[1]!==d[1]).map(x=>x[1]);return [`The dimensions of ${d[0]} are ___.`,d[1],others.sort(()=>r.f()-.5).slice(0,3),`${d[0]} = ${d[1]} in terms of mass M, length L and time T.`];},
 r=>{const L=r.pick([20,40,50,80,100,200]),e=r.pick([0.5,1,2]);const v=e/L*100;return P(`A length of ${L} cm is measured with an uncertainty of ±${e} cm. Find the percentage error.`,v,'%',[e,L/e,v*2],`% error = ${e}/${L} × 100 = ${clean(v)}%.`);},
 r=>{const q=r.pick([['force','kg m s⁻²'],['pressure','kg m⁻¹ s⁻²'],['energy (work)','kg m² s⁻²'],['power','kg m² s⁻³'],['frequency','s⁻¹'],['momentum','kg m s⁻¹']]);const all=['kg m s⁻²','kg m⁻¹ s⁻²','kg m² s⁻²','kg m² s⁻³','s⁻¹','kg m s⁻¹'].filter(x=>x!==q[1]);return [`The SI unit of ${q[0]} expressed in base units is ___.`,q[1],all.sort(()=>r.f()-.5).slice(0,3),`Use the defining equation of ${q[0]} to express its unit with kg, m and s.`];}
],
'Scalars and vectors':[
 r=>{const [a,b,c]=r.pick(TRI),k=r.pick([1,2]);return P(`Two forces of ${a*k} N and ${b*k} N act at right angles to each other. Find the magnitude of their resultant.`,c*k,'N',[(a+b)*k,Math.abs(b-a)*k,c*k+k],`R = √(${a*k}² + ${b*k}²) = ${c*k} N.`);},
 r=>{const a=r.int(3,25),b=r.int(3,25);return P(`Two forces of ${a} N and ${b} N act in opposite directions along the same line. The resultant is ___.`,Math.abs(a-b),'N',[a+b,a*b,Math.abs(a-b)+2],`Subtract: |${a} − ${b}| = ${Math.abs(a-b)} N.`);},
 r=>{const F=r.pick([10,20,30,40,50,60,80,100]);return P(`A force of ${F} N acts at 60° to the horizontal. Find its horizontal component.`,F/2,'N',[F*Math.sqrt(3)/2,F,F*2],`F cos 60° = ${F} × ½ = ${F/2} N.`);},
 r=>{const F=r.pick([10,20,30,40,50,60,80,100]);const v=`${F/2}√3 N`;return [`A force of ${F} N acts at 30° to the horizontal. Find its horizontal component.`,v,[`${F/2} N`,`${F} N`,`${F}√3 N`],`F cos 30° = ${F} × √3/2 = ${v}.`];},
 r=>{const a=r.int(30,90),b=r.int(10,a-5);return P(`Two cars travel in the same direction at ${a} m/s and ${b} m/s. The relative velocity of the faster car with respect to the slower one is ___.`,a-b,'m/s',[a+b,a,b],`Subtract: ${a} − ${b} = ${a-b} m/s.`);},
 r=>{const a=r.int(20,60),b=r.int(10,50);return P(`Two trains approach each other on parallel tracks at ${a} m/s and ${b} m/s. Their relative speed is ___.`,a+b,'m/s',[Math.abs(a-b),a*b,a],`Opposite directions: add the speeds: ${a+b} m/s.`);},
 r=>{const [a,b,c]=r.pick(TRI);return P(`A boat moves at ${a} m/s across a river whose current flows at ${b} m/s. Find the resultant speed of the boat relative to the bank.`,c,'m/s',[a+b,Math.abs(b-a),c+1],`The velocities are perpendicular: √(${a}² + ${b}²) = ${c} m/s.`);},
 r=>{const q=r.pick([['velocity','vector'],['speed','scalar'],['force','vector'],['mass','scalar'],['displacement','vector'],['work','scalar'],['acceleration','vector'],['energy','scalar'],['momentum','vector'],['temperature','scalar']]);return [`${q[0][0].toUpperCase()+q[0].slice(1)} is a ___ quantity.`,q[1],[q[1]==='vector'?'scalar':'vector','dimensionless','constant'],`${q[0]} ${q[1]==='vector'?'has both magnitude and direction':'has magnitude only'}.`];}
],
'Motion':[
 r=>{const u=r.int(0,20),a=r.int(1,6),t=r.int(2,10);return P(`A body with initial velocity ${u} m/s accelerates at ${a} m/s² for ${t} s. Find its final velocity.`,u+a*t,'m/s',[u+a,a*t,u*t+a*t,u-a*t],`v = u + at = ${u} + ${a}×${t} = ${u+a*t} m/s.`);},
 r=>{const u=r.int(0,12),a=2*r.int(1,4),t=r.int(2,8);const s=u*t+a*t*t/2;return P(`A car starts with a velocity of ${u} m/s and accelerates uniformly at ${a} m/s² for ${t} s. Find the distance covered.`,s,'m',[u*t+a*t*t,(u+a*t)*t,u*t,s+u],`s = ut + ½at² = ${u*t} + ½×${a}×${t*t} = ${s} m.`);},
 r=>{const v=r.int(2,12),a=r.int(1,5),u0=r.int(0,6);const s=(v*v-u0*u0)/(2*a);if(!Number.isInteger(s)||s<=0)return null;return P(`A body accelerates uniformly at ${a} m/s² from ${u0} m/s to ${v} m/s. Find the distance travelled.`,s,'m',[(v-u0)/a,s*2,v*v/a,s+a],`v² = u² + 2as gives s = (${v*v} − ${u0*u0})/${2*a} = ${s} m.`);},
 r=>{const t=r.int(1,6);return P(`A stone is dropped from rest from the top of a building and takes ${t} s to hit the ground. Find the height of the building. (g = 10 m/s²)`,5*t*t,'m',[10*t,10*t*t,5*t,t*t],`h = ½gt² = 5 × ${t*t} = ${5*t*t} m.`);},
 r=>{const u=r.pick([10,20,30,40]);return P(`A ball is thrown vertically upwards at ${u} m/s. Find the maximum height. (g = 10 m/s²)`,u*u/20,'m',[u*u/10,u/10,u*u/5,u],`H = u²/2g = ${u*u}/20 = ${u*u/20} m.`);},
 r=>{const u=r.pick([20,40,60,80]);return P(`A projectile is launched at ${u} m/s at 30° to the horizontal. Find the time of flight. (g = 10 m/s²)`,u/10,'s',[u/5,u/20,u*0.866/10,u/10*2],`T = 2u sin 30°/g = 2 × ${u} × 0.5/10 = ${u/10} s.`);},
 r=>{const u=r.pick([10,20,30,40,50]);return P(`Find the range of a projectile launched at 45° with speed ${u} m/s on level ground. (g = 10 m/s²)`,u*u/10,'m',[u*u/20,u*u/5,u*u/10*2,u],`R = u² sin 2θ/g = ${u*u} × 1/10 = ${u*u/10} m.`);},
 r=>{const m=r.int(2,20),v=r.int(2,15);return P(`Find the momentum of a ${m} kg body moving at ${v} m/s.`,m*v,'kg m/s',[m+v,m*v*v,m*v/2],`p = mv = ${m} × ${v} = ${m*v} kg m/s.`);},
 r=>{const m1=r.int(2,6),m2=r.int(1,5),u=r.int(3,12)*(m1+m2);const v=m1*u/(m1+m2);if(!Number.isInteger(v))return null;return P(`A ${m1} kg trolley moving at ${u} m/s collides with a stationary ${m2} kg trolley and they stick together. Find their common velocity.`,v,'m/s',[u,u/2,v*2,m1*u],`m₁u = (m₁ + m₂)v gives v = ${m1*u}/${m1+m2} = ${v} m/s.`);},
 r=>{const F=r.int(5,40),t=r.int(2,10);return P(`A force of ${F} N acts on a body for ${t} s. Find the impulse.`,F*t,'N s',[F+t,F/t,F*t*t],`Impulse = Ft = ${F} × ${t} = ${F*t} N s.`);},
 r=>{const m=r.int(1,6),v=r.int(2,10),rr=r.pick([1,2,4,5]);const F=m*v*v/rr;if(!Number.isInteger(F))return null;return P(`A ${m} kg body moves in a circle of radius ${rr} m at ${v} m/s. Find the centripetal force.`,F,'N',[m*v*rr,m*v/rr,F*2],`F = mv²/r = ${m} × ${v*v}/${rr} = ${F} N.`);},
 r=>{const d=r.int(2,10)*10,t=r.int(2,10);if((d/t)%1)return null;return P(`A body covers ${d} m in ${t} s. Its average speed is ___.`,d/t,'m/s',[d*t,t/d,d/t+t],`Speed = distance/time = ${d}/${t} = ${d/t} m/s.`);},
 r=>{const f=r.pick([2,4,5,10,20,25,50]);return P(`A body in simple harmonic motion makes ${f} oscillations per second. Find its period.`,1/f,'s',[f,2*f,1/f*2],`T = 1/f = 1/${f} = ${clean(1/f)} s.`);}
],
'Gravitational field':[
 r=>{const m=r.int(2,90);return P(`Find the weight of a ${m} kg body on Earth. (g = 10 m/s²)`,m*10,'N',[m,m/10,m*100],`W = mg = ${m} × 10 = ${m*10} N.`);},
 r=>{const m=r.pick([5,10,15,20,25,50]);return P(`A body of mass ${m} kg is taken to the Moon where g = 1.6 m/s². Its weight there is ___.`,m*1.6,'N',[m*10,m,m/1.6],`W = mg = ${m} × 1.6 = ${clean(m*1.6)} N. (Its mass stays ${m} kg.)`);},
 r=>{const M=r.pick([1,2,4,9,16]),R=r.pick([1,2,3,4]);const num=M,den=R*R,g=frac(num,den);return [`A planet has ${M} times the mass and ${R} times the radius of the Earth. The acceleration due to gravity on it, in terms of g on Earth, is ___.`,g==='1'?'g':g+'g',[frac(M*R*R,1)+'g',frac(M*R,1)+'g',frac(R*R,M)+'g'].map(s=>s==='1g'?'g':s).filter(s=>s!==(g==='1'?'g':g+'g')),`g ∝ M/R², so g′ = (${M}/${R*R}) g = ${g==='1'?'g':g+'g'}.`];},
 r=>{const f=r.pick([2,3,4,5]);return [`The distance between two masses is multiplied by ${f}. The gravitational force between them becomes ___ of its original value.`,`1/${f*f}`,[`1/${f}`,`${f*f} times`,`${f} times`],`F ∝ 1/r², so the force becomes 1/${f*f} of its original value.`];},
 r=>{const f=r.pick([2,3,4]);return [`The mass of one of two attracting bodies is multiplied by ${f}. The gravitational force between them becomes ___.`,`${f} times`,[`${f*f} times`,`1/${f}`,`unchanged`],`F ∝ m₁m₂, so doubling one mass multiplies F by that factor.`];},
 r=>{const m=r.int(2,40),g=r.pick([1.6,3.7,9.8,10,24.8]);return P(`A body has a weight of ${clean(m*g)} N where g = ${g} m/s². Find its mass.`,m,'kg',[m*g,m*g*g,m+g],`m = W/g = ${clean(m*g)}/${g} = ${m} kg.`);}
],
'Equilibrium of forces':[
 r=>{const F1=r.int(2,10)*5,d1=r.int(1,6)*10,d2=r.pick([10,20,25,50]);const F2=F1*d1/d2;if(!Number.isInteger(F2))return null;return P(`A uniform metre rule is pivoted at the 50 cm mark. A ${F1} N weight is at a distance of ${d1} cm from the pivot on one side. What weight placed ${d2} cm on the other side balances it?`,F2,'N',[F1,F1*d2/d1,F1+d1-d2,F2*2],`Moments balance: ${F1} × ${d1} = F × ${d2}, so F = ${F2} N.`);},
 r=>{const F=r.int(2,20),d=r.int(1,10)/2;return P(`Find the moment of a ${F} N force about a point ${d} m from its line of action.`,F*d,'N m',[F+d,F/d,F*d*2],`Moment = force × perpendicular distance = ${F} × ${d} = ${clean(F*d)} N m.`);},
 r=>{const F=r.pick([5,10,15,20,25,30]),d=r.pick([0.2,0.4,0.5,0.8,1]);return P(`A couple consists of two forces of ${F} N, ${d} m apart. Find the moment of the couple.`,F*d,'N m',[F*2*d,F+d,F/d],`Moment of a couple = F × d = ${F} × ${d} = ${clean(F*d)} N m.`);},
 r=>{const W1=r.pick([20,30,40,60]),d1=r.pick([20,30,40]),F=r.pick([10,15,20,30]);const d2=W1*d1/F;if(!Number.isInteger(d2))return null;return P(`A ${W1} N load is placed ${d1} cm from the pivot of a light lever. At what distance on the other side must a ${F} N effort act to balance it?`,d2,'cm',[d1*F/W1,W1+F,d2/2],`${W1} × ${d1} = ${F} × d, so d = ${d2} cm.`);},
 r=>{const t=r.pick([['a cone resting on its base','stable'],['a cone balanced on its apex','unstable'],['a sphere on a horizontal table','neutral'],['a ball in a bowl','stable'],['a pencil standing on its point','unstable']]);return [`The equilibrium of ${t[0]} is ___.`,t[1],['stable','unstable','neutral'].filter(x=>x!==t[1]).concat(['dynamic']),`A displacement ${t[1]==='stable'?'raises the centre of gravity, so the body returns':t[1]==='unstable'?'lowers the centre of gravity, so the body falls over':'does not change the height of the centre of gravity'}.`];},
 r=>{const a=r.pick([30,45,60]);return [`Three coplanar forces keep a particle in equilibrium. Their resultant is ___.`,'zero',['equal to the largest force','equal to the sum of the forces','infinite'],'For equilibrium of a particle the vector sum of the forces is zero.'];}
],
'Work, energy and power':[
 r=>{const F=r.int(5,60),d=r.int(2,20);return P(`Find the work done by a force of ${F} N moving a body ${d} m in the direction of the force.`,F*d,'J',[F+d,F/d,F*d*2],`W = Fd = ${F} × ${d} = ${F*d} J.`);},
 r=>{const m=r.int(2,20),v=r.int(2,12);return P(`Find the kinetic energy of a ${m} kg body moving at ${v} m/s.`,m*v*v/2,'J',[m*v*v,m*v,m*v/2],`K.E. = ½mv² = ½ × ${m} × ${v*v} = ${m*v*v/2} J.`);},
 r=>{const m=r.int(2,30),h=r.int(2,20);return P(`Find the potential energy gained by a ${m} kg body raised through ${h} m. (g = 10 m/s²)`,m*10*h,'J',[m*h,m*10,m*h/2],`P.E. = mgh = ${m} × 10 × ${h} = ${m*10*h} J.`);},
 r=>{const W=r.int(2,30)*100,t=r.pick([2,4,5,10,20,25]);if((W/t)%1)return null;return P(`A machine does ${W} J of work in ${t} s. Find its power.`,W/t,'W',[W*t,t/W,W/t*2],`P = W/t = ${W}/${t} = ${W/t} W.`);},
 r=>{const m=r.int(100,500),h=r.pick([5,10,15,20]),t=r.pick([10,20,25,50]);const P_=m*10*h/t;if(P_%1)return null;return P(`A crane lifts ${m} kg through ${h} m in ${t} s. Find the power developed. (g = 10 m/s²)`,P_,'W',[m*h/t,m*10*h,P_*2],`P = mgh/t = ${m*10*h}/${t} = ${P_} W.`);},
 r=>{const u=r.pick([60,70,75,80,90]),inp=r.pick([100,200,400,500]);return P(`A machine receives ${inp} J of energy and delivers ${inp*u/100} J of useful work. Find its efficiency.`,u,'%',[100-u,u/10,u+10],`Efficiency = useful output ÷ input × 100 = ${u}%.`);},
 r=>{const h=r.pick([5,20,45,80,125]);return P(`A body falls freely from rest through ${h} m. Find its speed just before it hits the ground. (g = 10 m/s²)`,Math.sqrt(20*h),'m/s',[h*2,20*h,Math.sqrt(10*h)],`v = √(2gh) = √${20*h} = ${Math.sqrt(20*h)} m/s.`);},
 r=>{const E=r.int(1,9)*500,P_=r.pick([100,250,500,1000]),t=E/P_;if(t%1)return null;return P(`How long does a ${P_} W motor take to do ${E} J of work?`,t,'s',[E*P_,P_/E,t+P_/100],`t = W/P = ${E}/${P_} = ${t} s.`);}
],
'Friction':[
 r=>{const m=r.int(2,20),mu=r.pick([0.2,0.25,0.4,0.5]);return P(`A ${m} kg block rests on a rough horizontal surface with coefficient of limiting friction ${mu}. Find the limiting friction. (g = 10 m/s²)`,m*10*mu,'N',[m*mu,m*10,m*10/mu],`F = μR = ${mu} × ${m*10} = ${clean(m*10*mu)} N.`);},
 r=>{const m=r.int(2,20),mu=r.pick([0.2,0.25,0.4,0.5]);const F=m*10*mu;return [`A force of ${clean(F)} N acts horizontally and just moves a ${m} kg block on a horizontal surface. Find the coefficient of limiting friction. (g = 10 m/s²)`,clean(mu),W(mu,[F/m,mu*2,mu/2,F],clean),`μ = F/R = ${clean(F)}/${m*10} = ${clean(mu)}.`];},
 r=>{const t=r.pick([['lubrication',true],['polishing the surfaces',true],['using ball bearings',true],['increasing the normal reaction',false],['roughening the surfaces',false]]);return [`Which of the following ${t[1]?'reduces':'increases'} friction?`,t[0],t[1]?['increasing the load','roughening the surfaces','using sandpaper']:['lubrication','using rollers','polishing the surfaces'],t[1]?'Friction is reduced by separating or smoothing the surfaces.':'Friction increases with the normal reaction and with rough surfaces.'];},
 r=>{const R=r.int(20,200),mu=r.pick([0.1,0.2,0.3,0.5]);return P(`The normal reaction on a body is ${R} N and μ = ${mu}. The limiting friction is ___.`,R*mu,'N',[R/mu,R+mu,R*mu*2],`F = μR = ${mu} × ${R} = ${clean(R*mu)} N.`);},
 r=>{const mu=r.pick([0.25,0.5,1,2]);return [`A body on a rough inclined plane is just about to slide when the plane makes an angle θ with the horizontal. If μ = ${mu}, then tan θ = ___.`,String(mu),[String(1/mu),String(mu*2),String(mu+1)].filter(x=>x!==String(mu)),'At the limit of sliding, tan θ = μ.'];}
],
'Simple machines':[
 r=>{const L=r.int(2,20)*10,E=r.pick([10,20,25,40,50]);if((L/E)%1)return null;return P(`A machine overcomes a load of ${L} N with an effort of ${E} N. Find its mechanical advantage.`,L/E,'',[E/L,L*E,L-E],`M.A. = load/effort = ${L}/${E} = ${clean(L/E)}.`);},
 r=>{const n=r.int(2,6);return P(`A pulley system has ${n} sections of rope supporting the load. Its velocity ratio is ___.`,n,'',[n+1,n-1,n*2],`The velocity ratio equals the number of supporting rope sections, ${n}.`);},
 r=>{const l=r.int(2,10),h=r.int(1,l-1);return P(`An inclined plane is ${l} m long and rises ${h} m. Its velocity ratio is ___.`,l/h,'',[h/l,l*h,l-h],`V.R. = length of slope ÷ height = ${l}/${h} = ${clean(l/h)}.`);},
 r=>{const vr=r.pick([4,5,8,10]),eff=r.pick([50,60,75,80]),L=r.pick([100,200,300,400]);const E=L/(vr*eff/100);if(E%1)return null;return P(`A machine of velocity ratio ${vr} has an efficiency of ${eff}%. What effort is needed to lift a load of ${L} N?`,E,'N',[L/vr,L*vr,E*2],`M.A. = ${vr} × ${eff}/100 = ${clean(vr*eff/100)}; effort = load ÷ M.A. = ${clean(E)} N.`);},
 r=>{const L=r.int(2,9)*100,E=r.int(2,9)*20,vr=r.pick([3,4,5,6,8]);const eff=L/E/vr*100;if(eff>=100||eff%1)return null;return P(`A load of ${L} N is raised by an effort of ${E} N in a machine of velocity ratio ${vr}. Find the efficiency.`,eff,'%',[L/E,eff/10,100-eff],`Efficiency = M.A./V.R. × 100 = (${clean(L/E)}/${vr}) × 100 = ${clean(eff)}%.`);},
 r=>{const a=r.pick([20,30,40,50]),b=r.pick([10,20,25]);if(a%b)return null;return P(`A lever has the effort ${a} cm and the load ${b} cm from the fulcrum. Its velocity ratio is ___.`,a/b,'',[b/a,a*b,a-b],`V.R. = effort arm ÷ load arm = ${a}/${b} = ${a/b}.`);}
],
'Elasticity':[
 r=>{const F=r.int(2,20),e=r.pick([2,4,5,10]);const k=F/e*100;return P(`A spring extends by ${e} cm under a load of ${F} N. Find the spring constant.`,k,'N/m',[F/e,F*e,k/100],`k = F/e = ${F}/${e/100} = ${clean(k)} N/m.`);},
 r=>{const k=r.pick([100,200,250,400,500,800]),e=r.pick([2,4,5,10]);return P(`A spring of constant ${k} N/m is extended by ${e} cm. Find the elastic potential energy stored.`,0.5*k*(e/100)**2,'J',[k*e/100,0.5*k*e,k*(e/100)**2],`E = ½ke² = ½ × ${k} × ${e/100}² = ${clean(0.5*k*(e/100)**2)} J.`);},
 r=>{const k=r.pick([100,200,500,1000]),e=r.pick([2,5,10,20]);return P(`A spring of constant ${k} N/m is extended by ${e} cm. Find the force applied.`,k*e/100,'N',[k*e,k/e,k*e/10],`F = ke = ${k} × ${e/100} = ${clean(k*e/100)} N.`);},
 r=>{const F=r.pick([100,200,400]),L=r.pick([1,2,3,4]),A=r.pick([1,2,4]),e=r.pick([1,2,5]);const Y=F*L/(A*1e-6*e*1e-3);return [`A wire of length ${L} m and cross-sectional area ${A} × 10⁻⁶ m² extends by ${e} × 10⁻³ m under a force of ${F} N. Find Young’s modulus.`,sciF(Y)+' Pa',[sciF(Y*10),sciF(Y/10),sciF(Y*1000)].map(s=>s+' Pa'),`Y = FL/(Ae) = ${F} × ${L} ÷ (${A}×10⁻⁶ × ${e}×10⁻³) = ${sciF(Y)} Pa.`];},
 r=>{return [`Hooke’s law states that the extension of an elastic material is proportional to the applied force provided ___.`,'the limit of proportionality is not exceeded',['the temperature is falling','the material is a liquid','the load is removed'],'A linear response applies up to the proportional limit.'];},
 r=>{const F=r.pick([100,200,500]),A=r.pick([1,2,4,5]);return [`A force of ${F} N acts on a wire of cross-sectional area ${A} × 10⁻⁶ m². Find the stress.`,sciF(F/(A*1e-6))+' Pa',[sciF(F*A*1e-6)+' Pa',sciF(F/(A*1e-3))+' Pa',sciF(F/A)+' Pa'],`Stress = force/area = ${F}/(${A}×10⁻⁶) = ${sciF(F/(A*1e-6))} Pa.`];}
],
'Pressure':[
 r=>{const F=r.pick([100,200,500,800,1200]),A=r.pick([0.1,0.2,0.25,0.5,2]);return P(`A force of ${F} N acts on an area of ${A} m². Find the pressure.`,F/A,'Pa',[F*A,A/F,F/A/10],`P = F/A = ${F}/${A} = ${clean(F/A)} Pa.`);},
 r=>{const h=r.pick([2,5,10,20,50]),d=r.pick([1000,800,1360,13600]);return P(`Find the pressure due to a column of liquid of density ${d} kg/m³ and depth ${h} m. (g = 10 m/s²)`,d*10*h,'Pa',[d*h,d*10,d*h/10],`P = ρgh = ${d} × 10 × ${h} = ${d*10*h} Pa.`);},
 r=>{const A1=r.pick([2,4,5,10]),A2=A1*r.pick([10,20,50,100]),F1=r.pick([10,20,50,100]);return P(`In a hydraulic press, a force of ${F1} N acts on a piston of area ${A1} cm². The output piston has an area of ${A2} cm². Find the output force.`,F1*A2/A1,'N',[F1*A1/A2,F1+A2-A1,F1*A2],`Pressure is transmitted equally: F₂ = F₁A₂/A₁ = ${F1} × ${A2}/${A1} = ${F1*A2/A1} N.`);},
 r=>{const h=r.pick([2,5,10]),d=1000;return P(`The atmospheric pressure is 1.0 × 10⁵ Pa. Find the total pressure at a depth of ${h} m in water. (ρ = 1000 kg/m³, g = 10 m/s²)`,1e5+d*10*h,'Pa',[d*10*h,1e5-d*10*h,1e5*h],`P = P₀ + ρgh = 100,000 + ${d*10*h} = ${1e5+d*10*h} Pa.`);},
 r=>{const h=r.pick([76,70,75,72,60]);return [`A mercury barometer column is ${h} cm high. Express this pressure as a height of mercury in mm.`,`${h*10} mm`,[`${h} mm`,`${h/10} mm`,`${h*100} mm`],`1 cm = 10 mm, so ${h} cm = ${h*10} mm of mercury.`];},
 r=>{return [`The atmospheric pressure ___ as altitude increases.`,'decreases',['increases','remains constant','doubles'],'There is less air above, so the pressure falls with height.'];},
 r=>{const A=r.pick([0.01,0.02,0.05,0.1]),P_=r.pick([1000,2000,5000,10000]);return P(`The pressure on a surface of area ${A} m² is ${P_} Pa. Find the force.`,P_*A,'N',[P_/A,A/P_,P_*A*10],`F = PA = ${P_} × ${A} = ${clean(P_*A)} N.`);}
],
'Liquids at rest':[
 r=>{const d=r.pick([800,900,1200,2700,7800,8900,13600]);return P(`A substance has a density of ${d} kg/m³. Find its relative density. (water = 1000 kg/m³)`,d/1000,'',[d,d/100,d*10],`Relative density = ${d}/1000 = ${d/1000}.`);},
 r=>{const a=r.int(5,20),b=r.int(1,a-2);return P(`A body weighs ${a} N in air and ${b} N when completely immersed in water. Find the upthrust.`,a-b,'N',[a+b,a*b,b],`Upthrust = apparent loss of weight = ${a} − ${b} = ${a-b} N.`);},
 r=>{const V=r.pick([100,200,500,1000]);return P(`Find the upthrust on a body of volume ${V} cm³ completely immersed in water. (ρ = 1000 kg/m³, g = 10 m/s²)`,V*1e-6*1000*10,'N',[V/10,V*10,V*1e-6*1000],`Upthrust = ρVg = 1000 × ${V}×10⁻⁶ × 10 = ${clean(V/100)} N.`);},
 r=>{const d=r.pick([200,400,500,600,800]);return [`A block of density ${d} kg/m³ floats in water of density 1000 kg/m³. What fraction of its volume is submerged?`,frac(d,1000),[frac(1000-d,1000),frac(1000,d),frac(d,2000)].filter(s=>s!==frac(d,1000)),`Fraction submerged = ρ(body)/ρ(liquid) = ${d}/1000 = ${frac(d,1000)}.`];},
 r=>{const m=r.pick([200,300,500,800]),V=r.pick([100,200,250,400]);return P(`A body of mass ${m} g and volume ${V} cm³ has a density of ___ g/cm³.`,m/V,'g/cm³',[V/m,m*V,m/V*10],`Density = mass/volume = ${m}/${V} = ${clean(m/V)} g/cm³.`);},
 r=>{return [`According to Archimedes’ principle, the upthrust on a body in a fluid equals ___.`,'the weight of the fluid displaced',['the weight of the body','the volume of the body','the density of the fluid'],'This is Archimedes’ principle.'];},
 r=>{return [`A ship floats because ___.`,'the weight of water displaced equals the weight of the ship',['its density is greater than that of water','it displaces no water','its mass is small'],'The law of flotation: a floating body displaces its own weight of fluid.'];}
],
'Temperature and its measurement':[
 r=>{const c=r.int(-20,100);return P(`Convert ${c} °C to kelvin.`,c+273,'K',[c,c-273,c*273/100],`T = θ + 273 = ${c+273} K.`);},
 r=>{const k=r.int(250,400);return P(`Convert ${k} K to degrees Celsius.`,k-273,'°C',[k+273,k,k/273],`θ = T − 273 = ${k-273} °C.`);},
 r=>{const c=r.int(-4,20)*5;return P(`Convert ${c} °C to degrees Fahrenheit.`,c*9/5+32,'°F',[c*5/9+32,c*9/5,c+32],`F = 9C/5 + 32 = ${c*9/5+32} °F.`);},
 r=>{const l0=r.pick([10,20,25]),l100=r.pick([110,120,125,150,200]),x=r.int(1,9)*10;const lx=l0+(l100-l0)*x/100;if(lx%1)return null;return P(`A thermometer column is ${l0} mm at the ice point and ${l100} mm at the steam point. Find the temperature when the column is ${lx} mm.`,x,'°C',[lx,100-x,x+10],`θ = (${lx} − ${l0})/(${l100} − ${l0}) × 100 = ${x} °C.`);},
 r=>{const d=r.int(5,60);return P(`A temperature rises by ${d} K. The same rise in degrees Celsius is ___.`,d,'°C',[d+273,d-273,d*9/5],`A change of 1 K equals a change of 1 °C.`);},
 r=>{return [`Which thermometer is best suited to measuring the temperature of a furnace?`,'optical pyrometer',['clinical thermometer','mercury-in-glass thermometer','alcohol thermometer'],'It measures radiation, so it does not have to touch the very hot body.'];},
 r=>{return [`The thermometric property of a mercury-in-glass thermometer is ___.`,'the length of the mercury column',['the colour of mercury','the mass of the mercury','the width of the glass'],'The expansion of mercury makes the column length change with temperature.'];}
],
'Thermal expansion':[
 r=>{const k=r.pick([1,1.2,2,2.4,3]),L=r.pick([1,2,5,10]),dt=r.pick([20,50,100]);const d=k*L*dt/100;return P(`A metal rod of length ${L} m has linear expansivity ${k} × 10⁻⁵ K⁻¹. Find its increase in length when heated through ${dt} °C.`,d,'mm',[d*10,d/10,d*2],`ΔL = αLΔθ = ${k}×10⁻⁵ × ${L} × ${dt} = ${Number((d/1000).toPrecision(10))} m = ${clean(d)} mm.`);},
 r=>{const a=r.pick([1,1.2,2,2.5,3]);return [`The linear expansivity of a metal is ${a} × 10⁻⁵ K⁻¹. Its cubic (volume) expansivity is ___.`,`${clean(a*3)} × 10⁻⁵ K⁻¹`,[`${clean(a*2)} × 10⁻⁵ K⁻¹`,`${a} × 10⁻⁵ K⁻¹`,`${clean(a*6)} × 10⁻⁵ K⁻¹`],`γ ≈ 3α = ${clean(a*3)} × 10⁻⁵ K⁻¹.`];},
 r=>{const a=r.pick([1,1.2,2,2.5,3]);return [`The linear expansivity of a metal is ${a} × 10⁻⁵ K⁻¹. Its superficial (area) expansivity is ___.`,`${clean(a*2)} × 10⁻⁵ K⁻¹`,[`${clean(a*3)} × 10⁻⁵ K⁻¹`,`${a} × 10⁻⁵ K⁻¹`,`${clean(a*4)} × 10⁻⁵ K⁻¹`],`β ≈ 2α = ${clean(a*2)} × 10⁻⁵ K⁻¹.`];},
 r=>{return [`Water has its maximum density at ___.`,'4 °C',['0 °C','100 °C','−4 °C'],'Water contracts on warming from 0 °C to 4 °C, then expands.'];},
 r=>{return [`Gaps are left between railway lines to ___.`,'allow for expansion in hot weather',['reduce friction','make the track lighter','prevent corrosion'],'Without gaps the lines would buckle when heated.'];},
 r=>{const L=r.pick([20,50,100]),a=r.pick([1,2]),d=r.pick([10,20,50]);const x=a*1e-5*L*d*1000;return [`A steel rail of length ${L} m (α = ${a} × 10⁻⁵ K⁻¹) is heated through ${d} K. Find the expansion in mm.`,`${clean(x)} mm`,[`${clean(x*10)} mm`,`${clean(x/10)} mm`,`${clean(x*2)} mm`],`ΔL = αLΔθ = ${a}×10⁻⁵ × ${L} × ${d} = ${clean(x)} mm.`];}
],
'Gas laws':[
 r=>{const P1=r.pick([1,2,3,4]),V1=r.pick([100,200,300,600]),P2=r.pick([2,4,5,6,8]);const V2=P1*V1/P2;if(V2%1||P1===P2)return null;return P(`A gas occupies ${V1} cm³ at a pressure of ${P1} atm. At constant temperature, what is its volume at ${P2} atm?`,V2,'cm³',[V1*P2/P1,V1+P2-P1,V2*2],`Boyle’s law: P₁V₁ = P₂V₂, so V₂ = ${P1}×${V1}/${P2} = ${clean(V2)} cm³.`);},
 r=>{const T1=r.pick([27,127,227,327]),T2=r.pick([127,227,327,427,527]);if(T1===T2)return null;const V1=r.pick([300,600,900,1200]);const V2=V1*(T2+273)/(T1+273);if(V2%1)return null;return P(`A gas occupies ${V1} cm³ at ${T1} °C. At constant pressure, find its volume at ${T2} °C.`,V2,'cm³',[V1*T2/T1,V1*(T1+273)/(T2+273),V1+T2-T1],`Charles’ law with kelvin temperatures: V₂ = ${V1} × ${T2+273}/${T1+273} = ${clean(V2)} cm³.`);},
 r=>{const T1=r.pick([300,400,200,250]),f=r.pick([2,3,1.5]),P1=r.pick([1,2,3,4]);return P(`A gas at ${T1} K and ${P1} atm is heated at constant volume to ${T1*f} K. Find the new pressure.`,P1*f,'atm',[P1/f,P1+f,P1*f*2],`Pressure law: P₂ = P₁T₂/T₁ = ${P1} × ${f} = ${clean(P1*f)} atm.`);},
 r=>{return [`Absolute zero of temperature is ___.`,'−273 °C',['0 °C','273 °C','−100 °C'],'It is 0 K, the lowest possible temperature.'];},
 r=>{const n=r.pick([0.5,1,2,3,4]);return P(`How many litres does ${n} mol of an ideal gas occupy at s.t.p.? (molar volume = 22.4 dm³)`,22.4*n,'dm³',[22.4/n,n*2.24,22.4+n],`V = n × 22.4 = ${clean(22.4*n)} dm³.`);},
 r=>{const P1=r.pick([1,2,3]),V1=r.pick([2,4,6]),T1=r.pick([300,400]),T2=T1*2,V2=r.pick([2,3,4]);const P2=P1*V1*T2/(T1*V2);if(P2%1)return null;return P(`A gas has P₁ = ${P1} atm, V₁ = ${V1} L and T₁ = ${T1} K. Find P₂ when V₂ = ${V2} L and T₂ = ${T2} K.`,P2,'atm',[P1*V2/V1,P1*V1/V2,P2*2],`P₁V₁/T₁ = P₂V₂/T₂: P₂ = ${P1}×${V1}×${T2}/(${T1}×${V2}) = ${P2} atm.`);},
 r=>{return [`Boyle’s law states that, for a fixed mass of gas at constant temperature, ___.`,'the pressure is inversely proportional to the volume',['the volume is proportional to the pressure','the pressure is proportional to the volume','the temperature is proportional to the pressure'],'PV = constant.'];}
],
'Quantity of heat':[
 r=>{const m=r.pick([0.2,0.5,1,2,3]),dt=r.pick([10,20,40,50,80]);return P(`How much heat raises the temperature of ${m} kg of water by ${dt} °C? (c = 4200 J/kg K)`,m*4200*dt,'J',[m*dt,m*4200,m*dt*420],`Q = mcΔθ = ${m} × 4200 × ${dt} = ${m*4200*dt} J.`);},
 r=>{const m=r.pick([0.5,1,2]),c=r.pick([400,500,900]),dt=r.pick([10,20,50]);return P(`Find the heat needed to raise the temperature of ${m} kg of a metal (specific heat capacity ${c} J/kg K) by ${dt} K.`,m*c*dt,'J',[c*dt,m*c,m*dt],`Q = mcΔθ = ${m} × ${c} × ${dt} = ${m*c*dt} J.`);},
 r=>{const t1=r.pick([20,30,40,60,80]),t2=r.pick([80,90,100,10]);if(t1===t2)return null;return P(`Equal masses of water at ${t1} °C and ${t2} °C are mixed. Find the final temperature.`,(t1+t2)/2,'°C',[t1+t2,Math.abs(t1-t2),(t1+t2)/4],`With equal masses the final temperature is the average: ${(t1+t2)/2} °C.`);},
 r=>{const m=r.pick([0.5,1,2]),dt=r.pick([10,20,50]),Pw=r.pick([500,1000,2000]),Q=m*4200*dt;const t=Q/Pw;if(t%1)return null;return P(`A ${Pw} W heater is used to heat ${m} kg of water through ${dt} °C. How long does it take? (c = 4200 J/kg K; assume no heat loss)`,t,'s',[Q*Pw,Q/Pw/2,t*2],`Pt = mcΔθ gives t = ${Q}/${Pw} = ${t} s.`);},
 r=>{const m=r.pick([0.2,0.5,1,2]),c=r.pick([400,800,900,4200]);return P(`Find the heat capacity of ${m} kg of a substance of specific heat capacity ${c} J/kg K.`,m*c,'J/K',[c/m,m+c,m*c*10],`Heat capacity = mc = ${m} × ${c} = ${clean(m*c)} J/K.`);},
 r=>{const Q=r.pick([4000,8000,12000,20000]),m=r.pick([0.5,1,2]),c=r.pick([400,800,1000,2000,4000]);const dt=Q/(m*c);if(dt%1||dt>200)return null;return P(`A body of mass ${m} kg and specific heat capacity ${c} J/kg K absorbs ${Q} J. Find the temperature rise.`,dt,'K',[Q*m*c,Q/m,dt*2],`Δθ = Q/mc = ${Q}/(${m}×${c}) = ${clean(dt)} K.`);}
],
'Change of state':[
 r=>{const m=r.pick([0.1,0.2,0.5,1,2]);return PS(`How much heat is needed to melt ${m} kg of ice at 0 °C? (specific latent heat of fusion = 3.4 × 10⁵ J/kg)`,m*3.4e5,'J',[m*3.4e4,m*3.4e6,m*3.4e5*2],`Q = ml = ${m} × 3.4×10⁵ = ${sciF(m*3.4e5)} J.`);},
 r=>{const m=r.pick([0.1,0.2,0.5,1]);return PS(`How much heat is needed to vaporise ${m} kg of water at 100 °C? (specific latent heat of vaporisation = 2.26 × 10⁶ J/kg)`,m*2.26e6,'J',[m*2.26e5,m*2.26e7,m*2.26e6*2],`Q = ml = ${m} × 2.26×10⁶ = ${sciF(m*2.26e6)} J.`);},
 r=>{const m=r.pick([0.1,0.2,0.5]),t=r.pick([20,40,50,80]);const Q=m*3.4e5+m*4200*t;return PS(`Find the heat needed to change ${m} kg of ice at 0 °C into water at ${t} °C. (L = 3.4 × 10⁵ J/kg, c = 4200 J/kg K)`,Q,'J',[m*3.4e5,m*4200*t,Q*2],`Q = ml + mcΔθ = ${sciF(m*3.4e5)} + ${sciF(m*4200*t)} = ${sciF(Q)} J.`);},
 r=>{const Q=r.pick([6.8e4,1.7e5,3.4e5,6.8e5]);const m=Q/3.4e5;return P(`${sciF(Q)} J of heat just melts a block of ice at 0 °C. Find its mass. (L = 3.4 × 10⁵ J/kg)`,m,'kg',[m*10,m/10,Q],`m = Q/L = ${sciF(Q)}/3.4×10⁵ = ${clean(m)} kg.`);},
 r=>{return [`The boiling point of a liquid rises when ___.`,'the external pressure increases',['the external pressure decreases','a vacuum is formed','the liquid is stirred'],'Boiling occurs when the vapour pressure equals the external pressure.'];},
 r=>{return [`A dissolved impurity in water ___ the freezing point.`,'lowers',['raises','does not affect','doubles'],'Salt water freezes below 0 °C.'];},
 r=>{return [`During melting, the temperature of a pure substance ___.`,'remains constant while heat is absorbed',['increases steadily','decreases','doubles'],'The heat supplied is used to break bonds (latent heat), not to raise the temperature.'];}
],
'Vapours':[
 r=>{const E=r.pick([10,12,16,20,25,30]),rh=r.pick([20,40,50,60,75,80]);const e=E*rh/100;if(e%1)return null;return P(`The vapour pressure in the air is ${e} mmHg and the saturated vapour pressure at that temperature is ${E} mmHg. Find the relative humidity.`,rh,'%',[E/e*100,e*E,100-rh],`R.H. = e/E × 100 = ${e}/${E} × 100 = ${rh}%.`);},
 r=>{const E=r.pick([10,20,25,40]),rh=r.pick([20,40,50,80]);const e=E*rh/100;if(e%1)return null;return P(`The relative humidity is ${rh}% and the saturated vapour pressure is ${E} mmHg. Find the actual vapour pressure.`,e,'mmHg',[E+rh,E*rh,E/rh],`e = R.H. × E = ${rh/100} × ${E} = ${e} mmHg.`);},
 r=>{return [`The dew point is the temperature at which ___.`,'air becomes saturated with water vapour',['water boils','air becomes completely dry','ice melts'],'Cooling to the dew point makes the vapour start to condense.'];},
 r=>{return [`An instrument used to estimate the humidity of the atmosphere is the ___.`,'wet-and-dry bulb hygrometer',['barometer','manometer','hydrometer'],'The difference between the two thermometers gives the humidity.'];},
 r=>{return [`The saturated vapour pressure of a liquid depends on ___.`,'its temperature only',['the volume of the container only','the amount of liquid only','the atmospheric pressure only'],'SVP increases rapidly with temperature and does not depend on the volume of vapour.'];},
 r=>{return [`A liquid boils when its saturated vapour pressure equals ___.`,'the external pressure',['zero','the vapour density','the dew point'],'This is why the boiling point changes with pressure.'];},
 r=>{return [`Mist, fog and clouds form when ___.`,'air is cooled below its dew point',['air is heated above its boiling point','the air pressure rises','the humidity is zero'],'Condensation occurs on dust particles when the air is cooled below the dew point.'];}
],
'Structure of matter and kinetic theory':[
 r=>{const T=r.pick([200,250,300,400]),f=r.pick([2,3,4]);return [`The absolute temperature of a gas is multiplied by ${f}. The average kinetic energy of its molecules is multiplied by ___.`,String(f),[String(f*f),String(Math.sqrt(f)),String(1/f)],`Average kinetic energy is proportional to the absolute temperature.`];},
 r=>{const f=r.pick([4,9,16]);return [`The absolute temperature of a gas is multiplied by ${f}. The r.m.s. speed of its molecules is multiplied by ___.`,String(Math.sqrt(f)),[String(f),String(f*f),clean(1/Math.sqrt(f))],`Speed is proportional to √T.`];},
 r=>{return [`According to the kinetic theory, the pressure exerted by a gas is caused by ___.`,'collisions of molecules with the walls of the container',['attraction between molecules','the weight of the gas','repulsion between molecules'],'Each collision gives the wall an impulse.'];},
 r=>{return [`Brownian motion provides evidence for ___.`,'the random motion of molecules',['gravity','attractive forces only','expansion of solids'],'Smoke or pollen particles are bombarded unevenly by moving molecules.'];},
 r=>{return [`Surface tension is caused by ___.`,'cohesive forces between the molecules of a liquid',['gravity','adhesion to the container','atmospheric pressure'],'Molecules at the surface are pulled inwards by their neighbours.'];},
 r=>{return [`Water rises in a narrow glass tube (capillarity) because ___.`,'adhesion between water and glass is greater than cohesion in water',['cohesion is greater than adhesion','of atmospheric pressure alone','glass repels water'],'The meniscus curves upwards and surface tension pulls the water up.'];},
 r=>{return [`The spreading of a gas to fill its container is called ___.`,'diffusion',['evaporation','capillarity','conduction'],'Gas molecules move randomly and spread out.'];},
 r=>{return [`In which state of matter are the molecules farthest apart?`,'gas',['solid','liquid','crystal'],'Gas molecules are far apart with weak attractions.'];}
],
'Heat transfer':[
 r=>{const k=r.pick([200,400,50,100]),A=r.pick([0.01,0.02,0.05,0.1]),dt=r.pick([10,20,50,100]),L=r.pick([0.1,0.2,0.5,1]);const H=k*A*dt/L;return P(`Find the rate of heat conduction through a rod of conductivity ${k} W/m K, area ${A} m² and length ${L} m when the temperature difference is ${dt} K.`,H,'W',[k*A*dt*L,k*A/L,H*10],`H = kAΔθ/L = ${k} × ${A} × ${dt}/${L} = ${clean(H)} W.`);},
 r=>{return [`Heat from the Sun reaches the Earth by ___.`,'radiation',['conduction','convection','evaporation'],'Radiation does not need a medium.'];},
 r=>{return [`Which of the following is the best conductor of heat?`,'copper',['wood','glass','air'],'Metals conduct heat well.'];},
 r=>{return [`Which surface is the best absorber and emitter of radiation?`,'dull black',['shiny white','shiny silver','polished metal'],'Dull black surfaces absorb and emit radiation most effectively.'];},
 r=>{return [`In a vacuum flask, the silvered walls reduce heat loss by ___.`,'radiation',['conduction','convection','evaporation'],'Silver reflects radiation; the vacuum stops conduction and convection.'];},
 r=>{return [`A land breeze blows ___.`,'from land to sea at night',['from sea to land at night','from land to sea at noon','from sea to land at noon'],'At night the sea is warmer, so air rises over it and land air moves in.'];},
 r=>{return [`Convection occurs in ___.`,'liquids and gases',['solids only','a vacuum','metals only'],'Convection needs a fluid that can circulate.'];},
 r=>{return [`The rate of conduction through a rod does NOT depend on ___.`,'the colour of the rod',['its cross-sectional area','its length','the temperature difference'],'H = kAΔθ/L, so colour is irrelevant.'];}
],
'Waves':[
 r=>{const f=r.pick([50,100,200,250,500,1000]),l=r.pick([0.2,0.5,1,2,3,0.34]);return P(`A wave has a frequency of ${f} Hz and a wavelength of ${l} m. Find its speed.`,f*l,'m/s',[f/l,l/f,f+l],`v = fλ = ${f} × ${l} = ${clean(f*l)} m/s.`);},
 r=>{const v=r.pick([300,330,340,360,3000]),f=r.pick([100,200,300,600]);return P(`A wave travels at ${v} m/s with a frequency of ${f} Hz. Find its wavelength.`,v/f,'m',[v*f,f/v,v-f],`λ = v/f = ${v}/${f} = ${clean(v/f)} m.`);},
 r=>{const T=r.pick([0.01,0.02,0.05,0.1,0.2,0.5]);return P(`A wave has a period of ${T} s. Find its frequency.`,1/T,'Hz',[T,T*10,1/T/2],`f = 1/T = 1/${T} = ${clean(1/T)} Hz.`);},
 r=>{const v=r.pick([6,12,20,30]),l=r.pick([2,3,4,5,6]);if((v/l)%1&&(v/l*10)%1)return null;return P(`Water waves of wavelength ${l} m travel at ${v} m/s. How many waves pass a point per second?`,v/l,'',[v*l,l/v,v+l],`f = v/λ = ${v}/${l} = ${clean(v/l)}.`);},
 r=>{const f1=r.pick([256,260,300,400,512]),d=r.pick([2,3,4,5,8]);return P(`Two sources of frequencies ${f1} Hz and ${f1+d} Hz sound together. Find the beat frequency.`,d,'Hz',[f1+d,2*f1+d,d/2],`Beat frequency = difference = ${d} Hz.`);},
 r=>{return [`Which of these is a transverse wave?`,'light',['sound in air','a compression wave in a spring','ultrasound'],'In transverse waves the vibration is perpendicular to the direction of travel.'];},
 r=>{return [`Which of these cannot travel through a vacuum?`,'sound',['light','radio waves','X-rays'],'Mechanical waves need a medium.'];},
 r=>{return [`Interference of waves is evidence that light ___.`,'behaves as a wave',['is a particle only','travels instantly','is a sound'],'Only waves interfere.'];}
],
'Propagation of sound waves':[
 r=>{const v=r.pick([330,340,320]),t=r.pick([1,2,3,4]);return P(`A man claps and hears an echo ${t} s later. If the speed of sound is ${v} m/s, how far away is the reflecting wall?`,v*t/2,'m',[v*t,v/t,v*t*2],`d = vt/2 = ${v} × ${t}/2 = ${v*t/2} m.`);},
 r=>{const d=r.pick([170,340,510,680]),t=r.pick([1,2,3,4]);return P(`An echo from a cliff ${d} m away returns after ${d*2/340} s. Find the speed of sound.`,340,'m/s',[d,d*2,170],`v = 2d/t = ${2*d}/${d*2/340} = 340 m/s.`);},
 r=>{const t=r.pick([2,3,4,5,6]);return P(`The flash of lightning is seen ${t} s before the thunder is heard. How far away is the storm? (speed of sound = 330 m/s)`,330*t,'m',[330/t,330+t,330*t/2],`d = vt = 330 × ${t} = ${330*t} m.`);},
 r=>{return [`Sound cannot travel through ___.`,'a vacuum',['water','steel','air'],'Sound needs a material medium.'];},
 r=>{return [`Sound travels fastest in ___.`,'steel',['air','water','a vacuum'],'Solids transmit sound faster than liquids, and liquids faster than gases.'];},
 r=>{return [`The speed of sound in air ___ when the temperature rises.`,'increases',['decreases','stays the same','becomes zero'],'Faster molecules transmit the disturbance more quickly.'];},
 r=>{const d=r.pick([17,34,51]);return [`For an echo to be heard distinctly, the reflector should be at least about ___ from the source (speed of sound 340 m/s, minimum delay 0.1 s).`,'17 m',['34 m','170 m','3.4 m'],'d = vt/2 = 340 × 0.1/2 = 17 m.'];},
 r=>{return [`Reverberation is ___.`,'the persistence of sound by repeated reflections',['the bending of sound','the speed of sound','absorption of sound'],'Multiple echoes merge and the sound seems to last longer.'];}
],
'Characteristics of sound waves':[
 r=>{const v=340,L=r.pick([0.25,0.5,0.17,1]);return P(`Find the fundamental frequency of a closed pipe ${L} m long. (speed of sound = 340 m/s)`,v/(4*L),'Hz',[v/(2*L),v/L,v*4*L],`f = v/4L = 340/${4*L} = ${clean(v/(4*L))} Hz.`);},
 r=>{const v=340,L=r.pick([0.5,0.34,0.17,1]);return P(`Find the fundamental frequency of an open pipe ${L} m long. (speed of sound = 340 m/s)`,v/(2*L),'Hz',[v/(4*L),v/L,v*2*L],`f = v/2L = 340/${2*L} = ${clean(v/(2*L))} Hz.`);},
 r=>{const f=r.pick([100,200,256,300]),n=r.pick([2,3,4]);return P(`The fundamental frequency of a string is ${f} Hz. Find the frequency of its ${n}rd harmonic.`.replace('2rd','2nd').replace('4rd','4th'),f*n,'Hz',[f/n,f+n,f*n*2],`The nth harmonic is n times the fundamental: ${f*n} Hz.`);},
 r=>{const k=r.pick([10,20,30,40]),L=r.pick([0.5,1,2]),mu=0.01,T=mu*k*k;return P(`A stretched string of length ${L} m, mass per unit length 0.01 kg/m, is under a tension of ${clean(T)} N. Find its fundamental frequency.`,k/(2*L),'Hz',[k*L,k/L,k/(2*L)*2],`f = (1/2L)√(T/μ) = (1/${2*L}) × √${clean(T/mu)} = ${k}/${2*L} = ${clean(k/(2*L))} Hz.`);},
 r=>{return [`The pitch of a sound note depends on its ___.`,'frequency',['amplitude','speed','waveform'],'Higher frequency, higher pitch.'];},
 r=>{return [`The loudness of a sound depends mainly on its ___.`,'amplitude',['frequency','wavelength','speed'],'Larger amplitude gives a louder sound.'];},
 r=>{return [`The quality (timbre) of a note depends on ___.`,'the number and strength of its overtones',['its frequency only','its amplitude only','its speed'],'Different instruments produce different overtone patterns.'];},
 r=>{return [`The overtones of a closed pipe are ___.`,'odd multiples of the fundamental',['all integral multiples','even multiples only','half multiples'],'A closed pipe supports the odd harmonics only.'];}
],
'Light energy':[
 r=>{const f=r.pick([3,4,5,6,7.5]),lam=3e8/(f*1e14);return PS(`Light has a frequency of ${f} × 10¹⁴ Hz. Find its wavelength. (c = 3 × 10⁸ m/s)`,lam,'m',[lam*10,lam/10,lam*100],`λ = c/f = 3×10⁸/${f}×10¹⁴ = ${sciF(lam)} m.`);},
 r=>{const o=r.pick([1,2,3,4]),d=r.pick([2,4,5,10]),l=r.pick([5,10,20,25]);const h=o*l/ (d*100)*100;return P(`A pin-hole camera has a screen ${l} cm from the hole. An object ${o} m tall is ${d} m from the hole. Find the height of the image.`,o*100*l/(d*100),'cm',[o*d/l,o*l/d,o*100*l/d],`Image/object = image distance/object distance: h = ${o*100} cm × ${l}/${d*100} = ${clean(o*100*l/(d*100))} cm.`);},
 r=>{return [`A solar eclipse occurs when ___.`,'the Moon lies between the Sun and the Earth',['the Earth lies between the Sun and the Moon','the Sun lies between the Earth and the Moon','the Moon is far from the Earth'],'The Moon’s shadow falls on part of the Earth.'];},
 r=>{return [`A lunar eclipse occurs when ___.`,'the Earth lies between the Sun and the Moon',['the Moon lies between the Sun and the Earth','the Sun is below the horizon','the Moon is very close to the Earth'],'The Earth’s shadow falls on the Moon.'];},
 r=>{return [`Which of the following is a luminous object?`,'the Sun',['the Moon','a mirror','a planet'],'A luminous object produces its own light.'];},
 r=>{return [`The shadow of an object is sharper when the source of light is ___.`,'small (a point source)',['large','far from the screen','dim'],'A point source gives no penumbra.'];},
 r=>{return [`Light travels in straight lines. This is shown by ___.`,'the formation of shadows',['refraction','dispersion','diffraction'],'Rectilinear propagation explains shadows and the pin-hole camera.'];},
 r=>{const v=r.pick([2e8,2.25e8,1.5e8]);return PS(`Light travels at 3 × 10⁸ m/s in air and ${sciF(v)} m/s in glass. Find the refractive index of the glass.`,3e8/v,'',[v/3e8,3e8*v,3e8/v+0.5],`n = c/v = 3×10⁸/${sciF(v)} = ${clean(3e8/v)}.`);}
],
'Reflection of light':[
 r=>{const f=r.pick([10,12,15,20]),u=r.pick([20,30,40,60]);if(u===f)return null;const v=u*f/(u-f);if(v<=0||v%1)return null;return P(`An object is ${u} cm from a concave mirror of focal length ${f} cm. Find the image distance.`,v,'cm',[u+f,u*f/(u+f),f-u],`1/v = 1/f − 1/u, so v = ${u}×${f}/(${u}−${f}) = ${clean(v)} cm.`);},
 r=>{const u=r.pick([20,30,40,60]),v=r.pick([10,15,20,30]);return P(`A mirror forms an image ${v} cm from it of an object ${u} cm from it. Find the linear magnification.`,v/u,'',[u/v,v*u,u-v],`m = v/u = ${v}/${u} = ${clean(v/u)}.`);},
 r=>{const th=r.pick([10,15,20,25,30]);return P(`A plane mirror is rotated through ${th}°. The reflected ray turns through ___.`,2*th,'°',[th,th/2,th+90],`The reflected ray rotates through twice the angle of rotation of the mirror: ${2*th}°.`);},
 r=>{const th=r.pick([30,45,60,72,90]);return P(`Two plane mirrors are inclined at ${th}°. How many images of an object between them are formed?`,360/th-1,'',[360/th,360/th+1,th],`n = 360°/θ − 1 = ${360/th} − 1 = ${360/th-1}.`);},
 r=>{const i=r.int(10,70);return P(`A ray strikes a plane mirror at an angle of incidence of ${i}°. What is the angle between the incident and reflected rays?`,2*i,'°',[i,90-i,180-i],`Angle of reflection = ${i}°, so the angle between the rays is ${2*i}°.`);},
 r=>{const f=r.pick([5,10,12,15,20]);return P(`The radius of curvature of a concave mirror is ${2*f} cm. Its focal length is ___.`,f,'cm',[2*f,4*f,f/2],`f = R/2 = ${f} cm.`);},
 r=>{return [`The image formed by a convex mirror is always ___.`,'virtual, erect and diminished',['real and inverted','real and magnified','virtual and magnified'],'Convex mirrors are used as driving mirrors for their wide field of view.'];},
 r=>{return [`A concave mirror forms a real, inverted image when the object is ___.`,'beyond the focal length',['inside the focal length','at the pole','at infinity only'],'Inside the focal length the image is virtual and erect.'];}
],
'Refraction of light':[
 r=>{const a=r.pick([[60,30,'√3'],[45,30,'√2'],[30,30,'1']]);return [`Light passes from air into a medium with angle of incidence ${a[0]}° and angle of refraction ${a[1]}°. Find the refractive index.`,a[2],['1.5','2','1/√2','√3','√2'].filter(x=>x!==a[2]).slice(0,3),`n = sin ${a[0]}°/sin ${a[1]}° = ${a[2]}.`];},
 r=>{const n=r.pick([2,1.5,1.25,4/3]);const c=Math.asin(1/n)*180/Math.PI;if(n!==2)return null;return [`Find the critical angle for a medium of refractive index 2.`,'30°',['60°','45°','90°'],'sin C = 1/n = 1/2, so C = 30°.'];},
 r=>{const n=r.pick([1.25,1.5,2,1.33]),d=r.pick([6,8,12,15]);const a=d/n;return P(`An object is ${d} m below the surface of a liquid of refractive index ${clean(n)}. Find its apparent depth.`,a,'m',[d*n,d-n,d/n+1],`Apparent depth = real depth/n = ${d}/${clean(n)} ≈ ${clean(a)} m.`);},
 r=>{const n=r.pick([1.5,2,1.25]),c=3e8;return PS(`The speed of light in a medium of refractive index ${n} is ___. (c = 3 × 10⁸ m/s)`,c/n,'m/s',[c*n,c/n/2,c/n*2],`v = c/n = 3×10⁸/${n} = ${sciF(c/n)} m/s.`);},
 r=>{const u=r.pick([20,30,40,60]),f=r.pick([10,12,15,20]);if(u===f)return null;const v=u*f/(u-f);if(v%1||v<=0)return null;return P(`An object is ${u} cm from a converging lens of focal length ${f} cm. Find the image distance.`,v,'cm',[u+f,u*f/(u+f),f-u],`1/v = 1/f − 1/u gives v = ${clean(v)} cm.`);},
 r=>{return [`Total internal reflection occurs when light travels from ___ and the angle of incidence exceeds the critical angle.`,'a denser to a less dense medium',['a less dense to a denser medium','air to glass','a vacuum to water'],'Total internal reflection needs the light to go to a medium of lower refractive index.'];},
 r=>{return [`Which of these is an application of total internal reflection?`,'optical fibres',['pin-hole cameras','plane mirrors','shadow formation'],'Light is trapped inside the fibre by repeated total internal reflections.'];},
 r=>{return [`A mirage is caused by ___.`,'total internal reflection of light in layers of hot air',['dispersion of sunlight','diffraction','absorption of light'],'Light from the sky is bent upwards by hot air near the ground.'];}
],
'Optical instruments':[
 r=>{const f=r.pick([5,10,20,25,40,50]);return P(`A lens has a focal length of ${f} cm. Find its power.`,100/f,'D',[f/100,f,1/f],`P = 1/f(m) = 1/${f/100} = ${clean(100/f)} D.`);},
 r=>{const a=r.pick([1,2,2.5,4,5]),b=r.pick([2,3,4]);return P(`Two thin lenses of powers +${a} D and +${b} D are placed in contact. Their combined power is ___.`,a+b,'D',[a*b,Math.abs(a-b),(a+b)/2],`Powers add: ${a} + ${b} = ${a+b} D.`);},
 r=>{const fo=r.pick([60,80,100,120,150]),fe=r.pick([2,4,5,10]);if((fo/fe)%1)return null;return P(`An astronomical telescope has an objective of focal length ${fo} cm and an eyepiece of focal length ${fe} cm. Find its magnifying power in normal adjustment.`,fo/fe,'',[fe/fo,fo*fe,fo-fe],`M = fₒ/fₑ = ${fo}/${fe} = ${fo/fe}.`);},
 r=>{const P_=r.pick([2,4,5,0.5,0.25]);return P(`A converging lens has a power of ${P_} D. Find its focal length.`,100/P_,'cm',[P_*100/10,100*P_,1/P_],`f = 1/P = 1/${P_} = ${clean(1/P_)} m = ${clean(100/P_)} cm.`);},
 r=>{return [`Long-sightedness (hypermetropia) is corrected using a ___ lens.`,'convex (converging)',['concave (diverging)','cylindrical only','plane'],'A converging lens helps the eye focus nearby objects.'];},
 r=>{return [`Short-sightedness (myopia) is corrected using a ___ lens.`,'concave (diverging)',['convex (converging)','plane','cylindrical only'],'A diverging lens moves the image back onto the retina.'];},
 r=>{return [`The image on the retina of the eye is ___.`,'real, inverted and diminished',['virtual and erect','real and erect','virtual and magnified'],'The brain interprets it the right way up.'];},
 r=>{return [`A magnifying glass is a ___ lens used with the object ___.`,'converging; inside its focal length',['diverging; beyond its focal length','converging; at twice its focal length','diverging; at its focus'],'The object inside f gives a virtual, erect, magnified image.'];}
],
'Dispersion of light and electromagnetic spectrum':[
 r=>{const f=r.pick([1e6,1e8,1e9,1e10,1e15,1e18]);const l=3e8/f;return PS(`Find the wavelength of an electromagnetic wave of frequency ${sciF(f)} Hz. (c = 3 × 10⁸ m/s)`,l,'m',[l*10,l/10,f*3e8],`λ = c/f = 3×10⁸/${sciF(f)} = ${sciF(l)} m.`);},
 r=>{return [`Which of these electromagnetic radiations has the shortest wavelength?`,'gamma rays',['X-rays','ultraviolet rays','visible light'],'Gamma rays have the highest frequency and shortest wavelength.'];},
 r=>{return [`Which of these has the longest wavelength?`,'radio waves',['infrared','visible light','ultraviolet'],'Radio waves have the lowest frequency.'];},
 r=>{return [`Which radiation is used in remote controls?`,'infrared',['ultraviolet','gamma rays','X-rays'],'Infrared pulses carry the signal.'];},
 r=>{return [`Which radiation is used to sterilise surgical equipment and detect fake notes?`,'ultraviolet',['infrared','radio waves','microwaves'],'UV is energetic enough to kill microbes and make some dyes fluoresce.'];},
 r=>{return [`The primary colours of light are ___.`,'red, green and blue',['red, yellow and blue','red, green and yellow','cyan, magenta and yellow'],'Adding them gives white light.'];},
 r=>{return [`When white light passes through a prism, the colour that is deviated most is ___.`,'violet',['red','green','yellow'],'Violet has the shortest wavelength and the highest refractive index in glass.'];},
 r=>{return [`A red object in white light looks red because it ___.`,'reflects red light and absorbs the others',['absorbs red light','emits red light','refracts red light'],'Its colour is the colour it reflects.'];}
],
'Electrostatics':[
 r=>{const q1=r.pick([1,2,3,4,5]),q2=r.pick([2,3,4,6]),d=r.pick([0.1,0.2,0.3,0.5,1]);const F=9e-3*q1*q2/(d*d);if(Math.abs(F*1000-Math.round(F*1000))>1e-9)return null;return P(`Two point charges of ${q1} μC and ${q2} μC are ${d} m apart in air. Find the force between them. (k = 9 × 10⁹ N m²/C²)`,F,'N',[F*10,F/10,F*d],`F = kq₁q₂/r² = 9×10⁹ × ${q1}×10⁻⁶ × ${q2}×10⁻⁶ / ${d*d} = ${clean(F)} N.`);},
 r=>{const F=r.pick([6,12,20,30,60]),q=r.pick([2,3,4,5,6]);if((F/q)%1)return null;return P(`A force of ${F} N acts on a charge of ${q} C placed in an electric field. Find the field intensity.`,F/q,'N/C',[F*q,q/F,F/q+q],`E = F/q = ${F}/${q} = ${F/q} N/C.`);},
 r=>{const V=r.pick([10,20,50,100,220]),q=r.pick([2,3,5,10]);return P(`How much work is done in moving a charge of ${q} C through a potential difference of ${V} V?`,V*q,'J',[V/q,V+q,V*q*2],`W = qV = ${q} × ${V} = ${V*q} J.`);},
 r=>{const V=r.pick([20,50,100,200]),d=r.pick([0.01,0.02,0.05,0.1]);return P(`A potential difference of ${V} V is applied across parallel plates ${d} m apart. Find the electric field intensity between them.`,V/d,'V/m',[V*d,d/V,V/d/10],`E = V/d = ${V}/${d} = ${clean(V/d)} V/m.`);},
 r=>{return [`When a charged body is brought near an uncharged electroscope cap, the leaves diverge because of ___.`,'induced charges of the same sign on the leaf and stem',['conduction','gravity','magnetism'],'Charges of the same sign repel each other.'];},
 r=>{return [`Charging by induction leaves the body with charge ___ the inducing charge.`,'opposite to',['the same as','double','zero relative to'],'The induced charge on the nearer side is opposite.'];},
 r=>{return [`Lightning conductors work because charge concentrates and leaks away at ___.`,'sharp points',['flat surfaces','the middle of a rod','the ground'],'The charge density is highest at points.'];},
 r=>{const f=r.pick([2,3,4]);return [`The distance between two charges is multiplied by ${f}. The electrostatic force becomes ___ of its original value.`,`1/${f*f}`,[`1/${f}`,`${f*f} times`,`${f} times`],'F ∝ 1/r².'];}
],
'Capacitors':[
 r=>{const [a,b]=r.pick([[4,12],[6,12],[3,6],[12,6],[20,5],[10,15],[8,8],[6,3],[30,15]]);return P(`Two capacitors of ${a} μF and ${b} μF are connected in series. Find the effective capacitance.`,a*b/(a+b),'μF',[a+b,(a+b)/2,a*b],`1/C = 1/${a} + 1/${b}, so C = ${a*b}/${a+b} = ${clean(a*b/(a+b))} μF.`);},
 r=>{const a=r.int(1,12),b=r.int(1,12);return P(`Two capacitors of ${a} μF and ${b} μF are connected in parallel. Find the total capacitance.`,a+b,'μF',[a*b/(a+b),a*b,Math.abs(a-b)],`Parallel capacitances add: ${a+b} μF.`);},
 r=>{const C=r.pick([2,5,10,20,100]),V=r.pick([5,10,12,20,50]);return P(`Find the charge stored in a ${C} μF capacitor connected to a ${V} V supply.`,C*V,'μC',[C/V,C+V,C*V*V],`Q = CV = ${C} × ${V} = ${C*V} μC.`);},
 r=>{const C=r.pick([2,4,10,20,100]),V=r.pick([5,10,20,50]);return P(`Find the energy stored in a ${C} μF capacitor charged to ${V} V.`,0.5*C*V*V,'μJ',[C*V*V,C*V,0.5*C*V],`E = ½CV² = ½ × ${C} × ${V*V} = ${clean(0.5*C*V*V)} μJ.`);},
 r=>{const f=r.pick([2,3,4]);return [`The area of the plates of a parallel-plate capacitor is multiplied by ${f}. The capacitance becomes ___.`,`${f} times`,[`1/${f} of its value`,`${f*f} times`,'unchanged'],'C = εA/d, so C ∝ A.'];},
 r=>{const f=r.pick([2,3,4]);return [`The separation of the plates of a parallel-plate capacitor is multiplied by ${f}. The capacitance becomes ___.`,`1/${f} of its value`,[`${f} times`,`${f*f} times`,'unchanged'],'C = εA/d, so C ∝ 1/d.'];},
 r=>{return [`Inserting a dielectric between the plates of a capacitor ___ its capacitance.`,'increases',['decreases','does not change','makes it zero'],'C = εA/d and a dielectric raises ε.'];},
 r=>{return [`Which of the following is a use of a capacitor?`,'smoothing the output of a rectifier',['reducing friction','measuring mass','producing heat'],'Capacitors store charge and smooth fluctuating voltages.'];}
],
'Electric cells':[
 r=>{const E=r.pick([1.5,3,6,9,12]),R=r.pick([2,4,5,10]),rr=r.pick([0.5,1,2]);const I=E/(R+rr);if(Math.abs(I*100-Math.round(I*100))>1e-9)return null;return P(`A cell of e.m.f. ${E} V and internal resistance ${rr} Ω is connected to a ${R} Ω resistor. Find the current.`,I,'A',[E/R,E*(R+rr),E/rr],`I = E/(R + r) = ${E}/${R+rr} = ${clean(I)} A.`);},
 r=>{const E=r.pick([6,12,24]),R=r.pick([4,5,10,20]),rr=r.pick([1,2]);const V=E*R/(R+rr);if(Math.abs(V*100-Math.round(V*100))>1e-9)return null;return P(`A cell of e.m.f. ${E} V and internal resistance ${rr} Ω supplies a ${R} Ω resistor. Find the terminal voltage.`,V,'V',[E,E-rr,V/2],`I = ${E}/${R+rr}; V = IR = ${clean(V)} V.`);},
 r=>{const n=r.int(2,6),E=r.pick([1.5,2,3]);return P(`${n} identical cells, each of e.m.f. ${E} V, are connected in series. The total e.m.f. is ___.`,n*E,'V',[E,E/n,n*E*2],`Series e.m.f.s add: ${n} × ${E} = ${clean(n*E)} V.`);},
 r=>{const n=r.int(2,5),E=r.pick([1.5,2,3,6]),rr=r.pick([1,2,3,4]);return [`${n} identical cells, each of e.m.f. ${E} V and internal resistance ${rr} Ω, are connected in parallel. The effective internal resistance is ___.`,`${frac(rr,n)} Ω`,[`${rr*n} Ω`,`${rr} Ω`,`${rr+n} Ω`],`Parallel identical cells: r/n = ${frac(rr,n)} Ω.`];},
 r=>{return [`Local action in a simple voltaic cell is caused by ___.`,'impurities in the zinc plate',['hydrogen bubbles on copper','a weak acid','excess current'],'Impurities form tiny cells; amalgamating the zinc prevents it.'];},
 r=>{return [`Polarisation in a simple voltaic cell can be reduced by ___.`,'a depolariser such as manganese(IV) oxide',['amalgamating the zinc','cooling the cell','adding more zinc'],'The depolariser oxidises the hydrogen formed on the copper plate.'];},
 r=>{return [`Which of the following is a secondary cell?`,'lead-acid accumulator',['Leclanché cell','Daniell cell','dry cell'],'A secondary cell can be recharged.'];},
 r=>{return [`The electrolyte in a lead-acid accumulator is ___.`,'dilute sulphuric acid',['ammonium chloride','copper sulphate','sodium hydroxide'],'The plates are lead and lead(IV) oxide.'];}
],
'Current electricity':[
 r=>{const I=r.pick([0.5,1,2,3,5]),R=r.pick([4,6,10,12,20]);return P(`A current of ${I} A flows through a ${R} Ω resistor. Find the potential difference across it.`,I*R,'V',[R/I,I+R,I*R*2],`V = IR = ${I} × ${R} = ${clean(I*R)} V.`);},
 r=>{const [a,b]=r.pick([[3,6],[4,12],[6,12],[10,15],[12,4],[20,5],[30,60],[6,3]]);return P(`Resistors of ${a} Ω and ${b} Ω are connected in parallel. Find the effective resistance.`,a*b/(a+b),'Ω',[a+b,(a+b)/2,a*b],`R = ${a}×${b}/(${a}+${b}) = ${clean(a*b/(a+b))} Ω.`);},
 r=>{const n=r.int(2,5),R=r.pick([6,10,12,20]);return P(`${n} identical resistors of ${R} Ω are connected in parallel. The total resistance is ___.`,R/n,'Ω',[R*n,R,R+n],`R/n = ${R}/${n} = ${clean(R/n)} Ω.`);},
 r=>{const a=r.int(2,20),b=r.int(2,20),c=r.int(2,20);return P(`Three resistors of ${a} Ω, ${b} Ω and ${c} Ω are connected in series. The total resistance is ___.`,a+b+c,'Ω',[a*b*c,(a+b+c)/3,a+b],`Series resistances add: ${a+b+c} Ω.`);},
 r=>{const f=r.pick([2,3,4]),g=r.pick([2,3,4]);return [`A wire has its length multiplied by ${f} and its cross-sectional area multiplied by ${g}. Its resistance is multiplied by ___.`,frac(f,g),[frac(g,f),String(f*g),frac(1,f*g)].filter(x=>x!==frac(f,g)),`R = ρL/A, so R is multiplied by ${f}/${g}.`];},
 r=>{const R=r.pick([2,4,6,8,10]),V=r.pick([12,24,36,48,60]);return P(`A ${R} Ω resistor is connected to a ${V} V supply. Find the current.`,V/R,'A',[V*R,R/V,V-R],`I = V/R = ${V}/${R} = ${clean(V/R)} A.`);},
 r=>{const l=r.pick([20,25,40,60]),R=r.pick([5,10,15,20]);const X=R*l/(100-l);if(Math.abs(X*100-Math.round(X*100))>1e-9)return null;return P(`In a metre bridge, a known resistance of ${R} Ω balances at ${l} cm from the end. Find the unknown resistance (it is in the gap with the ${l} cm side: X/R = l/(100 − l)).`,X,'Ω',[R*(100-l)/l,R+l,X*2],`X = R × l/(100 − l) = ${R} × ${l}/${100-l} = ${clean(X)} Ω.`);},
 r=>{return [`The resistivity of a wire depends on ___.`,'the material and temperature of the wire',['its length','its thickness','the current in it'],'ρ is a property of the material (and varies with temperature).'];}
],
'Electrical energy and power':[
 r=>{const V=r.pick([110,220,240]),I=r.pick([0.5,1,2,5,10]);return P(`A device on a ${V} V supply draws a current of ${I} A. Find its power.`,V*I,'W',[V/I,V+I,V*I*2],`P = VI = ${V} × ${I} = ${clean(V*I)} W.`);},
 r=>{const P_=r.pick([1,1.5,2,3]),h=r.pick([2,3,4,5]),d=r.pick([5,7,10,30]),c=r.pick([40,50,60,70]);const tot=P_*h*d*c;return [`A ${P_} kW heater is used for ${h} hours daily. Find the cost of using it for ${d} days at ₦${c} per kWh.`,naira(tot),[naira(P_*h*c),naira(P_*d*c),naira(tot*2)],`Energy = ${P_}×${h}×${d} = ${clean(P_*h*d)} kWh; cost = ${clean(P_*h*d)} × ${c} = ${naira(tot)}.`];},
 r=>{const P_=r.pick([60,100,150,200,1000,2000]),V=r.pick([110,220,240]);const I=P_/V;if(Math.abs(I*100-Math.round(I*100))>1e-9)return null;return P(`A ${P_} W appliance is used on a ${V} V supply. Find the current it draws.`,I,'A',[P_*V,V/P_,I*2],`I = P/V = ${P_}/${V} = ${clean(I)} A.`);},
 r=>{const P_=r.pick([60,100,500,1000,2000]),V=r.pick([100,200,220,240]);const R=V*V/P_;if(Math.abs(R*100-Math.round(R*100))>1e-9)return null;return P(`A ${P_} W lamp is rated for ${V} V. Find its resistance.`,R,'Ω',[V/P_,P_*V,V*P_/V],`R = V²/P = ${V*V}/${P_} = ${clean(R)} Ω.`);},
 r=>{const I=r.pick([2,3,4,5]),R=r.pick([5,10,20,50]),t=r.pick([10,20,60]);return P(`A current of ${I} A flows through a ${R} Ω resistor for ${t} s. Find the heat produced.`,I*I*R*t,'J',[I*R*t,I*R,I*I*R],`H = I²Rt = ${I*I} × ${R} × ${t} = ${I*I*R*t} J.`);},
 r=>{return [`In household wiring, the fuse is placed in the ___ wire.`,'live',['neutral','earth','any wire'],'The fuse must disconnect the live supply.'];},
 r=>{return [`Appliances in a house are connected in parallel so that ___.`,'each gets the full supply voltage and can work independently',['they share the same current','the total resistance is greatest','they all switch on together'],'Parallel connection gives each appliance the mains voltage.'];}
],
'Magnets and magnetic fields':[
 r=>{const B=r.pick([0.1,0.2,0.5,1,2]),A=r.pick([0.01,0.02,0.05,0.1]);return PS(`A magnetic flux density of ${B} T acts perpendicular to an area of ${A} m². Find the magnetic flux.`,B*A,'Wb',[B/A,B+A,B*A*10],`Φ = BA = ${B} × ${A} = ${sciF(B*A)} Wb.`);},
 r=>{const phi=r.pick([0.02,0.04,0.1,0.2]),A=r.pick([0.01,0.02,0.05,0.1]);return P(`A magnetic flux of ${phi} Wb passes through an area of ${A} m². Find the flux density.`,phi/A,'T',[phi*A,A/phi,phi/A/10],`B = Φ/A = ${phi}/${A} = ${clean(phi/A)} T.`);},
 r=>{return [`Which of these materials is ferromagnetic?`,'iron',['copper','aluminium','wood'],'Iron, cobalt and nickel are strongly attracted by magnets.'];},
 r=>{return [`Soft iron is used for the core of an electromagnet because it ___.`,'is easily magnetised and demagnetised',['keeps its magnetism permanently','is a good insulator','is very hard'],'Temporary magnetism is what an electromagnet needs.'];},
 r=>{return [`Steel is used for permanent magnets because it ___.`,'retains its magnetism',['loses magnetism quickly','is a poor conductor','is light'],'Steel is hard to magnetise but keeps its magnetism.'];},
 r=>{return [`The angle between the geographic meridian and the magnetic meridian at a place is the angle of ___.`,'declination',['dip','deviation','incidence'],'Declination is the angle between true north and magnetic north.'];},
 r=>{return [`The angle of dip at the magnetic equator is ___.`,'0°',['90°','45°','180°'],'The Earth’s field is horizontal there.'];},
 r=>{return [`A magnet can be demagnetised by ___.`,'heating it strongly or hammering it',['cooling it','placing it in water','painting it'],'Heat and mechanical shock disturb the aligned domains.'];},
 r=>{return [`Magnetic field lines emerge from the ___ pole of a magnet.`,'north',['south','both poles equally','neither pole'],'Field lines run from north to south outside the magnet.'];},
 r=>{return [`Magnetic field lines around a straight current-carrying wire are ___.`,'concentric circles about the wire',['straight lines parallel to the wire','radial lines','spirals only'],'The right-hand grip rule gives their direction.'];}
],
'Force on a current-carrying conductor':[
 r=>{const B=r.pick([0.1,0.2,0.5,1]),I=r.pick([2,4,5,10]),L=r.pick([0.2,0.5,1,2]);return P(`A wire ${L} m long carries ${I} A at right angles to a field of ${B} T. Find the force on it.`,B*I*L,'N',[B*I,B*L,B*I*L*10],`F = BIL = ${B} × ${I} × ${L} = ${clean(B*I*L)} N.`);},
 r=>{const q=r.pick([1,2,4])*1.6e-19,v=r.pick([1e5,2e6,1e6]),B=r.pick([0.1,0.2,0.5]);const F=q*v*B;return PS(`An electron (charge 1.6 × 10⁻¹⁹ C) moves at ${sciF(v)} m/s at right angles to a field of ${B} T. Find the force on it.`,1.6e-19*v*B,'N',[1.6e-19*v/B,1.6e-19*v*B*10,1.6e-19*B/v],`F = qvB = 1.6×10⁻¹⁹ × ${sciF(v)} × ${B} = ${sciF(1.6e-19*v*B)} N.`);},
 r=>{const Ig=r.pick([0.01,0.02,0.05]),Rg=r.pick([10,20,50]),I=r.pick([1,2,5]);const Rs=Ig*Rg/(I-Ig);if(Math.abs(Rs*1000-Math.round(Rs*1000))>1e-9)return null;return P(`A galvanometer of resistance ${Rg} Ω gives full-scale deflection at ${Ig} A. What shunt is needed to convert it to an ammeter reading ${I} A?`,Rs,'Ω',[Rg*Ig,Rg*(I-Ig),Rs*10],`Rs = IgRg/(I − Ig) = ${Ig}×${Rg}/${clean(I-Ig)} = ${clean(Rs)} Ω.`);},
 r=>{const V=r.pick([5,10,20]),Ig=r.pick([0.01,0.02,0.05]),Rg=r.pick([10,20,50]);const Rm=V/Ig-Rg;return P(`A galvanometer of resistance ${Rg} Ω gives full-scale deflection at ${Ig} A. What series resistance converts it to a voltmeter reading ${V} V?`,Rm,'Ω',[V/Ig+Rg,V/Ig,Rm/2],`R = V/Ig − Rg = ${V}/${Ig} − ${Rg} = ${clean(Rm)} Ω.`);},
 r=>{return [`In Fleming’s left-hand rule, the thumb points in the direction of ___.`,'the force (motion)',['the current','the magnetic field','the induced e.m.f.'],'Thumb = motion, first finger = field, second finger = current.'];},
 r=>{return [`Two parallel wires carrying currents in the same direction ___.`,'attract each other',['repel each other','exert no force','spin'],'Like (parallel) currents attract; opposite currents repel.'];},
 r=>{return [`A d.c. motor changes direction of the current in the coil every half-turn using ___.`,'a split-ring commutator',['slip rings','a transformer','a rectifier'],'The commutator keeps the torque in the same sense.'];},
 r=>{return [`The sensitivity of a moving-coil galvanometer is increased by ___.`,'increasing the number of turns of the coil',['using a thicker control spring','reducing the magnetic field','reducing the area of the coil'],'Deflection torque grows with N, B and A.'];}
],
'Electromagnetic induction':[
 r=>{const Np=r.pick([100,200,400,500]),Ns=r.pick([50,100,1000,2000]),Vp=r.pick([12,24,110,220,240]);const Vs=Vp*Ns/Np;if(Math.abs(Vs*100-Math.round(Vs*100))>1e-9)return null;return P(`An ideal transformer has ${Np} primary turns and ${Ns} secondary turns. The primary voltage is ${Vp} V. Find the secondary voltage.`,Vs,'V',[Vp*Np/Ns,Vp+Ns/Np,Vs*2],`Vs = Vp × Ns/Np = ${Vp} × ${Ns}/${Np} = ${clean(Vs)} V.`);},
 r=>{const Vp=r.pick([200,220,240]),Vs=r.pick([20,22,24,12]),Is=r.pick([2,5,10]);const Ip=Vs*Is/Vp;if(Math.abs(Ip*100-Math.round(Ip*100))>1e-9)return null;return P(`An ideal transformer steps ${Vp} V down to ${Vs} V. The secondary current is ${Is} A. Find the primary current.`,Ip,'A',[Is*Vp/Vs,Is,Ip*10],`Vp Ip = Vs Is, so Ip = ${Vs}×${Is}/${Vp} = ${clean(Ip)} A.`);},
 r=>{const N=r.pick([50,100,200,500]),dphi=r.pick([0.01,0.02,0.05]),dt=r.pick([0.1,0.2,0.5]);return P(`A coil of ${N} turns experiences a flux change of ${dphi} Wb in ${dt} s. Find the induced e.m.f.`,N*dphi/dt,'V',[N*dphi*dt,dphi/dt,N*dt/dphi],`E = NΔΦ/Δt = ${N} × ${dphi}/${dt} = ${clean(N*dphi/dt)} V.`);},
 r=>{const B=r.pick([0.1,0.2,0.5]),L=r.pick([0.2,0.5,1]),v=r.pick([2,5,10]);return P(`A conductor ${L} m long moves at ${v} m/s at right angles to a field of ${B} T. Find the induced e.m.f.`,B*L*v,'V',[B*L/v,B*v,B*L*v*10],`E = BLv = ${B} × ${L} × ${v} = ${clean(B*L*v)} V.`);},
 r=>{const L=r.pick([0.2,0.5,1,2]),I=r.pick([2,4,5,10]);return P(`Find the energy stored in an inductor of ${L} H carrying a current of ${I} A.`,0.5*L*I*I,'J',[L*I*I,L*I,0.5*L*I],`E = ½LI² = ½ × ${L} × ${I*I} = ${clean(0.5*L*I*I)} J.`);},
 r=>{return [`Lenz’s law is a consequence of the conservation of ___.`,'energy',['charge','mass','momentum'],'The induced current opposes the change that causes it.'];},
 r=>{return [`A step-up transformer has ___.`,'more turns on the secondary coil than on the primary',['more turns on the primary','the same number of turns on each','no core'],'Vs/Vp = Ns/Np.'];},
 r=>{return [`Eddy current losses in a transformer core are reduced by ___.`,'laminating the core',['using a solid core','using thicker wire','removing the core'],'Thin insulated laminations break up the eddy current paths.'];}
],
'Simple a.c. circuits':[
 r=>{const V=r.pick([110,220,240,12]);return [`The r.m.s. value of an alternating voltage is ${V} V. Its peak value is ___.`,`${V}√2 V`,[`${V}/√2 V`,`${V*2} V`,`${V} V`],`V₀ = √2 × V(rms) = ${V}√2 V.`];},
 r=>{const f=r.pick([50,60,100]),L=r.pick([0.1,0.2,0.5]);return [`Find the inductive reactance of a ${L} H inductor at ${f} Hz, in terms of π.`,`${clean(2*f*L)}π Ω`,[`${clean(f*L)}π Ω`,`${clean(4*f*L)}π Ω`,`${clean(f/L)}π Ω`],`X = 2πfL = 2π × ${f} × ${L} = ${clean(2*f*L)}π Ω.`];},
 r=>{const [R,X,Z]=r.pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10],[12,16,20],[9,12,15]]);return P(`A resistor of ${R} Ω is in series with a net reactance of ${X} Ω. Find the impedance.`,Z,'Ω',[R+X,Math.abs(X-R),Z+1],`Z = √(R² + X²) = √(${R*R} + ${X*X}) = ${Z} Ω.`);},
 r=>{const [R,X,Z]=r.pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10]]);return [`A series circuit has R = ${R} Ω and net reactance ${X} Ω. Find the power factor.`,frac(R,Z),[frac(X,Z),frac(R,X),frac(Z,R)].filter(x=>x!==frac(R,Z)),`Power factor = R/Z = ${R}/${Z} = ${frac(R,Z)}.`];},
 r=>{const V=r.pick([100,220,240]),R=r.pick([10,20,50]);return P(`An r.m.s. voltage of ${V} V is applied across a ${R} Ω resistor. Find the r.m.s. current.`,V/R,'A',[V*R,R/V,V/R*2],`I = V/R = ${V}/${R} = ${clean(V/R)} A.`);},
 r=>{return [`In a series R-L-C circuit at resonance, the impedance is ___.`,'a minimum (equal to R)',['a maximum','zero','infinite'],'The inductive and capacitive reactances cancel.'];},
 r=>{return [`In a purely inductive a.c. circuit, the current ___ the voltage by 90°.`,'lags',['leads','is in phase with','is double'],'For an inductor, current lags voltage (ELI).'];},
 r=>{return [`In a purely capacitive a.c. circuit, the current ___ the voltage by 90°.`,'leads',['lags','is in phase with','is half'],'For a capacitor, current leads voltage (ICE).'];}
],
'Conduction of electricity through liquids and gases':[
 r=>{const Z=r.pick([0.0003,0.0004,0.001]),I=r.pick([2,5,10]),t=r.pick([100,200,500]);return P(`The electrochemical equivalent of a metal is ${Z} g/C. Find the mass deposited when ${I} A flows for ${t} s.`,Z*I*t,'g',[Z*I/t,Z*t,Z*I*t*10],`m = Zit = ${Z} × ${I} × ${t} = ${clean(Z*I*t)} g.`);},
 r=>{const I=r.pick([2,5,10]),t=r.pick([60,100,300,600]);return P(`A current of ${I} A flows for ${t} s. Find the quantity of charge passed.`,I*t,'C',[I/t,t/I,I+t],`Q = It = ${I} × ${t} = ${I*t} C.`);},
 r=>{const m1=r.pick([1,2,4]),f=r.pick([2,3]);return [`In electrolysis, the mass deposited is ${m1} g for a certain charge. If the charge is multiplied by ${f}, the mass deposited becomes ___.`,`${m1*f} g`,[`${clean(m1/f)} g`,`${m1*f*f} g`,`${m1} g`],`Faraday’s first law: mass is proportional to charge.`];},
 r=>{return [`Which of these is a non-electrolyte?`,'sugar solution',['dilute sulphuric acid','brine','copper(II) sulphate solution'],'A non-electrolyte gives no ions in solution.'];},
 r=>{return [`In electroplating, the object to be plated is made the ___.`,'cathode',['anode','electrolyte','salt bridge'],'Metal ions are reduced at the cathode.'];},
 r=>{return [`Which device uses conduction of electricity through a gas at low pressure?`,'fluorescent tube',['electroplating bath','transformer','electric kettle'],'The gas discharge produces light.'];},
 r=>{return [`At low pressure, a gas discharge tube glows because ___.`,'ionised atoms emit light as they recombine',['the gas is heated white hot','the glass is a conductor','the electrodes melt'],'Collisions excite and ionise the gas.'];},
 r=>{return [`Faraday’s second law of electrolysis states that the masses of different substances deposited by the same charge are proportional to their ___.`,'chemical equivalents',['densities','melting points','volumes'],'m ∝ atomic mass/valency.'];}
],
'Elementary modern physics':[
 r=>{const f=r.pick([2,4,5,6,8,10]);return PS(`Find the energy of a photon of frequency ${f} × 10¹⁴ Hz. (h = 6.6 × 10⁻³⁴ J s)`,6.6e-34*f*1e14,'J',[6.6e-34/ (f*1e14),6.6e-34*f,6.6e-34*f*1e15],`E = hf = 6.6×10⁻³⁴ × ${f}×10¹⁴ = ${sciF(6.6e-34*f*1e14)} J.`);},

 r=>{const f=r.pick([1.5,2,3]),w=r.pick([3.3,6.6,9.9]);const E=6.6e-34*f*1e15,ke=E-w*1e-19;if(ke<=0)return null;return PS(`Light of frequency ${f} × 10¹⁵ Hz falls on a metal of work function ${w} × 10⁻¹⁹ J. Find the maximum kinetic energy of the photoelectrons. (h = 6.6 × 10⁻³⁴ J s)`,ke,'J',[E+w*1e-19,E,w*1e-19],`K.E. = hf − φ = ${sciF(E)} − ${w}×10⁻¹⁹ = ${sciF(ke)} J.`);},
 r=>{const T=r.pick([2,3,4,5,6]),n=r.int(2,5);return [`A radioactive sample has a half-life of ${T} days. What fraction remains after ${T*n} days?`,`1/${2**n}`,[`1/${2*n}`,`1/${n}`,`1/${2**(n+1)}`],`${n} half-lives: (1/2)^${n} = 1/${2**n}.`];},
 r=>{const T=r.pick([2,4,5,10]),n=r.int(2,4),m=r.pick([32,64,80,160]);return P(`A sample of mass ${m} g has a half-life of ${T} h. What mass remains after ${T*n} h?`,m/2**n,'g',[m/n,m/2**(n+1),m/2],`${n} half-lives: ${m}/${2**n} = ${clean(m/2**n)} g.`);},
 r=>{const dm=r.pick([1,2,3,5]);return PS(`A nuclear reaction results in a mass defect of ${dm} × 10⁻³⁰ kg. Find the energy released. (c = 3 × 10⁸ m/s)`,dm*1e-30*9e16,'J',[dm*1e-30*3e8,dm*1e-30*9e8,dm*1e-30/9e16],`E = Δmc² = ${dm}×10⁻³⁰ × 9×10¹⁶ = ${sciF(dm*1e-30*9e16)} J.`);},
 r=>{return [`Which of the following radiations is the most penetrating?`,'gamma rays',['alpha particles','beta particles','all are equally penetrating'],'Gamma rays are stopped only by thick lead or concrete.'];},
 r=>{return [`An alpha particle is ___.`,'a helium nucleus',['an electron','a proton','a neutron'],'It has 2 protons and 2 neutrons.'];},
 r=>{return [`Emission of a beta particle from a nucleus changes the atomic number by ___.`,'+1',['−1','−2','0'],'A neutron changes into a proton.'];},
 r=>{return [`Einstein’s photoelectric equation is ___.`,'hf = φ + ½mv²',['hf = ½mv² − φ','E = mc','hf = φ ½mv²'],'The photon energy equals the work function plus the maximum kinetic energy.'];},
 r=>{return [`X-rays are produced when ___.`,'fast electrons strike a metal target',['alpha particles are emitted','light passes through glass','a nucleus decays'],'The electrons are suddenly decelerated.'];}
],
'Introductory electronics':[
 r=>{const Ib=r.pick([20,40,50,100]),b=r.pick([20,50,100]);return P(`A transistor has a base current of ${Ib} μA and a current gain of ${b}. Find the collector current.`,Ib*b/1000,'mA',[Ib*b,Ib/b,Ib+b],`Ic = β Ib = ${b} × ${Ib} μA = ${clean(Ib*b)} μA = ${clean(Ib*b/1000)} mA.`);},
 r=>{return [`In a p-type semiconductor the majority charge carriers are ___.`,'holes',['electrons','protons','neutrons'],'A trivalent impurity creates holes.'];},
 r=>{return [`In an n-type semiconductor the majority carriers are ___.`,'electrons',['holes','protons','positive ions'],'A pentavalent impurity donates free electrons.'];},
 r=>{return [`A p-n junction diode conducts mainly when it is ___.`,'forward-biased',['reverse-biased','unbiased','heated only'],'The depletion layer narrows in forward bias.'];},
 r=>{return [`The main use of a diode in a power supply is ___.`,'rectification',['amplification','transformation','insulation'],'It converts a.c. to d.c.'];},
 r=>{return [`A transistor can be used as ___.`,'an amplifier or a switch',['a transformer','a rectifier only','a resistor only'],'A small base current controls a larger collector current.'];},
 r=>{return [`Doping silicon with phosphorus produces ___.`,'an n-type semiconductor',['a p-type semiconductor','an insulator','a superconductor'],'Phosphorus has five valence electrons.'];},
 r=>{return [`A pure semiconductor with no impurities is called ___.`,'intrinsic',['extrinsic','n-type','p-type'],'Impurities (dopants) make it extrinsic.'];},
 r=>{return [`The band gap of an insulator is ___ that of a semiconductor.`,'much larger than',['much smaller than','equal to','zero compared with'],'Electrons cannot easily jump to the conduction band.'];}
]
};


/* Extra makers for topics that are mostly conceptual */
GEN_PHYS['Conduction of electricity through liquids and gases'].push(
 r=>{const Z=r.pick([0.0003,0.0004,0.0006,0.001]),I=r.pick([2,4,5,10]),t=r.pick([100,200,300,500]);const m=Z*I*t;return P(`The electrochemical equivalent of a metal is ${Z} g/C. How long must a current of ${I} A flow to deposit ${clean(m)} g?`,t,'s',[t*2,t/2,m*I,t+I],`t = m/(Zi) = ${clean(m)}/(${Z}×${I}) = ${t} s.`);},
 r=>{const Z=r.pick([0.0003,0.0004,0.0006,0.001]),I=r.pick([2,4,5,10]),t=r.pick([100,200,300,500]);const m=Z*I*t;return P(`A metal of electrochemical equivalent ${Z} g/C is deposited at ${clean(m)} g in ${t} s. Find the current.`,I,'A',[I*2,I/2,m/t,I+1],`I = m/(Zt) = ${clean(m)}/(${Z}×${t}) = ${I} A.`);},
 r=>{const Q=r.pick([100,200,500,1000]),t=r.pick([10,20,50,100]);return P(`A charge of ${Q} C passes through an electrolyte in ${t} s. Find the average current.`,Q/t,'A',[Q*t,t/Q,Q/t*2],`I = Q/t = ${Q}/${t} = ${clean(Q/t)} A.`);},
 r=>{const Z=r.pick([0.0003,0.0004,0.001]),m=r.pick([0.3,0.6,1.2,2]);return P(`Find the charge needed to deposit ${m} g of a metal of electrochemical equivalent ${Z} g/C.`,m/Z,'C',[m*Z,m/Z/10,m/Z*10],`Q = m/Z = ${m}/${Z} = ${clean(m/Z)} C.`);}
);
GEN_PHYS['Introductory electronics'].push(
 r=>{const Ic=r.pick([2,4,5,10,20]),Ib=r.pick([20,40,50,100]);return P(`A transistor has a collector current of ${Ic} mA and a base current of ${Ib} μA. Find its current gain.`,Ic*1000/Ib,'',[Ic/Ib,Ic*Ib,Ib/Ic],`β = Ic/Ib = ${Ic*1000}/${Ib} = ${clean(Ic*1000/Ib)}.`);},
 r=>{const b=r.pick([50,100,200]),Ic=r.pick([5,10,20]);return P(`A transistor of current gain ${b} has a collector current of ${Ic} mA. Find the base current.`,Ic*1000/b,'μA',[Ic*b,Ic/b,Ic*1000*b],`Ib = Ic/β = ${Ic} mA/${b} = ${clean(Ic*1000/b)} μA.`);},
 r=>{const Ic=r.pick([2,4,5,10]),Ib=r.pick([20,40,50,100]);return P(`In a transistor, Ic = ${Ic} mA and Ib = ${Ib} μA. Find the emitter current.`,Ic+Ib/1000,'mA',[Ic-Ib/1000,Ic*Ib,Ib],`Ie = Ib + Ic = ${Ic} + ${Ib/1000} = ${clean(Ic+Ib/1000)} mA.`);},
 r=>{const Ic=r.pick([2,4,5,10]),R=r.pick([1,2,5]);return P(`A collector current of ${Ic} mA flows through a ${R} kΩ load. Find the voltage across the load.`,Ic*R,'V',[Ic/R,Ic*R*1000,Ic+R],`V = IR = ${Ic} mA × ${R} kΩ = ${Ic*R} V.`);},
 r=>{return [`A full-wave rectifier ___.`,'converts both halves of the a.c. cycle into d.c. pulses',['blocks both halves of the cycle','amplifies the signal','steps up the voltage'],'It uses all of each cycle.'];},
 r=>{return [`In a half-wave rectifier, current flows during ___.`,'one half of each cycle',['the whole cycle','neither half','four quarters of the cycle'],'The diode conducts only when forward-biased.'];},
 r=>{return [`The depletion layer of a p-n junction ___ when the junction is reverse-biased.`,'widens',['narrows','disappears','becomes a conductor'],'The holes and electrons are pulled away from the junction.'];}
);
GEN_PHYS['Simple a.c. circuits'].push(
 r=>{const I=r.pick([2,5,10,20]);return [`The r.m.s. value of an alternating current is ${I} A. Its peak value is ___.`,`${I}√2 A`,[`${I}/√2 A`,`${2*I} A`,`${I} A`],`I₀ = √2 × I(rms) = ${I}√2 A.`];},
 r=>{const T=r.pick([0.02,0.01,0.04,0.0167]);if(T===0.0167)return null;return P(`An alternating current has a period of ${T} s. Find its frequency.`,1/T,'Hz',[T,T*100,1/T/2],`f = 1/T = 1/${T} = ${clean(1/T)} Hz.`);},
 r=>{const V=r.pick([110,220,240]),I=r.pick([2,4,5]),pf=r.pick([0.5,0.6,0.8,1]);return P(`An a.c. circuit has V(rms) = ${V} V, I(rms) = ${I} A and power factor ${pf}. Find the average power.`,V*I*pf,'W',[V*I,V*I/pf,V*pf],`P = VI cos φ = ${V} × ${I} × ${pf} = ${clean(V*I*pf)} W.`);},
 r=>{const f=r.pick([50,60,100]);return [`Find the angular frequency of an a.c. supply of frequency ${f} Hz, in terms of π.`,`${2*f}π rad/s`,[`${f}π rad/s`,`${4*f}π rad/s`,`${f/2}π rad/s`],`ω = 2πf = ${2*f}π rad/s.`];},
 r=>{const f=r.pick([2,3,4]);return [`The frequency of an a.c. supply through an inductor is multiplied by ${f}. The inductive reactance is multiplied by ___.`,String(f),[`1/${f}`,String(f*f),'1'],'X = 2πfL is proportional to f.'];}
);
GEN_PHYS['Dispersion of light and electromagnetic spectrum'].push(
 r=>{const l=r.pick([3,6,5,0.5,1.5]),e=r.pick([-7,-6,-3,-2]);const lam=l*10**e;return PS(`An electromagnetic wave has a wavelength of ${sciF(lam)} m. Find its frequency. (c = 3 × 10⁸ m/s)`,3e8/lam,'Hz',[3e8*lam,3e8/lam/10,3e8/lam*10],`f = c/λ = 3×10⁸/${sciF(lam)} = ${sciF(3e8/lam)} Hz.`);},
 r=>{return [`Which radiation is used for cooking and radar?`,'microwaves',['X-rays','ultraviolet','gamma rays'],'Microwaves are absorbed by water molecules and reflected by objects.'];},
 r=>{return [`Which radiation is used to examine fractures in bones?`,'X-rays',['infrared','radio waves','microwaves'],'X-rays pass through flesh but are absorbed by bone.'];},
 r=>{return [`Which radiation causes sunburn?`,'ultraviolet',['infrared','radio waves','microwaves'],'High-energy UV damages skin cells.'];},
 r=>{return [`All electromagnetic waves travel at the same speed in ___.`,'a vacuum',['water','glass','air only'],'The speed is 3 × 10⁸ m/s.'];},
 r=>{return [`Arrange in order of increasing frequency: radio, infrared, visible light, X-rays. The correct order is ___.`,'radio, infrared, visible light, X-rays',['X-rays, visible light, infrared, radio','infrared, radio, X-rays, visible light','visible light, radio, infrared, X-rays'],'Frequency rises from radio waves up to gamma rays.'];},
 r=>{return [`The colour of light with the longest wavelength is ___.`,'red',['violet','green','blue'],'Red is at the long-wavelength end of the visible spectrum.'];},
 r=>{return [`A rainbow is formed by ___ and ___ of sunlight in raindrops.`,'refraction and internal reflection',['diffraction and absorption','polarisation and interference','conduction and radiation'],'Each raindrop disperses and reflects the light.'];}
);
GEN_PHYS['Structure of matter and kinetic theory'].push(
 r=>{return [`The molecular theory explains the rise of water in a capillary tube by ___.`,'adhesion and surface tension',['gravity','conduction','diffusion'],'Water molecules cling to the glass more strongly than to each other.'];},
 r=>{return [`Mercury does not wet glass because ___.`,'cohesion is greater than adhesion',['adhesion is greater than cohesion','it is a gas','it is heavy only'],'Its meniscus is convex.'];},
 r=>{return [`The existence of Brownian motion supports the idea that ___.`,'matter is made of moving particles',['matter is continuous','matter has no mass','light is a wave'],'The jerky motion arises from molecular collisions.'];},
 r=>{return [`A gas exerts pressure on its container because its molecules ___.`,'collide with the walls and change momentum',['stick to the walls','are at rest','attract the walls'],'Many collisions per second give a steady force.'];},
 r=>{return [`Which assumption is NOT part of the kinetic theory of gases?`,'molecules attract each other strongly',['collisions are perfectly elastic','molecules are very small compared with their separations','molecules are in random motion'],'Intermolecular forces are assumed negligible except during collisions.'];},
 r=>{const n=r.pick([2,3,4]);return [`If the volume of a gas is reduced to 1/${n} at constant temperature, the number of molecular collisions per second on the walls ___.`,`increases (about ${n} times)`,[`decreases`,`stays the same`,`becomes zero`],'The molecules are closer together, so collisions are more frequent.'];},
 r=>{return [`Evaporation is a ___ process that takes place ___.`,'surface; at any temperature',['bulk; only at the boiling point','surface; only at 100 °C','bulk; at any temperature'],'The faster molecules escape from the surface of the liquid.'];},
 r=>{return [`Which of these is a property of solids but not of liquids?`,'a definite shape',['a definite volume','compressibility','fluidity'],'Solids keep their shape; liquids take the shape of the container.'];}
);
GEN_PHYS['Change of state'].push(
 r=>{const m=r.pick([0.1,0.2,0.5]),t=r.pick([100,80,60]);const Q=m*4200*t+m*2.26e6;return PS(`Find the heat needed to change ${m} kg of water at ${100-t} °C... into steam at 100 °C. (c = 4200 J/kg K, L = 2.26 × 10⁶ J/kg)`.replace(` at ${100-t} °C...`,` at ${100-t} °C`),Q,'J',[m*2.26e6,m*4200*t,Q*2],`Q = mcΔθ + ml = ${sciF(m*4200*t)} + ${sciF(m*2.26e6)} = ${sciF(Q)} J.`);},
 r=>{return [`The temperature of boiling water stays at 100 °C while it is being heated because ___.`,'the heat supplied is used as latent heat of vaporisation',['no heat is being supplied','the thermometer is faulty','water has no specific heat'],'Latent heat breaks the bonds without raising the temperature.'];},
 r=>{return [`Steam at 100 °C causes a more severe burn than boiling water at 100 °C because ___.`,'steam carries extra latent heat which it gives up on condensing',['steam is heavier','steam is hotter','steam is a better conductor'],'Condensation releases the latent heat.'];},
 r=>{return [`Latent heat is the heat absorbed or released during ___.`,'a change of state without change of temperature',['a change of temperature without change of state','expansion of a solid','compression of a gas'],'It is the energy needed to change the state.'];}
);
GEN_PHYS['Propagation of sound waves'].push(
 r=>{const v=r.pick([1500,5000,330,340]),t=r.pick([2,4,0.5,1]);return P(`Sound travels at ${v} m/s in a medium. How far does it travel in ${t} s?`,v*t,'m',[v/t,v+t,v*t*2],`d = vt = ${v} × ${t} = ${clean(v*t)} m.`);},
 r=>{const d=r.pick([340,680,1020,1700]),v=340;return P(`How long does sound take to travel ${d} m in air? (speed of sound = 340 m/s)`,d/v,'s',[d*v,v/d,d/v*2],`t = d/v = ${d}/340 = ${clean(d/v)} s.`);},
 r=>{const d=r.pick([1500,3000,4500]),v=1500;return P(`A ship sends a sound pulse to the sea bed, and the echo returns after ${2*d/v} s. The speed of sound in sea water is 1500 m/s. Find the depth.`,d,'m',[2*d,d/2,d*2],`depth = vt/2 = 1500 × ${2*d/v}/2 = ${d} m.`);},
 r=>{return [`Echoes are used in ___.`,'sonar to measure the depth of the sea',['microscopes','thermometers','electroplating'],'The echo time gives the distance.'];},
 r=>{return [`The speed of sound in a gas is greater when the gas is ___.`,'hotter',['colder','denser only','at lower temperature'],'v is proportional to the square root of absolute temperature.'];}
);
GEN_PHYS['Characteristics of sound waves'].push(
 r=>{const v=340,L=r.pick([0.17,0.34,0.5,1]),n=r.pick([3,5]);return P(`Find the frequency of the ${n===3?'first overtone':'second overtone'} of a closed pipe ${L} m long. (speed of sound = 340 m/s)`,n*v/(4*L),'Hz',[v/(4*L),2*v/(4*L),n*v/(2*L)],`In a closed pipe the overtones are odd multiples of the fundamental ${clean(v/(4*L))} Hz: ${n} × ${clean(v/(4*L))} = ${clean(n*v/(4*L))} Hz.`);},
 r=>{const f=r.pick([200,256,440,512]);return P(`A note has a frequency of ${f} Hz. Find its period.`,1/f,'s',[f,f*2,1/f*10],`T = 1/f = ${clean(1/f)} s.`);},
 r=>{return [`A siren produces a note of higher pitch when it ___.`,'rotates faster',['rotates more slowly','is made larger','is placed in water'],'A higher rate of puffs means a higher frequency.'];}
);

function buildGeneratedPhysics(perTopic){
  const out=[];
  Object.entries(GEN_PHYS).forEach(([topic,makers])=>{
    const seen=new Set();let n=0,tries=0,h=7;for(const ch of topic)h=(h*33+ch.charCodeAt(0))>>>0;
    while(n<perTopic&&tries<perTopic*40){
      const rng=makeRng(h+tries*104729+3),maker=makers[tries%makers.length];tries++;
      let res;try{res=maker(rng);}catch(e){continue;}
      if(!res||res.length<4)continue;let [q,c,w,e]=res;
      const num=t=>{if(/[\/√]/.test(String(t)))return null;const m=/^(−|-)?([0-9]*\.?[0-9]+)(?: × 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?/.exec(String(t));if(!m)return null;let v=parseFloat(m[2]);if(m[3])v*=10**parseInt(m[3].replace(/⁻/g,'-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d)),10);return m[1]?-v:v;};
      const cv=num(c);
      w=(w||[]).filter((x,i,a)=>x!==c&&a.indexOf(x)===i).filter(x=>{if(cv===null)return true;const xv=num(x);if(xv===null)return true;if(xv<=0&&cv>0)return false;if(xv===0)return false;if(cv===0)return true;const ra=Math.abs(xv/cv);return ra<300&&ra>1/300;}).slice(0,3);
      if(w.length<3||seen.has(q))continue;
      const fix=t=>String(t).replace(/(^|[\s(\[,<>=])-(?=[0-9])/g,'$1−');
      seen.add(q);n++;out.push({subject:'Physics',topic,q:fix(q),c:fix(c),w:w.map(fix),e:fix(e)});
    }
  });
  return out;
}
