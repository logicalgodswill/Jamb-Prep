'use strict';
/* Chemistry generators (v2.5.0). Uses helpers from gen-math.js and gen-phys.js (makeRng, W, clean, frac, sub, sciF, P, PS).
   Calculation topics use computed answers; descriptive topics use fact tables that turn each fact into a question
   with distractors taken from the same table, so wrong options are plausible. Aimed at JAMB-level difficulty. */
const AR={H:1,He:4,Li:7,C:12,N:14,O:16,F:19,Na:23,Mg:24,Al:27,Si:28,P:31,S:32,Cl:35.5,K:39,Ca:40,Mn:55,Fe:56,Cu:64,Zn:65,Br:80,Ag:108,I:127,Pb:207,Cr:52};
function mm(f){const st=[{}];let i=0;while(i<f.length){const c=f[i];if(c==='('){st.push({});i++;}else if(c===')'){i++;let n='';while(/\d/.test(f[i]||''))n+=f[i++];const k=+n||1;const top=st.pop();for(const e in top)st[st.length-1][e]=(st[st.length-1][e]||0)+top[e]*k;}else if(/[A-Z]/.test(c)){let e=c;i++;if(/[a-z]/.test(f[i]||''))e+=f[i++];let n='';while(/\d/.test(f[i]||''))n+=f[i++];const k=+n||1;st[st.length-1][e]=(st[st.length-1][e]||0)+k;}else i++;}let t=0;for(const e in st[0])t+=AR[e]*st[0][e];return t;}
const fx=f=>f.replace(/([A-Za-z)])(\d+)/g,(m,a,d)=>a+sub(d));
const COMPS=['NaOH','H2SO4','CaCO3','Na2CO3','HCl','HNO3','KOH','Ca(OH)2','MgSO4','Al2O3','Fe2O3','CuSO4','NH3','NaCl','KMnO4','C6H12O6','CH3COOH','NH4Cl','Al2(SO4)3','Mg(OH)2','Na2SO4','K2CO3','CaO','MgO','CO2','SO2','H2O','NH4NO3','ZnO','CuO','FeSO4','AgNO3'];
const pickOther=(r,arr,v,n)=>arr.filter(x=>x!==v).sort(()=>r.f()-.5).slice(0,n);
const tbl=(rows,fq,bq,ex)=>{ex=ex||[];const mk=[];rows.forEach(([k,v,e],i)=>{
  mk.push(r=>{const others=[...new Set(rows.filter(x=>x[1]!==v).map(x=>x[1]).concat(ex.filter(x=>x!==v)))];if(others.length<3)return null;const w=others.sort(()=>r.f()-.5).slice(0,3);return [fq(k),v,w,e||`${k}: ${v}.`];});
  if(bq&&rows.filter(x=>x[1]===v).length===1)mk.push(r=>{const others=rows.filter(x=>x[0]!==k).map(x=>x[0]);if(others.length<3)return null;return [bq(v),k,others.sort(()=>r.f()-.5).slice(0,3),e||`${v} corresponds to ${k}.`];});
});return mk;};
const Q1=(q,c,w,e)=>()=>[q,c,w,e];

/* ---- calculation helpers ---- */
const REACTIONS=[
 {eq:'CaCO₃ → CaO + CO₂',a:['CaCO3',1],b:['CaO',1,'mass'],name:'calcium oxide',an:'calcium trioxocarbonate(IV)'},
 {eq:'CaCO₃ → CaO + CO₂',a:['CaCO3',1],b:['CO2',1,'mass'],name:'carbon(IV) oxide',an:'calcium trioxocarbonate(IV)'},
 {eq:'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂',a:['CaCO3',1],b:['CO2',1,'vol'],name:'carbon(IV) oxide at s.t.p.',an:'calcium trioxocarbonate(IV)'},
 {eq:'Zn + H₂SO₄ → ZnSO₄ + H₂',a:['Zn',1],b:['H2',1,'vol'],name:'hydrogen at s.t.p.',an:'zinc'},
 {eq:'Mg + 2HCl → MgCl₂ + H₂',a:['Mg',1],b:['H2',1,'vol'],name:'hydrogen at s.t.p.',an:'magnesium'},
 {eq:'2KClO₃ → 2KCl + 3O₂',a:['KClO3',2],b:['O2',3,'vol'],name:'oxygen at s.t.p.',an:'potassium chlorate(V)'},
 {eq:'NaOH + HCl → NaCl + H₂O',a:['NaOH',1],b:['NaCl',1,'mass'],name:'sodium chloride',an:'sodium hydroxide'},
 {eq:'2H₂ + O₂ → 2H₂O',a:['H2',2],b:['H2O',2,'mass'],name:'water',an:'hydrogen'},
 {eq:'Fe₂O₃ + 3CO → 2Fe + 3CO₂',a:['Fe2O3',1],b:['Fe',2,'mass'],name:'iron',an:'iron(III) oxide'},
 {eq:'2Mg + O₂ → 2MgO',a:['Mg',2],b:['MgO',2,'mass'],name:'magnesium oxide',an:'magnesium'}
];
const ARM=f=>AR[f]!==undefined?AR[f]:(f==='H2'?2:f==='O2'?32:mm(f));
const NUC=[['alpha','α',4,2],['beta','β',0,-1]];

const GEN_CHEM={
'Separation of mixtures and purification':[].concat(tbl([
 ['sand and water','filtration'],['common salt crystals from brine without collecting water','evaporation to crystallisation'],['an ethanol-rich fraction from dilute aqueous ethanol by repeated condensation','fractional distillation'],['iron filings and sulphur','using a magnet'],['the dyes in black ink','paper chromatography'],['iodine and sand','sublimation'],['oil and water','a separating funnel'],['ammonium chloride and sodium chloride','sublimation'],['pure water from sea water','simple distillation'],['the fractions of crude oil','fractional distillation'],['plant pigments','column chromatography'],['chalk and water','filtration or decantation'],['alcohol from fermented liquor','distillation']
 ],k=>`The best method of separating ${k} is ___.`,null),[
 Q1('At a stated pressure, which observation supports purity of a typical crystalline or liquid sample?','a sharp, fixed melting or boiling point',['a melting point over a wide range','variable composition','dissolving in all solvents'],'Many impurities broaden melting intervals, but a sharp transition alone cannot prove purity.'),
 Q1('Which of the following is a chemical change?','burning of magnesium ribbon',['melting of ice','dissolving of sugar','evaporation of water'],'A new substance (MgO) is formed.'),
 Q1('Which of the following is a physical change?','sublimation of iodine',['rusting of iron','burning of wood','fermentation of sugar'],'No new substance is formed.'),
 Q1('A mixture differs from a compound because in a mixture ___.','the components keep their own properties and can be separated physically',['the components are chemically combined','the composition is fixed','heat is always evolved on mixing'],'Compounds have fixed composition and new properties.'),
 Q1('Paper chromatography separates dissolved dyes because they differ in ___.','solubility in the solvent and attraction to the paper',['boiling point only','density only','colour only'],'Different components travel at different speeds.'),
 Q1('In ordinary fractional distillation of an ideal binary mixture, the more volatile component preferentially ___.','distils over first',['remains in the flask','distils last','decomposes'],'The first vapour is enriched in the more volatile component.'),
 Q1('Which of the following is a compound?','sodium chloride',['air','sea water','brass'],'The others are mixtures.')
]),
'Chemical combination and the mole':[
 r=>{const f=r.pick(COMPS),M=mm(f),n=r.pick([0.1,0.2,0.25,0.5,2,3,0.05]),m=n*M;if(Math.abs(m*100-Math.round(m*100))>1e-6)return null;return P(`How many moles are present in ${clean(m)} g of ${fx(f)}? (${[...new Set(f.match(/[A-Z][a-z]?/g))].map(e=>e+' = '+AR[e]).join(', ')})`,n,'mol',[m/M*2,m*M,M/m,n*10],`Moles = mass ÷ molar mass = ${clean(m)} ÷ ${clean(M)} = ${clean(n)} mol.`);},
 r=>{const f=r.pick(COMPS),M=mm(f),n=r.pick([0.1,0.2,0.25,0.5,2,3]),m=n*M;if(Math.abs(m*100-Math.round(m*100))>1e-6)return null;return P(`Calculate the mass of ${n} mol of ${fx(f)}. (${[...new Set(f.match(/[A-Z][a-z]?/g))].map(e=>e+' = '+AR[e]).join(', ')})`,m,'g',[n/M,m*2,M,m+n],`Mass = moles × molar mass = ${n} × ${clean(M)} = ${clean(m)} g.`);},
 r=>{const f=r.pick(COMPS),M=mm(f);return P(`Calculate the relative molecular mass of ${fx(f)}. (${[...new Set(f.match(/[A-Z][a-z]?/g))].map(e=>e+' = '+AR[e]).join(', ')})`,M,'',[M+AR.H*2,M-1,M*2,M+16],`Add the atomic masses of all the atoms in the formula: ${clean(M)}.`);},
 r=>{const n=r.pick([0.5,2,3,0.25,0.1,5]);return PS(`How many molecules are present in ${n} mol of a gas? (Avogadro’s number = 6.02 × 10²³)`,n*6.02e23,'',[n*6.02e22,n/6.02e23,n*6.02e24],`N = n × 6.02 × 10²³ = ${sciF(n*6.02e23)}.`);},
 r=>{const pairs=[['MgO','Mg'],['NH4NO3','N'],['CaCO3','Ca'],['Fe2O3','Fe'],['CuSO4','Cu'],['Al2O3','Al'],['NaOH','Na'],['CO2','C']];const [f,e]=r.pick(pairs);const cnt=(f.match(new RegExp(e+'(?![a-z])(\\d*)'))||[])[1];const k=+cnt||1;const pct=k*AR[e]/mm(f)*100;if(Math.abs(pct*10-Math.round(pct*10))>1e-6)return null;return P(`Calculate the percentage by mass of ${e} in ${fx(f)}. (${[...new Set(f.match(/[A-Z][a-z]?/g))].map(x=>x+' = '+AR[x]).join(', ')})`,pct,'%',[100-pct,pct/2,pct*2,pct+10],`% = ${k} × ${AR[e]} ÷ ${clean(mm(f))} × 100 = ${clean(pct)}%.`);},
 r=>{const ox=r.pick([['Mg','MgO',1,1],['Al','Al2O3',2,3],['Fe','Fe2O3',2,3],['Cu','CuO',1,1],['Na','Na2O',2,1],['Zn','ZnO',1,1],['Ca','CaO',1,1]]);const [m,f,a,b]=ox;const mass1=a*AR[m]*r.pick([1,2]),mass2=b*16*(mass1/(a*AR[m]));const q=`A metallic oxide contains ${clean(mass1)} g of the metal and ${clean(mass2)} g of oxygen. Find its empirical formula. (${m} = ${AR[m]}, O = 16)`;const wr=[`${m}O`,`${m}2O`,`${m}2O3`,`${m}O2`,`${m}3O4`].filter(x=>x!==f);return [q,fx(f),wr.slice(0,3).map(fx),`Moles: ${m} = ${clean(mass1)}/${AR[m]} = ${clean(mass1/AR[m])}; O = ${clean(mass2)}/16 = ${clean(mass2/16)}; ratio ${a}:${b} gives ${fx(f)}.`];},
 r=>{const R=r.pick(REACTIONS),[fa,ca]=R.a,[fb,cb,kind]=R.b,Ma=ARM(fa),Mb=ARM(fb);const mA=ca*Ma*r.pick([1,2,5,10])/ (fa==='Zn'||fa==='Mg'?1:1);const nA=mA/Ma;const nB=nA/ca*cb;const ans=kind==='vol'?nB*22.4:nB*Mb;if(Math.abs(ans*100-Math.round(ans*100))>1e-6||ans>5000)return null;const unit=kind==='vol'?'dm³':'g';const q=`${R.eq}. What ${kind==='vol'?'volume':'mass'} of ${R.name} is obtained from ${clean(mA)} g of ${R.an}? (${[...new Set((fa+fb).match(/[A-Z][a-z]?/g))].map(e=>e+' = '+AR[e]).join(', ')}; molar volume = 22.4 dm³)`;return P(q.replace('(H = 1, ','(H = 1, '),ans,unit,[ans*2,ans/2,kind==='vol'?nA*22.4:nA*Mb,ans+Mb],`n(${R.an}) = ${clean(mA)}/${clean(Ma)} = ${clean(nA)} mol; n(product) = ${clean(nB)} mol; ${kind==='vol'?'volume = n × 22.4':'mass = n × M'} = ${clean(ans)} ${unit}.`);},
 r=>{const [a,b]=r.pick([[2,1],[4,1],[6,3],[8,2]]);return [`In the reaction 2H₂ + O₂ → 2H₂O, what volume of oxygen is needed to burn completely ${a*5} dm³ of hydrogen? (volumes measured at the same conditions)`,`${a*5/2} dm³`,[`${a*5} dm³`,`${a*5*2} dm³`,`${a*5/4} dm³`],`By Gay-Lussac’s law, 2 volumes of H₂ react with 1 volume of O₂: ${a*5}/2 = ${a*5/2} dm³.`];}
],
'Kinetic theory of matter and gas laws':[
 r=>{const P1=r.pick([1,2,3]),V1=r.pick([2,4,6,12]),P2=r.pick([4,6,8]);const V2=P1*V1/P2;if(V2%0.5||P1>=P2)return null;return P(`A gas occupies ${V1} dm³ at ${P1} atm. What is its volume at ${P2} atm at constant temperature?`,V2,'dm³',[V1*P2/P1,V1+P2-P1,V2*2],`Boyle’s law: V₂ = ${P1}×${V1}/${P2} = ${clean(V2)} dm³.`);},
 r=>{const T1=r.pick([27,127,57]),T2=r.pick([127,327,227,87]);if(T1===T2)return null;const V1=r.pick([300,600,900,150]);const V2=V1*(T2+273)/(T1+273);if(V2%1)return null;return P(`A gas occupies ${V1} cm³ at ${T1} °C. Find its volume at ${T2} °C and constant pressure.`,V2,'cm³',[V1*T2/T1,V1*(T1+273)/(T2+273),V1+T2-T1],`Charles’ law with kelvin temperatures: V₂ = ${V1} × ${T2+273}/${T1+273} = ${clean(V2)} cm³.`);},
 r=>{const P1=r.pick([1,2]),V1=r.pick([2,4,6]),T1=r.pick([273,300,400]),T2=r.pick([546,600,800]),P2=r.pick([2,4]);const V2=P1*V1*T2/(T1*P2);if(Math.abs(V2*100-Math.round(V2*100))>1e-9||T2===T1)return null;return P(`A gas at ${P1} atm and ${T1} K occupies ${V1} dm³. Find its volume at ${P2} atm and ${T2} K.`,V2,'dm³',[P1*V1*T1/(T2*P2),V1*T2/T1,V2*2],`P₁V₁/T₁ = P₂V₂/T₂, so V₂ = ${P1}×${V1}×${T2}/(${T1}×${P2}) = ${clean(V2)} dm³.`);},
 r=>{const M=r.pick([2,4,16,28,32,44,64,71]);const rr=Math.sqrt(32/M);return [`Under the same conditions, a gas of molar mass ${M} g/mol diffuses ___ times as fast as oxygen (M = 32 g/mol).`,clean(rr),[clean(1/rr),clean(M/32),clean(32/M)].filter(x=>x!==clean(rr)),`Graham’s law: rate ∝ 1/√M, so ratio = √(32/${M}) = ${clean(rr)}.`];},
 r=>{const t=r.pick([20,30,40]),f=r.pick([2,3,4]);const M=32*f*f;return P(`A given volume of oxygen (M = 32) diffuses through a porous plug in ${t} s. The same volume of gas X takes ${t*f} s. Find the molar mass of X.`,M,'g/mol',[32*f,32/f,32*f*f/2],`t ∝ √M, so M(X) = 32 × (${t*f}/${t})² = ${M}.`);},
 r=>{const M=r.pick([2,4,16,28,32,44,64,71]);return P(`Find the density of a gas of molar mass ${M} g/mol at s.t.p. (molar volume = 22.4 dm³)`,M/22.4,'g/dm³',[M*22.4,22.4/M,M/2],`Density = M/22.4 = ${M}/22.4 = ${clean(M/22.4)} g/dm³.`);},
 r=>{const M=r.pick([16,28,32,44,64,71,2]);return P(`The vapour density of a gas is ${M/2}. Find its relative molecular mass.`,M,'',[M/2,M*2,M+2],`Relative molecular mass = 2 × vapour density = ${M}.`);},
 r=>{const tot=r.pick([760,800,1000,100]),x=r.pick([0.2,0.25,0.4,0.5,0.6,0.75]);return P(`A gas mixture has a total pressure of ${tot} mmHg. Gas A forms ${x*100}% of the mixture by moles. Find the partial pressure of A.`,tot*x,'mmHg',[tot/x,tot*(1-x),tot*x*2],`Dalton’s law: partial pressure = mole fraction × total = ${x} × ${tot} = ${clean(tot*x)} mmHg.`);},
 r=>{const n=r.pick([0.5,1,2]),T=r.pick([300,400]),V=n*0.082*T/1;return P(`Find the volume of ${n} mol of an ideal gas at ${T} K and 1 atm. (R = 0.082 atm dm³ mol⁻¹ K⁻¹)`,V,'dm³',[n*T/0.082,V*10,V/2],`V = nRT/P = ${n} × 0.082 × ${T} = ${clean(V)} dm³.`);},
 Q1('Which of the following gases has the greatest rate of diffusion at the same temperature?','hydrogen',['oxygen','nitrogen','carbon(IV) oxide'],'Hydrogen has the smallest molar mass.'),
 Q1('The pressure of a gas increases when its temperature rises at constant volume because the molecules ___.','collide with the walls more frequently and with greater force',['become larger','attract each other','lose energy'],'Higher temperature gives faster molecules.'),
 Q1('Brownian motion is evidence for ___.','the random motion of particles',['the attraction between particles','the size of atoms','the density of liquids'],'Smoke or pollen particles are hit unevenly by molecules.')
],
'Atomic structure and isotopes':[
 r=>{const Z=r.int(3,20),A=Z*2+r.int(0,6);return [`An atom has atomic number ${Z} and mass number ${A}. The number of neutrons is ___.`,String(A-Z),[String(A),String(Z),String(A+Z)].filter(x=>x!==String(A-Z)),`Neutrons = mass number − atomic number = ${A} − ${Z} = ${A-Z}.`];},
 r=>{const Z=r.int(8,20),ch=r.pick([-2,-1,1,2,3]);const e=Z-ch;if(e<=0)return null;return [`A hypothetical ion has ${Z} protons and a charge of ${ch>0?'+'+ch:ch}. The number of electrons is ___.`,String(e),[String(Z),String(Z+ch),String(e+1)].filter(x=>x!==String(e)),`Electrons = protons − charge = ${Z} − (${ch}) = ${e}.`];},
 r=>{const [a,b]=r.pick([[35,37],[63,65],[10,11],[6,7],[24,26],[79,81]]);const x=r.pick([75,60,80,25,50]);const ram=(a*x+b*(100-x))/100;return P(`An element has two isotopes of mass numbers ${a} and ${b} with abundances ${x}% and ${100-x}% respectively. Calculate its relative atomic mass.`,ram,'',[(a+b)/2,ram+1,ram-1,(a*(100-x)+b*x)/100],`RAM = (${a} × ${x} + ${b} × ${100-x})/100 = ${clean(ram)}.`);},
 r=>{const Z=r.int(3,20);const cfg=z=>{const s=[2,8,8,2];const out=[];let left=z;for(const c of s){if(left<=0)break;const t=Math.min(c,left);out.push(t);left-=t;}return out;};const c=cfg(Z).join(',');const alts=[cfg(Z+1).join(','),cfg(Z-1).join(','),cfg(Z+2).join(',')].filter(x=>x!==c);return [`The electronic configuration of the element with atomic number ${Z} is ___.`,c,alts,`Fill the shells 2, 8, 8, 2 in order: ${c}.`];},
 r=>{const Z=r.pick([3,4,5,6,7,8,9,11,12,13,14,15,16,17,19,20]);const cfg=z=>{const s=[2,8,8,2];const out=[];let left=z;for(const c of s){if(left<=0)break;const t=Math.min(c,left);out.push(t);left-=t;}return out;};const c=cfg(Z);const v=c[c.length-1];return [`An element with atomic number ${Z} has ___ valence electrons.`,String(v),[String(v+1),String(v-1>0?v-1:v+2),String(c.length)].filter(x=>x!==String(v)),`The configuration is ${c.join(',')}; the outer shell holds ${v}.`];},
 Q1('Isotopes of an element have the same ___ but different ___.','number of protons; number of neutrons',['number of neutrons; number of protons','mass number; atomic number','number of electrons; number of protons'],'Isotopes differ only in neutron number.'),
 Q1('Who discovered the nucleus of the atom?','Rutherford',['Thomson','Dalton','Millikan'],'Rutherford’s alpha-scattering experiment revealed the nucleus.'),
 Q1('Who discovered the electron?','J. J. Thomson',['Rutherford','Bohr','Moseley'],'Thomson’s cathode-ray experiments.'),
 Q1('The charge on the electron was determined by ___.','Millikan',['Thomson','Dalton','Rutherford'],'The oil-drop experiment.'),
 Q1('Moseley is known for ___.','relating atomic number to the X-ray spectra of elements',['discovering the neutron','proposing energy levels','the oil-drop experiment'],'He showed that the periodic table is ordered by atomic number.'),
 Q1('Bohr’s model of the atom proposed that electrons ___.','move in fixed energy levels (shells)',['are embedded in a positive sphere','are in the nucleus','have no energy'],'Electrons occupy quantised orbits.'),
 Q1('The number of electrons that a p sub-level can hold is ___.','6',['2','10','14'],'There are three p orbitals, each holding 2 electrons.'),
 Q1('The shape of an s orbital is ___.','spherical',['dumb-bell','double dumb-bell','tetrahedral'],'p orbitals are dumb-bell shaped.'),
 Q1('Dalton’s atomic theory states that atoms ___.','cannot be created or destroyed in a chemical reaction',['are divisible','are always charged','have identical mass for all elements'],'Atoms are rearranged, not created or destroyed.')
],
'Periodic table and periodicity':[].concat(tbl([
 ['sodium','an alkali metal'],['chlorine','a halogen'],['neon','a noble gas'],['calcium','an alkaline-earth metal'],['iron','a transition metal'],['potassium','an alkali metal'],['bromine','a halogen'],['argon','a noble gas'],['magnesium','an alkaline-earth metal'],['copper','a transition metal'],['fluorine','a halogen'],['lithium','an alkali metal']
 ],k=>`${k[0].toUpperCase()+k.slice(1)} is ___.`,null),[
 r=>{const g=r.int(1,7),p=r.int(2,g>2?3:4);const cfg=[2,8,8,2].slice(0,p).map((x,i)=>i===p-1?g:x);const wa=[`group ${g===7?1:g+1}, period ${p}`,`group ${g}, period ${p===4?3:p+1}`,`group ${p}, period ${g}`];return [`Using traditional main groups 1–7, an atom has shell arrangement ${cfg.join(',')}. It belongs to ___.`,`group ${g}, period ${p}`,wa,`The outer shell has ${g} electrons (group ${g}) and there are ${p} shells (period ${p}).`];},
 Q1('Across a period from left to right, the atomic radius ___.','decreases',['increases','stays constant','doubles'],'Nuclear charge increases while the shielding stays the same.'),
 Q1('Down a group of the periodic table, the first ionisation energy generally ___.','decreases',['increases','stays constant','doubles'],'The outer electron is farther from the nucleus and more shielded.'),
 Q1('Across a period, electronegativity generally ___.','increases',['decreases','remains constant','is zero'],'Atoms hold bonding electrons more strongly.'),
 Q1('Which element has the highest electronegativity?','fluorine',['oxygen','chlorine','nitrogen'],'Fluorine is the most electronegative element.'),
 Q1('The reactivity of the alkali metals ___ down the group.','increases',['decreases','stays constant','is zero'],'The outer electron is lost more easily.'),
 Q1('The reactivity of the halogens ___ down the group.','decreases',['increases','stays constant','is zero'],'Atoms gain an electron less easily as size increases.'),
 Q1('Which of the following elements has the largest atomic radius?','potassium',['sodium','lithium','magnesium'],'It is the farthest down Group I of those listed.'),
 Q1('Elements in the same group have similar chemical properties because they have the same ___.','number of valence electrons',['number of shells','mass number','number of neutrons'],'Chemical behaviour depends on the outer electrons.'),
 Q1('The noble gases are chemically unreactive because ___.','their outer shells are complete',['they are gases','they have large atoms','they are radioactive'],'They have stable electron configurations.')
]),
'Chemical bonding and shapes of molecules':[].concat(tbl([
 ['sodium chloride','ionic'],['hydrogen chloride','polar covalent'],['methane','covalent'],['copper','metallic'],['the ammonium ion (NH₄⁺)','coordinate (dative) covalent in the fourth N–H bond'],['calcium oxide','ionic'],['iron','metallic'],['oxygen gas','covalent (double bond)'],['magnesium chloride','ionic']
 ],k=>`The bonding in ${k} is ___.`,null),tbl([
 ['the methane molecule','tetrahedral'],['the ammonia molecule','pyramidal'],['the water molecule','non-linear (V-shaped)'],['the carbon(IV) oxide molecule','linear'],['the hydrogen chloride molecule','linear'],['the oxygen molecule','linear'],['the ammonium ion','tetrahedral']
 ],k=>`The shape of ${k} is ___.`,null),[
 Q1('Which of the following has a high melting point and conducts electricity when molten?','sodium chloride',['sugar','iodine','methane'],'Ionic compounds have strong electrostatic attractions and free ions when molten.'),
 Q1('Hydrogen bonding is responsible for the ___.','relatively high boiling point of water',['low melting point of iodine','conductivity of copper','hardness of diamond'],'Hydrogen bonds between molecules need extra energy to break.'),
 Q1('A metallic bond results from ___.','attraction between positive ions and a sea of delocalised electrons',['sharing of electron pairs','transfer of electrons from metals to non-metals','dipole attraction'],'Delocalised electrons explain conductivity and malleability.'),
 Q1('Van der Waals’ forces are the ___.','weak attractive forces between molecules',['strong bonds in metals','bonds between ions','bonds in diamond'],'They explain why simple molecular substances have low boiling points.'),
 Q1('The number of lone pairs of electrons on nitrogen in ammonia is ___.','1',['0','2','3'],'Nitrogen has 5 valence electrons: three form bonds and two remain as one lone pair.'),
 Q1('Which of the following compounds contains both ionic and covalent bonds?','sodium hydroxide',['sodium chloride','hydrogen chloride','methane'],'NaOH has an ionic bond between Na⁺ and OH⁻, and a covalent O–H bond.'),
 Q1('A coordinate bond is formed when ___.','one atom supplies both electrons of the shared pair',['electrons are transferred','each atom supplies one electron','electrons are delocalised'],'This occurs in NH₄⁺ and in complexes such as [Cu(NH₃)₄]²⁺.'),
 Q1('Diamond is very hard because ___.','each carbon atom is covalently bonded to four others in a giant lattice',['it has metallic bonds','it has weak van der Waals’ forces','it contains ions'],'The giant covalent structure is rigid.')
]),
'Nuclear chemistry':[
 r=>{const T=r.pick([2,3,4,6,10,12]),n=r.int(2,5),m=r.pick([80,160,320,64,96]);return P(`A radioactive element has a half-life of ${T} days. What mass of a ${m} g sample remains after ${T*n} days?`,m/2**n,'g',[m/n,m/2**(n+1),m/2],`${n} half-lives: ${m}/2^${n} = ${clean(m/2**n)} g.`);},
 r=>{const T=r.pick([2,3,4,5]),n=r.int(2,4),m=r.pick([64,80,96,128]);const left=m/2**n;return P(`A sample of ${m} g of a radioactive isotope decays to ${clean(left)} g in ${T*n} hours. Find its half-life.`,T,'hours',[T*n,T/2,T*2],`${m} → ${clean(left)} g is ${n} half-lives in ${T*n} h, so the half-life is ${T} h.`);},
 r=>{const A=r.pick([226,238,232,214,218]),Z=r.pick([88,92,90,84,86]);const a=r.int(1,3),b=r.int(0,2);const A2=A-4*a,Z2=Z-2*a+b;return [`An atom of mass number ${A} and atomic number ${Z} emits ${a} alpha particle${a>1?'s':''}${b?` and ${b} beta particle${b>1?'s':''}`:''}. The mass number and atomic number of the product are ___ respectively.`,`${A2} and ${Z2}`,[`${A2} and ${Z-a*2-b}`,`${A-a*2} and ${Z2}`,`${A2+4} and ${Z2+2}`,`${A2-1} and ${Z2}`].filter(x=>x!==`${A2} and ${Z2}`).slice(0,3),`Each α removes 4 from A and 2 from Z; each β raises Z by 1: A = ${A2}, Z = ${Z2}.`];},
 Q1('The most penetrating of the three radiations is ___.','gamma rays',['alpha particles','beta particles','all are equally penetrating'],'Gamma rays pass through thick lead.'),
 Q1('Alpha particles are ___.','helium nuclei',['electrons','neutrons','photons'],'Each carries 2 protons and 2 neutrons.'),
 Q1('Which of these radiations is deflected towards the positive plate of an electric field?','beta particles',['alpha particles','gamma rays','neutrons'],'Beta particles are negatively charged electrons.'),
 Q1('Radioactive decay is ___ affected by temperature and pressure.','not',['strongly','slightly','periodically'],'Nuclear processes are independent of chemical conditions.'),
 Q1('Which of the following is a use of radioactive isotopes?','sterilising medical equipment',['making soap','neutralising acids','extracting aluminium'],'Gamma rays kill microorganisms.'),
 Q1('A nuclear reaction differs from an ordinary chemical reaction because it involves ___.','changes in the nucleus',['only outer electrons','only ions','only molecules'],'Chemical reactions involve electrons only.'),
 Q1('Carbon-14 dating is based on ___.','the decay of a radioactive isotope with a known half-life',['the colour of carbon','the density of carbon','the melting point of carbon'],'The remaining ¹⁴C measures the age of organic remains.')
],
'Air':[].concat(tbl([
 ['nitrogen','about 78%'],['oxygen','about 21%'],['argon','about 0.9%'],['carbon(IV) oxide','about 0.04%']
 ],k=>`The approximate percentage by volume of ${k} in dry air is ___.`,null),tbl([
 ['filling tungsten filament lamps as the main noble gas in a common mixture with nitrogen','argon'],['advertising signs (red glow)','neon'],['filling weather balloons','helium'],['shielding a weld when the inert gas must be denser than air','argon'],['a cryogenic bath boiling near 77 K at atmospheric pressure','nitrogen']
 ],k=>`Which gas is used for ${k}?`,null),[
 Q1('Air is regarded as a mixture because ___.','its components can be separated by physical means and keep their properties',['it has a fixed composition','its components are chemically combined','heat is evolved when they are mixed'],'The composition of air varies.'),
 Q1('Air is separated into its components by ___.','fractional distillation of liquid air',['filtration','electrolysis','crystallisation'],'The components have different boiling points.'),
 Q1('Which component of air is removed when air is passed through potassium hydroxide solution?','carbon(IV) oxide',['oxygen','nitrogen','argon'],'CO₂ is acidic and is absorbed by alkali.'),
 Q1('The gas in air that supports burning is ___.','oxygen',['nitrogen','argon','neon'],'Combustion needs oxygen.'),
 Q1('The variation in the composition of air in the environment is largely due to ___.','water vapour and pollutants',['nitrogen','argon','neon'],'Humidity and pollution vary widely.'),
 Q1('Nitrogen is removed from the air in nature by ___.','nitrogen-fixing bacteria and lightning',['photosynthesis','respiration','fermentation'],'Fixation converts atmospheric nitrogen into compounds. Some bacteria form ammonia, while lightning produces nitrogen oxides that can ultimately form nitrates.'),
 Q1('The noble gas used to fill weather balloons because it is light and non-flammable is ___.','helium',['argon','neon','krypton'],'It has a very low density.')
]),
'Water':[].concat(tbl([
 ['calcium hydrogen trioxocarbonate(IV)','temporary hardness'],['calcium tetraoxosulphate(VI)','permanent hardness'],['magnesium chloride','permanent hardness'],['magnesium hydrogen trioxocarbonate(IV)','temporary hardness'],['calcium chloride','permanent hardness']
 ],k=>`Water containing dissolved ${k} shows ___.`,null,['no hardness (soft water)','alkalinity only','acidity only']),[
 Q1("Sodium trioxocarbonate(IV) decahydrate is ___ when exposed to air.","efflorescent",["neutral", "hygroscopic", "amphoteric"],"Washing soda, Na₂CO₃·10H₂O, loses some crystal water in dry air. The residue becomes powdery, an example of efflorescence."),
 Q1("Calcium chloride is ___ when exposed to air.","deliquescent",["amphoteric", "efflorescent", "neutral"],"Anhydrous calcium chloride absorbs moisture and in sufficiently humid air forms a solution. This process is deliquescence."),
 Q1("Concentrated tetraoxosulphate(VI) acid is ___ when exposed to air.","hygroscopic",["neutral", "unchanged", "amphoteric"],"Concentrated sulphuric acid readily absorbs water vapour and becomes diluted. This explains its use in drying compatible gases."),
 Q1("Which term most specifically describes sodium hydroxide pellets absorbing enough moisture from humid air to form a solution?","deliquescent",["unchanged", "amphoteric", "hygroscopic"],"NaOH takes up water vapour until a solution forms. Hygroscopic describes uptake generally. Deliquescent specifies dissolution."),
 Q1("Which term most specifically describes anhydrous iron(III) chloride absorbing enough moisture from humid air to form a solution?","deliquescent",["hygroscopic", "efflorescent", "unchanged"],"The solid absorbs moisture and forms a solution. This specific type of hygroscopic behaviour is called deliquescence.")
],[
 Q1('Temporary hardness of water is removed by ___.','boiling',['filtration','adding sodium chloride','adding hydrochloric acid'],'Heat decomposes the hydrogentrioxocarbonates to insoluble carbonates.'),
 Q1('Permanent hardness is removed by ___.','adding sodium trioxocarbonate(IV) or using an ion-exchange resin',['boiling only','filtration','adding common salt'],'The carbonate precipitates Ca²⁺ and Mg²⁺.'),
 Q1('The ability of water to dissolve many substances makes it a good ___.','solvent',['catalyst','reducing agent','fuel'],'Water is polar.'),
 Q1('Water softening by an ion-exchange resin removes ___.','calcium and magnesium ions',['all ions','chloride ions only','sodium ions'],'They are exchanged for sodium ions.'),
 Q1('In the treatment of water for town supply, chlorine is added to ___.','inactivate disease-causing microorganisms',['remove hardness','remove dust','add taste'],'Chlorine disinfects water by inactivating susceptible pathogens. A controlled residual helps protect the distribution system. Disinfection does not guarantee sterility.'),
 Q1('Which of the following is the correct order of stages in town water treatment?','screening, sedimentation, filtration, chlorination',['chlorination, filtration, screening, sedimentation','filtration, chlorination, sedimentation, screening','sedimentation, chlorination, screening, filtration'],'Larger impurities are removed first and chlorination is last.'),
 Q1('Water is formed when hydrogen burns in oxygen. The ratio by volume of hydrogen to oxygen is ___.','2 : 1',['1 : 1','1 : 2','3 : 1'],'2H₂ + O₂ → 2H₂O.'),
 Q1('Efflorescence is the loss of ___.','water of crystallisation to the air',['water by dissolving','oxygen','carbon dioxide'],'The crystals crumble to powder.')
]),
'Solubility, solutions and colloids':[
 r=>{const S=r.pick([20,36,40,50,80]),m=r.pick([200,250,300,400,500]);return P(`The solubility of a salt at 25 °C is ${S} g per 100 g of water. What mass of the salt saturates ${m} g of water at that temperature?`,S*m/100,'g',[S+m,S*m/10,m/S],`Mass = ${S} × ${m}/100 = ${clean(S*m/100)} g.`);},
 r=>{const S1=r.pick([60,80,100,120]),S2=r.pick([20,30,40]),m=r.pick([200,250,300]);return P(`The solubility of a salt is ${S1} g/100 g water at 80 °C and ${S2} g/100 g water at 20 °C. What mass crystallises out when a saturated solution containing ${m} g of water is cooled from 80 °C to 20 °C?`,(S1-S2)*m/100,'g',[S1*m/100,S2*m/100,(S1-S2)],`Crystallised = (${S1} − ${S2}) × ${m}/100 = ${clean((S1-S2)*m/100)} g.`);},
 r=>{const f=r.pick([['NaCl',58.5],['NaOH',40],['KOH',56],['Na2CO3',106]]);const m=f[1]*r.pick([0.2,0.5,1,2]);return P(`A saturated solution contains ${clean(m)} g of ${fx(f[0])} per dm³ of solution. Express the solubility in mol/dm³. (M = ${f[1]} g/mol)`,m/f[1],'mol/dm³',[m*f[1],f[1]/m,m/f[1]*2],`Moles = ${clean(m)}/${f[1]} = ${clean(m/f[1])} mol per dm³.`);},
 r=>{const f=r.pick([['NaOH',40],['HCl',36.5],['NaCl',58.5],['H2SO4',98]]);const c=r.pick([0.1,0.2,0.5,2]);return P(`What mass of ${fx(f[0])} is contained in 250 cm³ of a ${c} mol/dm³ solution? (M = ${f[1]} g/mol)`,c*f[1]*0.25,'g',[c*f[1],c*f[1]*2.5,c*f[1]/4*2],`n = c × V = ${c} × 0.25 = ${clean(c*0.25)} mol; mass = ${clean(c*0.25)} × ${f[1]} = ${clean(c*f[1]*0.25)} g.`);},
 ...tbl([
 ['milk','a colloid'],['harmattan haze','a suspension'],['sugar solution','a true solution'],['fog','a colloid'],['muddy water','a suspension'],['rubber latex','a colloid'],['water paint','a suspension'],['sea water','a true solution'],['aerosol spray','a colloid']
 ],k=>`${k[0].toUpperCase()+k.slice(1)} is an example of ___.`,null,['a pure compound','an element']),
 Q1('Which solvent is most suitable for removing grease stains from clothes?','an organic solvent such as dry-cleaning fluid',['water','dilute hydrochloric acid','sodium chloride solution'],'Grease dissolves in non-polar organic solvents.'),
 Q1('A solution that contains more solute than it can normally hold at a given temperature is ___.','supersaturated',['saturated','unsaturated','dilute'],'It is unstable and crystallises when disturbed.'),
 Q1('The solubility of most solids in water ___ as the temperature rises.','increases',['decreases','is unchanged','becomes zero'],'Dissolution is usually endothermic.'),
 Q1('The Tyndall effect is shown by ___.','colloids',['true solutions','pure water','air at s.t.p.'],'Colloidal particles scatter light.')
],
'Environmental pollution':[].concat([
 Q1("Which combustion process in a petrol engine directly generates carbon(II) oxide when oxygen is limited?","incomplete combustion of fuels in engines",["burning of fossil fuels containing sulphur", "leaded petrol exhaust fumes", "refrigerators and aerosol sprays"],"An oxygen shortage favours incomplete combustion and CO formation. Exhaust is the route of release, while incomplete combustion is the chemical process."),
 Q1("Which activity emits sulphur(IV) oxide by oxidising impurities in coal?","burning of fossil fuels containing sulphur",["refrigerators and aerosol sprays", "incomplete combustion of fuels in engines", "decaying organic matter and sewage"],"Sulphur in coal reacts with oxygen, S + O₂ → SO₂. Removing sulphur before burning or scrubbing exhaust reduces this emission."),
 Q1("Which process forms thermal nitrogen oxides from nitrogen and oxygen in road vehicles?","high-temperature combustion in car engines",["refrigerators and aerosol sprays", "leaded petrol exhaust fumes", "burning of fossil fuels containing sulphur"],"At high cylinder temperatures, nitrogen and oxygen in air can form NO, which can oxidise to NO₂. Fuel lead is unnecessary for this process."),
 Q1("Which products historically used chlorofluorocarbons as coolants or propellants?","refrigerators and aerosol sprays",["incomplete combustion of fuels in engines", "decaying organic matter and sewage", "burning of fossil fuels containing sulphur"],"CFCs were once common refrigerants and aerosol propellants. Leaks and improper disposal release them. Modern products often use substitutes."),
 Q1("Which source produces hydrogen sulphide through microbial action in oxygen-poor conditions?","decaying organic matter and sewage",["incomplete combustion of fuels in engines", "leaded petrol exhaust fumes", "high-temperature combustion in car engines"],"Microbes in oxygen-poor sewage can reduce sulphate to sulphide and release toxic H₂S. Its odour is not a safe exposure test."),
 Q1("Which historical traffic emission carried lead compounds from anti-knock additives?","leaded petrol exhaust fumes",["high-temperature combustion in car engines", "refrigerators and aerosol sprays", "incomplete combustion of fuels in engines"],"Historical lead additives in petrol produced airborne lead compounds in vehicle exhaust. Unleaded fuel removes this particular source."),
 Q1("Which effect follows directly from chlorine radicals released by CFCs reacting with stratospheric ozone?","depletion of the ozone layer",["poisoning by combining with haemoglobin", "death of marine life", "global warming (greenhouse effect)"],"Ultraviolet radiation releases chlorine radicals from some CFCs. Chlorine can repeatedly destroy ozone. CFCs also warm the climate by a different mechanism."),
 Q1("The major effect of sulphur(IV) oxide on the environment is ___.","acid rain",["eutrophication and disease", "global warming (greenhouse effect)", "depletion of the ozone layer"],"Atmospheric oxidation of sulphur dioxide followed by hydration produces sulphuric acid. Nitrogen oxides can also contribute to acid rain."),
 Q1("The major effect of carbon(IV) oxide on the environment is ___.","global warming (greenhouse effect)",["death of marine life", "poisoning by combining with haemoglobin", "eutrophication and disease"],"Carbon dioxide absorbs outgoing infrared radiation. Increasing its concentration enhances the natural greenhouse effect."),
 Q1("The major effect of carbon(II) oxide on the environment is ___.","poisoning by combining with haemoglobin",["global warming (greenhouse effect)", "death of marine life", "depletion of the ozone layer"],"Carbon monoxide binds strongly to haemoglobin and reduces oxygen delivery to tissues. Carbon dioxide acts through different mechanisms."),
 Q1("The major effect of oil spillage on the environment is ___.","death of marine life",["global warming (greenhouse effect)", "eutrophication and disease", "poisoning by combining with haemoglobin"],"Oil can coat feathers and gills and expose aquatic organisms to toxic hydrocarbons. These effects can kill marine animals."),
 Q1("The major effect of untreated sewage on the environment is ___.","eutrophication and disease",["depletion of the ozone layer", "global warming (greenhouse effect)", "poisoning by combining with haemoglobin"],"Sewage supplies nutrients that stimulate algal growth and can carry pathogens. Decay also increases oxygen demand.")
],[
 Q1('Which of the following is a non-biodegradable pollutant?','polythene bags',['vegetable peels','animal dung','paper'],'Microorganisms cannot break down polythene easily.'),
 Q1('Acid rain damages buildings because it ___.','reacts with limestone and metals',['is a base','is heavy','contains oil'],'The acids attack carbonates and metals.'),
 Q1('Which of the following is a method of controlling air pollution?','using catalytic converters and unleaded fuel',['burning more fuel','dumping waste in rivers','using more aerosols'],'They reduce CO, NOx and lead emissions.'),
 Q1('Eutrophication of rivers is caused by ___.','excess nitrates and phosphates from fertilisers and detergents',['lack of oxygen only','salt','sunlight'],'It leads to algal blooms and oxygen depletion.'),
 Q1('Soil pollution can result from ___.','oil spillage and the dumping of non-biodegradable wastes',['planting trees','rainfall','composting'],'These contaminate the soil.'),
 Q1('Harmattan dust is an example of ___ pollution.','air',['water','soil','noise'],'Dust particles are suspended in the air.')
]),
'Acids, bases and salts':[
 r=>{const n=r.int(1,6);return [`Calculate the pH of a ${n===1?'0.1':'10⁻'+String(n).replace(/./g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])} mol/dm³ solution of hydrochloric acid (a strong acid).`.replace('10⁻1','0.1'),String(n),[String(14-n),String(n+1),String(n-1>0?n-1:n+2)].filter(x=>x!==String(n)),`pH = −log[H⁺] = ${n}.`];},
 r=>{const c=r.pick([0.005,0.05,0.0005]);const h=2*c;const ph=-Math.log10(h);if(Math.abs(ph-Math.round(ph))>1e-9)return null;return [`Find the pH of ${c} mol/dm³ H₂SO₄, assuming complete ionisation.`,String(Math.round(ph)),[String(Math.round(ph)+1),String(14-Math.round(ph)),String(Math.round(ph)-1)],`[H⁺] = 2 × ${c} = ${h} mol/dm³, so pH = ${Math.round(ph)}.`];},
 r=>{const k=r.int(1,4);const base=r.pick(['NaOH','KOH']);return [`Find the pH of a 10⁻${'⁰¹²³⁴⁵⁶⁷⁸⁹'[k]} mol/dm³ solution of ${base}.`,String(14-k),[String(k),String(14-k+1),String(7+k)].filter(x=>x!==String(14-k)),`pOH = ${k}, so pH = 14 − ${k} = ${14-k}.`];},
 r=>{const po=r.int(2,6);return [`A solution has a pOH of ${po}. Its pH is ___.`,String(14-po),[String(po),String(7),String(14+po)].filter(x=>x!==String(14-po)),`pH + pOH = 14.`];},
 r=>{const Va=r.pick([20,25,10]),Ma=r.pick([0.1,0.2,0.05]),Vb=r.pick([20,25,40,50]);const Mb=Va*Ma/Vb;if(Math.abs(Mb*1000-Math.round(Mb*1000))>1e-9)return null;return P(`${Va} cm³ of ${Ma} mol/dm³ HCl neutralises ${Vb} cm³ of NaOH solution. Find the concentration of the NaOH.`,Mb,'mol/dm³',[Ma*Vb/Va,Ma,Mb*2],`For a 1 : 1 reaction MaVa = MbVb: Mb = ${Ma}×${Va}/${Vb} = ${clean(Mb)} mol/dm³.`);},
 r=>{const Vb=r.pick([20,25,50]),Mb=r.pick([0.1,0.2,0.4]),Ma=r.pick([0.1,0.05,0.2]);const Va=Mb*Vb/(2*Ma);if(Math.abs(Va-Math.round(Va))>1e-9)return null;return P(`What volume of ${Ma} mol/dm³ H₂SO₄ neutralises ${Vb} cm³ of ${Mb} mol/dm³ NaOH? (H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O)`,Va,'cm³',[Mb*Vb/Ma,Va*2,Va/2],`n(NaOH) = ${Mb}×${Vb/1000} = ${clean(Mb*Vb/1000)} mol; n(H₂SO₄) = half of that; V = n/c = ${Math.round(Va)} cm³.`);},
 r=>{const C1=r.pick([1,2,0.5]),V1=r.pick([20,50,100]),V2=r.pick([200,250,500]);const C2=C1*V1/V2;if(C2<=0||Math.abs(C2*10000-Math.round(C2*10000))>1e-9)return null;return P(`${V1} cm³ of ${C1} mol/dm³ acid is diluted to ${V2} cm³. Find the new concentration.`,C2,'mol/dm³',[C1*V2/V1,C1+V1/V2,C2*2],`C₁V₁ = C₂V₂, so C₂ = ${C1}×${V1}/${V2} = ${clean(C2)} mol/dm³.`);},
 r=>{const f=r.pick([['NaOH',40],['HCl',36.5],['H2SO4',98],['KOH',56]]);const c=r.pick([0.1,0.2,0.5,0.25]);return P(`Express a ${c} mol/dm³ solution of ${fx(f[0])} in g/dm³. (M = ${f[1]} g/mol)`,c*f[1],'g/dm³',[c/f[1],f[1]/c,c*f[1]*2],`Concentration in g/dm³ = mol/dm³ × molar mass = ${c} × ${f[1]} = ${clean(c*f[1])}.`);},
 ...tbl([
 ['hydrochloric acid, HCl','1'],['tetraoxosulphate(VI) acid, H₂SO₄','2'],['tetraoxophosphate(V) acid, H₃PO₄','3'],['ethanoic acid, CH₃COOH','1'],['trioxonitrate(V) acid, HNO₃','1'],['ethanedioic (oxalic) acid, H₂C₂O₄','2']
 ],k=>`The basicity of ${k} is ___.`,null),
 ...tbl([
 ['ammonium chloride','acidic'],['sodium trioxocarbonate(IV)','alkaline'],['sodium ethanoate','alkaline'],['aluminium chloride','acidic'],['sodium chloride','neutral'],['potassium nitrate','neutral'],['copper(II) tetraoxosulphate(VI)','acidic']
 ],k=>`An aqueous solution of ${k} is ___.`,null),
 ...tbl([
 ['litmus in acid','red'],['litmus in alkali','blue'],['methyl orange in acid','red'],['methyl orange in alkali','yellow'],['phenolphthalein in acid','colourless'],['phenolphthalein in alkali','pink']
 ],k=>`The colour of ${k} is ___.`,null),
 Q1('Which of the following is a double salt?','alum',['sodium chloride','sodium hydrogen tetraoxosulphate(VI)','zinc chloride'],'Alum, K₂SO₄·Al₂(SO₄)₃·24H₂O, contains two different cations.'),
 Q1('NaHSO₄ is an example of ___.','an acid salt',['a normal salt','a basic salt','a double salt'],'It still contains a replaceable hydrogen.'),
 Q1('Which of the following is a strong acid?','hydrochloric acid',['ethanoic acid','carbonic acid','citric acid'],'HCl ionises completely in water.'),
 Q1('Equal volumes of 0.1 mol/dm³ HCl and 0.1 mol/dm³ CH₃COOH differ in conductance because ___.','HCl is almost completely ionised',['CH₃COOH is a stronger acid','HCl is a weak acid','CH₃COOH is more concentrated'],'More ions means higher conductance.'),
 Q1('Which method is used to prepare an insoluble salt such as lead(II) chloride?','precipitation',['crystallisation','titration only','electrolysis'],'Mix two soluble salt solutions.'),
 Q1('Citric acid, tartaric acid and ethanoic acid are ___.','naturally occurring organic acids',['mineral acids','bases','salts'],'Citric acid is found in citrus fruits.')
],
'Oxidation and reduction':[].concat(tbl([
 ['Mn in KMnO₄','+7'],['Cr in K₂Cr₂O₇','+6'],['S in H₂SO₄','+6'],['N in NH₃','−3'],['N in HNO₃','+5'],['S in SO₂','+4'],['Fe in Fe₂O₃','+3'],['Mn in MnO₂','+4'],['Cl in NaClO','+1'],['O in H₂O₂','−1'],['Cl in KClO₃','+5'],['N in NO₂','+4'],['S in Na₂S₂O₃','+2'],['Cl in HClO₄','+7'],['N in NH₄⁺','−3'],['Cr in CrO₄²⁻','+6']
 ],k=>`The oxidation number of ${k} is ___.`,null),tbl([
 ['FeCl₂','iron(II) chloride'],['FeCl₃','iron(III) chloride'],['CuO','copper(II) oxide'],['Cu₂O','copper(I) oxide'],['PbO₂','lead(IV) oxide'],['SnCl₂','tin(II) chloride'],['Fe₂O₃','iron(III) oxide']
 ],k=>`The IUPAC name of ${k} is ___.`,null),tbl([
 ['KMnO₄','potassium tetraoxomanganate(VII)'],['Na₂CO₃','sodium trioxocarbonate(IV)'],['KNO₃','potassium trioxonitrate(V)'],['Na₂SO₃','sodium trioxosulphate(IV)'],['KClO₃','potassium chlorate(V)'],['NaNO₂','sodium dioxonitrate(III)'],['K₂Cr₂O₇','potassium heptaoxodichromate(VI)']
 ],k=>`The IUPAC name of ${k} is ___.`,null),[
 Q1('In the reaction Zn + CuSO₄ → ZnSO₄ + Cu, the oxidising agent is ___.','Cu²⁺',['Zn','Zn²⁺','Cu'],'Cu²⁺ gains electrons.'),
 Q1('In the reaction 2Fe³⁺ + Sn²⁺ → 2Fe²⁺ + Sn⁴⁺, the reducing agent is ___.','Sn²⁺',['Fe³⁺','Fe²⁺','Sn⁴⁺'],'Sn²⁺ loses electrons.'),
 Q1('Oxidation is defined as ___.','loss of electrons',['gain of electrons','loss of oxygen','gain of hydrogen'],'OIL RIG.'),
 Q1('Reduction is ___.','gain of electrons or decrease in oxidation number',['loss of electrons','increase in oxidation number','gain of oxygen'],'Reduction decreases the oxidation number.'),
 Q1('Acidified potassium tetraoxomanganate(VII) is decolourised by ___.','a reducing agent such as iron(II) sulphate',['an oxidising agent','sodium chloride','water'],'Purple MnO₄⁻ is reduced to colourless Mn²⁺.'),
 Q1('Hydrogen peroxide acts as an oxidising agent when it ___.','oxidises iron(II) to iron(III)',['decomposes to give oxygen','is a liquid','is diluted'],'The oxygen in H₂O₂ is reduced.'),
 Q1('Which of the following is an oxidation process?','Fe²⁺ → Fe³⁺ + e⁻',['Cu²⁺ + 2e⁻ → Cu','Cl₂ + 2e⁻ → 2Cl⁻','Ag⁺ + e⁻ → Ag'],'The iron loses an electron.'),
 Q1('Which reagent turns from orange to green when it oxidises a substance?','acidified potassium dichromate(VI)',['aqueous sodium chloride','dilute hydrochloric acid','lime water'],'Cr₂O₇²⁻ (orange) is reduced to Cr³⁺ (green).')
]),
'Electrolysis and electrochemical cells':[
 r=>{const M=r.pick([['Cu',64,2],['Ag',108,1],['Zn',65,2],['Al',27,3],['Mg',24,2],['Na',23,1]]);const I=r.pick([1,2,3,5,10]),t=r.pick([965,1930,3860,4825]);const m=I*t/96500*M[1]/M[2];if(Math.abs(m*100-Math.round(m*100))>1e-6)return null;return P(`Calculate the mass of ${M[0]} deposited when a current of ${I} A flows for ${t} s through a solution of its ions. (${M[0]} = ${M[1]}; 1 F = 96,500 C; charge on the ion = ${M[2]}+)`,m,'g',[m*M[2],m/M[2],m*2,I*t/96500],`Q = It = ${I*t} C = ${clean(I*t/96500)} F; moles = ${clean(I*t/96500/M[2])}; mass = ${clean(m)} g.`);},
 r=>{const I=r.pick([2,5,10]),t=r.pick([965,1930,4825]);const v=I*t/96500*11.2;if(Math.abs(v*100-Math.round(v*100))>1e-6)return null;return P(`What volume of hydrogen at s.t.p. is liberated at the cathode when ${I} A flows for ${t} s through dilute H₂SO₄? (1 F = 96,500 C; molar volume = 22.4 dm³)`,v,'dm³',[v*2,v/2,I*t/96500*22.4*2],`Charge = ${clean(I*t/96500)} F; 1 F liberates 11.2 dm³ of H₂.`);},
 r=>{const M=r.pick([['Cu',64,2],['Ag',108,1],['Zn',65,2]]);const I=r.pick([1,2,4,5]),n=r.pick([0.01,0.02,0.05,0.1]);const t=n*M[2]*96500/I;if(t%1||t>20000)return null;return P(`How long must a current of ${I} A flow to deposit ${n} mol of ${M[0]} from a solution of ${M[0]}${M[2]>1?M[2]:''}⁺ ions? (1 F = 96,500 C)`.replace(`${M[0]}${M[2]>1?M[2]:''}⁺`,M[0]+(M[2]>1?'²':'')+'⁺'),t,'s',[t*2,t/2,n*96500/I],`Q = n z F = ${n} × ${M[2]} × 96,500 = ${clean(n*M[2]*96500)} C; t = Q/I = ${clean(t)} s.`);},
 r=>{const E={Zn:-0.76,Fe:-0.44,Pb:-0.13,Cu:0.34,Ag:0.80,Mg:-2.37,Al:-1.66,Ni:-0.25};const ks=Object.keys(E);const a=r.pick(ks);const b=r.pick(ks.filter(x=>x!==a));const [cat,an]=E[a]>E[b]?[a,b]:[b,a];const emf=Math.round((E[cat]-E[an])*100)/100;return P(`Given E° (${a}²⁺/${a}) = ${E[a]} V and E° (${b}²⁺/${b}) = ${E[b]} V (Al as Al³⁺), the e.m.f. of the cell made from the two half-cells is ___.`.replace(/\(Al²⁺\/Al\)/,'(Al³⁺/Al)').replace(/\(Al²⁺\/Al\)/,'(Al³⁺/Al)'),emf,'V',[Math.round((E[cat]+E[an])*100)/100,-emf,Math.round(Math.abs(E[a]+E[b])*100)/100,emf+0.1],`E°cell = E°(cathode) − E°(anode) = ${E[cat]} − (${E[an]}) = ${emf} V.`);},
 ...tbl([
 ['dilute tetraoxosulphate(VI) acid with platinum electrodes','hydrogen at the cathode and oxygen at the anode'],['concentrated sodium chloride solution with inert electrodes','hydrogen at the cathode and chlorine at the anode'],['fused sodium chloride','sodium at the cathode and chlorine at the anode'],['copper(II) tetraoxosulphate(VI) solution with platinum electrodes','copper at the cathode and oxygen at the anode'],['copper(II) tetraoxosulphate(VI) solution with copper electrodes','copper deposited on the cathode and the anode dissolving'],['molten lead(II) bromide','lead at the cathode and bromine at the anode'],['acidified water','hydrogen at the cathode and oxygen at the anode']
 ],k=>`The products of the electrolysis of ${k} are ___.`,null),
 Q1('The electrochemical series arranges metals in order of ___.','their tendency to lose electrons',['their density','their melting points','their atomic masses'],'Metals higher in the series are stronger reducing agents.'),
 Q1('Iron is protected from rusting when coupled with magnesium because ___.','magnesium corrodes in preference (sacrificial protection)',['magnesium is heavier','magnesium is cheaper','magnesium is not reactive'],'Magnesium is higher in the series, so it is the anode.'),
 Q1('In electroplating a spoon with silver, the spoon is made the ___.','cathode',['anode','electrolyte','salt bridge'],'Silver ions are reduced onto the spoon.'),
 Q1('The purification of copper is carried out with impure copper as the ___.','anode',['cathode','electrolyte','salt bridge'],'It dissolves and pure copper deposits on the cathode.'),
 Q1('Aluminium is extracted by the electrolysis of alumina dissolved in molten ___.','cryolite',['bauxite','brine','limestone'],'Cryolite lowers the melting point.'),
 Q1('One faraday of electricity is the charge carried by ___.','one mole of electrons',['one electron','one coulomb','one mole of atoms'],'1 F = 96,500 C.')
],
'Energy changes':[
 r=>{const m=r.pick([50,100,200,250]),dT=r.pick([2,4,5,10]);return P(`The temperature of ${m} g of water rises by ${dT} °C when a reaction occurs in it. Calculate the heat absorbed by the water. (specific heat capacity = 4.2 J g⁻¹ °C⁻¹)`,m*4.2*dT,'J',[m*dT,m*4.2,m*dT/4.2],`q = mcΔT = ${m} × 4.2 × ${dT} = ${clean(m*4.2*dT)} J.`);},
 r=>{const n=r.pick([0.05,0.1,0.2,0.25]),q=r.pick([2800,5000,5600,10000,14000]);const H=q/n/1000;return P(`The combustion of ${n} mol of a fuel releases ${clean(q)} J of heat. Calculate ΔH per mole in kJ.`,-H,'kJ/mol',[H,-q/1000,-H*10],`ΔH = −q/n = −${clean(q/1000)} kJ ÷ ${n} mol = ${clean(-H)} kJ/mol.`);},
 r=>{const H=r.pick([-50,-80,-120,40,60,-200]),S=r.pick([-100,50,-200,100,150]),T=r.pick([300,400,500,200]);const G=H-T*S/1000;return P(`For a reaction ΔH = ${H} kJ/mol and ΔS = ${S} J/mol/K. Calculate ΔG at ${T} K.`,G,'kJ/mol',[H+T*S/1000,H-T*S,G*2,-G],`ΔG = ΔH − TΔS = ${H} − ${T}×${S}/1000 = ${clean(G)} kJ/mol.`);},
 r=>{const rx=r.pick([[['CH₄ + 2O₂ → CO₂ + 2H₂O','ΔHf: CH₄ = −75, CO₂ = −394, H₂O = −286 kJ/mol'],-394+2*(-286)-(-75)],[['C₂H₄ + H₂ → C₂H₆','ΔHf: C₂H₄ = +52, C₂H₆ = −85 kJ/mol'],-85-52],[['CaCO₃ → CaO + CO₂','ΔHf: CaCO₃ = −1207, CaO = −635, CO₂ = −394 kJ/mol'],-635-394+1207],[['N₂ + 3H₂ → 2NH₃','ΔHf: NH₃ = −46 kJ/mol'],-92]]);const H=rx[1];return [`Calculate the enthalpy change for ${rx[0][0]} (${rx[0][1]}).`,`${H} kJ/mol`,[`${-H} kJ/mol`,`${H+100} kJ/mol`,`${Math.round(H/2)} kJ/mol`],`ΔH = Σ ΔHf(products) − Σ ΔHf(reactants) = ${H} kJ/mol.`];},
 r=>{const rx=r.pick([['H₂ + Cl₂ → 2HCl','H–H = 436, Cl–Cl = 243, H–Cl = 432',-185],['N₂ + 3H₂ → 2NH₃','N≡N = 945, H–H = 436, N–H = 391',-93],['CH₄ + 2O₂ → CO₂ + 2H₂O','C–H = 413, O=O = 498, C=O = 799, O–H = 463',-802]]);return [`Use the bond energies (kJ/mol): ${rx[1]} to calculate ΔH for ${rx[0]}.`,`${rx[2]} kJ/mol`,[`${-rx[2]} kJ/mol`,`${rx[2]*2} kJ/mol`,`${rx[2]+100} kJ/mol`],`ΔH = bonds broken − bonds formed = ${rx[2]} kJ/mol.`];},
 r=>{const a=r.pick([-100,-50,20,60]),b=r.pick([-30,-80,40,120]);return [`Given A → B, ΔH = ${a} kJ and B → C, ΔH = ${b} kJ, find ΔH for A → C.`,`${a+b} kJ`,[`${a-b} kJ`,`${b-a} kJ`,`${-(a+b)} kJ`],`Hess’s law: ΔH(A→C) = ${a} + (${b}) = ${a+b} kJ.`];},
 ...tbl([
 ['dissolving ammonium chloride in water','endothermic'],['dissolving sodium hydroxide in water','exothermic'],['burning of ethanol','exothermic'],['photosynthesis','endothermic'],['neutralisation of an acid by an alkali','exothermic'],['thermal decomposition of calcium trioxocarbonate(IV)','endothermic'],['melting of ice','endothermic'],['condensation of steam','exothermic'],['reaction of sodium with water','exothermic']
 ],k=>`${k[0].toUpperCase()+k.slice(1)} is ___.`,null),
 Q1('A reaction is spontaneous when ΔG is ___.','negative',['positive','zero','infinite'],'ΔG < 0 indicates spontaneity; ΔG = 0 indicates equilibrium.'),
 Q1('The entropy of a system increases when ___.','a solid melts',['a gas condenses','a liquid freezes','gases combine to form fewer moles'],'The disorder of the particles increases.'),
 Q1('A negative ΔH means the reaction ___.','releases heat to the surroundings',['absorbs heat','needs heat to start only','has no energy change'],'It is exothermic.')
],
'Rates of chemical reaction':[
 r=>{const c=r.pick([0.5,1,2,3]),t=r.pick([10,20,25,50]);const f=x=>String(Math.round(x*1e4)/1e4)+' mol/dm³/s';return [`The concentration of a reactant falls by ${c} mol/dm³ in ${t} s. Find the average rate of reaction.`,f(c/t),[f(c*t),f(t/c),f(c/t*10)],`Rate = Δconcentration ÷ time = ${c}/${t} = ${f(c/t).replace(' mol/dm³/s','')} mol dm⁻³ s⁻¹.`];},
 r=>{const T1=r.pick([20,25,30]),n=r.int(1,4),r1=r.pick([2,4,5,10]);return P(`The rate of a reaction doubles for every 10 °C rise in temperature. If the rate is ${r1} units at ${T1} °C, what is the rate at ${T1+10*n} °C?`,r1*2**n,'units',[r1*n*2,r1+n*10,r1*2**(n+1)],`The rate is multiplied by 2^${n} = ${2**n}: ${r1*2**n}.`);},
 r=>{const t1=r.pick([80,120,160,240]),n=r.int(1,3);return P(`A reaction takes ${t1} s at 20 °C. If the rate doubles for every 10 °C rise, how long does it take at ${20+10*n} °C?`,t1/2**n,'s',[t1*2**n,t1/(2*n),t1/2**(n+1)],`The reaction is ${2**n} times faster, so it takes ${t1}/${2**n} = ${clean(t1/2**n)} s.`);},
 ...tbl([
 ['raising the temperature','increases the fraction of molecules with energy equal to or greater than the activation energy'],['adding a catalyst','provides an alternative path with lower activation energy'],['increasing the concentration of a reactant','increases the frequency of effective collisions'],['powdering a solid reactant','increases the surface area available for collision'],['increasing the pressure of a gaseous reaction','brings the molecules closer together so collisions are more frequent']
 ],k=>`Rate increases on ${k} because it ___.`,null),
 Q1('The activation energy is ___.','the minimum energy needed for a collision to result in a reaction',['the heat evolved in a reaction','the energy of the products','the energy of the catalyst'],'Only collisions with at least this energy are effective.'),
 Q1('A catalyst ___.','is chemically unchanged at the end of the reaction',['is used up','changes ΔH','shifts the equilibrium position'],'It speeds up the reaction without being consumed.'),
 Q1('Which of the following reactions is catalysed by manganese(IV) oxide?','decomposition of hydrogen peroxide',['neutralisation','saponification','precipitation of silver chloride'],'MnO₂ speeds up H₂O₂ → H₂O + O₂.'),
 Q1('The reaction between sodium thiosulphate and hydrochloric acid is used to study ___.','the effect of concentration and temperature on the rate',['hardness of water','oxidation numbers','electrolysis'],'The time for sulphur to obscure a cross is measured.'),
 Q1('Halogenation of alkanes in the presence of light shows that ___.','light can supply the activation energy for some reactions',['light is a catalyst','alkanes are unsaturated','halogens are inert'],'Light causes the halogen molecule to split into radicals.')
],
'Chemical equilibria':[
 ...(()=>{const RX=[['N₂ + 3H₂ ⇌ 2NH₃',-1,4,2,'exothermic'],['N₂O₄ ⇌ 2NO₂',1,1,2,'endothermic'],['2SO₂ + O₂ ⇌ 2SO₃',-1,3,2,'exothermic'],['H₂ + I₂ ⇌ 2HI',-1,2,2,'exothermic'],['CaCO₃(s) ⇌ CaO(s) + CO₂(g)',1,0,1,'endothermic'],['PCl₅ ⇌ PCl₃ + Cl₂',1,1,2,'endothermic'],['N₂ + O₂ ⇌ 2NO',1,2,2,'endothermic']];const CH=['the temperature is raised','the temperature is lowered','the pressure is increased','the pressure is decreased','a catalyst is added'];const out=[];RX.forEach(([eq,dh,gl,gr,name])=>{CH.forEach(c=>{out.push(r=>{let ans;if(c==='a catalyst is added')ans='no effect on the position of equilibrium';else if(c.startsWith('the temperature is raised'))ans=dh>0?'to the right':'to the left';else if(c.startsWith('the temperature is lowered'))ans=dh>0?'to the left':'to the right';else if(c==='the pressure is increased')ans=gl===gr?'no effect on the position of equilibrium':(gr<gl?'to the right':'to the left');else ans=gl===gr?'no effect on the position of equilibrium':(gr<gl?'to the left':'to the right');const label=a=>a.startsWith('no')?a:`the equilibrium shifts ${a}`;const all=['to the right','to the left','no effect on the position of equilibrium'];const w=all.filter(x=>x!==ans).map(label);w.push('the reaction stops');return [`For the reversible reaction ${eq} (the forward reaction is ${name}), what happens when ${c}?`,label(ans),w,`Le Chatelier’s principle: the system opposes the change; ${label(ans)}.`];});});});return out;})(),
 r=>{const rx=r.pick([['N₂ + 3H₂ ⇌ 2NH₃','[NH₃]²/([N₂][H₂]³)',['[NH₃]/([N₂][H₂])','[N₂][H₂]³/[NH₃]²','[NH₃]²/([N₂][H₂])']],['2SO₂ + O₂ ⇌ 2SO₃','[SO₃]²/([SO₂]²[O₂])',['[SO₃]/([SO₂][O₂])','[SO₂]²[O₂]/[SO₃]²','[SO₃]²/([SO₂][O₂])']],['H₂ + I₂ ⇌ 2HI','[HI]²/([H₂][I₂])',['[HI]/([H₂][I₂])','[H₂][I₂]/[HI]²','[HI]²/[H₂]']],['N₂O₄ ⇌ 2NO₂','[NO₂]²/[N₂O₄]',['[NO₂]/[N₂O₄]','[N₂O₄]/[NO₂]²','[NO₂]²[N₂O₄]']]]);return [`The equilibrium constant expression for ${rx[0]} is ___.`,rx[1],rx[2],'Kc = [products]^coefficients ÷ [reactants]^coefficients.'];},
 Q1('At equilibrium, ___.','the forward and reverse reaction rates are equal',['the reaction has stopped','the concentrations of reactants and products are equal','all reactants are used up'],'Dynamic equilibrium: both reactions continue at the same rate.'),
 Q1('The value of the equilibrium constant changes with ___.','temperature',['pressure','concentration','a catalyst'],'Only temperature alters K.'),
 Q1('In the reaction of steam with red-hot iron, 3Fe + 4H₂O ⇌ Fe₃O₄ + 4H₂, the equilibrium is shifted to the right by ___.','removing the hydrogen formed',['adding more iron(II,III) oxide','using a catalyst','lowering the temperature'],'Removing a product favours the forward reaction.')
],
'Non-metals and their compounds':[
 ...tbl([
 ['hydrogen','zinc and dilute hydrochloric acid'],['oxygen','heating potassium chlorate(V) with manganese(IV) oxide'],['chlorine','manganese(IV) oxide and concentrated hydrochloric acid'],['carbon(IV) oxide','marble chips and dilute hydrochloric acid'],['ammonia','heating ammonium chloride with calcium hydroxide'],['sulphur(IV) oxide','copper and concentrated tetraoxosulphate(VI) acid'],['hydrogen sulphide','iron(II) sulphide and dilute hydrochloric acid'],['hydrogen chloride','sodium chloride and concentrated tetraoxosulphate(VI) acid'],['nitrogen(II) oxide','copper and dilute trioxonitrate(V) acid'],['nitrogen(IV) oxide','copper and concentrated trioxonitrate(V) acid']
 ],k=>`${k[0].toUpperCase()+k.slice(1)} is prepared in the laboratory from ___.`,null),
 ...tbl([
 ['oxygen','relights a glowing splint'],['hydrogen','burns with a pop when a lighted splint is applied'],['carbon(IV) oxide','turns lime water milky'],['chlorine','bleaches damp litmus paper'],['ammonia','turns damp red litmus paper blue and gives white fumes with hydrogen chloride'],['sulphur(IV) oxide','turns acidified potassium dichromate(VI) from orange to green'],['hydrogen sulphide','blackens lead(II) ethanoate paper'],['nitrogen(IV) oxide','is a brown gas']
 ],k=>`The test for ${k} is that it ___.`,null),
 r=>{const v=r.pick([10,20,30,40,50]);return [`In the Haber process N₂ + 3H₂ → 2NH₃, what volume of ammonia is formed from ${v} dm³ of nitrogen and excess hydrogen (same conditions)?`,`${v*2} dm³`,[`${v} dm³`,`${v*3} dm³`,`${v/2} dm³`],`1 volume of N₂ gives 2 volumes of NH₃.`];},
 r=>{const v=r.pick([20,40,60,80]);return [`In the contact process 2SO₂ + O₂ → 2SO₃, what volume of oxygen is needed to convert ${v} dm³ of sulphur(IV) oxide (same conditions)?`,`${v/2} dm³`,[`${v} dm³`,`${v*2} dm³`,`${v/4} dm³`],`2 volumes of SO₂ need 1 volume of O₂.`];},
 ...tbl([
 ['the Haber process (ammonia)','finely divided iron'],['the contact process (sulphuric acid)','vanadium(V) oxide'],['the oxidation of ammonia (Ostwald process)','platinum'],['the hydrogenation of oils','nickel']
 ],k=>`The catalyst used in ${k} is ___.`,null),
 Q1('Ammonia is collected by upward delivery because it is ___.','less dense than air',['more dense than air','insoluble in water','acidic'],'It is also very soluble in water, so it cannot be collected over water.'),
 Q1('Chlorine is dried using ___.','concentrated tetraoxosulphate(VI) acid',['calcium oxide','sodium hydroxide','water'],'It does not react with chlorine; CaO and NaOH would.'),
 Q1('Ammonia is dried using ___.','quicklime (calcium oxide)',['concentrated tetraoxosulphate(VI) acid','phosphorus(V) oxide','calcium chloride'],'The others react with ammonia.'),
 Q1('Concentrated tetraoxosulphate(VI) acid turns sugar black because it acts as a ___.','dehydrating agent',['reducing agent only','catalyst','bleaching agent'],'It removes water, leaving carbon.'),
 Q1('The allotropes of carbon include ___.','diamond and graphite',['rhombic and monoclinic','oxygen and ozone','red and white'],'Rhombic and monoclinic are allotropes of sulphur.'),
 Q1('Graphite conducts electricity because ___.','it has delocalised electrons between its layers',['it has free ions','it has metallic bonds only','it is a liquid'],'Each carbon uses three of its four valence electrons in bonding.'),
 Q1('Carbon(II) oxide is dangerous because it ___.','combines with haemoglobin and prevents oxygen transport',['is acidic','is a strong oxidising agent','dissolves in blood to form acid'],'It forms carboxyhaemoglobin.'),
 Q1('The nitrogen cycle includes ___.','nitrogen fixation by bacteria and lightning',['photosynthesis only','fractional distillation','the contact process'],'These convert nitrogen to nitrates.'),
 Q1('Ozone in the upper atmosphere is important because it ___.','absorbs harmful ultraviolet radiation',['produces oxygen','absorbs infrared','is a greenhouse gas only'],'It protects living things.')
],
'Metals and their compounds':[
 ...tbl([
 ['iron','haematite (Fe₂O₃)'],['aluminium','bauxite'],['tin','cassiterite (SnO₂)'],['lead','galena (PbS)'],['zinc','zinc blende (ZnS)'],['copper','chalcopyrite (CuFeS₂)'],['sodium','rock salt (NaCl)']
 ],k=>`The principal ore of ${k} is ___.`,k=>`${k[0].toUpperCase()+k.slice(1)} is an ore of ___.`),
 ...tbl([
 ['brass','copper and zinc'],['bronze','copper and tin'],['steel','iron and carbon'],['solder','lead and tin'],['duralumin','aluminium, copper and magnesium'],['stainless steel','iron, chromium and nickel'],['type metal','lead, tin and antimony']
 ],k=>`${k[0].toUpperCase()+k.slice(1)} is an alloy of ___.`,null),
 ...tbl([
 ['Cu²⁺','a pale blue precipitate that dissolves in excess ammonia to give a deep blue solution'],['Fe²⁺','a dirty green precipitate'],['Fe³⁺','a reddish-brown precipitate'],['Zn²⁺','a white precipitate soluble in excess sodium hydroxide and in excess ammonia'],['Al³⁺','a white precipitate soluble in excess sodium hydroxide but insoluble in excess ammonia'],['Pb²⁺','a white precipitate soluble in excess sodium hydroxide'],['Ca²⁺','a white precipitate insoluble in excess sodium hydroxide']
 ],k=>`When sodium hydroxide solution is added to a solution containing ${k}, it gives ___.`,null),
 ...tbl([
 ['sodium','by the electrolysis of fused sodium chloride'],['aluminium','by the electrolysis of alumina in molten cryolite'],['iron','by reduction of its oxide with carbon(II) oxide in a blast furnace'],['copper','by roasting its sulphide ore and reducing the product'],['zinc','by roasting zinc blende and reducing the oxide with carbon']
 ],k=>`${k[0].toUpperCase()+k.slice(1)} is extracted ___.`,null),
 ...tbl([
 ['sodium','yellow'],['potassium','lilac'],['calcium','brick red'],['copper','blue-green']
 ],k=>`The flame colour of ${k} compounds is ___.`,null),
 Q1('Cryolite is added in the extraction of aluminium in order to ___.','lower the melting point of the electrolyte',['reduce the oxide','act as the cathode','raise the melting point'],'Alumina melts at over 2,000 °C; with cryolite at about 950 °C.'),
 Q1('Limestone is used in the blast furnace to ___.','remove silica as slag',['reduce iron ore','supply heat','supply carbon'],'CaCO₃ → CaO; CaO + SiO₂ → CaSiO₃.'),
 Q1('Transition metals are characterised by ___.','variable oxidation states and coloured ions',['low melting points','forming only colourless compounds','one oxidation state'],'They also form complexes and act as catalysts.'),
 Q1('Steel is preferred to iron because it ___.','is harder and more resistant to corrosion',['is softer','has a lower melting point','is a pure element'],'Alloying improves strength.'),
 Q1('Sodium hydroxide is manufactured by ___.','the electrolysis of brine',['the Haber process','the contact process','the Solvay process'],'The Solvay process gives sodium carbonate.'),
 Q1('The Solvay process is used for the manufacture of ___.','sodium trioxocarbonate(IV)',['sodium hydroxide','ammonia','sulphuric acid'],'It uses brine, ammonia and CO₂.'),
 Q1('The setting of cement is due to ___.','the hydration of calcium silicates and aluminates',['evaporation of water only','oxidation','electrolysis'],'Hydrated crystals interlock.'),
 Q1('Metals are malleable and ductile because ___.','layers of metal ions can slide over one another without breaking the metallic bond',['they have covalent bonds','they contain ions that repel','their atoms are small'],'The delocalised electrons hold the ions together.')
],
'Organic compounds: nomenclature and hydrocarbons':[
 r=>{const n=r.int(1,10),nm=['meth','eth','prop','but','pent','hex','hept','oct','non','dec'][n-1];return [`The molecular formula of ${nm}ane is ___.`,`C${n===1?'':sub(n)}H${sub(2*n+2)}`,[`C${n===1?'':sub(n)}H${sub(2*n)}`,`C${n===1?'':sub(n)}H${sub(2*n-2)}`,`C${sub(n+1)}H${sub(2*n+2)}`],`Alkanes have the general formula CₙH₂ₙ₊₂.`];},
 r=>{const n=r.int(2,8),nm=['','eth','prop','but','pent','hex','hept','oct'][n-1];return [`The molecular formula of ${nm}ene is ___.`,`C${sub(n)}H${sub(2*n)}`,[`C${sub(n)}H${sub(2*n+2)}`,`C${sub(n)}H${sub(2*n-2)}`,`C${sub(n)}H${sub(n)}`],`Alkenes have the general formula CₙH₂ₙ.`];},
 r=>{const n=r.int(2,8),nm=['','eth','prop','but','pent','hex','hept','oct'][n-1];return [`The molecular formula of ${nm}yne is ___.`,`C${sub(n)}H${sub(2*n-2)}`,[`C${sub(n)}H${sub(2*n)}`,`C${sub(n)}H${sub(2*n+2)}`,`C${sub(n)}H${sub(2*n-1)}`],`Alkynes have the general formula CₙH₂ₙ₋₂.`];},
 r=>{const n=r.int(4,8),p=r.int(2,Math.floor((n+1)/2));const nm=['','','','but','pent','hex','hept','oct'][n-1];const f='CH₃'+'CH₂'.repeat(p-2)+'CH(CH₃)'+'CH₂'.repeat(n-p-1)+'CH₃';return [`What is the IUPAC name of ${f}?`,`${p}-methyl${nm}ane`,[`${n-p+1===p?p+1:n-p+1}-methyl${nm}ane`,`${p}-ethyl${['','','','prop','but','pent','hex'][n-2]||'but'}ane`,`${nm}ane`].filter(x=>x!==`${p}-methyl${nm}ane`),`The longest chain has ${n} carbons; the methyl group is on carbon ${p} (lowest number): ${p}-methyl${nm}ane.`];},
 r=>{const n=r.pick([[4,2],[5,3],[6,5],[7,9]]);return [`How many structural isomers has an alkane with ${n[0]} carbon atoms?`,String(n[1]),[String(n[1]+1),String(n[1]-1),String(n[1]+2)],`C${sub(n[0])}H${sub(2*n[0]+2)} has ${n[1]} structural isomers.`];},
 r=>{const n=r.int(1,4);return P(`What volume of carbon(IV) oxide is produced when ${n*10} cm³ of propane (C₃H₈) burns completely in excess oxygen (same conditions)?`,n*30,'cm³',[n*10,n*40,n*50],`C₃H₈ + 5O₂ → 3CO₂ + 4H₂O: 1 volume gives 3 volumes of CO₂, so ${n*30} cm³.`);},
 r=>{const n=r.int(1,4);return P(`What volume of oxygen is needed to burn ${n*10} cm³ of methane completely (same conditions)?`,n*20,'cm³',[n*10,n*30,n*5],`CH₄ + 2O₂ → CO₂ + 2H₂O: 1 volume needs 2 volumes of O₂.`);},
 r=>{const [c,h]=r.pick([[85.7,14.3],[80,20],[92.3,7.7],[75,25]]);const nc=c/12,nh=h/1;const f=Math.min(nc,nh);const rc=Math.round(nc/f*1000)/1000,rh=Math.round(nh/f*1000)/1000;const m={'85.7':'CH₂','80':'CH₃','92.3':'CH','75':'CH₄'}[String(c)];return [`A hydrocarbon contains ${c}% carbon and ${h}% hydrogen by mass. Its empirical formula is ___.`,m,['CH','CH₂','CH₃','CH₄','C₂H₅'].filter(x=>x!==m).slice(0,3),`C : H = ${c}/12 : ${h}/1 → ${clean(rc)} : ${clean(rh)}, which simplifies to ${m}.`];},
 ...tbl([
 ['alkanes','substitution'],['alkenes','addition'],['alkynes','addition']
 ],k=>`The characteristic reaction of ${k} is ___.`,null),
 ...tbl([
 ['liquefied petroleum gas (cooking gas)','the lightest fraction (C₁–C₄)'],['petrol','fuel for motor vehicles'],['kerosene','fuel for jet engines and lamps'],['diesel','fuel for lorries and generators'],['bitumen','road surfacing']
 ],k=>`Which description fits ${k}?`,null),
 Q1('Unsaturation in a hydrocarbon is shown by ___.','decolourisation of bromine water',['turning limewater milky','no reaction with acidified KMnO₄','burning with a blue flame'],'Alkenes and alkynes add bromine.'),
 Q1('The octane number of petrol measures ___.','its resistance to knocking',['its colour','its density','its boiling point'],'A higher octane number means better anti-knock quality.'),
 Q1('Cracking is the breaking down of ___ into smaller, more useful molecules.','large hydrocarbons',['small alkanes','water','alcohols'],'Heat and catalysts break long chains.'),
 Q1('Ethyne is prepared by the action of water on ___.','calcium carbide',['calcium carbonate','calcium oxide','calcium hydroxide'],'CaC₂ + 2H₂O → C₂H₂ + Ca(OH)₂.'),
 Q1('Benzene is an aromatic compound because it has ___.','a ring of six carbon atoms with delocalised electrons',['a chain of six carbons','a triple bond','an –OH group'],'Its stability is due to the delocalised π system.'),
 Q1('Geometric isomerism is possible in ___.','but-2-ene',['ethene','propene','butane'],'There is restricted rotation about the C=C bond with different groups on each carbon.')
],
'Alkanols, alkanals, alkanones and alkanoic acids':[].concat(tbl([
 ['alkanols','–OH'],['alkanals','–CHO'],['alkanones','>C=O (carbonyl in the chain)'],['alkanoic acids','–COOH'],['alkanoates (esters)','–COO–'],['alkanamines','–NH₂']
 ],k=>`The functional group of the ${k} is ___.`,null),tbl([
 ['CH₃CHO','ethanal'],['CH₃COCH₃','propanone'],['HCOOH','methanoic acid'],['CH₃COOH','ethanoic acid'],['C₂H₅OH','ethanol'],['CH₃OH','methanol'],['CH₃CH₂CH₂OH','propan-1-ol'],['CH₃CH(OH)CH₃','propan-2-ol'],['HCHO','methanal']
 ],k=>`The IUPAC name of ${k} is ___.`,k=>`The formula of ${k} is ___.`),[
 Q1('Ethanol is produced industrially by ___.','fermentation of sugar using yeast',['cracking of kerosene','oxidation of ethane','the contact process'],'Zymase converts glucose to ethanol and CO₂.'),
 Q1('The oxidation of a primary alkanol with acidified K₂Cr₂O₇ gives first ___.','an alkanal',['an alkanone','an ester','an alkane'],'Further oxidation gives the alkanoic acid.'),
 Q1('The oxidation of a secondary alkanol gives ___.','an alkanone',['an alkanal','an alkanoic acid','an alkene'],'Alkanones resist further oxidation.'),
 Q1('Tertiary alkanols are resistant to oxidation because ___.','the carbon bearing –OH has no hydrogen atom',['they have no oxygen','they are unsaturated','they are acidic'],'No hydrogen can be removed to form C=O.'),
 Q1('Alkanals and alkanones are distinguished by ___.','Fehling’s or Tollens’ test, which only alkanals give',['their solubility in water','bromine water','litmus'],'Alkanals are readily oxidised, giving a red precipitate or a silver mirror.'),
 Q1('The Lucas test is used to distinguish between ___.','primary, secondary and tertiary alkanols',['alkanes and alkenes','acids and bases','alkanals and alkanones'],'The tertiary alkanol reacts fastest.'),
 Q1('Ethanoic acid reacts with ethanol in the presence of concentrated H₂SO₄ to give ___.','ethyl ethanoate',['ethyl methanoate','methyl ethanoate','ethanal'],'Esterification.'),
 Q1('Ethanedioic (oxalic) acid is an example of ___.','a dicarboxylic acid',['a monocarboxylic acid','an ester','an alkanol'],'It has two –COOH groups.'),
 Q1('Glycerol is ___.','a polyhydric alkanol (propane-1,2,3-triol)',['a monohydric alkanol','an ester','an alkanoic acid'],'It has three –OH groups.'),
 Q1('Local gin (ogogoro) is produced by the ___ of fermented palm wine.','distillation',['filtration','electrolysis','neutralisation'],'The alcohol is concentrated by distillation.')
]),
'Alkanoates, soaps and amines':[
 r=>{const acids=[['methanoic','methanoate','HCOOH'],['ethanoic','ethanoate','CH₃COOH'],['propanoic','propanoate','C₂H₅COOH']],alc=[['methanol','methyl'],['ethanol','ethyl'],['propan-1-ol','propyl'],['butan-1-ol','butyl']];const a=r.pick(acids),b=r.pick(alc);const ans=`${b[1]} ${a[1]}`;const w=[];for(const a2 of acids)for(const b2 of alc){const s=`${b2[1]} ${a2[1]}`;if(s!==ans&&(a2===a||b2===b))w.push(s);}return [`The ester formed when ${a[0]} acid reacts with ${b[0]} is ___.`.replace('acid acid','acid'),ans,w.sort(()=>r.f()-.5).slice(0,3),`Name the alkyl group from the alcohol first, then the alkanoate from the acid: ${ans}.`];},
 ...tbl([
 ['CH₃NH₂','a primary amine'],['(CH₃)₂NH','a secondary amine'],['(CH₃)₃N','a tertiary amine'],['C₂H₅NH₂','a primary amine'],['(C₂H₅)₂NH','a secondary amine']
 ],k=>`${k} is ___.`,null),
 Q1('Soap is made by heating fats or oils with ___.','sodium hydroxide solution',['sulphuric acid','hydrochloric acid','water only'],'This is saponification, giving soap and glycerol.'),
 Q1('The by-product of saponification is ___.','glycerol',['ethanol','carbon(IV) oxide','methane'],'Fats are esters of glycerol.'),
 Q1('Hard water does not lather easily with soap because ___.','it forms an insoluble scum with calcium and magnesium ions',['soap is acidic','it contains chlorine','it is too hot'],'The calcium and magnesium salts of fatty acids are insoluble.'),
 Q1('Detergents differ from soaps in that they ___.','do not form scum with hard water',['are made from fats','cannot clean oil','are acids'],'Their calcium and magnesium salts are soluble.'),
 Q1('Margarine is made from vegetable oils by ___.','hydrogenation using a nickel catalyst',['oxidation','cracking','distillation'],'Hydrogen adds across the C=C bonds, hardening the oil.'),
 Q1('Esters are used ___.','as artificial flavours and perfumes',['as fuels only','as fertilisers','as bleaches'],'Many esters have fruity smells.'),
 Q1('Fats and oils are esters of ___.','glycerol and fatty acids',['ethanol and ethanoic acid','methanol and methanoic acid','glucose and fatty acids'],'They are called triglycerides.')
],
'Carbohydrates, proteins and polymers':[].concat(tbl([
 ['sucrose','glucose and fructose'],['maltose','two molecules of glucose'],['lactose','glucose and galactose'],['starch','many glucose molecules'],['cellulose','many glucose molecules (β-linked)']
 ],k=>`The complete hydrolysis of ${k} gives ___.`,null),tbl([
 ['starch','blue-black colour with iodine solution'],['a reducing sugar such as glucose','a red precipitate with Fehling’s solution'],['a protein','a violet colour in the Biuret test'],['a protein with a benzene ring','a yellow-to-orange colour in the xanthoproteic test'],['an amino acid','a purple colour with ninhydrin']
 ],k=>`${k[0].toUpperCase()+k.slice(1)} gives ___.`,null),tbl([
 ['polythene','ethene (addition polymerisation)'],['PVC','chloroethene (addition polymerisation)'],['polystyrene','phenylethene (addition polymerisation)'],['nylon','a diamine and a dicarboxylic acid (condensation polymerisation)'],['terylene','a diol and a dicarboxylic acid (condensation polymerisation)'],['natural rubber','2-methylbuta-1,3-diene (isoprene)']
 ],k=>`${k[0].toUpperCase()+k.slice(1)} is formed from ___.`,null),[
 Q1('Glucose and fructose are examples of ___.','monosaccharides',['disaccharides','polysaccharides','proteins'],'They cannot be hydrolysed further.'),
 Q1('Which of the following is a non-reducing sugar?','sucrose',['glucose','fructose','maltose'],'Sucrose does not give a positive Fehling’s test directly.'),
 Q1('Proteins are polymers of ___.','amino acids',['glucose','fatty acids','alkenes'],'Amino acids are joined by peptide bonds.'),
 Q1('Enzymes are ___.','biological catalysts, usually proteins',['carbohydrates','fats','inorganic salts'],'They are specific and are denatured by heat.'),
 Q1('An enzyme loses its activity at high temperature because it is ___.','denatured',['oxidised','neutralised','hydrolysed completely'],'Its three-dimensional shape is destroyed.'),
 Q1('Vulcanisation of rubber is carried out with ___.','sulphur',['oxygen','nitrogen','chlorine'],'Sulphur forms cross-links, making rubber harder and more elastic.'),
 Q1('Thermosetting plastics ___.','cannot be softened again by heating after setting',['melt readily when heated','are made only by addition polymerisation','are natural'],'Bakelite is an example; polythene is a thermoplastic.'),
 Q1('Cellulose is obtained from ___.','cotton and wood',['animal fat','milk','petroleum only'],'It is the main constituent of plant cell walls.'),
 Q1('The hydrolysis of starch is catalysed by ___.','amylase or dilute acid',['yeast alone','bases only','nickel'],'It gives glucose.')
]),
'Chemistry and industry':[].concat(tbl([
 ['soap','fats or oils and sodium hydroxide'],['cement','limestone and clay'],['soda-lime glass','sand, sodium trioxocarbonate(IV) and calcium trioxocarbonate(IV)'],['ammonia','nitrogen and hydrogen'],['sulphuric acid','sulphur, air and water'],['hardened fat by hydrogenation for margarine','vegetable oils and hydrogen']
 ],k=>`The raw materials for the manufacture of ${k} are ___.`,null),[
 Q1('Heavy chemicals are chemicals ___.','produced in large quantities, such as sulphuric acid and sodium carbonate',['produced in small quantities with high purity','used only as drugs','used as perfumes'],'Fine chemicals are made in small quantities.'),
 Q1('Which of the following is a fine chemical?','a pharmaceutical drug',['sulphuric acid','sodium hydroxide','ammonia'],'Fine chemicals typically have tight specifications and a higher unit value.'),
 Q1('Biotechnology makes use of ___.','living organisms or their enzymes',['only inorganic catalysts','radioactive isotopes','electrolysis'],'Examples are brewing, baking and antibiotic production.'),
 Q1('Which microorganism is used in baking and brewing?','yeast',['virus','algae','protozoa'],'Yeast ferments sugar to ethanol and carbon(IV) oxide.'),
 Q1('Biogas consists mainly of ___.','methane',['ethene','carbon(II) oxide','oxygen'],'It is produced by anaerobic fermentation of organic waste.'),
 Q1('Raw materials for the chemical industry are obtained from ___.','petroleum, minerals, air, water and plants',['only the sea','only living organisms','only metals'],'They are processed into useful products.'),
 Q1('The location of a chemical industry depends mostly on ___.','availability of raw materials, energy, water and market',['the colour of the product','the height of the land only','the weather only'],'Transport and cost are key.'),
 Q1('Penicillin is obtained industrially through ___.','the fermentation of microorganisms',['electrolysis','distillation','cracking'],'Penicillin comes from the mould Penicillium.')
])
};

function buildGeneratedChemistry(perTopic){
  const out=[];
  Object.entries(GEN_CHEM).forEach(([topic,makers])=>{
    const seen=new Set();let n=0,tries=0,h=11;for(const ch of topic)h=(h*37+ch.charCodeAt(0))>>>0;
    while(n<perTopic&&tries<makers.length*12+perTopic*20){
      const rng=makeRng(h+tries*15485863+5),maker=makers[tries%makers.length];tries++;
      let res;try{res=maker(rng);}catch(e){continue;}
      if(!res||res.length<4)continue;let [q,c,w,e]=res;
      const num=t=>{if(/[\/√]/.test(String(t)))return null;const m=/^(−|-)?([0-9]*\.?[0-9]+)(?: × 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?/.exec(String(t));if(!m)return null;let v=parseFloat(m[2]);if(m[3])v*=10**parseInt(m[3].replace(/⁻/g,'-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d)),10);return m[1]?-v:v;};
      const cv=num(c);
      w=(w||[]).filter((x,i,a)=>x!==c&&a.indexOf(x)===i).filter(x=>{if(cv===null||cv===0)return true;const xv=num(x);if(xv===null)return true;if(xv===0)return false;const ra=Math.abs(xv/cv);return ra<300&&ra>1/300;}).slice(0,3);
      if(w.length<3||seen.has(q))continue;
      const fix=t=>String(t).replace(/(^|[\s(\[,<>=])-(?=[0-9])/g,'$1−');
      seen.add(q);n++;out.push({subject:'Chemistry',topic,q:fix(q),c:fix(c),w:w.map(fix),e:fix(e)});
    }
  });
  return out;
}
