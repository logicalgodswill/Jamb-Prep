'use strict';
const $ = id => document.getElementById(id);
const SUBJECTS = ['English','Mathematics','Physics','Chemistry'];
const today = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
let data = safeRead('jamb350v2', {date:today(),minutes:0,goal:120,completed:[],attempts:{}});
if(data.date!==today()) data={...data,date:today(),minutes:0,goal:data.goal||120};
data.completed=Array.isArray(data.completed)?data.completed:[]; data.attempts=data.attempts||{};
let cbtRecord=safeRead('jamb350cbt-v15',{runs:0,best:0,last:0});
const save=()=>{saveChanges({jamb350v2:data});renderDashboard();renderProgress();};
const fmt=m=>{const h=Math.floor(m/60),r=m%60;return h?`${h}h ${r}m`:`${r}m`;};
function renderDashboard(){const pct=Math.min(100,Math.round(data.minutes/data.goal*100));$('studiedTime').textContent=fmt(data.minutes);$('goalTime').textContent=fmt(data.goal);$('remainingTime').textContent=fmt(Math.max(0,data.goal-data.minutes));$('progressPercent').textContent=pct+'%';$('progressBar').style.width=pct+'%';$('dailyGoal').value=String(data.goal);$('todayLabel').textContent=new Date().toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'});}
renderDashboard();
$('dailyGoal').addEventListener('change',e=>{data.goal=Number(e.target.value);save();});
$('resetDay').addEventListener('click',()=>{if(confirm("Reset today's study time? This cannot be undone.")){data.minutes=0;save();}});

const courses={
 'Mathematics':{title:'Number foundations: integers and signs',duration:'15–20 min',body:[['1. What is an integer?','An integer is a whole number, its negative, or zero. Examples include −5, −1, 0, 3 and 12. Fractions such as ½ and decimals such as 2.5 are not integers.'],['2. The number line','Numbers farther to the right are greater. Therefore, +3 is greater than −2. A negative number is not automatically greater because its digits look larger: −8 is less than −3.'],['3. Adding integers','When signs are the same, add the magnitudes and keep the sign: (−4)+(−3)=−7. When signs differ, subtract the smaller magnitude from the larger and keep the sign of the number with the larger magnitude: (−8)+5=−3.'],['4. Subtracting integers','Subtracting a number is the same as adding its opposite. For example, 6−(−2)=6+2=8.']],example:'A number line makes the signs visible: moving right increases the value; moving left decreases it.',questions:[{q:'Which of these is an integer?',o:['2.5','−7','⅓','4.8'],a:1,e:'−7 is an integer because integers include negative whole numbers, zero and positive whole numbers.'},{q:'Evaluate: (−6) + 9.',o:['−15','−3','3','15'],a:2,e:'The signs differ. Subtract 6 from 9 and keep the positive sign: 3.'},{q:'Evaluate: 5 − (−4).',o:['1','−1','9','−9'],a:2,e:'Subtracting a negative is adding its opposite: 5−(−4)=5+4=9.'}]},
 'Physics':{title:'Physical quantities: scalars and vectors',duration:'15–20 min',body:[['1. Physical quantities','A physical quantity is a property that can be measured and expressed with a number and a unit. Examples include length (metre), mass (kilogram) and time (second).'],['2. Scalars','A scalar has magnitude only. Examples include mass, time, temperature, distance, speed and energy.'],['3. Vectors','A vector has both magnitude and direction. Examples include displacement, velocity, acceleration and force. Saying “5 metres east” includes direction.'],['4. Why direction matters','If you walk 3 m east and then 3 m west, your total distance is 6 m, but your displacement is zero because you finish where you started.']],example:'Distance tells how much ground you covered. Displacement tells how far and in what direction you are from your starting point.',questions:[{q:'Which quantity is a vector?',o:['Mass','Time','Speed','Force'],a:3,e:'Force has magnitude and direction, so it is a vector.'},{q:'A person walks 4 m east, then 4 m west. What is the displacement?',o:['8 m east','8 m west','0 m','4 m east'],a:2,e:'The person ends at the starting point. Net displacement is 0 m.'},{q:'Which statement describes a scalar?',o:['Magnitude and direction','Magnitude only','Must be measured in metres','Always positive'],a:1,e:'A scalar is described by magnitude only; it does not require a direction.'}]},
 'Chemistry':{title:'Matter and its particle model',duration:'15–20 min',body:[['1. What is matter?','Matter is anything that has mass and occupies space. Air, water, stone and cooking oil are all matter.'],['2. The particle model','Matter is made of tiny particles. These particles are in constant motion, and there are spaces between them. Their arrangement and movement help explain the states of matter.'],['3. Solids, liquids and gases','In a solid, particles are close together and mainly vibrate around fixed positions. In a liquid, particles remain close but can move past one another. In a gas, particles are far apart and move freely.'],['4. Changes of state','Melting changes a solid to a liquid; freezing changes a liquid to a solid; evaporation or boiling changes a liquid to a gas; condensation changes a gas to a liquid.']],example:'Perfume spreading through a room is diffusion: gas particles move and mix through the available space.',questions:[{q:'Which statement best defines matter?',o:['Anything that gives off light','Anything that has mass and occupies space','Anything that can be seen','Anything that is solid'],a:1,e:'Matter has mass and occupies space. Gases such as air are matter even though they may be invisible.'},{q:'What happens during melting?',o:['Liquid to gas','Gas to liquid','Solid to liquid','Liquid to solid'],a:2,e:'Melting is the change of state from solid to liquid.'},{q:'In which state are particles generally farthest apart?',o:['Solid','Liquid','Gas','All equally spaced'],a:2,e:'Gas particles are generally much farther apart and move freely.'}]},
 'English':{title:'Parts of speech: nouns, verbs and adjectives',duration:'15–20 min',body:[['1. Why word classes matter','Words perform different jobs in sentences. Recognising their functions helps with grammar, comprehension and sentence interpretation.'],['2. Nouns','A noun names a person, place, thing or idea. Examples: student, Enugu, phone and honesty.'],['3. Verbs','A verb expresses an action or a state. Examples: write, repair, think, is and seem. In “The student reads”, reads is the verb.'],['4. Adjectives','An adjective describes or gives more information about a noun or pronoun. In “The careful technician repaired the phone”, careful describes technician.']],example:'In “The intelligent student solved the difficult question”, intelligent and difficult are adjectives.',questions:[{q:'Which word is the verb in: “The technician repaired the phone”?',o:['technician','repaired','phone','the'],a:1,e:'Repaired expresses the action performed. It is the verb.'},{q:'Which word is an adjective in: “She bought a durable phone”?',o:['bought','she','durable','phone'],a:2,e:'Durable describes the noun phone, so it is an adjective.'},{q:'Which of these is an abstract noun?',o:['Table','Honesty','Lagos','Teacher'],a:1,e:'Honesty names an idea or quality that cannot be physically touched. It is an abstract noun.'}]}
 };
// Additional structured lessons for the first consolidated curriculum pass.
const expandedCourses={
 'Mathematics':[
  {title:'Linear equations and word problems',duration:'20–25 min',body:[['Build an equation','An equation states that two expressions have equal value. The unknown is represented by a variable such as x.'],['Keep both sides balanced','Whatever operation you perform on one side must also be performed on the other. For 3x−7=11, add 7 to both sides: 3x=18.'],['Isolate the variable','Divide both sides by 3: x=6. Check by substitution: 3(6)−7=11.'],['Translate words carefully','“Five more than a number” is x+5; “twice a number” is 2x; “three less than a number” is x−3.']],example:'A number increased by 8 is 21. Let it be x: x+8=21, so x=13.',questions:[{q:'Solve 4x+3=19.',o:['3','4','5','6'],a:1,e:'Subtract 3: 4x=16. Divide by 4: x=4.'},{q:'Three times a number is 27. Find the number.',o:['6','8','9','12'],a:2,e:'Let the number be x. 3x=27, hence x=9.'},{q:'Solve 2(x−3)=10.',o:['2','5','8','11'],a:2,e:'Divide by 2: x−3=5. Add 3: x=8.'}]},
  {title:'Indices and laws of exponents',duration:'20–25 min',body:[['Meaning of an index','In 2⁴, the base is 2 and the index is 4. It means 2×2×2×2=16.'],['Multiplication rule','For the same non-zero base, add indices: aᵐ×aⁿ=aᵐ⁺ⁿ. Example: 3²×3³=3⁵.'],['Division rule','For the same non-zero base, subtract indices: aᵐ÷aⁿ=aᵐ⁻ⁿ. Example: 5⁴÷5²=5².'],['Zero and negative indices','a⁰=1 for a≠0, while a⁻ⁿ=1/aⁿ. Thus 2⁻³=1/8.']],example:'Simplify x⁵×x²÷x³: add 5 and 2, then subtract 3, giving x⁴.',questions:[{q:'Evaluate 2³×2².',o:['2⁵','2⁶','2¹','2⁹'],a:0,e:'Same base multiplication means add indices: 3+2=5.'},{q:'Evaluate 3⁰.',o:['0','1','3','Undefined'],a:1,e:'Any non-zero number raised to power zero equals 1.'},{q:'Simplify a⁷÷a⁴.',o:['a¹¹','a³','a²⁸','a⁻³'],a:1,e:'Subtract indices: 7−4=3.'}]}
 ],
 'Physics':[
  {title:'Motion: speed, velocity and acceleration',duration:'20–25 min',body:[['Distance and displacement','Distance is the total path travelled (a scalar). Displacement is the straight-line change in position with direction (a vector).'],['Speed and velocity','Average speed=total distance/time. Average velocity=displacement/time and includes direction.'],['Acceleration','Acceleration is the rate of change of velocity: a=(v−u)/t, where u is initial velocity and v is final velocity. SI unit: m/s².'],['Reading motion graphs','The gradient of a distance–time graph gives speed. The gradient of a velocity–time graph gives acceleration; its area gives displacement.']],example:'A car changes velocity from 5 m/s to 25 m/s in 4 s. a=(25−5)/4=5 m/s².',questions:[{q:'A runner covers 100 m in 20 s. Find average speed.',o:['2 m/s','5 m/s','20 m/s','2000 m/s'],a:1,e:'Speed=distance/time=100/20=5 m/s.'},{q:'Velocity changes from 10 m/s to 22 m/s in 3 s. Find acceleration.',o:['3 m/s²','4 m/s²','6 m/s²','12 m/s²'],a:1,e:'a=(v−u)/t=(22−10)/3=4 m/s².'},{q:'The area under a velocity-time graph represents ___.',o:['acceleration','displacement','mass','power'],a:1,e:'Velocity multiplied by time gives displacement; graph area represents this quantity.'}]}
 ],
 'Chemistry':[
  {title:'Atomic structure and the periodic table',duration:'20–25 min',body:[['Subatomic particles','Atoms contain protons (positive), neutrons (no charge) in the nucleus, and electrons (negative) around the nucleus.'],['Atomic number and mass number','Atomic number Z is the number of protons. Mass number A is protons plus neutrons. For a neutral atom, electrons equal protons.'],['Isotopes','Isotopes are atoms of the same element with equal proton numbers but different neutron numbers, so their mass numbers differ.'],['Periodic organisation','Elements are arranged by increasing atomic number. Elements in the same group have similar outer-electron arrangements and often similar chemical properties.']],example:'A neutral atom with atomic number 11 has 11 protons and 11 electrons. If its mass number is 23, it has 12 neutrons.',questions:[{q:'The atomic number of an element equals its number of ___.',o:['neutrons','protons','protons plus neutrons','energy levels'],a:1,e:'Atomic number is defined as the number of protons in the nucleus.'},{q:'An atom has mass number 27 and atomic number 13. How many neutrons?',o:['13','14','27','40'],a:1,e:'Neutrons=mass number−atomic number=27−13=14.'},{q:'Isotopes of an element have the same number of ___.',o:['neutrons','nucleons','protons','mass number'],a:2,e:'Isotopes have the same proton number but different neutron numbers.'}]}
 ],
 'English':[
  {title:'Concord: subject–verb agreement',duration:'20–25 min',body:[['What is concord?','Concord is grammatical agreement between words, especially between a subject and its verb.'],['Singular and plural subjects','A singular subject generally takes a singular verb: “The boy plays.” A plural subject takes a plural verb: “The boys play.”'],['Watch intervening phrases','The verb agrees with the main subject, not a noun inside a phrase: “The box of tools is heavy.” The subject is box.'],['Indefinite pronouns','Words such as each, everyone, somebody and neither are usually singular: “Everyone is ready.” With neither…nor, the verb commonly agrees with the nearer subject.']],example:'“Each of the students has a notebook.” Each is singular, so use has, not have.',questions:[{q:'Choose the correct sentence.',o:['Each of the players have a kit.','Each of the players has a kit.','Each players has a kit.','Each of players have kit.'],a:1,e:'Each is singular and takes the singular verb has.'},{q:'The quality of the products ___ excellent.',o:['are','were','is','have'],a:2,e:'The subject is quality (singular), not products. Use is.'},{q:'Neither the principal nor the teachers ___ present.',o:['was','is','were','has'],a:2,e:'With neither…nor, the verb agrees with the nearer subject, teachers (plural).'}]}
 ]
};

// Further lessons complete the eight-topic expansion promised for this release.
expandedCourses.Physics.push({title:'Newton’s laws and resultant force',duration:'20–25 min',body:[['First law: inertia','A body remains at rest or moves with constant velocity unless acted on by a non-zero resultant external force. Inertia is resistance to a change in motion.'],['Second law','The resultant force equals the rate of change of momentum. For constant mass, F=ma. The SI unit is the newton (N).'],['Third law','When body A exerts a force on body B, body B exerts an equal and opposite force on A. The pair acts on different bodies.'],['Mass and weight','Mass measures inertia and is measured in kilograms. Weight is gravitational force: W=mg, measured in newtons.']],example:'A 4 kg trolley accelerates at 3 m/s². Resultant force F=ma=4×3=12 N.',questions:[{q:'A net force of 20 N acts on a 5 kg body. Find its acceleration.',o:['2 m/s²','4 m/s²','5 m/s²','100 m/s²'],a:1,e:'From F=ma, a=F/m=20/5=4 m/s².'},{q:'The SI unit of weight is the ___.',o:['kilogram','newton','joule','watt'],a:1,e:'Weight is a force, and force is measured in newtons.'},{q:'Action and reaction forces act on ___.',o:['the same body','different bodies','the same point only','no physical bodies'],a:1,e:'Newton’s third-law force pair acts on two interacting bodies.'}]});
expandedCourses.Chemistry.push({title:'Chemical bonding and structure',duration:'20–25 min',body:[['Why atoms bond','Atoms form chemical bonds through interactions involving their outer-shell electrons. Bonding can produce more stable arrangements.'],['Ionic bonding','An electron is transferred, usually from a metal to a non-metal. The resulting positive and negative ions attract electrostatically. Sodium chloride is a common example.'],['Covalent bonding','Atoms share pairs of electrons. Water, methane and oxygen molecules contain covalent bonds.'],['Metallic bonding','Positive metal ions are held together by attraction to delocalised electrons. This helps explain electrical conductivity and malleability of metals.']],example:'Sodium transfers one electron to chlorine. Na⁺ and Cl⁻ attract to form an ionic lattice in sodium chloride.',questions:[{q:'An ionic bond is formed mainly by ___.',o:['sharing protons','transfer of electrons and electrostatic attraction','sharing neutrons','overlapping nuclei'],a:1,e:'Electron transfer produces oppositely charged ions that attract.'},{q:'Which substance contains covalent bonds?',o:['Sodium chloride','Magnesium oxide','Water','Copper metal'],a:2,e:'Water molecules contain O–H covalent bonds formed by shared electron pairs.'},{q:'Electrical conductivity of metals is associated with ___.',o:['fixed protons','delocalised electrons','neutral neutrons','ionic molecules'],a:1,e:'Mobile delocalised electrons carry charge through a metal.'}]});
expandedCourses.English.push({title:'Comprehension: inference, tone and main idea',duration:'20–25 min',body:[['Main idea','The main idea is the central point a passage communicates. Supporting details explain, illustrate or provide evidence for it.'],['Inference','An inference is a conclusion supported by clues in the passage. It is not a guess based on information the passage never provides.'],['Tone and attitude','Tone is the writer’s attitude, which may be critical, amused, concerned, formal, persuasive or sympathetic. Word choice and evidence help reveal it.'],['Answer from the passage','Use the passage as your evidence. Avoid importing personal opinions or outside assumptions when the question asks what the writer says or implies.']],example:'If a writer describes a plan as “reckless” and lists its risks, the tone is likely critical rather than approving.',questions:[{q:'A conclusion drawn from clues in a passage is called ___.',o:['an inference','a heading','a quotation','a footnote'],a:0,e:'Inference means reaching a supported conclusion from textual clues.'},{q:'The central point of a passage is its ___.',o:['minor detail','main idea','punctuation','reference'],a:1,e:'The main idea is the central message or point.'},{q:'A writer who calls a policy “dangerously careless” most likely has a ___ tone.',o:['approving','critical','indifferent','celebratory'],a:1,e:'The negative evaluative words show criticism.'}]});


// Additional guided lessons across the four core UTME subjects.
expandedCourses.Mathematics.push(
{title:'Quadratic equations and factorisation',duration:'25–30 min',body:[['Recognising a quadratic','A quadratic equation has the form ax²+bx+c=0, where a is not zero. The highest power of the unknown is 2.'],['Factorisation method','Find two factors whose product is ac and whose sum is b, or factor simple trinomials directly. For x²+5x+6=0, write (x+2)(x+3)=0.'],['Zero-product principle','If two factors multiply to zero, at least one factor is zero. Thus x+2=0 or x+3=0, giving x=−2 or x=−3.'],['Check your roots','Substitute each root into the original equation. Both should make the left-hand side zero.']],example:'Solve x²−5x+6=0: (x−2)(x−3)=0, so x=2 or x=3.',questions:[{q:'Solve x²−7x+12=0.',o:['2 or 6','3 or 4','−3 or −4','1 or 12'],a:1,e:'Factor: (x−3)(x−4)=0. Hence x=3 or x=4.'},{q:'What is the coefficient of x in 3x²−8x+2=0?',o:['3','−8','2','8'],a:1,e:'The coefficient of x is −8.'},{q:'A quadratic equation has highest power ___.',o:['1','2','3','4'],a:1,e:'The defining highest power of a quadratic is 2.'}]},
{title:'Logarithms and their laws',duration:'25–30 min',body:[['Meaning of a logarithm','logₐN=x means aˣ=N. A logarithm answers the question: “To what power must the base be raised to obtain this number?”'],['Product and quotient laws','For positive arguments, logₐ(MN)=logₐM+logₐN and logₐ(M/N)=logₐM−logₐN.'],['Power law','logₐ(Mⁿ)=n logₐM. The exponent becomes a multiplier.'],['Common logarithms','The common logarithm has base 10. For example, log₁₀100=2 because 10²=100.']],example:'log₂8=3 because 2³=8. Always check by converting the logarithm back to exponential form.',questions:[{q:'Evaluate log₁₀1000.',o:['2','3','10','100'],a:1,e:'10³=1000, so the logarithm is 3.'},{q:'If log₂x=4, find x.',o:['6','8','12','16'],a:3,e:'Convert to exponential form: x=2⁴=16.'},{q:'logₐ(MN) is equal to ___.',o:['logₐM−logₐN','logₐM+logₐN','logₐM×logₐN','logₐM/logₐN'],a:1,e:'The logarithm of a product is the sum of the logarithms.'}]},
{title:'Trigonometric ratios in right-angled triangles',duration:'25–30 min',body:[['Identify the sides','Relative to an acute angle θ, identify the opposite side, adjacent side and hypotenuse. The hypotenuse is opposite the right angle.'],['SOH CAH TOA','sin θ=opposite/hypotenuse; cos θ=adjacent/hypotenuse; tan θ=opposite/adjacent.'],['Choose the ratio','Use the ratio containing the sides you know and the side you need. Draw and label the triangle before substituting.'],['Special angles','Know the exact values of sine, cosine and tangent for 30°, 45° and 60°, and use degree mode when required.']],example:'If opposite=3 and hypotenuse=5, sin θ=3/5=0.6.',questions:[{q:'Which ratio is opposite divided by hypotenuse?',o:['cos θ','tan θ','sin θ','sec θ'],a:2,e:'SOH: sine equals opposite over hypotenuse.'},{q:'If opposite=6 and adjacent=8, tan θ is ___.',o:['3/4','4/3','3/5','5/3'],a:0,e:'tan θ=opposite/adjacent=6/8=3/4.'},{q:'The hypotenuse is opposite the ___.',o:['smallest angle','right angle','largest side only by definition','adjacent side'],a:1,e:'The hypotenuse is the side opposite the 90° angle.'}]}
);
expandedCourses.Physics.push(
{title:'Work, energy and power',duration:'25–30 min',body:[['Work done','Work is done when a force causes displacement. For a constant force in the direction of motion, W=Fs. Unit: joule (J).'],['Kinetic and potential energy','Kinetic energy is energy of motion: KE=½mv². Gravitational potential energy near Earth is PE=mgh.'],['Conservation of energy','Energy is not created or destroyed; it changes form. In an ideal system, total mechanical energy remains constant.'],['Power','Power is the rate of doing work or transferring energy: P=W/t. Unit: watt (W).']],example:'A 10 N force moves an object 4 m in its direction. Work done=10×4=40 J.',questions:[{q:'A force of 5 N moves an object 3 m in its direction. Work done is ___.',o:['8 J','15 J','2 J','30 J'],a:1,e:'W=Fs=5×3=15 J.'},{q:'The SI unit of power is the ___.',o:['joule','newton','watt','pascal'],a:2,e:'Power is measured in watts.'},{q:'Kinetic energy depends on mass and ___.',o:['speed squared','height only','pressure','temperature only'],a:0,e:'KE=½mv², so it depends on mass and the square of speed.'}]},
{title:'Waves, sound and wave properties',duration:'25–30 min',body:[['What is a wave?','A wave is a disturbance that transfers energy from one place to another without overall transfer of matter.'],['Transverse and longitudinal','In transverse waves, particles vibrate perpendicular to the direction of travel. In longitudinal waves, they vibrate parallel to it.'],['Wave quantities','Frequency f is cycles per second (Hz); period T=1/f; wavelength λ is distance between corresponding points; wave speed v=fλ.'],['Sound','Sound is a mechanical longitudinal wave and needs a medium. It cannot travel through a vacuum.']],example:'A wave has frequency 5 Hz and wavelength 2 m. Its speed is v=fλ=5×2=10 m/s.',questions:[{q:'The SI unit of frequency is ___.',o:['metre','hertz','second','newton'],a:1,e:'Frequency is measured in hertz (Hz), or cycles per second.'},{q:'A wave has frequency 4 Hz and wavelength 3 m. Find its speed.',o:['7 m/s','12 m/s','1.3 m/s','0.75 m/s'],a:1,e:'v=fλ=4×3=12 m/s.'},{q:'Sound cannot travel through ___.',o:['water','steel','air','vacuum'],a:3,e:'Sound requires particles in a medium to transmit vibrations.'}]},
{title:'Electric circuits and Ohm’s law',duration:'25–30 min',body:[['Electric current','Current is the rate of flow of electric charge: I=Q/t. Its SI unit is the ampere (A).'],['Potential difference and resistance','Potential difference is energy transferred per unit charge. Resistance opposes current and is measured in ohms (Ω).'],['Ohm’s law','For a conductor at constant physical conditions, V=IR. Rearrange to find I=V/R or R=V/I.'],['Series and parallel','In series, current is the same and resistances add. In parallel, potential difference is the same across branches and total resistance is less than the smallest branch resistance.']],example:'A 12 V supply is connected across a 4 Ω resistor. I=V/R=12/4=3 A.',questions:[{q:'A 10 V supply is connected across a 5 Ω resistor. Current is ___.',o:['0.5 A','2 A','5 A','50 A'],a:1,e:'I=V/R=10/5=2 A.'},{q:'In a series circuit, the same quantity through each component is ___.',o:['potential difference','current','resistance','power'],a:1,e:'The same current flows through every component in a series circuit.'},{q:'The SI unit of resistance is ___.',o:['ampere','volt','ohm','coulomb'],a:2,e:'Resistance is measured in ohms (Ω).'}]}
);
expandedCourses.Chemistry.push(
{title:'Acids, bases, salts and indicators',duration:'25–30 min',body:[['Acids and bases','An acid produces hydrogen ions in aqueous solution; a base accepts hydrogen ions, while an alkali is a soluble base that produces hydroxide ions in water.'],['The pH scale','At ordinary conditions, pH below 7 is acidic, pH 7 is neutral and pH above 7 is alkaline.'],['Indicators','Litmus, methyl orange and phenolphthalein change colour depending on acidity or alkalinity. Use the indicator’s specified transition range.'],['Neutralisation','An acid reacts with a base to form salt and water. Acid + base → salt + water.']],example:'Hydrochloric acid reacts with sodium hydroxide: HCl + NaOH → NaCl + H₂O.',questions:[{q:'A solution with pH 3 is ___.',o:['acidic','neutral','alkaline','a pure metal'],a:0,e:'A pH below 7 indicates an acidic solution.'},{q:'Acid + base generally produces salt and ___.',o:['oxygen','water','hydrogen','carbon'],a:1,e:'Neutralisation produces salt and water.'},{q:'Which indicator is colourless in acid and pink in alkali?',o:['methyl orange','phenolphthalein','blue litmus','universal indicator only'],a:1,e:'Phenolphthalein is colourless in acidic solution and pink in alkaline solution.'}]},
{title:'The mole concept and chemical calculations',duration:'25–30 min',body:[['What is a mole?','One mole contains approximately 6.02×10²³ specified entities. This is Avogadro’s constant.'],['Molar mass','Molar mass is the mass of one mole, usually expressed in g mol⁻¹. Find it by adding the relative atomic masses in the formula.'],['Calculate amount','Amount in moles n=mass/molar mass. Rearrange to mass=n×molar mass.'],['Use balanced equations','The coefficients in a balanced chemical equation give mole ratios. Convert a known quantity to moles before using the ratio.']],example:'18 g of water has molar mass 18 g mol⁻¹, so amount=18/18=1 mol.',questions:[{q:'One mole contains approximately ___.',o:['6.02×10²³ entities','3.00×10⁸ entities','9.81 entities','1.60×10⁻¹⁹ entities'],a:0,e:'Avogadro’s constant is approximately 6.02×10²³ entities per mole.'},{q:'Find the amount in moles in 20 g of a substance with molar mass 10 g mol⁻¹.',o:['0.5 mol','2 mol','10 mol','200 mol'],a:1,e:'n=m/M=20/10=2 mol.'},{q:'Balanced equation coefficients represent ___.',o:['mole ratios','atomic numbers','temperatures','reaction times'],a:0,e:'The coefficients give the relative amounts in moles of reactants and products.'}]},
{title:'Introduction to organic chemistry',duration:'25–30 min',body:[['Carbon compounds','Organic chemistry studies carbon compounds, especially those containing carbon–hydrogen bonds. Carbon can form four covalent bonds.'],['Homologous series','Members share a general formula and functional group; successive members differ by CH₂ and show related chemical properties.'],['Hydrocarbons','Alkanes are saturated hydrocarbons with single carbon–carbon bonds. Alkenes contain at least one carbon–carbon double bond.'],['Functional groups','The functional group largely determines a compound’s characteristic reactions. Examples include –OH in alcohols and –COOH in carboxylic acids.']],example:'Ethene (C₂H₄) is an alkene because it contains a carbon–carbon double bond.',questions:[{q:'The functional group of alcohols is ___.',o:['–OH','–COOH','–CHO','–COO–'],a:0,e:'Alcohols contain the hydroxyl group, –OH.'},{q:'Alkenes contain at least one ___.',o:['C–C single bond only','C=C double bond','ionic bond','metallic bond'],a:1,e:'The defining feature of an alkene is a carbon–carbon double bond.'},{q:'Successive members of a homologous series differ by ___.',o:['CH₂','H₂O','CO₂','NH₃'],a:0,e:'Adjacent members of a homologous series differ by one CH₂ unit.'}]}
);
expandedCourses.English.push(
{title:'Tenses and sequence of tenses',duration:'25–30 min',body:[['Time and tense','Tense locates an action in time. English commonly uses present, past and future forms, with simple, continuous, perfect and perfect-continuous aspects.'],['Simple and continuous','Simple forms describe facts, habits or completed events. Continuous forms emphasise an action in progress at a particular time.'],['Perfect forms','The present perfect connects a past event to the present. The past perfect describes an event earlier than another past event.'],['Sequence and consistency','Keep tense consistent unless the time reference changes. In reported speech after a past reporting verb, tense often shifts back where appropriate.']],example:'“By the time we arrived, the film had started.” Had started is past perfect because it happened before arrived.',questions:[{q:'By the time we arrived, the bus ___ already left.',o:['has','had','have','will'],a:1,e:'Past perfect had left shows the bus left before the later past event.'},{q:'She ___ reading when the lights went out.',o:['is','was','has','will'],a:1,e:'Was reading is past continuous for an action in progress when another event occurred.'},{q:'Choose the correct present perfect form.',o:['I have completed the work.','I has completed the work.','I completing the work.','I had complete the work.'],a:0,e:'The present perfect is formed with have/has + past participle.'}]},
{title:'Sentence structure and clauses',duration:'25–30 min',body:[['A complete sentence','A sentence normally contains a subject and a predicate and expresses a complete thought.'],['Independent and dependent clauses','An independent clause can stand alone. A dependent clause cannot stand alone and functions within a larger sentence.'],['Simple, compound and complex','A simple sentence has one independent clause. A compound sentence joins independent clauses. A complex sentence contains an independent clause and at least one dependent clause.'],['Avoid fragments and run-ons','A fragment lacks a complete independent clause. A run-on improperly joins independent clauses without correct punctuation or conjunction.']],example:'“Although it rained, we played.” The although-clause is dependent; “we played” is independent.',questions:[{q:'A clause that can stand alone is ___.',o:['dependent','independent','subordinate only','a phrase'],a:1,e:'An independent clause expresses a complete thought and can stand alone.'},{q:'A sentence with one independent clause and a dependent clause is ___.',o:['simple','compound','complex','a fragment'],a:2,e:'A complex sentence contains an independent clause and at least one dependent clause.'},{q:'A group of words without a complete independent clause may be a ___.',o:['complete sentence','fragment','compound sentence','paragraph'],a:1,e:'A fragment does not express a complete independent thought.'}]},
{title:'Oral English: vowels, consonants and stress',duration:'25–30 min',body:[['Speech sounds','Vowels are produced without a major obstruction to airflow through the vocal tract. Consonants involve some constriction or closure.'],['Vowel quality','Vowels differ by tongue height, tongue position and lip shape. English has both short and long vowel sounds, depending on accent and phonetic analysis.'],['Consonants','Consonants may be voiced or voiceless and differ by place and manner of articulation. For example, /p/ is voiceless while /b/ is voiced.'],['Stress','Word stress gives prominence to a syllable. Emphatic stress highlights information in a sentence and can change the intended contrast.']],example:'“REcord” is commonly a noun with first-syllable stress; “reCORD” is commonly a verb with second-syllable stress.',questions:[{q:'Which sound is voiced?',o:['/p/','/t/','/b/','/k/'],a:2,e:'/b/ is voiced; the vocal folds vibrate during its production.'},{q:'Prominence given to a syllable in a word is called ___.',o:['rhyme','stress','punctuation','intonation only'],a:1,e:'Word stress is the prominence placed on a particular syllable.'},{q:'Vowels are produced with ___.',o:['complete closure of airflow','no major obstruction of airflow','only nasal airflow','the tongue touching the teeth always'],a:1,e:'Vowels are produced without a major obstruction in the vocal tract.'}]}
);

let activeSubject=null,activeCourse=null;
if(typeof LESSONS_MATHS!=='undefined')expandedCourses.Mathematics.push(...LESSONS_MATHS);
if(typeof LESSONS_PHYSICS!=='undefined')expandedCourses.Physics.push(...LESSONS_PHYSICS);
if(typeof LESSONS_CHEM_ENG!=='undefined'){expandedCourses.English.push(...LESSONS_CHEM_ENG.English);expandedCourses.Chemistry.push(...LESSONS_CHEM_ENG.Chemistry);}
// Extend named lessons without changing the positions of historical questions.
{
 const extend=(subject,prefix,heading,body,checks,p)=>{
   const course=expandedCourses[subject].find(c=>c.topic?.startsWith(prefix));
   if(!course)return;
   course.body.push([heading,body]);
   for(const [objective,q,o,a,e] of checks)course.questions.push({phase3:true,objective,q,o,a,e,p});
 };
 extend('Mathematics','Number bases','Across the radix point',
 'In base b each step right divides a place value by b. Thus 21.12₄ = 2×4 + 1 + 1/4 + 2/16 = 9.375. To convert the integer, divide repeatedly by the target base and read remainders upwards. For the fraction, multiply repeatedly and read integer parts downwards. For binary, 9 gives remainders 1,0,0,1 while .375 doubles to .75, then 1.5, then 1. Drop each integer part before continuing. Hence 1001.011₂. Check by adding 8 + 1 + 1/4 + 1/8. A recurring remainder means a repeating fraction.',[
 ['M01-O02','Express 32₅ in base three.',['122₃','221₃','112₃','102₃'],0,'3×5 + 2 = 17. The places are 9, 3 and 1. Take one nine, two threes and two units. Reversing these digits gives 25 instead.'],
 ['M01-O02','Which base-four numeral equals 1101.011₂?',['31.30₄','31.12₄','13.12₄','31.03₄'],1,'Since 4 = 2², pair bits outwards from the point. Pad on the right to get 11 01 . 01 10. This reads 31.12₄. Check that .12₄ = 1/4 + 2/16 = 3/8.'],
 ['M01-O02','Convert 12.3₆ to base five.',['12.3₅','13.2₅','13.222…₅','13.333…₅'],2,'The integer is 6 + 2 = 8 = 13₅. The fraction is 3/6 = 1/2. Multiplying by five gives 2½, leaving the same half each time. A single digit 2 would give only 2/5.']
 ]);
 extend('Physics','Measurements and units','Plot and interpret a trolley experiment',
 'Record position x from a fixed origin at t = 0, 2, 4, 6 s. Readings are 2, 6, 10, 10 m. Plot time horizontally and position vertically with equal intervals per axis. Mark each pair, then draw straight segments assuming uniform motion between readings.<svg viewBox="0 0 280 150" width="100%" role="img" aria-label="Position rises from 2 to 10 metres in four seconds then stays constant for two seconds"><path d="M32 10V120H255 M32 100L168 20H236" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor" font-size="12"><text x="3" y="12">x/m</text><text x="10" y="25">10</text><text x="15" y="104">2</text><text x="29" y="136">0</text><text x="97" y="136">2</text><text x="165" y="136">4</text><text x="233" y="136">6</text><text x="255" y="136">t/s</text><circle cx="100" cy="60" r="3"/><circle cx="168" cy="20" r="3"/><circle cx="236" cy="20" r="3"/></g></svg>The first gradient is (10 − 2)/(4 − 0) = 2 m/s. The intercept measures initial position. The horizontal section represents rest. On a velocity graph the same horizontal shape would mean constant velocity.',[
 ['P02-O06','A plot of position against time joins (0 s, 3 m), (2 s, 9 m) and (5 s, 9 m) by straight lines. What is the mean velocity over all five seconds?',['3 m/s','1.8 m/s','0 m/s','1.2 m/s'],3,'Net displacement is 9 − 3 = 6 m. Divide by 5 s including the stop to obtain 1.2 m/s. The initial slope of 3 m/s applies for only two seconds.'],
 ['P02-O06','On a position–time plot each horizontal square is 0.5 s and each vertical square is 2 m. A line falls three squares over four horizontal squares. What is its velocity?',['−3 m/s','3 m/s','−0.75 m/s','−6 m/s'],0,'The drop is −3 × 2 = −6 m and the elapsed time is 4 × 0.5 = 2 s. The gradient is −3 m/s. Counting squares alone ignores the different scales.']
 ]);
 extend('Chemistry','Separation of mixtures','Test purity under controlled conditions',
 'Use a calibrated thermometer and compare at the same pressure. Heat slowly near the melting point and record first liquid and final disappearance of solid. For a reference melting at 80 °C, a dry sample melting at 79.8–80.2 °C supports purity more strongly than one melting at 73–78 °C. Soluble impurities usually lower and broaden the range. A nonvolatile solute raises the boiling point of a dilute solution. As solvent escapes the concentration rises. A steady boiling temperature alone cannot prove purity because some mixtures boil at constant composition.',[
 ['C01-O02','A reference solid melts at 122 °C. Which melting range best supports successful purification at the same pressure?',['115–122 °C','119–120 °C','121.8–122.2 °C','124–128 °C'],2,'Look for a narrow interval centred on 122 °C. The 0.4 °C interval meets both conditions. Merely ending at 122 °C after melting began at 115 °C suggests contamination.'],
 ['C01-O02','At fixed pressure a water sample starts boiling slightly above the local boiling point of pure water. Its temperature rises as water escapes. Which explanation fits both observations?',['The thermometer has only a constant offset','Dissolved nonvolatile salt becomes more concentrated','The sample is pure water at equilibrium','The external pressure falls steadily'],1,'Salt lowers the vapour pressure at a given temperature. More heating is needed to reach external pressure, especially as the salt concentrates. A constant offset cannot explain the rising reading.']
 ]);
 extend('English','Comprehension passages','Separate an observation from an inference',
 'Underline the claim and circle the evidence. If a library records fewer loans, the record establishes a change in borrowing. It cannot by itself establish declining interest. Look for rival explanations such as shorter opening hours. A concession such as “although” often signals the limit of the writer’s claim.',[
 ['E01-O01','Which statement best captures the library report?',['The school should replace its library','Borrowing records need context before they can reveal reading habits','The bus timetable caused every missed loan','Pupils prefer newspapers to books'],1,'The opening diagnosis is challenged by the timetable and the trial. The final distinction between access and interest unites both pieces of evidence.'],
 ['E01-O02','Why did the librarian compare the same weekdays?',['To count the number of buses','To ensure all pupils borrowed books','To reduce the influence of weekly routines','To exclude examination candidates'],2,'Comparing like days reduces differences due to regular activities. It cannot guarantee participation or remove every other influence.'],
 ['E01-O03','What does “Before she placed an order” do in its sentence?',['It gives the time of the investigation','It names the object ordered','It describes the pupils','It states a condition for membership'],0,'The clause answers “when did she examine the register?” It modifies the verb examined and functions as an adverbial clause of time.'],
 ['E01-O04','Which phrase best describes the librarian’s attitude to the trial?',['Openly hostile','Completely indifferent','Certain of the cause','Encouraged but cautious'],3,'She welcomes the increase yet asks for another trial. Her concern about examinations rules out certainty.'],
 ['E01-O02','What is the main reason to repeat the trial outside the examination period?',['To remove the need for a register','To see whether revision needs influenced borrowing','To change the price of novels','To find the shortest bus route'],1,'Revision could independently raise demand for books. A second trial under ordinary conditions would help distinguish that effect from improved access.']
 ],'When the number of books borrowed from the school library fell for the third month in succession, several teachers concluded that pupils had lost interest in reading. One suggested that the librarian should buy more adventurous novels. Before she placed an order, the librarian examined the register. Most of the missing borrowers, she noticed, travelled home on the first school bus.\n\nIn September the bus had begun to leave fifteen minutes earlier. The library still opened after the last lesson, but by the time the doors were unlocked, the queue for the bus was already moving. Some pupils said they had stopped trying to borrow books because they could not risk the long walk home.\n\nFor a fortnight the librarian opened at lunchtime instead. She compared loans on each weekday with those on the same weekday in the preceding fortnight. Borrowing rose, especially among pupils who travelled by bus. She welcomed the increase but reminded the teachers that examinations were approaching and many of the books taken out were revision guides. She proposed repeating the experiment later in the term. A register, she observed, could tell them who had borrowed a book. It could hardly tell them who had wanted one.');
 extend('Physics','Elementary modern physics','Read the nucleus before the charge',
 'Atomic number Z counts protons. Mass number A counts protons plus neutrons, so N = A − Z. Isotopes have the same Z but different N. For chlorine-35 and chlorine-37, Z = 17 gives 18 and 20 neutrons. Gaining an electron changes charge alone. Equal mass numbers with different proton counts indicate different elements.',[
 ['P40-O12','P has 12 protons, 12 neutrons and 10 electrons. Which particle is a different isotope of the same element?',['12 protons, 12 neutrons, 12 electrons','10 protons, 14 neutrons, 10 electrons','12 protons, 13 neutrons, 12 electrons','13 protons, 12 neutrons, 10 electrons'],2,'Keep 12 protons and change the neutron count. The mass changes from 24 to 25. Changing only the electrons creates a different charge state of the original isotope.'],
 ['P40-O12','Nuclei X and Y have mass numbers 39 and 41 and neutron counts 20 and 22 respectively. What follows?',['They are isotopes','They have equal masses','Y has two more protons','X must be negatively charged'],0,'Subtract neutron count from mass number. Both 39 − 20 and 41 − 22 give 19 protons. Different neutron counts make the nuclei isotopes. No electron counts were supplied.']
 ]);
 extend('Chemistry','Kinetic theory','Explain a heating plateau',
 'At fixed pressure a pure solid absorbs heat as it melts. During melting, energy increases the potential energy of the particles as attractions are overcome. Average kinetic energy stays constant, so the temperature levels off. During freezing, attractions form and energy leaves. Boiling occurs when vapour pressure equals external pressure. At high altitude this happens at a lower temperature.',[
 ['C03-O02','Two equal heaters warm pure ice at its melting point and liquid water well below boiling. Why does only the water initially rise in temperature at constant pressure?',['Ice cannot absorb energy','Heat supplied to the ice changes its state','Liquid water has no intermolecular attractions','The melting ice loses mass by nuclear decay'],1,'The ice absorbs latent heat of fusion at constant temperature while both phases coexist. Heating the liquid increases average kinetic energy. A flat temperature trace does not mean the heater is ineffective.'],
 ['C03-O02','A warm liquid suddenly boils when the pressure above it is reduced. What explains the observation?',['Its molecules have become lighter','The pressure reduction must have raised its temperature','Its vapour pressure has fallen to zero','Vapour bubbles can now persist against the lower external pressure'],3,'At the initial temperature the vapour pressure can now equal or exceed the reduced external pressure. Bubbles can grow without extra heating. The particles retain their chemical identity.']
 ]);
 extend('Chemistry','Non-metals and their compounds','Choose a carbon feedstock by its purpose',
 'Lignite contains substantial moisture and is commonly burned near mines to generate electricity. Suitable bituminous coals yield strong porous coke when heated without air. Anthracite has high fixed carbon and few volatiles, so it burns with little smoke once lit. In a blast furnace coke supplies heat and produces carbon monoxide, which reduces iron oxides. Synthesis gas is mainly CO and H₂. It supplies both reactants for methanol manufacture, CO + 2H₂ → CH₃OH. Coke is a solid product of processing coal.',[
 ['C15-O25','Which pairing best suits a power station beside a brown-coal mine and a plant producing metallurgical coke, respectively?',['Anthracite and lignite','Lignite and coking bituminous coal','Coking bituminous coal and peat','Lignite and anthracite'],1,'Brown coal is lignite. Using it locally limits the cost of moving its moisture. Selected bituminous grades soften and fuse during carbonisation to form strong coke. High carbon alone does not confer coking properties.'],
 ['C15-O27','A steelworks needs a porous blast-furnace fuel and a nearby factory needs a gas feed for methanol. Which pair meets these needs in order?',['Synthesis gas and coke','Coal tar and oxygen','Coke and synthesis gas','Coke and pure nitrogen'],2,'Coke supports the furnace charge and generates heat and CO. Methanol requires carbon and hydrogen, supplied by CO and H₂ in synthesis gas. Nitrogen supplies neither.']
 ]);
 extend('Mathematics','Number bases','Work with the digits first',
 'Check every digit is smaller than the base. In 100₃ − 12₃, exchange one nine for three threes and one of those threes for three units. The top row now has two threes and three units. Subtract one three and two units to leave 11₃. Check by adding back. For multiplication, 23₄ × 12₄ has partial products 112₄ (twice 23₄) and 230₄ (one place left). Adding them gives 1002₄. For 132₅ ÷ 3₅, the first two digits give 13₅, or eight. Take two groups of three, leaving two. Bring down the final 2 to make 22₅, or twelve. Four more groups finish the division. Check 24₅ × 3₅ = 132₅.',[
 ['M01-O01','A counter in base nine reads 1000₉. After subtracting 28₉, what does it display?',['871₉','861₉','872₉','881₉'],1,'Borrow across the zeros. The three working places contain 8, 8 and 9 units of their respective sizes. Subtract 0, 2 and 8 to obtain 861₉. Check in decimal: 729 − 26 = 703 = 8×81 + 6×9 + 1.'],
 ['M01-O01','Each of 12₃ boxes holds 21₃ counters. How many counters are there in base three?',['1002₃','1022₃','1102₃','220₃'],1,'12₃ = 5 and 21₃ = 7. The product is 35. After one 27 there are only eight left, so the nines digit must be zero. Two threes and two units give 1022₃.'],
 ['M01-O01','A roll of length 204₇ m is cut into equal pieces of 3₇ m. How many complete pieces result?',['34₇','46₇','44₇','52₇'],1,'The length is 2×49 + 4 = 102 m. Dividing by three gives 34 pieces in decimal. Four sevens and six units make 46₇. Writing 34₇ would mean only 25 pieces.']
 ]);
 extend('Mathematics','Number bases','Cycles and cancellation',
 'Number the days Monday = 0 through Sunday = 6. To advance 17 days from Friday use (4 + 17) mod 7 = 0, Monday. Count the start as day zero. To solve 3x ≡ 6 (mod 9), write 3x = 6 + 9k. Dividing every term gives x = 2 + 3k. The possible residues modulo 9 are 2, 5 and 8. Keeping modulus 9 after division loses solutions. In contrast 3x ≡ 5 (mod 9) is impossible because 5 + 9k is never divisible by 3.',[
 ['M01-O03','A duty roster repeats every 6 days. Ada works today, a Wednesday. On which weekday is her tenth subsequent duty?',['Saturday','Wednesday','Sunday','Monday'],2,'Ten full intervals take 60 days. Remove eight complete weeks to leave four days. Thursday is day one and Sunday is day four. Counting today as the first duty would use only nine intervals.'],
 ['M01-O03','Which congruence has no integer solution?',['4x ≡ 6 (mod 8)','3x ≡ 6 (mod 9)','5x ≡ 3 (mod 7)','2x ≡ 4 (mod 6)'],0,'Every multiple of four leaves 0 or 4 modulo eight. It cannot leave 6. For each other option x = 2 works. A shared factor alone does not rule out solutions.']
 ]);
 extend('Mathematics','Loci','Construct the set before solving',
 'Let A and B be 6 cm apart. Open a compass to 5 cm. Draw arcs above and below AB from each end without changing the opening. Join their crossings P and Q. Each crossing is 5 cm from both endpoints. The congruent triangles on opposite sides of the midpoint M show that PQ meets AB at right angles. Conversely every point on PQ is equally far from A and B by the same right-triangle argument.<svg viewBox="-8 0 296 216" width="100%" role="img" aria-label="Equal circles centred at A and B meet at P and Q. The vertical bisector PQ cuts AB at M."><g fill="none" stroke="currentColor"><circle cx="86" cy="108" r="90"/><circle cx="194" cy="108" r="90"/><path d="M86 108H194M140 6V210 M140 99H149V108" stroke-width="2"/><path stroke-dasharray="4 3" d="M86 108L140 36L194 108"/></g><g fill="currentColor" font-size="13"><text x="72" y="120">A</text><text x="196" y="120">B</text><text x="144" y="124">M</text><text x="147" y="33">P</text><text x="147" y="192">Q</text><text x="89" y="64">5</text><text x="110" y="123">3</text></g></svg>AM = 3 cm, so MP = √(25 − 9) = 4 cm. Both intersections count unless a condition specifies a side. A radius of 3 cm gives one meeting point. A smaller radius gives none.',[
 ['M13-O01','Two sensors A and B are 8 m apart. A marker must be 5 m from each. How far apart are its two possible positions?',['3 m','4 m','6 m','10 m'],2,'Bisect AB to get a 4 m leg. The other leg is √(25 − 16) = 3 m. There is one marker position on each side, so their separation is 6 m.'],
 ['M13-O01','Which compass setting will produce two crossings when constructing the perpendicular bisector of a 12 cm segment using equal arcs from its ends?',['5 cm','6 cm','7 cm','Any positive radius'],2,'Two crossings require twice the common radius to exceed the 12 cm separation. At 6 cm the arcs only touch. At 5 cm they cannot meet.']
 ]);
 extend('Mathematics','Loci','Know which boundary counts',
 'Measure distance to a line along a perpendicular. For a parallel at a given distance, erect perpendiculars at two points, mark the same distance on the same side and join the marks. For two intersecting lines, draw an arc from the vertex across both arms of one angle. Draw equal crossing arcs from those marks and join their inner crossing to the vertex. Repeat in the adjacent angle. The two bisectors are perpendicular because adjacent angles sum to 180°. For two distinct parallel lines only the midway parallel qualifies. For a disk use ≤ to include its circle, and < to omit it.',[
 ['M13-O01','A road follows y = 2. A pipe must run 3 units from it on the side containing the origin. Which line qualifies?',['y = 5','y = −1','x = −1','y = −3'],1,'The candidates are y = 2 ± 3. The origin has y below 2, so choose y = −1. The other parallel lies on the opposite side.'],
 ['M13-O01','Which equation describes every point equally distant from the parallel lines x = −2 and x = 8?',['x = 5','y = 3','x = 6','x = 3'],3,'Solve |x + 2| = |x − 8|. The midway coordinate is (−2 + 8)/2 = 3. The distance to either line is 5, which is different from the coordinate.'],
 ['M13-O01','Which point inside the second quadrant is equally distant from the two coordinate axes?',['(−4, 4)','(4, 4)','(−4, 0)','(−4, 2)'],0,'Distances to the axes are |y| and |x|. They must agree. Only the second quadrant requires x negative and y positive, so the point lies on the bisector y = −x.'],
 ['M13-O01','A point must satisfy 2 < OP ≤ 5 in centimetres. Which description gives the entire locus?',['A disk of radius 5','A ring including only its outer boundary','Two circles without the region between','A ring including both boundaries'],1,'The strict lower inequality removes the inner circle and its interior. The upper inequality includes the outer circle. All intermediate radii are allowed.']
 ]);
 extend('Physics','Force on a current','Predict direction, then calculate',
 'Use the left hand with three mutually perpendicular fingers. Point the first finger along B from north to south, the second along conventional current and the thumb along force. With current to the right and field into the page the force is upward. Reverse either input to reverse the force. Reverse both and the original direction returns. For a charge use the velocity of a positive charge as the current direction and reverse the predicted force for a negative charge. The magnitude |q|vB sin θ depends only on the velocity component across the field. A magnetic force at right angles to motion changes direction without changing speed.<svg viewBox="0 0 300 128" width="100%" role="img" aria-label="Parallel currents both upward attract. Opposite currents repel."><g stroke="currentColor" stroke-width="2" fill="none"><path d="M36 90V22l-6 9m6-9 6 9 M110 90V22l-6 9m6-9 6 9 M45 59h21l-6-5m6 5-6 5 M101 59H80l6-5m-6 5 6 5 M190 90V22l-6 9m6-9 6 9 M255 22V90l-6-9m6 9 6-9 M182 59H160l6-5m-6 5 6 5 M263 59h22l-6-5m6 5-6 5"/></g><g fill="currentColor" font-size="13"><text x="45" y="113">Attract</text><text x="204" y="113">Repel</text><text x="42" y="16">I</text><text x="115" y="16">I</text><text x="48" y="51">F</text><text x="166" y="51">F</text></g></svg>For long parallel wires in air, the field of wire 1 at wire 2 is B₁ ≈ 2×10⁻⁷ I₁/d. Multiply by I₂ to get F/L in N/m. At 0.20 m separation, 2 A and 3 A give 6×10⁻⁶ N/m. Equal and opposite forces act on the two wires.',[
 ['P36-O01','Conventional current flows to the right and the field points into the page. The current alone is reversed. Where does the force now point?',['Upwards','Downwards','Out of the page','To the right'],1,'The original force points up by the left-hand rule. Reversing only the current reverses the force. It remains perpendicular to both inputs.'],
 ['P36-O02','Two vertical wires carry currents ↑ ↑. The second current is reversed and the separation doubled. How does the force per metre change?',['Attraction doubles','Attraction halves','Repulsion halves in magnitude relative to the original attraction','Repulsion falls to one quarter of the original force per metre'],2,'Opposite currents repel. The magnitude per metre is proportional to I₁I₂/d, so doubling d halves it. An inverse-square rule would give the incorrect quarter.'],
 ['P36-O03','A charge of magnitude 2 μC enters a 0.4 T field at 30° to the field at 500 m/s. Find the magnetic force magnitude.',['0.0002 N','0.0004 N','0.2 N','200 N'],0,'The transverse speed is 500 sin 30° = 250 m/s. Multiply 2×10⁻⁶ C by 250 m/s and 0.4 T to get 2×10⁻⁴ N. The full speed would double the answer.'],
 ['P36-O03','An electron travels parallel to a uniform magnetic field. Its speed doubles without changing direction. What is the new magnetic force?',['Twice its weight','Zero','Twice the force for perpendicular entry at the new speed','Half the force for perpendicular entry at the new speed'],1,'The transverse component stays zero because sin 0° = 0. The negative sign of the charge only reverses a nonzero force.']
 ]);
 extend('Physics','Force on a current','From a bench test to a motor',
 'Suspend a straight wire across the gap between magnet poles. Vary current in equal steps, keeping the field, angle and length inside the field fixed. A graph of force against current should pass through the origin after zeroing. Its gradient is BL for a perpendicular wire. If a coil replaces the wire, opposite currents on its two sides give a turning couple. The split ring reverses current each half-turn so the torque continues in the same rotational sense. A relay instead magnetises a soft iron core to attract an armature. Increasing turns per unit length or current strengthens an unsaturated solenoid. A spring restores the armature when the current stops. A carbon microphone works differently. Sound moves a diaphragm, changing compression of carbon granules and their contact resistance. A battery supplies a varying current that follows the sound.',[
 ['P36-O01','A perpendicular wire has 0.20 m in a uniform field. Force rises from 0.06 N at 1 A to 0.18 N at 3 A. Find the flux density.',['0.06 T','0.012 T','0.90 T','0.30 T'],3,'The slope is (0.18 − 0.06)/(3 − 1) = 0.06 N/A. It equals BL. Divide by 0.20 m to obtain 0.30 T. The slope alone is not B.'],
 ['P36-O04','In a simple d.c. motor, continuous slip rings replace the split ring. What fails after the coil passes its first zero-torque position?',['The field disappears','The current no longer reverses to maintain the turning sense','Both sides of the coil carry current in the same direction','The wire loses its resistance'],1,'Slip rings preserve the connections. As the coil sides exchange places the torque reverses, so continuous rotation in the original sense is no longer driven.'],
 ['P36-O05','A relay armature must release promptly after switch-off. Which change helps most?',['Use a permanent magnet','Retain current in the winding','Use a soft iron core with low remanence','Replace the winding with a straight wire'],2,'Soft iron magnetises readily and loses most magnetism after switch-off. The return spring can then open the contact. A permanent magnet could hold it shut.'],
 ['P36-O05','A sound wave compresses the granules in a battery-powered carbon microphone. Why does the current increase during compression?',['Contact resistance falls','The battery voltage reverses','The diaphragm generates a constant magnetic field','The granules become an open circuit'],0,'More effective contacts lower the resistance. At approximately fixed supply voltage the current therefore increases. An open circuit would instead stop current.']
 ]);
 extend('Physics','Force on a current','Choose a meter and extend its range',
 'A basic permanent-magnet moving-coil meter gives torque NBIA in a radial field. With spring torque kθ, current sensitivity θ/I = NBA/k. Voltage sensitivity also depends on the coil resistance. Alternating current reverses the torque, giving no sustained reading on a basic unrectified movement. Moving iron instruments magnetise soft iron and act in the same sense for either polarity. They can measure AC or DC and usually have a crowded lower scale. To measure 1 A with a 10 Ω movement rated at 0.010 A, the coil drop is 0.10 V. A parallel shunt must carry 0.990 A at that voltage, so its resistance is 0.10/0.990 ≈ 0.101 Ω. For a 5 V range, total resistance must be 5/0.010 = 500 Ω. Subtract the existing 10 Ω and connect 490 Ω in series.',[
 ['P36-O06','Which basic meter can respond directly to both steady current and alternating current without a rectifier?',['Permanent-magnet moving coil only','Moving iron','Neither movement','A centre-zero permanent-magnet galvanometer only'],1,'In moving iron the deflection is independent of current polarity. In a permanent-magnet moving coil the torque reverses each half-cycle, giving zero mean for symmetric AC.'],
 ['P36-O07','A 20 Ω galvanometer takes 5 mA at full scale. What shunt extends its range to 105 mA?',['0.95 Ω','20 Ω','1 Ω','400 Ω'],2,'The parallel branches share 0.005 × 20 = 0.10 V. The shunt carries 0.105 − 0.005 = 0.100 A. Dividing gives 1 Ω. Using total current instead gives about 0.95 Ω.'],
 ['P36-O08','The number of turns of a moving coil doubles and the spring constant triples. With area and field unchanged, what is the new current sensitivity divided by the old?',['6','3/2','1/6','2/3'],3,'Balancing NBIA and kθ gives θ/I = NBA/k. Multiply by two for the turns and divide by three for the stiffer spring. Resistance only enters when relating current to voltage.']
 ]);
 extend('English','Mechanics:','Proofread by meaning, then by spelling',
 'Read the entire sentence before inspecting its letters. An adviser gives advice, but advisers advise. A principal leads a school while a principle guides a decision. For a contraction, expand the missing letters. For possession, find the owner first. One pupil’s desk belongs to one pupil and the pupils’ desks belong to several. In “After the rain, the roads flooded”, the comma ends the introductory phrase. Two complete clauses can be linked by a semicolon or by a comma followed by a suitable conjunction. A comma alone creates a comma splice. Begin a direct question with a capital and put its question mark inside the quotation marks.',[
 ['E02-O03','In “The commitee will recieve the report tomorow”, which revision corrects every spelling error?',['The committee will receive the report tomorrow.','The commitee will receive the report tomorrow.','The committee will recieve the report tomorrow.','The committee will receive the report tomorow.'],0,'Committee needs mm, tt and ee. Receive has ei after c. Tomorrow has one m and two letters r. Check each word individually.'],
 ['E02-O03','Which pair correctly completes “The school ___ asked us to follow a sound moral ___”?',['principle … principal','principal … principle','principal … principal','principle … principle'],1,'The school head is the principal. A rule guiding conduct is a principle. Both words sound alike, so the two meanings decide their order.'],
 ['E02-O04','Which revision joins two complete clauses without a comma splice?',['The bell rang, we left.','The bell rang we left.','The bell rang, so we left.','The bell, rang so we left.'],2,'The bell rang and we left each have a subject and a finite verb. The comma and so connect them and express a result. A bare comma cannot do this.'],
 ['E02-O04','Several pupils each have a locker. Which phrase shows that the lockers belong to those pupils?',['the pupil’s lockers','the pupils locker’s','the pupils’ lockers','the pupils’s lockers'],2,'Form the plural pupils first. Its final s is followed by an apostrophe to mark possession. The lockers are plural and need no apostrophe.']
 ]);
 extend('Chemistry','Air','Use evidence to identify a mixture',
 'In 100 L of clean dry air expect about 78 L nitrogen, 21 L oxygen, 0.93 L argon, roughly 0.04 L carbon dioxide and traces including neon. These are rounded volume fractions. Water vapour is deliberately excluded. At equal temperature and pressure a moist 100 L sample containing 3 L of water vapour has 97 L of dry gases, so oxygen occupies about 0.21 × 97 = 20.37 L. Evaporation increases humidity, photosynthesis removes carbon dioxide and nearby engines can increase carbon monoxide through incomplete combustion. The gases retain their properties and can be separated physically. A nearly constant nitrogen to oxygen ratio alone does not prove chemical combination.',[
 ['C05-O01','A sample has nearly the same nitrogen to oxygen ratio as another sample. Which further observation best supports classifying air as a mixture?',['Both samples are colourless','The gases can be separated physically and retain their properties','Both samples exert pressure','Each sample fills its container'],1,'Colour and pressure are general gas properties. Physical separation into gases with their original properties is the evidence that no chemical decomposition is needed.'],
 ['C05-O03','A humid 200 cm³ air sample contains 10 cm³ of water vapour at the same temperature and pressure. Estimate the oxygen volume if dry air is 21% oxygen.',['42 cm³','2.1 cm³','39.9 cm³','44.1 cm³'],2,'Subtract 10 from 200 to obtain 190 cm³ of dry gases. Then 0.21 × 190 = 39.9 cm³. Applying 21% to the wet sample would overestimate oxygen.'],
 ['C05-O03','Air drawn from a crowded closed classroom produces cloudiness in fresh limewater sooner than equal volumes of outdoor air at the same flow rate. Which explanation is most plausible?',['Respiration raised carbon dioxide concentration','Respiration released nitrogen','The room lost all its argon','Water vapour produced calcium carbonate'],0,'Exhaled air adds carbon dioxide. Its reaction with limewater forms a white suspension of calcium carbonate. Equal flow rates help compare the onset of cloudiness.']
 ]);
 extend('Chemistry','Air','Separate and use the fractions',
 'Industrial sequence: filter dust → remove water and CO₂ → compress and cool the air → allow expansion and repeat cooling until liquefied → fractionally distil. Water and carbon dioxide would form solids and obstruct the low-temperature equipment. Near one atmosphere the boiling points are nitrogen −196 °C, argon −186 °C and oxygen −183 °C. Nitrogen is most volatile. Repeated vaporisation and condensation enrich the top vapour in nitrogen and the bottom liquid in oxygen. The close oxygen and argon boiling points demand efficient fractionation. Use nitrogen for ammonia manufacture, oxygen for medical breathing support, argon for shielding hot metal and neon for red-orange discharge signs.',[
 ['C05-O02','At one atmosphere, liquid air is gently warmed after water and carbon dioxide removal. Why is the early vapour rich in nitrogen?',['Nitrogen is the densest gas','Nitrogen has the highest boiling point','Oxygen reacts with argon','Nitrogen has the lowest boiling point of the three major gases'],3,'At −196 °C nitrogen boils more readily than argon at −186 °C or oxygen at −183 °C. Volatility controls enrichment. The first vapour need not be pure.'],
 ['C05-O04','A factory needs a feedstock for the Haber process and a gas giving an orange-red discharge. Which pair supplies them in order?',['Oxygen and argon','Nitrogen and neon','Neon and nitrogen','Argon and oxygen'],1,'Nitrogen reacts with hydrogen to form ammonia in the Haber process. Electrically excited neon produces the characteristic orange-red light. Reversing the order assigns the gases to the wrong processes.']
 ]);
}
{
 const speech=expandedCourses.English.find(x=>x.topic==='Consonants and consonant clusters');
 speech.body.push(
 ['Compare sounds before letters','These exercises use broad IPA for careful contemporary British English, including /h/ in house and /j/ in use. This is a consistent practice convention. Speakers vary. Compare sip /s/ with zip /z/ by resting two fingers lightly on your throat. Air flows continuously in both. In zip the folds vibrate. Compare thin /θ/ and then /ð/ with the tongue at the teeth. For /f/ and /v/, the lower lip approaches the upper teeth.'],
 ['Read a sound map','<svg width="100%" viewBox="0 0 312 114" role="img" aria-label="Voiceless and voiced pairs by place of articulation"><g fill="currentColor" font-size="12"><text x="4" y="14">Place</text><text x="161" y="14">Voiceless</text><text x="247" y="14">Voiced</text><text x="4" y="37">Both lips · stop</text><text x="174" y="37">/p/</text><text x="255" y="37">/b/</text><text x="4" y="59">Lip and teeth · friction</text><text x="174" y="59">/f/</text><text x="255" y="59">/v/</text><text x="4" y="81">Gum ridge · stop</text><text x="174" y="81">/t/</text><text x="255" y="81">/d/</text><text x="4" y="103">Soft palate · stop</text><text x="174" y="103">/k/</text><text x="255" y="103">/ɡ/</text></g></svg>For a nasal, the air escapes through the nose. Contrast sum /m/, sun /n/ and sung /ŋ/. Each final sound uses a different closure.'],
 ['Count phonemes','Write the sounds on each side of the vowel. School /skuːl/ starts with /s/ followed by /k/. Queen /kwiːn/ begins with /k/ followed by /w/. Their first sounds differ. In shoe the letters sh make a single /ʃ/. The affricate /tʃ/ in chair also counts as one phoneme. In street /striːt/, /str/ counts as three. At the end of a word, check the suffix too. Asked ends in /skt/ when fully articulated.']);
 for(const block of [{"subject":"English","topic":"Consonants and consonant clusters","add":[["E03-O02.1","In careful British pronunciation, which word ends with the voiced partner of the last sound of “rice”?",["rise","rich","race","rush"],0,"Rice ends in /s/. Keep the alveolar friction but add voicing to get /z/ in rise. Rich ends in /tʃ/ and rush in /ʃ/."],["E03-O02.1","Which description fits the initial sound in “van”?",["Voiceless dental fricative","Voiced labiodental fricative","Voiced bilabial stop","Voiceless labiodental fricative"],1,"The upper teeth approach the lower lip, producing friction. Vocal-fold vibration distinguishes /v/ from voiceless /f/."],["E03-O02.2","In careful speech, which word begins with three consonant phonemes?",["school","ship","splash","chair"],2,"Splash begins /spl/. School has /sk/, ship begins with one /ʃ/, and chair begins with one affricate /tʃ/. Count sounds, not letters."],["E03-O02.2","Which word ends with the cluster /mpt/ in careful British speech?",["camp","stamp","kept","jumped"],3,"Jump ends in /mp/. The past-tense ending after voiceless /p/ adds /t/, giving /mpt/. Camp and stamp lack /t/, while kept lacks /m/."],["E03-O02.2","How many consonant sounds follow the vowel in a careful full pronunciation of “texts”?",["Two","Four","Three","Five"],1,"The x contributes /ks/, then t gives /t/ and the plural adds /s/. The resulting /ksts/ contains four consonants. Casual speech may simplify it."]]},{"subject":"Mathematics","topic":"Representation of data","add":[["M19-O01.1","A frequency table lists scores 0, 1, 2, 3 with counts 3, x, 8, 5. If 25 pupils took the test, how many scored at most 1?",["9","12","13","16"],1,"The known counts sum to 16, so x = 9. At most one includes score zero. Add its three pupils to obtain 12. Check by subtracting the 13 higher scores from 25."],["M19-O02.4","A histogram has widths 5, 10, 20 and corresponding densities 8, 6, 4. What fraction of the observations is in the widest class?",["2/9","1/3","4/9","1/2"],2,"The rectangle areas are 40, 60 and 80. The widest class contains 80 out of 180 observations, or 4/9. Using only the heights gives 4/18, the wrong weighting."],["M19-O02.1","A bar chart axis starts at 40. Two bars reach 50 and 60. What is the percentage increase from the first category to the second?",["100%","20%","10%","25%"],1,"Use the labelled values. The increase is 10 on a base of 50, giving 20%. Comparing visible lengths 10 and 20 falsely suggests a doubling."],["M19-O02.2","A pie chart shows 120° for bus passengers. After 30 bus passengers leave, the remaining 60 bus passengers are redrawn on a new chart. What is their angle if nobody else leaves?",["80°","90°","100°","120°"],1,"Originally 90 people made up one third of the total, so there were 270. Now 60 of 240 remain bus passengers. Their sector is one quarter of a full turn, or 90°."]]},{"subject":"Mathematics","topic":"Measures of location","add":[["M20-O01.3","Which statement describes the modes of 2, 2, 3, 5, 5, 6?",["Only 2 is a mode","Only 5 is a mode","Both 2 and 5 are modes","The mode is 3.5"],2,"Both 2 and 5 occur twice. Each remaining number occurs once. Tied modes are reported separately and are never averaged to obtain a mode."],["M20-O02.3","An ogive for 60 candidates is straight between (40, 36) and (60, 56). Estimate the 80th percentile.",["48","52","56","60"],1,"The target cumulative count is 0.8 × 60 = 48. This is 12 of the 20 counts above 36, so move 12/20 of the horizontal width 20 from 40. The estimated mark is 52."],["M20-O02.2","A cumulative frequency graph for 120 observations passes through (12, 30), (18, 60) and (26, 90). Estimate the interquartile range.",["8","14","30","60"],1,"Read horizontally from cumulative frequencies 30 and 90 to obtain data values 12 and 26. Their difference is 14. Subtracting the counts instead gives 60."],["M20-O01.5","At a market, 3 bags have masses from 2 to below 4 kg and 5 from 4 to below 8 kg. Estimate the mean mass using midpoints.",["4.5 kg","4.875 kg","5.25 kg","6 kg"],1,"The class midpoints are 3 and 6. Weight them by the counts to obtain (9 + 30)/8 = 4.875 kg. An unweighted mean ignores the unequal frequencies."]]},{"subject":"Mathematics","topic":"Measures of dispersion","add":[["M21-O01.6","A grouped table has occupied intervals 5 to below 10, 10 to below 15 and 15 to below 20. Using extreme class boundaries, estimate the range.",["5","10","15","20"],2,"Use outer boundaries 5 and 20, giving 15. Midpoints differ by 10. The exact raw range is unknown since the first and last observations were grouped."],["M21-O01.7","Using midpoints for intervals [0,2), [2,4), [4,6) with frequencies 1, 2, 1, estimate the mean absolute deviation about the mean.",["2","√2","1","4"],2,"Midpoints repeated by frequency give 1, 3, 3, 5 with mean 3. Average the distances 2, 0, 0, 2 to obtain 1."],["M21-O01.8","Using midpoints for intervals [0,2), [2,4), [4,6) with frequencies 1, 2, 1, estimate the population variance.",["2","√2","1","4"],0,"Midpoints repeated by frequency give 1, 3, 3, 5 with mean 3. Average the squares 4, 0, 0, 4 to obtain 2."],["M21-O01.9","Using midpoints for intervals [0,2), [2,4), [4,6) with frequencies 1, 2, 1, estimate the population standard deviation.",["2","√2","1","4"],1,"Midpoints repeated by frequency give 1, 3, 3, 5 with mean 3. The average squared deviation is 8/4 = 2. Take the non-negative square root."],["M21-O01.5","For a population with standard deviation 4, each reading x is recalibrated to 10 − 3x. What is the new variance?",["−12","12","48","144"],3,"A shift changes location only. Multiplying by −3 multiplies variance by 9. Original variance is 4² = 16, hence the new variance is 144."]]},{"subject":"Physics","topic":"Quantity of heat","add":[["P17-O01.2","A copper sample is cut into four equal parts. Compared with the original, what are the heat capacity C and specific heat capacity c of one part at the same temperature?",["C and c are both quartered","C is unchanged and c is quartered","C is quartered and c is unchanged","C and c are unchanged"],2,"The material is still copper, so c is unchanged. The mass in C = mc is one quarter of the original mass."],["P17-O02.1","In an insulated cup, a 0.20 kg block cools from 90 °C to 30 °C. The water and cup together have heat capacity 480 J/K and warm from 20 °C to 30 °C. Find the specific heat capacity of the block.",["80 J kg⁻¹ K⁻¹","400 J kg⁻¹ K⁻¹","480 J kg⁻¹ K⁻¹","2400 J kg⁻¹ K⁻¹"],1,"The cup and water gain 480 × 10 = 4800 J. The block loses this while cooling by 60 K. Its heat capacity is 80 J/K. Divide by 0.20 kg to get 400 J kg⁻¹ K⁻¹."],["P17-O02.2","A graph of electrical energy supplied vertically against temperature rise horizontally has slope 950 J/K. The container has heat capacity 150 J/K. Find c for the 0.40 kg liquid, ignoring losses.",["2000 J kg⁻¹ K⁻¹","800 J kg⁻¹ K⁻¹","2375 J kg⁻¹ K⁻¹","2750 J kg⁻¹ K⁻¹"],0,"The slope gives the total heat capacity. Subtract 150 from 950 to get 800 J/K for the liquid. Dividing by 0.40 gives 2000 J kg⁻¹ K⁻¹."],["P17-O02.3","A sample in a 25 °C room cools at 0.60 K/min when at 40 °C. Under Newton’s cooling model what is its cooling rate at 30 °C?",["0.45 K/min","0.30 K/min","1.80 K/min","0.20 K/min"],3,"The temperature excess falls from 15 K to 5 K. The rate becomes one third of 0.60 K/min. Using the ratio of Celsius temperatures ignores the room."],["P17-O03.1","A 250 W heater runs for 4 minutes. Only 70% of the energy heats a 0.50 kg water sample initially at 22 °C. With c = 4200 J kg⁻¹ K⁻¹, find its final temperature.",["20 °C","42 °C","50.6 °C","62 °C"],1,"The heater supplies 250 × 240 = 60000 J. Water absorbs 42000 J, giving a rise of 42000/(0.50 × 4200) = 20 K. Add this to 22 °C."]]},{"subject":"Physics","topic":"Change of state","add":[["P18-O01.1","At the same pressure 50 g and 150 g samples of pure ice melt at 0 °C. How do the larger sample’s specific latent heat L and total melting energy Q compare with those of the smaller?",["Both triple","L triples and Q is unchanged","L is unchanged and Q triples","Both stay unchanged"],2,"L is energy per kilogram for the material. Q = mL, so tripling the mass triples the total energy only."],["P18-O01.2","Which process directly removes energy from the contents of a refrigerator?",["Refrigerant evaporating in the inside coil","Refrigerant condensing outside","The compressor warming the room","Frost forming inside"],0,"The evaporator absorbs latent heat as the liquid refrigerant becomes vapour. Condensation in the outside coil releases energy to the room."],["P18-O02.2","A wet cloth cools a flask of water below room temperature. Why is the effect weaker on a humid day?",["A higher boiling point stops evaporation","Humidity makes the water freeze","Evaporation becomes a bulk change","More vapour in the air reduces net evaporation"],3,"In humid air more molecules return to the surface. The net rate of escape falls, reducing the latent heat taken from the flask. No boiling is required."],["P18-O03.1","Near atmospheric pressure, a small rise in pressure has which effect on ordinary ice melting and pure water boiling?",["Both temperatures rise","Melting temperature falls slightly and boiling temperature rises","Both temperatures fall","Melting temperature rises and boiling temperature falls"],1,"Pressure favours denser liquid water over ice, lowering the melting point slightly. Boiling now needs greater vapour pressure, reached at a higher temperature."],["P18-O03.2","Compared with pure water at the same pressure, how does a dilute solution of common salt behave?",["Freezes higher and boils higher","Freezes lower and boils lower","Freezes lower and boils higher","Both points are unchanged"],2,"Salt depresses the freezing point and lowers the vapour pressure of the liquid at a given temperature. More heating is needed to reach external pressure."],["P18-O04.1","A 400 W heater supplies energy for 170 s to 0.30 kg of ice already at 0 °C. If Lf = 340000 J/kg and losses are negligible, what remains at normal pressure?",["0.10 kg of ice and 0.20 kg of water at 0 °C","0.20 kg of ice and 0.10 kg of water at 0 °C","0.30 kg of water above 0 °C","0.30 kg of water at 0 °C"],0,"Energy delivered is 400 × 170 = 68000 J. It melts 68000/340000 = 0.20 kg. The remaining 0.10 kg of ice keeps the mixture at 0 °C."]]},{"subject":"Chemistry","topic":"Water","add":[["C06-O01.1","At equal temperature and pressure, what volume of oxygen remains after 36 cm³ of hydrogen reacts completely with 25 cm³ of oxygen and the water condenses?",["7 cm³","11 cm³","18 cm³","25 cm³"],0,"The equation 2H₂ + O₂ → 2H₂O gives a 2 to 1 reacting volume ratio. Hydrogen consumes 36/2 = 18 cm³ of oxygen. Subtract from 25 to get 7 cm³. Condensed water contributes no significant gas volume."],["C06-O02.1","A shallow pond warms sharply. Which combination best explains why fish may struggle while submerged plants still use dissolved carbon dioxide in daylight?",["More oxygen dissolves and plants stop respiring","Less oxygen dissolves and plants use CO₂ for photosynthesis","Nitrogen turns directly into oxygen","Warm water removes every dissolved gas"],1,"Oxygen solubility generally falls as temperature rises. Fish need dissolved oxygen for respiration. Green plants use dissolved carbon dioxide during photosynthesis and also respire."],["C06-O03.1","Equal volumes of two water samples are shaken with identical soap solution. P requires 3 drops for lasting lather and Q requires 14. What is the strongest conclusion?",["P contains no dissolved salts","Q must contain harmful bacteria","Q has more ions that precipitate soap","P must contain more calcium ions"],2,"Calcium and magnesium ions remove soap as insoluble scum. More drops are needed before excess soap can lather in Q. The test alone cannot identify microbes or every dissolved salt."],["C06-O05.1","A sample needs 16 drops of soap solution for lather. After boiling, cooling, filtering and restoring the original volume with distilled water it needs 7. Distilled water alone needs 2. What does this indicate?",["Temporary hardness only","Permanent hardness only","No hardness","Both types of hardness"],3,"The decrease from 16 to 7 reveals a removable temporary component. Seven still exceeds the distilled-water control of two, so hardness remains after boiling."],["C06-O06.1","Why is alum added to cloudy raw water before settling in a conventional treatment works?",["To form flocs that trap fine particles","To evaporate dissolved salts","To kill every pathogen","To replace all calcium ions with sodium"],0,"Under suitable pH conditions alum gives a gelatinous aluminium hydroxide floc. Fine particles aggregate and settle more readily. Filtration and disinfection are still needed."],["C06-O07.1","A white powder becomes blue when water is added. Which change best describes anhydrous copper(II) sulphate in this test?",["Efflorescence","Hydration","Boiling","Neutralisation"],1,"The anhydrous salt takes up water and forms a blue hydrate. Efflorescence would involve losing crystal water. This test detects water but cannot establish purity."],["C06-O08.1","Which pair gives a useful desiccant that may form a solution in damp air and a washing salt that loses crystal water in dry air, respectively?",["Washing soda and calcium chloride","Common salt and sand","Anhydrous calcium chloride and washing soda","Hydrated copper(II) sulphate and sugar"],2,"Calcium chloride can absorb enough moisture to dissolve. Sodium carbonate decahydrate loses some crystal water in dry air. The first pair reverses the order."]]},{"subject":"Chemistry","topic":"Environmental pollution","add":[["C08-O01.1","A sampler draws air through a clean dry filter. Which pollutant is collected most directly as an increase in dry filter mass?",["Carbon monoxide","Suspended dust","Nitrogen gas","Sulphur dioxide gas"],1,"A particle filter traps dust. A mass change alone does not measure the concentration of a specific gas, which requires a suitable gas sensor or chemical test."],["C08-O03.1","Water downstream of a food-processing plant has much less dissolved oxygen than water upstream. How can biodegradable waste cause this?",["It prevents bacteria from respiring","It releases pure oxygen","Aerobic decomposers use dissolved oxygen","It cannot be broken down by organisms"],2,"Microorganisms oxidise biodegradable matter. A large organic load raises biochemical oxygen demand, so oxygen may be consumed faster than it is replaced. Biodegradable waste can still cause pollution."],["C08-O04.2","At noon a pond with dense algae has abundant oxygen, yet fish die before dawn. What best explains the change?",["Oxygen becomes insoluble only at night","Respiration continues after photosynthesis stops","Algae consume no oxygen at any time","Nitrates permanently bind all oxygen during daylight"],1,"After dark light-driven oxygen production stops. Algae, animals and decomposers still respire. In a nutrient-enriched pond oxygen may fall critically low before sunrise."],["C08-O05.2","A leaking pipeline contaminates a farm beside a stream. Which response best limits further soil and water pollution?",["Flush the oil into the stream","Burn contaminated vegetation","Cover the leak with loose sand and leave it","Isolate the leak, contain runoff and arrange specialist recovery"],3,"Stopping the source and intercepting runoff prevent further spread. Recovery and remediation address existing oil. Flushing it away transfers the pollution to the stream."],["C08-O05.1","A coal-fired plant releases SO₂ and fly ash. Which combination controls both pollutants before discharge?",["A limestone scrubber and a particle collector","A dust filter alone","A taller chimney alone","A sewage settling tank"],0,"The alkaline scrubber removes acidic sulphur dioxide. A particle collector traps solid fly ash. A taller chimney disperses pollutants without reducing their mass."]]}]){
   const lesson=expandedCourses[block.subject].find(x=>x.topic===block.topic);
   for(const [skill,q,o,a,e] of block.add)lesson.questions.push({batch:8,skill,q,o,a,e});
 }
}

{
 const parts=[
 ['Vowels','Follow the strong vowel','For these UK-style broad IPA exercises, compare the vowel in the syllable with primary stress. Read machine /məˈʃiːn/ and seat /siːt/. The first vowel in machine is weak, but its stressed vowel is /iː/, matching seat. Contrast sit /sɪt/. For a diphthong follow the glide within a syllable. Day /deɪ/ and boy /bɔɪ/ end towards /ɪ/ but start differently. In a traditional triphthong analysis, /aɪ/ plus /ə/ gives /aɪə/ in fire and /aʊ/ plus /ə/ gives /aʊə/ in power. Some speakers smooth these or use two syllables. Follow the transcription when supplied.'],
 ['Word stress','Locate the strongest syllable','A stress mark /ˈ/ goes before the strong syllable. Count spoken beats in re-spon-si-BIL-i-ty. BIL is fourth even when an earlier syllable has secondary stress. Compare PHO-to-graph, pho-TOG-ra-phy and pho-to-GRAPH-ic. A word such as can has one syllable yet may be weak /kən/ in a sentence or strong /kæn/ in a correction. In connected speech, linking joins sounds across a boundary, assimilation changes a sound towards a neighbour and elision leaves a sound out.'],
 ['Rhymes','Check the whole ending','For rhyme start with the last stressed vowel and keep everything after it. Wait /weɪt/ and late /leɪt/ match, but weigh /weɪ/ lacks the final /t/. Station and nation share /eɪʃən/. For homophones include the beginning too. Write and right both give /raɪt/. In a sentence the grammar and meaning choose the spelling.'],
 ['Emphatic','Reconstruct the question','Compare “Did Bisi send a letter?” with “Did Bisi send a parcel?” In the reply “Bisi sent a LETTER”, the second question offers the rival object. If someone asked “Did Musa send a letter?”, a natural correction is “BISI sent a letter”. Stress can suggest an alternative without proving every detail of what happened.']
 ];
 for(const [prefix,h,text] of parts)expandedCourses.English.find(x=>x.topic?.startsWith(prefix)).body.push([h,text]);
 for(const block of [{"subject":"English","topic":"Vowels (monophthongs, diphthongs, triphthongs)","add":[["E03-O01.1","Which pair contrasts /ɪ/ with /iː/ in that order?",["leave – live (verb)","fill – feel","seat – sit","fell – fall"],1,"Fill /fɪl/ has the short KIT vowel. Feel /fiːl/ has the FLEECE vowel. The first and third options reverse the order."],["E03-O01.2","In a broad British transcription of “coat” as /kəʊt/, what happens between the two consonants?",["Two independent syllables are formed","One steady vowel is held","A glide changes quality within one syllable","A consonant is omitted"],2,"The vowel /əʊ/ moves from a central starting quality towards /ʊ/. The two IPA symbols represent a single diphthong."],["E03-O01.3","In a traditional analysis that treats /aɪə/ as a single glide in “fire”, what is the vowel sequence called?",["A monophthong","A consonant cluster","A diphthong","A triphthong"],3,"The stated analysis traces three vowel qualities within one syllable. Other speakers compress the glide or use two syllables. The transcription and the given one-syllable condition determine this answer."],["E03-O01.3","Using the traditional three-quality analysis, which sequence adds a central schwa to the MOUTH diphthong?",["/aʊə/","/aɪə/","/əʊ/","/ɔɪ/"],0,"MOUTH has /aʊ/. Adding /ə/ gives /aʊə/, as in one analysis of power. The sequence /aɪə/ starts with the PRICE glide instead."]]},{"subject":"English","topic":"Word stress","add":[["E03-O03.3","How many syllables are available to carry stress in the word “strengths” pronounced /streŋθs/?",["Three","Two","One","Four"],2,"There is just one vowel nucleus, /e/. The consonants on either side do not create more syllables. A long spelling can still be monosyllabic."],["E03-O03.3","In “I said CAN, not cannot”, why can the one-syllable word CAN receive strong stress?",["A syllable is added","The speaker contrasts affirmation with negation","All auxiliaries are always stressed","The consonants form a new syllable"],1,"Contrast gives prominence to the existing syllable. The auxiliary can use the strong form /kæn/ here, while /kən/ is common when unstressed."],["E03-O03.4","Which pattern gives the primary stresses of photograph, photography and photographic respectively?",["First, second, third","First, first, second","Second, second, third","Third, first, second"],0,"Compare PHO-to-graph, pho-TOG-ra-phy and pho-to-GRAPH-ic. Adding a suffix can move the primary stress."],["E03-O03.6","In rapid speech, “ten boys” may sound like “tem boys”. What change has occurred?",["Linking","Elision","Assimilation","Intonation"],2,"The tongue-tip nasal /n/ changes to bilabial /m/ before bilabial /b/. A sound takes on a neighbour’s place of articulation. It is not simply deleted."]]},{"subject":"English","topic":"Rhymes and homophones","add":[["E03-O03.1","Which word rhymes with “station” from its final stressed vowel onwards?",["stand","stone","nation","motion"],2,"Station and nation share /eɪʃən/. Motion shares the weak ending but has /əʊ/ in the stressed syllable."],["E03-O03.2","Which pair completes “We had to ___ for the parcel to be checked by ___” using homophones?",["wait … weight","weight … wait","wait … weigh","weigh … weight"],0,"Wait and weight both sound /weɪt/. A verb of delay follows had to, and the mass-related noun follows by. Weigh ends in a vowel glide without /t/."]]},{"subject":"English","topic":"Emphatic stress","add":[["E03-O03.5","Which question is most directly answered by “Nora sent the parcel to KANO”, with contrastive stress as shown?",["Who sent it?","Did Nora send it to Kaduna?","Did she collect it?","Was it a letter?"],1,"KANO contrasts destinations. Kaduna offers a rival destination. The remaining questions would naturally draw focus to Nora, sent or parcel."],["E03-O03.5","Which claim does “I lent him MY calculator” most directly correct?",["You gave it away.","You lent it yesterday.","You lent him a ruler.","You lent him your sister’s calculator."],3,"The stressed possessive corrects the owner. The action, time and type of object can all stay unchanged."]]},{"subject":"Mathematics","topic":"Variation","add":[["M06-O01.5","A courier charges a fixed fee plus a constant rate per kilometre. A 4 km trip costs ₦1,100 and a 9 km trip ₦1,850. What distance costs ₦2,300?",["12 km","14 km","15 km","16 km"],0,"The extra 5 km costs ₦750, so each kilometre costs ₦150. The fixed fee is ₦1,100 − ₦600 = ₦500. Subtract that fee before dividing ₦1,800 by ₦150 per kilometre."],["M06-O01.3","Six identical pumps drain a tank in 10 hours. Two stop after four hours. How many hours in total will the tank take to drain?",["9","12","13","15"],2,"The whole job takes 60 pump-hours. The first stage uses 24, leaving 36 for four pumps. Those need nine more hours. Include the four hours already spent."],["M06-O02.3","Pressure varies directly as force and inversely as area. Force increases by 20% and area decreases by 25%. What happens to pressure?",["It rises by 45%","It rises by 60%","It falls by 10%","It rises by 90%"],1,"Pressure multiplies by 1.20 ÷ 0.75 = 1.60. Subtract the original factor 1. The net increase is 60%. Adding the quoted percentages ignores the denominator."],["M06-O02.2","A positive quantity varies directly as the square of a positive length. The quantity drops by 36%. By what percentage does the length decrease?",["6%","18%","36%","20%"],3,"The remaining factor is 0.64. Take its positive square root, 0.8. The length retains 80% and loses 20%. Halving the percentage is only an approximation for small changes."],["M06-O01.1","Readings (x, y) are (2, 7), (4, 13) and (8, 25). Which proposed relation fits all three?",["y = 3x","y = 3x + 1","y = 14/x","y = 3.5x"],1,"The slope is 6/2 = 3 and the intercept is 7 − 3×2 = 1. Confirm at x = 8. The ratio y/x changes, ruling out direct variation even though the graph is straight."]]},{"subject":"Mathematics","topic":"Progression (A.P. and G.P.)","add":[["M08-O01.4","A real G.P. has second term 6 and fourth term 54. Which list contains all possible common ratios?",["3 only","9 only","−3 and 3","−9 and 9"],2,"The quotient T₄/T₂ gives r² = 9. The term gap is even, so both signs work. For r = 3 take a = 2, and for r = −3 take a = −2."],["M08-O02.1","The first row of a hall has 18 seats. Each next row has three more. How many complete rows contain exactly 315 seats altogether?",["9","10","11","12"],1,"After n rows the total is n(36 + 3(n − 1))/2. Setting this equal to 315 gives n² + 11n − 210 = 0, so (n − 10)(n + 21) = 0. Reject the negative root."],["M08-O02.2","A machine loses 20% of its value each year. Its first annual loss is ₦10,000. What is the total loss over the first three years?",["₦24,400","₦30,000","₦19,520","₦6,400"],0,"Successive losses also shrink by a factor of 0.8. Add ₦10,000, ₦8,000 and ₦6,400. The third loss alone is ₦6,400."],["M08-O03.2","Which infinite series has a finite sum?",["2 − 2 + 2 − 2 + …","1 + 2 + 4 + 8 + …","2 − 4 + 8 − 16 + …","12 − 6 + 3 − 1.5 + …"],3,"The respective common ratios are −1, 2, −2 and −1/2. Only the final ratio has magnitude below one. Its sum is 12/(1 + 1/2) = 8."],["M08-O03.1","A ball drops 12 m and each rebound reaches half the preceding height. In the ideal infinite model, how far does the ball travel?",["24 m","36 m","48 m","18 m"],1,"The first drop counts once. All rebound heights count twice for upward and downward travel. The heights sum to 6/(1 − 1/2) = 12 m. Total distance is 12 + 2×12 = 36 m."]]},{"subject":"Physics","topic":"Pressure","add":[["P12-O01.1","Which quantity is expressed in pascals?",["Momentum per unit area","Normal force per unit area","Force per unit length","Energy per unit area"],1,"The pascal is a newton per square metre. Dividing a normal force by the contact area gives the average pressure."],["P12-O02.1","Which device senses atmospheric pressure through deformation of a sealed, partly evacuated metal capsule?",["Mercury barometer","Liquid manometer","Aneroid barometer","Hydrometer"],2,"An aneroid barometer uses capsule movement to turn a pointer. A mercury barometer balances a column, and a hydrometer responds to liquid density."],["P12-O02.2","Water stands 12 cm lower in the gas limb of an open U-tube than in the atmospheric limb. At 100 kPa atmospheric pressure, what is the gas pressure? Take water density as 1000 kg/m³ and g = 10 m/s².",["98.8 kPa","100.12 kPa","101.2 kPa","112 kPa"],2,"The gas depresses its side, so its pressure is higher. The difference is 1000 × 10 × 0.12 = 1200 Pa = 1.2 kPa. Add this to 100 kPa."],["P12-O04.1","A barometer reads 100.8 kPa at a base camp and 98.4 kPa at a lookout. Pressure falls locally by 12 Pa per metre. How far above camp is the lookout?",["20 m","200 m","288 m","8200 m"],1,"Use the difference of 2.4 kPa = 2400 Pa, then divide by 12 Pa/m. The lookout is 200 m higher. The calibration applies locally."],["P12-O05.1","Oil of density 800 kg/m³ forms a layer 0.50 m deep over 0.30 m of water of density 1000 kg/m³. Find the gauge pressure at the bottom for g = 10 m/s².",["8 kPa","4 kPa","3 kPa","7 kPa"],3,"The oil contributes 800 × 10 × 0.50 = 4000 Pa. The water adds 3000 Pa. Gauge pressure excludes the atmosphere, giving 7000 Pa."],["P12-O07.2","Two open vessels contain the same liquid. A wide vessel and a narrow one have identical liquid depths and horizontal bases. What is equal at the bases?",["Total downward force","Pressure","Liquid mass","Base area"],1,"At a common atmospheric pressure the same density and depth give equal pressure. A wider base experiences greater force because F = PA."]]},{"subject":"Physics","topic":"Liquids at rest","add":[["P13-O01.2","A 54 g stone raises a measuring cylinder reading from 35 cm³ to 55 cm³. What is its density in SI units?",["2.7 kg/m³","270 kg/m³","2700 kg/m³","980 kg/m³"],2,"The stone displaces 20 cm³, so its density is 54/20 = 2.7 g/cm³. Multiply by 1000 for kg/m³. The final reading alone includes the initial water."],["P13-O01.3","A bottle weighs 25 g empty, 75 g filled with water and 65 g filled to the same mark with oil. What is the relative density of the oil?",["0.80","0.87","1.25","1.60"],0,"Subtract the empty bottle mass. Equal volumes have masses 40 g and 50 g. The ratio 40/50 = 0.80 has no unit."],["P13-O02.2","Air bubbles cling to a submerged metal sinker during a density experiment. Their weight is negligible. What happens to the density inferred from its measured upthrust?",["It is too high","It is too low","It is unchanged","It becomes zero"],1,"Bubbles displace additional liquid, increasing the upthrust. The inferred metal volume is too large. Dividing its unchanged mass by that volume underestimates density."],["P13-O03.2","A ship displaces 100 m³ of sea water of density 1025 kg/m³. It enters fresh water of density 1000 kg/m³ without changing mass. What fresh water volume does it displace?",["97.6 m³","100 m³","102.5 m³","125 m³"],2,"The displaced mass stays equal to the ship mass, 1025 × 100 = 102500 kg. Dividing by 1000 gives 102.5 m³. The ship sits lower in fresh water."],["P13-O03.3","Why does a floating hydrometer have a narrow uniform stem?",["To increase the weight of liquid it must displace","To eliminate buoyancy","To keep immersion constant","To magnify changes in immersion depth for small density differences"],3,"For a fixed mass, a density change requires a different displaced volume. The height change is volume change divided by stem area. A narrow stem gives a larger measurable shift."]]},{"subject":"Chemistry","topic":"Separation of mixtures and purification","add":[["C01-O01.1","A dye gives one spot with solvent X and two spots with solvent Y. No reaction occurs. What follows?",["The dye is pure","The dye contains exactly two elements","At least two components were present","Solvent X must have evaporated"],2,"Two resolved spots show at least two components. Several substances may migrate together in X, so one spot alone cannot establish purity."],["C01-O03.1","Which sequence lists an element, a compound and a mixture, in that order?",["O₂, H₂O, air","Air, O₂, H₂O","H₂O, brass, O₂","O₂, air, H₂O"],0,"O₂ contains one kind of atom. In water, hydrogen and oxygen are chemically combined. Air has a variable proportion of gases."],["C01-O05.1","Two colourless liquids form separate layers. The lower liquid is collected first from a separating funnel. Which properties explain this?",["Equal density and miscibility","Different boiling points alone","Equal volatility and miscibility","Immiscibility and unequal density"],3,"Immiscibility allows layers to form. The denser liquid settles beneath the other and reaches the tap first. Boiling is unnecessary."],["C01-O06.2","A hot saturated solution contains 65 g of salt in 100 g of water. On cooling, only 25 g can remain dissolved per 100 g of water. No water escapes. What mass of anhydrous crystals forms?",["25 g","40 g","65 g","90 g"],1,"Only 25 g of the original 65 g stays dissolved. Subtraction gives 40 g. No water of crystallisation must be included."],["C01-O06.5","A chromatogram starts on a pencil line 1 cm above the bottom edge. A spot and the solvent front reach 5 cm and 9 cm above that edge. What is the Rf value?",["0.44","0.56","0.50","2.00"],2,"Measure from the pencil line. The spot moves 4 cm while the solvent moves 8 cm. Divide 4 by 8 to get 0.50."],["C01-O06.6","A hot solution contains 45 g P and 30 g Q in 100 g water. At 20 °C the solubilities in the mixture are 15 g P and 40 g Q per 100 g water. No water evaporates. Which crystals form on cooling?",["30 g P only","15 g P only","10 g Q only","30 g P and 10 g Q"],0,"Only 15 g P remains dissolved so 30 g P crystallises. All 30 g Q fits below its 40 g limit. A spare capacity of 10 g is not a precipitate."],["C01-O07.1","A dry mixture contains iron filings, sand and common salt. Which sequence recovers all three separately?",["Filter dry, dissolve, decant","Use a magnet, add water, filter, evaporate the filtrate","Add water, evaporate, filter","Add water, discard filtrate, magnetise"],1,"Remove iron magnetically. Water dissolves salt but leaves sand on the filter. Evaporation of the filtrate recovers salt. Discarding it loses the dissolved component."]]},{"subject":"Chemistry","topic":"Chemistry and industry","add":[["C18-O01.1","A factory heats limestone and clay together, then grinds the clinker with gypsum. Which industry and use match?",["Glass for windows","Fertiliser for crops","Cement for construction","Soap for washing"],2,"Clinker and gypsum indicate cement. Gypsum regulates setting. Limestone alone could also suggest glass manufacture, so look for the complete process."],["C18-O02.2","A Haber plant feeds 15 mol of hydrogen and 8 mol of nitrogen. What is the theoretical maximum ammonia yield if the limiting gas reacts completely?",["16 mol","10 mol","5 mol","23 mol"],1,"N₂ + 3H₂ ⇌ 2NH₃. Fifteen moles of hydrogen consume five moles of nitrogen, leaving three moles of nitrogen. Ten moles of ammonia form at theoretical completion."],["C18-O03.1","Two plants produce a bulk alkali and a specialised drug ingredient. Which observation most strongly identifies the fine chemical operation?",["The material is denser","The molecules contain carbon","Its products are all colourless","Small batches meet strict identity and impurity limits"],3,"Fine chemicals serve specific needs, often at high unit value and exacting purity. Neither colour nor molecular mass defines the category."],["C18-O04.1","Which chain correctly connects a chemical product to a practical need?",["Ammonia → nitrogen fertiliser → crop nutrition","Soda-lime glass → soap → washing","Cement → fermentation → ethanol","Glycerol → clinker → construction"],0,"Ammonia supplies nitrogen for products such as urea. Crops need nitrogen for proteins. Glass and cement belong to different production chains."],["C18-O05.1","Which process still qualifies as biotechnology when no intact cells are present?",["Cracking hydrocarbons over zeolite","Hydrogenating oil over nickel","Using isolated lactase to hydrolyse lactose in milk","Distilling liquid air"],2,"An enzyme of biological origin can perform the conversion without living cells. The other processes use physical separation or inorganic catalysts."],["C18-O05.2","In yeast fermentation, what is the theoretical mass of ethanol from 180 g glucose? Use molar masses glucose 180 and ethanol 46 in g/mol.",["46 g","92 g","88 g","180 g"],1,"C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. One mole of glucose produces two moles of ethanol, 92 g. The other 88 g is carbon dioxide."]]}]){
   const lesson=expandedCourses[block.subject].find(x=>x.topic===block.topic);
   for(const [skill,q,o,a,e] of block.add)lesson.questions.push({batch:9,skill,q,o,a,e});
 }
}

{
 const parts=[
 ['Synonyms','Test the replacement in the whole sentence','A light bag weighs little. A light meal is small and easy to digest. A light punishment is mild. Underline the noun before replacing the adjective. Keep the original grammatical role, then test whether the writer’s attitude changes. A child described as curious is interested in learning. Calling the child nosy adds disapproval.'],
 ['Antonyms','Reverse one idea at a time','The opposite of a deep pool is a shallow pool. The opposite of a deep voice is a high voice. Find the scale selected by the noun and move to the other end. A different word on the same scale may simply be less intense. A warm reception is friendly, so a hostile reception reverses the attitude more directly than a quiet one.']
 ];
 for(const [prefix,h,text] of parts)expandedCourses.English.find(x=>x.topic===prefix).body.push([h,text]);
 for(const block of [{"subject":"English","topic":"Synonyms","add":[["E02-O02.1","The panel reserved its decision until Friday. Which word best replaces “reserved” here?",["booked","postponed","protected","limited"],1,"Until Friday places the decision later in time. One can book a seat, but here the panel has deferred its ruling."],["E02-O02.1","The court found the witness’s account credible. Which word is closest to “credible”?",["believable","imaginative","detailed","popular"],0,"A credible account gives grounds for belief. A detailed story could still be false."],["E02-O02.1","The report was qualified by a warning about missing data. Which meaning of “qualified” fits?",["certified","praised","made less absolute","proved false"],2,"The warning restricts the strength of the conclusion. It does not establish that the report is false or that its author earned a qualification."]]},{"subject":"English","topic":"Antonyms","add":[["E02-O02.2","A mild penalty was imposed for the first offence. Which adjective most directly reverses “mild”?",["minor","delayed","severe","unusual"],2,"Penalty selects the severity scale. Severe is at the opposite end. An unusual penalty could still be mild."],["E02-O02.2","The committee accepted the claim provisionally. Which expression gives the opposite of “provisionally”?",["for now","permanently","after a delay","with caution"],1,"Provisional acceptance leaves the decision open to review. Acceptance permanently makes the decision final. A delay changes timing alone."],["E02-O02.2","The audience was indifferent to the appeal. Which expression most clearly reverses “indifferent”?",["deeply interested","openly silent","poorly informed","politely seated"],0,"Indifference is a lack of concern. Strong interest reverses it. A silent person may still care deeply."]]},{"subject":"Mathematics","topic":"Binary operations","add":[["M09-O01.2","On the even integers, which rule always produces an even integer?",["(a + b)/2","a + b + 1","ab − 2","a/2 + b"],2,"Write a = 2m, b = 2n. Then ab − 2 = 2(2mn − 1). The pair (2, 4) gives odd results for the other three rules."],["M09-O01.4","Let a ★ b = 2a + b on integers. For (a, b, c) = (1, 2, 3), which pair gives (a ★ b) ★ c and a ★ (b ★ c), in that order?",["11 and 9","9 and 11","11 and 11","9 and 9"],0,"The left grouping gives 4 ★ 3 = 11. The right grouping gives 1 ★ 7 = 9. A single failure disproves associativity."],["M09-O01.5","On integers define b ★ c = b + c + 1. For which fixed a does a(b ★ c) = (ab) ★ (ac) hold for every b and c?",["0","1","−1","Every integer"],1,"The two sides are ab + ac + a and ab + ac + 1. After cancellation, a must equal 1. Multiplication therefore fails to distribute over this rule in general."],["M09-O02.1","For a ★ b = a − b on integers, which claim about 0 is correct?",["It is a two-sided identity","It is a left identity only","It is neither a left nor a right identity","It is a right identity only"],3,"Every integer satisfies a ★ 0 = a, but 0 ★ a = −a. For example 0 ★ 2 = −2. An identity must work on both sides."],["M09-O02.2","Under ordinary multiplication on the integers, which element has an inverse in the same set?",["0","2","−1","−3"],2,"The target is the multiplicative identity 1. Since (−1)(−1) = 1, the inverse lies in the integers. The reciprocals of 2 and −3 are fractions, and zero has no reciprocal."]]},{"subject":"Mathematics","topic":"Matrices and determinants","add":[["M10-O01.2","A has rows (2, −1) and (0, 3). B has rows (1, 4) and (2, −1). Find the entry in row 1, column 2 of 2A − B.",["−6","2","−5","−2"],0,"Use the entry in the same position of each matrix. Compute 2(−1) − 4 = −6. Multiplying a row by a column would answer a different question."],["M10-O01.3","A shop sells three items at ₦20, ₦30 and ₦50. Two orders have quantities (2, 1, 3) and (1, 4, 0). Which column gives their costs in naira?",["(6, 5)ᵀ","(220, 140)ᵀ","(140, 220)ᵀ","(100, 100)ᵀ"],1,"Form a 2 × 3 matrix of quantities and multiply by the 3 × 1 price column. The row totals are 40 + 30 + 150 = 220 and 20 + 120 = 140."],["M10-O01.4","If AX = B and A is invertible, which expression always gives X?",["BA⁻¹","AB","A⁻¹B","B − A"],2,"Multiply both sides on the left by A⁻¹. The product A⁻¹A is I, giving IX = A⁻¹B. Reversing the factors changes the order and may even be undefined."],["M10-O03.1","A has rows (2, 1) and (0, 3). Which expression equals its inverse?",["[[3,−1],[0,2]]","(1/6)[[2,−1],[0,3]]","(1/6)[[3,1],[0,2]]","(1/6)[[3,−1],[0,2]]"],3,"The determinant is 6. Exchange 2 and 3, negate the off-diagonal entries and divide all four entries by 6. Without the factor 1/6 the product would be 6I."]]},{"subject":"Physics","topic":"Friction","add":[["P09-O01.1","A stationary crate has limiting friction 30 N. A horizontal pull rises from 12 N to 20 N without sliding. What happens to the friction?",["It remains 30 N","It increases from 12 N to 20 N","It decreases from 18 N to 10 N","It remains zero"],1,"While the crate stays at rest the horizontal forces balance. Static friction adjusts to the applied pull. The 30 N value is its upper bound."],["P09-O02.2","A board is slowly tilted until a block just slips. At this angle sin θ = 0.6 and cos θ = 0.8. What is the coefficient of limiting friction?",["0.60","0.80","0.75","1.33"],2,"Divide the downslope weight component by the normal reaction. The mass cancels and μ = tan θ = 0.6/0.8 = 0.75."],["P09-O03.1","Why should a cyclist lubricate the chain but keep oil off the braking surfaces?",["Oil increases grip everywhere","Chain friction drives the brakes","Heat is useful only at the chain","Oil reduces chain wear but can weaken braking"],3,"Lubrication reduces rubbing at chain joints. Braking requires friction between pads and a moving surface to dissipate kinetic energy."],["P09-O05.1","The same small steel sphere falls at terminal speed through cool and warm samples of an oil. Density changes are negligible. Why is it usually faster in warm oil?",["Lower viscosity reduces drag at a given speed","Gravity increases","The sphere loses its upthrust entirely","Warm oil always has higher viscosity"],0,"Most liquids become less viscous when heated. A higher speed is needed for the drag to balance the same effective weight."],["P09-O05.2","A sphere descending through a liquid weighs 0.80 N and experiences upthrust of 0.25 N. At terminal speed what drag acts?",["0.80 N upwards","0.55 N downwards","0.55 N upwards","1.05 N upwards"],2,"At constant velocity the net force is zero. Upward drag plus upthrust must equal weight, so drag = 0.80 − 0.25 = 0.55 N."],["P09-O06.1","In creeping flow two solid spheres of the same material settle in the same liquid. The second radius is twice the first. What is the terminal speed ratio, larger to smaller?",["2:1","4:1","8:1","1:2"],1,"Effective weight scales as r³ while Stokes drag scales as rv. Equating them gives terminal speed proportional to r², so doubling radius quadruples terminal speed."]]},{"subject":"Physics","topic":"Elasticity","add":[["P11-O01.1","A load–extension curve bends away from its initial straight line, but unloading restores the original length. Which conclusion follows?",["The sample has broken","The proportional limit has been passed but the elastic limit has not","The spring constant has stayed fixed","The deformation is permanent"],1,"A curved loading graph means force is no longer proportional to extension. Full recovery shows that the deformation is still elastic."],["P11-O01.2","On a ductile wire test a large permanent extension develops for almost no increase in load. What is this stage called?",["Yielding","Linear elasticity","Zero error","Fracture"],0,"A yield region allows substantial plastic strain at nearly constant load. Fracture occurs when the wire separates."],["P11-O03.1","A spring balance indicates 0.4 N when empty and 3.4 N with a known 3 N load. What force corresponds to a reading of 5.2 N on this linear scale?",["5.6 N","5.2 N","4.8 N","3.0 N"],2,"The scale response is correct since adding 3 N raises the indication by 3 N. Subtract the positive zero error of 0.4 N from 5.2 N."],["P11-O04.1","An elastic string has natural length 0.40 m. Its tension rises linearly from zero to 12 N as the length increases to 0.50 m. Find the ideal work done.",["3.0 J","1.2 J","6.0 J","0.60 J"],3,"The extension is 0.10 m and the average tension is 6 N. Work is the triangular area, 6 × 0.10 = 0.60 J. Using the full length gives an incorrect result."],["P11-O04.2","A wire is stretched from zero stress within its linear range to 80 MPa at strain 0.002. Find the energy stored per original volume.",["160000 J/m³","80000 J/m³","40000 J/m³","0.08 J/m³"],1,"Energy density is the area under the stress–strain graph. Half of 80 × 10⁶ × 0.002 gives 80000 J/m³. The factor of half accounts for increasing stress."]]},{"subject":"Chemistry","topic":"Atomic structure and isotopes","add":[["C04-O01.1","Which list gives a neutral atom, a molecule and a polyatomic ion in that order?",["He, O₂, NH₄⁺","He, Na⁺, O₂","Cl⁻, O₂, He","O₂, He, NH₃"],0,"He is a single neutral atom. O₂ contains two bonded atoms. NH₄⁺ is a bonded group with net positive charge."],["C04-O03.2","Which numbers of protons, neutrons and electrons respectively describe ³⁷Cl⁻ when Z = 17?",["17, 20, 16","17, 20, 18","18, 19, 17","20, 17, 18"],1,"Z gives 17 protons. The difference 37 − 17 gives 20 neutrons. The negative charge represents one extra electron, giving 18."],["C04-O05.1","Which pair illustrates naturally occurring isotopes of the same element?",["¹⁴C and ¹⁴N","³⁵Cl and ³⁷Cl","²³Na and ²⁴Mg","¹⁶O and ¹⁶O²⁻"],1,"Both chlorine nuclei contain 17 protons but differ by two neutrons. The last pair differs only in electron count."],["C04-O07.2","A sample contains only ¹⁰B and ¹¹B. Taking isotope masses as their mass numbers, the mean is 10.8. What percentage is ¹⁰B?",["80%","50%","20%","8%"],2,"Replacing ¹¹B by ¹⁰B lowers the mean by one unit per unit fraction replaced. The drop is 11 − 10.8 = 0.2, giving 20%."],["C04-O04.1","How many unpaired electrons does a ground-state nitrogen atom with Z = 7 have?",["Three","One","Two","Zero"],0,"The configuration is 1s² 2s² 2p³. The three equal-energy p orbitals each receive one electron before pairing, giving three unpaired electrons."],["C04-O09.1","One complete s subshell and one complete p subshell contain how many orbitals and electrons respectively?",["2 and 4","4 and 4","8 and 16","4 and 8"],3,"One s orbital and three p orbitals give four orbitals in total. Each holds a maximum of two electrons with opposite spins."]]},{"subject":"Chemistry","topic":"Periodic table and periodicity","add":[["C04-O10.1","A neutral atom with Z = 16 is in which modern group and period?",["Group 6, period 3","Group 16, period 3","Group 3, period 16","Group 16, period 2"],1,"The shell arrangement 2,8,6 has three occupied shells. Six valence electrons put this p-block element in modern Group 16, traditionally Group VI."],["C04-O12.1","Which is the smallest ion in the isoelectronic series O²⁻, F⁻, Na⁺ and Mg²⁺?",["O²⁻","F⁻","Mg²⁺","Na⁺"],2,"All have ten electrons. Magnesium has the highest proton number, 12, so its nucleus attracts that electron cloud most strongly."],["C04-O12.2","Why is the first ionisation energy of aluminium lower than that of magnesium?",["Al has fewer protons","Al loses a higher energy 3p electron","Mg loses a 2p electron","Al has fewer occupied shells"],1,"Mg ends in 3s² while Al ends in 3s² 3p¹. The 3p electron is less penetrating and easier to remove despite the increased nuclear charge."],["C04-O12.3","Which statement correctly distinguishes electron affinity from electronegativity?",["Both measure atomic radius","Both refer to the removal of an electron","Electron affinity describes a bonded atom only","Electron affinity concerns adding an electron to an isolated gaseous atom, while electronegativity concerns shared electrons"],3,"For first electron affinity consider X(g) + e⁻ → X⁻(g). Electronegativity describes attraction for shared electrons in a bond. Electron removal is ionisation."]]}]){
   const lesson=expandedCourses[block.subject].find(x=>x.topic===block.topic);
   for(const [skill,q,o,a,e] of block.add)lesson.questions.push({batch:10,skill,q,o,a,e});
 }
}

{
 const sets=expandedCourses.Mathematics.find(x=>x.topic==='Sets and Venn diagrams');
 sets.body[0][1]=sets.body[0][1].replace('A ⊂ B means A is a subset of B.', 'A ⊆ B allows equality. Write A ⊊ B for a proper subset.');
 sets.body.push(['Membership and inclusion','For S = {1, 3}, write 1 ∈ S but {1} ⊆ S. The empty set is a subset of every set. Positive multiples of 3 continue without end, whereas the positive factors of 3 form the finite set {1, 3}. A complement depends on the stated universe.'],
 ['Work from the centre outwards','Of 40 students, 18 play chess, 15 play tennis and 12 play hockey. The pair totals in order CT, CH and TH are 7, 5 and 4, including 2 in all three. Place 2 in the centre. The three lenses outside the centre hold 5, 3 and 2. Chess alone has 18 − 5 − 3 − 2 = 8. Tennis alone has 6 and hockey alone has 5. Add the seven regions to get 31 inside, leaving 9 outside. Check that every region is non-negative.']);
 expandedCourses.English.find(x=>x.topic==='Concord (agreement)').body.push(
 ['Find the controller of each verb','In “One of the boys who were late was punished”, who describes the boys. Use were for them, then was for one. In “The only one who was late apologised”, the relative clause describes one person.'],
 ['Count the intended units','A number of files are missing means several files. The number of files is rising describes one total. Two thirds of the water is gone, but two thirds of the bottles are empty. A pair of scissors is one tool. The scissors are sharp.'],
 ['Read the context before choosing','The team is travelling as one unit. In British English the team are changing into their individual kits is also possible. With mixed alternatives use proximity agreement in these exercises. Recast awkward combinations in your own writing.'],
 ['Check for extra phrases and inversion','The coach, together with the players, is here. Remove the parenthesis to reveal coach. In “There are two problems”, look beyond there to the plural subject. News and measles are singular in meaning when each word is used alone.']);

 for(const block of [{"subject":"Mathematics","topic":"Sets and Venn diagrams","add":[["M04-O01.1","Which set is infinite?",["Positive factors of 24","Positive multiples of 24","Integers between −24 and 24","Prime numbers below 24"],1,"For any positive multiple, adding 24 gives a larger one. Each other list is bounded and contains only integers."],["M04-O01.2","For S = {2, 4}, which statement is true?",["{2} ∈ S","2 ⊆ S","{2} ⊆ S","∅ ∈ S"],2,"The elements are numbers. The singleton containing 2 is a subset because its only member belongs to S. The empty set is also a subset, but is not listed as a member."],["M04-O03.3","Within a fixed universe, which region represents people who swim (S) but do not run (R)?",["S ∪ R′","S′ ∩ R","S ∩ R","S ∩ R′"],3,"Require both conditions. Inside S and outside R means intersect S with the complement of R. A union would include non-swimmers who do not run."],["M04-O04.3","Three clubs have 20, 18 and 16 members. Each pair shares 6 members, including 2 in all three. How many belong to exactly one club?",["24","30","36","38"],0,"Each pair-only region contains 6 − 2 = 4. Remove two such regions and the centre from each club. The single regions contain 10, 8 and 6 members, totalling 24."]]},{"subject":"English","topic":"Concord (agreement)","add":[["E02-O04.8","The only one of the candidates who ___ qualified for both finals is Efe.",["have","has","are","were"],1,"The only one singles out Efe as the sole person meeting the condition. The relative clause takes singular has. Compare one of the candidates who have qualified."],["E02-O04.8","More than one applicant ___ requested a review of the scores.",["have","are","has","were"],2,"More than one plus a singular noun conventionally takes a singular verb even though several people are involved. Use has requested."],["E02-O04.8","The results of the survey, together with the signed report, ___ now available.",["is","was","has been","are"],3,"Remove the parenthetical phrase and the of phrase. Results is the plural head, so use are."],["E02-O04.8","Which revision keeps both people as equal grammatical subjects?",["Ada and Tunde are ready.","Ada with Tunde is ready.","Ada as well as Tunde is ready.","Ada and Tunde is ready."],0,"And joins two separate subjects and requires are. With and as well as make Tunde supplementary. The final sentence wrongly uses singular agreement."]]}]){
   const lesson=expandedCourses[block.subject].find(x=>x.topic===block.topic);
   for(const [skill,q,o,a,e] of block.add)lesson.questions.push({batch:11,skill,q,o,a,e});
 }
}

{
 const physics=expandedCourses.Physics.find(l=>l.topic==='Scalars and vectors');
 physics.body.push(
 ['Draw to scale','Use 1 cm for 2 N. Draw 4 cm east, then 3 cm north from the arrowhead. Join the first tail to the final tip. Measure 5 cm at about 37° north of east with ruler and protractor. The resultant is 10 N. Drop perpendiculars from the tip to read the two projections. <svg width="100%" viewBox="0 0 310 162" role="img" aria-label="8 N east then 6 N north, resultant 10 N diagonally upwards"><path d="M46 140H206V20" stroke="currentColor" fill="none" stroke-width="2"/><path d="M196 134L206 140 196 146M200 30L206 20 212 30" stroke="currentColor" fill="none"/><path d="M46 140V20H206" fill="none" stroke="currentColor" stroke-dasharray="5 4"/><path d="M46 140L206 20L191 23M206 20L200 34" fill="none" stroke="#159987" stroke-width="3"/><g fill="currentColor" font-size="13"><text x="89" y="157">8 N east</text><text x="213" y="84">6 N north</text><text x="78" y="63">10 N</text><text x="94" y="133">37°</text></g></svg>'],
 ['Resolve before adding','For 12 N east, 5 N north and 4 N west, total each axis separately. The net components are 8 N east and 5 N north. Magnitude √89 ≈ 9.43 N. Direction tan⁻¹(5/8) ≈ 32° north of east. Always check the quadrant. A zero resultant has no direction.'],
 ['Choose a reference frame','Velocity of A seen from B equals vA − vB. Take east positive. If A moves east at 8 m/s and B west at 3 m/s, A moves at 8 − (−3) = 11 m/s east relative to B. For a river crossing, add boat relative to water and water relative to bank. An upstream component can cancel drift.']);
 expandedCourses.Chemistry.find(l=>l.topic?.startsWith('Chemical bonding and shapes')).body.push(
 ['Predict from outer electrons','Na (2,8,1) and O (2,6) can attain filled shells when two Na atoms each transfer an electron to one O. Na₂O contains two Na⁺ per O²⁻. In Cl₂ each Cl (2,8,7) contributes one electron to a shared pair. A filled shell is a useful pattern, not a universal law.'],
 ['Follow the donor pair','NH₃ donates a lone pair to H⁺. Once NH₄⁺ forms, the four N–H bonds are equivalent. In [Ag(NH₃)₂]⁺ and [Cu(NH₃)₄]²⁺ the neutral ammonia ligands each donate one pair. For [Fe(CN)₆]³⁻ and [Fe(CN)₆]⁴⁻, six CN⁻ ligands contribute −6 in all. Iron must be +3 and +2 respectively.'],
 ['Compare attractions','A metal conducts through mobile electrons. Molten salts conduct through mobile ions. Between water molecules, H bonded to O is attracted to a lone pair on another O. Hydrogen bonding raises the boiling point. London dispersion forces arise from fluctuating dipoles and act even between nonpolar molecules.'],
 ['Sketch the nuclei','H₂, O₂, Cl₂ and HCl have just two nuclei and are linear. O=C=O has two electron regions around C, giving 180°. Four regions around a central atom give tetrahedral electron geometry. CH₄ has four bonds (109.5°), NH₃ three bonds and one lone pair (pyramidal, about 107°), H₂O two bonds and two lone pairs (bent, about 104.5°).']);
 expandedCourses.Chemistry.find(l=>l.topic==='Nuclear chemistry').body.push(
 ['What changes?','Burning carbon rearranges electrons while carbon nuclei retain six protons. In β⁻ decay of carbon-14 a neutron becomes a proton, releasing an electron and an antineutrino. Nitrogen-14 forms. Naturally occurring carbon-14 decays spontaneously. Artificial production can also yield unstable nuclei. In ⁵⁹₂₇Co + ¹₀n → ⁶⁰₂₇Co + γ both totals balance. The cobalt-60 subsequently decays spontaneously.'],
 ['Interpret shielding data','Alpha particles carry +2e, ionise strongly and stop in paper. Beta-minus electrons carry −e, bend oppositely and typically penetrate paper but stop in aluminium. Beta-plus particles are positrons. Gamma photons are neutral and undeflected. Thick lead attenuates them. Penetration depends on energy. Gamma radiation can sterilise sealed equipment, while a suitably penetrating beta beam monitors thin sheets.'],
 ['Read the decay curve','For counts per minute of 170, 90 and 50 at 0, 4 and 8 h with background 10, subtract 10 first. Plot 160, 80, 40 against time. The corrected count halves every 4 h. The same fraction applies to undecayed parent nuclei, not to the mass of all products in a sealed vessel. In radiocarbon dating compare remaining carbon-14 with a suitable initial reference after exchange stops.']);
 for(const block of [{"subject":"Physics","topic":"Scalars and vectors","add":[["P03-O01.1","A cyclist turns a corner at constant speed. Why does the velocity change?",["Time stops","The direction changes","Distance becomes negative","The mass changes"],1,"Speed gives the magnitude only. The velocity arrow turns even when its length remains fixed, so the velocity changes."],["P03-O03.4","A hiker walks 11 km east, 6 km north and 3 km west. Find the final displacement.",["20 km east","14 km north","10 km at 36.9° north of east","10 km at 53.1° north of east"],2,"Net eastward travel is 8 km. Combine with 6 km north to get √(64 + 36) = 10 km. Measure from east, so tan θ = 6/8. The 20 km is distance walked."],["P03-O06.1","A scale diagram uses 1 cm for 4 N. Two arrows drawn head to tail give a line of 5.5 cm from start to finish. What is the resultant magnitude?",["1.375 N","9.5 N","22 N","44 N"],2,"Multiply the measured resultant length by the scale, giving 5.5 × 4 = 22 N. Adding the separate arrow lengths would ignore the angle."],["P03-O06.2","On a scale drawing, the tip is 3 squares west and 4 squares north of the tail. Each square represents 2 m. What are the signed components (east, north)?",["(−6, 8) m","(6, 8) m","(−3, 4) m","(8, −6) m"],0,"Project onto each axis and multiply by 2 m per square. West is negative on the east axis and north is positive."],["P03-O04.2","A boat moves at 5 m/s relative to water flowing east at 3 m/s. To arrive due north of the start, what northward speed can it achieve?",["8 m/s","2 m/s","5 m/s","4 m/s"],3,"Cancel drift with a 3 m/s westward component. The water-relative speed is the hypotenuse, giving √(25 − 9) = 4 m/s north. Adding the current leaves this component unchanged."]]},{"subject":"Chemistry","topic":"Chemical bonding and shapes of molecules","add":[["C04-O14.1","X and Y have electron arrangements 2,8,2 and 2,7. Predict the simplest formula and bonding.",["XY covalent","XY₂ ionic","X₂Y ionic","XY₂ metallic"],1,"X loses two electrons to form X²⁺. Each Y gains one to form Y⁻. Two Y⁻ ions balance one X²⁺. The attraction is ionic."],["C04-O14.2","Two identical atoms each have electron arrangement 2,6. How many pairs must they share with each other to complete both octets?",["One","Three","Two","Four"],2,"Each atom needs two more electrons. Sharing two pairs gives each access to eight outer electrons. This is a double bond."],["C04-O13.2","In [Fe(CN)₆]⁴⁻, each cyanide ion has charge −1. Which description is correct?",["Fe(II) accepts six donor pairs","Fe(III) accepts six donor pairs","Fe(II) donates six pairs","Fe(IV) accepts four pairs"],0,"Let the iron charge be x. Then x − 6 = −4 gives +2. Each cyanide ligand supplies one lone pair to the metal centre."],["C04-O15.1","A solid is a poor conductor. It melts at high temperature and the melt conducts. Which observation best explains this change for an ionic solid?",["Electrons are created","Ions lose all charge","Atoms split into nuclei","Ions become mobile"],3,"The lattice holds charged particles in fixed positions. Melting allows ions to move in opposite directions under an electric field. The ions already existed in the solid."],["C04-O16.2","Why is H₂O bent while CO₂ is linear?",["Oxygen in water has two lone pairs and two bonding regions","Carbon in CO₂ has two lone pairs","Water has two double bonds","Every triatomic molecule is bent"],0,"Two lone pairs on the central oxygen occupy regions of space. The two O–H bonds form an angle. Carbon has two bonding directions and no lone pairs in CO₂."]]},{"subject":"Chemistry","topic":"Nuclear chemistry","add":[["C04-O18.1","A stable target becomes radioactive after neutron capture. Its activity persists after the beam is switched off. What has happened?",["Ordinary oxidation","Induced radioactivity","Reflection of neutrons","Natural decay of the original stable target"],1,"Neutron capture changed nuclei in the target. The unstable product decays spontaneously even after irradiation ends. Reflection would stop with the beam."],["C04-O21.2","In ²⁷₁₃Al + ⁴₂He → ³⁰₁₅P + X, identify X.",["Proton","Alpha particle","Neutron","Gamma photon"],2,"The missing mass number is 27 + 4 − 30 = 1. The missing charge number is 13 + 2 − 15 = 0. A neutron has these numbers."],["C04-O19.1","A source gives three beams. Paper stops X, a few millimetres of aluminium stop Y, and thick lead attenuates Z. Which is the typical order X, Y, Z?",["α, β, γ","γ, β, α","β, γ, α","α, γ, β"],0,"Alpha particles ionise densely and travel only a short distance. Beta particles penetrate paper. Gamma photons are more penetrating and are progressively attenuated by dense shielding."],["C04-O22.1","A factory monitors paper thickness with a source and detector on opposite sides. The corrected count falls as paper gets thicker. Why choose a suitable beta source?",["Paper stops every beta particle","The paper emits beta particles","Beta rays never penetrate paper","Paper absorbs a measurable fraction of the beam"],3,"Partial transmission makes thickness changes detectable. Alpha would be stopped too readily and very penetrating gamma rays would change little in thin paper."],["C04-O20.2","A detector reads 260 counts/min initially and 50 counts/min after 9 hours. Background is 20 counts/min. Find the half-life.",["1 hour","3 hours","4.5 hours","9 hours"],1,"Subtract background from both readings to obtain 240 and 30. The sequence 240 → 120 → 60 → 30 takes three half-lives. Divide 9 hours by 3."]]}]){
   const lesson=expandedCourses[block.subject].find(x=>x.topic===block.topic);
   for(const [skill,q,o,a,e] of block.add)lesson.questions.push({batch:12,skill,q,o,a,e});
 }
}

{
 expandedCourses.English.find(l=>l.topic==='Sentence interpretation').body.push(
 ['Test a proposed paraphrase','Unless you register, you cannot vote means that registration is necessary. It does not promise that every registered person will vote. Try a registered person who stays at home. That possibility rules out the stronger paraphrase.'],
 ['Separate a hint from a fact','At the end of a long meeting someone says “It is getting late.” The literal claim concerns time. The speaker may be suggesting that the meeting should end. Without more context, do not infer anger or a specific deadline.'],
 ['Watch scope and sequence','Not every answer was correct allows one or many mistakes. It does not require every answer to be wrong. In “Hardly had the bus stopped when the passengers stood”, the stop comes first, then the passengers stand almost immediately.']);
  for(const block of [{"subject":"English","topic":"Sentence interpretation","add":[["E02-O05.1","“Not all the witnesses agreed” is closest in meaning to which statement?",["No witness agreed.","Exactly one witness disagreed.","At least one witness did not agree.","Most witnesses disagreed."],2,"Denying universal agreement requires at least one exception. The statement gives no exact count and does not say that everyone disagreed."],["E02-O05.1","“The editor approved the report only after the figures were checked.” Which statement preserves the timing?",["The check came before approval.","Approval came before the check.","The editor refused approval.","The two events were simultaneous."],0,"Only after sets a lower time boundary for approval. Checking came first. The sentence does not specify who checked the figures."],["E02-O05.2","“If only I had kept the receipt!” What does the speaker convey?",["A command to keep receipts","Regret about failing to keep it","A plan to issue a receipt","Satisfaction with a purchase"],1,"If only followed by the past perfect expresses a wish for a different past. The regret concerns keeping the receipt. No reason for wanting it is supplied."],["E02-O05.2","A manager says, “I would not rule out a second interview.” What is the safest interpretation?",["A second interview is compulsory.","The first interview was cancelled.","The applicant has been hired.","Another interview remains possible."],3,"To rule out is to exclude. Negating that expression leaves the possibility open without promising a second interview or a job."]]}]){
   const lesson=expandedCourses[block.subject].find(x=>x.topic===block.topic);
   for(const [skill,q,o,a,e] of block.add)lesson.questions.push({batch:13,skill,q,o,a,e});
 }
}
{
 const teach=(prefix,...sections)=>expandedCourses.English.find(x=>x.topic?.startsWith(prefix)).body.push(...sections);
 teach('Mood, tense',
 ['Separate the time from the viewpoint','At noon she wrote a letter presents a past event as a whole. At noon she was writing puts us inside the activity. By noon she had written it looks back on a completed result. At noon she had been writing for an hour emphasises duration up to noon. To choose a form, locate the reference time before looking at the options.'],
 ['What is the speaker doing?','The door is shut reports a state (indicative). Shut the door gives an instruction (imperative). They insist that he shut the door uses the base form in a mandative subjunctive. If I were you imagines a situation contrary to fact. British English also permits should in many recommendations.'],
 ['Count the noun before choosing a verb','One criterion becomes two criteria. One analysis becomes two analyses. Information, furniture and advice normally take no plural ending. Say three items of information. In two pieces of advice were helpful, pieces carries the plural marking and controls were.']);
 teach('Degree and question',
 ['Build the tag in three steps','Find the main finite auxiliary, reverse the polarity for a neutral check and replace the subject with a pronoun. The girl who won was smiling, wasn’t she? Won belongs to the relative clause. Without an auxiliary use do, does or did. Few came, did they? A few came, didn’t they? The article changes the polarity.'],
 ['Compare equivalent things','The population of Kano is larger than that of the village compares populations. Comparing a population directly with a village changes the category. Use as tall as for equality, taller than for a contrast and tallest in the group for the highest degree. Narrower and more narrow both occur. Follow the requested form.']);
 teach('Word classes',
 ['Test the job in context','A fast train has an adjective describing a noun. The train travels fast has an adverb modifying travels. In the train has arrived, has is an auxiliary. In the train has eight coaches, has expresses possession. Try replacing the whole phrase before deciding from a word ending.'],
 ['A change after the same word','After lunch introduces a noun phrase. After we ate introduces a finite clause. In traditional school grammar the first after is a preposition and the second is a subordinating conjunction.']);
 teach('Clause and sentence',
 ['Map the slots','S = subject, V = verb, O = object, C = complement, A = adverbial. Birds fly (SV). Ada seems tired (SVC). Ada reads novels (SVO). They gave Ada a prize (SVOO). They made Ada captain (SVOC). She put it here (SVOA). Captain renames Ada, while a prize names a second thing.'],
 ['Count independent clauses','The rain stopped and the children cheered because play could resume. Underline the two complete statements joined by and. Because introduces a reason that depends on the second. Two main clauses plus one subordinate clause give a compound-complex sentence.']);
 teach('Ordinary, figurative',
 ['Read for meaning and register','The bridge spans the river uses bridge literally. Talks built a bridge between the parties uses a physical link as a metaphor for cooperation. In a formal report, in the light of the evidence means after considering the evidence. Use the whole context to test the substitution.'],
 ['Formal British usage','In the event of delay means if there is a delay. Without prejudice to existing rights means leaving those rights unaffected. At the discretion of the board leaves the choice to the board. Conversational expressions such as kick the bucket are useful for recognition but inappropriate in formal condolences. The CBT selection excludes the conversational idiom drills.']);
  for(const block of [{"subject":"English","topic":"Mood, tense, aspect and number","add":[["E02-O04.7","Which plural completes “Three independent ___ confirmed the result”?",["analysis","analysises","analyses","analysis’s"],2,"Analysis changes its ending from -is to -es in the plural. The apostrophe would mark possession."],["E02-O04.7","Choose the standard British English expression for two separate suggestions.",["two advices","two pieces of advice","a pair of advices","two advice"],1,"Advice is a mass noun in this sense. Count the pieces and leave advice unchanged."],["E02-O04.4","Which sentence gives an instruction rather than reporting an event?",["You closed the gate.","The gate closes.","She wished it were closed.","Close the gate."],3,"The base verb close has an understood subject you. This imperative directs the listener to act."],["E02-O04.6","At six yesterday the cooks were preparing dinner. What is established?",["Preparation was in progress at six.","They started at six.","Dinner was ready before six.","They never finished."],0,"Past progressive places the viewpoint inside the activity. It leaves both the starting time and the eventual outcome open."]]},{"subject":"English","topic":"Degree and question tags","add":[["E02-O04.10","Complete the usual confirmation tag. Few of the files were missing, ___?",["were they","did they","weren’t they","was it"],0,"Few has negative force, so the tag is affirmative. Repeat were and use they for files. A few would have positive force."],["E02-O04.9","Which comparison is logically parallel?",["Our rent is lower than our neighbours.","Our rent is lower than that of our neighbours.","Our rent is more lower than theirs.","Our rent is lowest than theirs."],1,"That replaces rent, so two amounts are compared. The first option compares an amount with people."]]},{"subject":"English","topic":"Word classes and their functions","add":[["E02-O04.3","In “We arrived before the gates opened”, how does before function in traditional grammar?",["Adverb of manner","Preposition introducing a noun phrase","Subordinating conjunction","Possessive determiner"],2,"The gates opened has its own subject and finite verb. Before introduces this time clause. Compare before dawn, where it introduces a noun."]]},{"subject":"English","topic":"Clause and sentence patterns","add":[["E02-O04.2","In “The committee elected Kemi chair”, what is the function of chair?",["Indirect object","Subject complement","Adverbial","Object complement"],3,"Chair describes the role assigned to the direct object Kemi. Compare gave Kemi a book, where the book is a separate thing."],["E02-O04.1","Which sentence contains a non-finite clause of purpose?",["She returned to collect her card.","She returned when it was dark.","She returned and waited.","She returned to the office."],0,"To collect her card explains why she returned. Collect has no tense marking. To the office contains a preposition and noun phrase instead."]]},{"subject":"English","topic":"Ordinary, figurative and idiomatic usage","add":[["E02-O01.1","In which sentence is branch used literally of a tree?",["She joined the local branch.","A branch snapped in the wind.","The new branch opened today.","It is a branch of physics."],1,"Snapping in the wind describes part of a tree. The other uses extend the idea to a division of an organisation or field."],["E02-O01.3","The appeal was dismissed “on the grounds that” the deadline had passed. Which wording preserves the reason?",["although","until","because","in case"],2,"On the grounds that introduces the basis for a decision. Because retains that causal relation."],["E02-O01.3","The grant is available “subject to” approval. What does this mean?",["Approval is unnecessary.","Approval has already been given.","Payment precedes the decision.","Availability depends on approval."],3,"Subject to introduces a condition. It does not establish that the condition has already been satisfied."],["E02-O01.3","The panel acted “in accordance with” the regulations. This means it acted ___.",["as the regulations required","despite the regulations","before the rules existed","to replace the rules"],0,"In accordance with marks conformity. Despite would instead suggest an obstacle or conflict."]]}]){
   const lesson=expandedCourses[block.subject].find(x=>x.topic===block.topic);
   for(const [skill,q,o,a,e] of block.add)lesson.questions.push({batch:14,skill,q,o,a,e});
 }
}
{
 expandedCourses.Mathematics.find(l=>l.topic==='Application of differentiation').body.push(
 ['Read a turning point','For y = (x − 2)² + 1, y′ = 2x − 4 changes from negative to positive at x = 2. The curve turns upwards. The minimum value is 1 and its coordinates are (2, 1). On 0 ≤ x ≤ 5 the maximum is 10 at x = 5. Compare both endpoints as well as the stationary point. <svg width="100%" viewBox="0 0 320 180" role="img" aria-label="Parabola from zero comma five through minimum two comma one to five comma ten"><g fill="none" stroke="currentColor"><path d="M36 12V150H300"/><path d="M136 137V150M36 137H136" stroke-dasharray="4 4"/></g><path d="M36 85Q161 215 286 20" fill="none" stroke="#159987" stroke-width="3"/><circle cx="136" cy="137" r="4" fill="currentColor"/><g fill="currentColor" font-size="13"><text x="12" y="15">y</text><text x="301" y="155">x</text><text x="42" y="78">(0, 5)</text><text x="114" y="123">(2, 1)</text><text x="229" y="18">(5, 10)</text><text x="132" y="166">2</text></g></svg>'],
 ['Constrain before differentiating','A rectangle of perimeter 24 m has length 12 − x and width x. Its area A = 12x − x² for 0 < x < 12. Setting 12 − 2x = 0 gives x = 6. Since A″ = −2, the area peaks at 36 m². A zero derivative alone is inconclusive, as y = x³ shows at zero.'],
 ['Track the units','If radius grows at 3 cm/s then dA/dt = (dA/dr)(dr/dt) = 2πr × 3. At r = 4 cm the area increases at 24π cm²/s. For displacement, one derivative gives signed velocity, two give acceleration and the magnitude of velocity gives speed.']);
 expandedCourses.Physics.find(l=>l.topic==='Structure of matter and kinetic theory').body.push(
 ['Identify the particle','He is an individual atom. O₂ is a molecule containing two atoms of the same element. CO₂ always has one carbon atom per two oxygen atoms. With relative masses 12 and 16, pure CO₂ contains carbon and oxygen in mass ratio 12:32 = 3:8. This illustrates definite proportions.'],
 ['Observe motion','Focus a microscope on illuminated smoke specks in a closed cell after bulk currents settle. The specks are visible particles, much bigger than the invisible air molecules. Uneven impacts cause irregular motion. Diffusion describes the net spread of many randomly moving particles down a concentration gradient.'],
 ['Test wetting','Dip two clean glass tubes of different radii into water. Compare the rise above the free surface. A smaller radius produces a greater rise because lifting force scales with circumference and weight per unit height with cross-sectional area. Adhesion acts between unlike materials, cohesion within the liquid. Measure the contact angle through the liquid. Water on clean glass forms an acute angle and a concave surface. An obtuse angle gives depression and a convex surface.'],
 ['Explain the gas laws','An ideal gas consists of randomly moving particles of negligible volume with elastic collisions and negligible forces between collisions. At fixed absolute temperature, halving volume doubles number density and impact rate per unit wall area. The mean impulse per collision stays the same, so pressure doubles. At fixed pressure heating increases molecular speeds. A free piston moves out until the lower number density compensates. For a fixed sample V/T is constant in kelvin.'],
 ['Read a heating curve','<svg width="100%" viewBox="0 0 320 146" role="img" aria-label="Temperature rises, levels during melting, rises, levels during boiling, then rises"><path d="M22 10V124H302" stroke="currentColor" fill="none"/><path d="M24 116L63 89H116L162 42H251L284 12" fill="none" stroke="#159987" stroke-width="3"/><g fill="currentColor" font-size="12"><text x="6" y="14">T</text><text x="62" y="80">melting</text><text x="176" y="33">boiling</text><text x="190" y="140">energy supplied</text></g></svg>For a pure substance at constant pressure, sloping sections show warming. On the flat sections energy changes particle arrangement rather than temperature. Boiling forms bubbles throughout the liquid when vapour pressure matches external pressure. Evaporation occurs at the surface even below boiling. Escaping particles tend to have above-average energy, cooling the remainder.']);
 expandedCourses.Chemistry.find(l=>l.topic==='Alkanoates, soaps and amines').body.push(
 ['Follow both halves of the ester','Fruit aromas often contain esters. In CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O, ethanol supplies ethyl and ethanoic acid supplies ethanoate. Warm with an acid catalyst. Palm oil and animal fats contain triesters of glycerol and long-chain acids.'],
 ['Three industrial routes','Soap production cleaves ester links. For three identical residues, C₃H₅(OCO–R)₃ + 3NaOH → C₃H₅(OH)₃ + 3RCOONa. For a synthetic detergent, sulfonate a long-chain alkylbenzene and neutralise the sulfonic acid with NaOH. Traditional oil hardening adds hydrogen across C=C bonds using nickel and heat. This raises melting range without splitting the ester. Margarine is an emulsion and can also use blends or interesterified fats.'],
 ['Compare equal volumes','Compare equal concentrations of soap and detergent in distilled and hard water using identical shaking times. Scum in the soap tube follows 2RCOO⁻ + Ca²⁺ → (RCOO)₂Ca(s). The tails associate with grease, while charged heads face water. Removing soap ions as precipitate reduces cleaning.'],
 ['Count carbon groups attached directly to N','CH₃CH₂CH₂NH₂ is primary, CH₃CH₂NHCH₃ is secondary and (CH₃)₃N is tertiary. All three have three carbon atoms overall. Their nitrogen atoms have one, two and three carbon neighbours respectively. Each can accept a proton by donating the nitrogen lone pair.']);
  for(const block of [{"subject":"Mathematics","topic":"Application of differentiation","add":[["M17-O01.6","The temperature in °C is T = t² − 6t + 14 for 0 ≤ t ≤ 4. What is the maximum temperature on this interval?",["5°C","6°C","14°C","18°C"],2,"T′ = 2t − 6 vanishes at 3, a minimum. Compare T(0) = 14, T(3) = 5 and T(4) = 6. The maximum occurs at the left endpoint."],["M17-O01.4","For y = x³, what happens at x = 0?",["A stationary point without a local extremum","A local minimum","A local maximum","A vertical tangent"],0,"The derivative 3x² is zero at the origin and positive on both sides. The graph keeps rising, so a horizontal tangent alone does not establish a maximum or minimum."],["M17-O01.5","A farmer uses 48 m of fencing on three sides of a rectangular pen against a long wall. Find the greatest area.",["144 m²","192 m²","256 m²","288 m²"],3,"Two equal widths x leave length 48 − 2x. A′ = 48 − 4x, so x = 12 and length = 24. The second derivative is −4 and the area is 288 m². A square would suit a four-sided constraint."],["M17-O01.2","A square plate expands so that each side increases at 0.2 cm/min. At side length 15 cm, how quickly does its area increase?",["3 cm²/min","6 cm²/min","30 cm²/min","45 cm²/min"],1,"A = s² so dA/dt = 2s(ds/dt). Multiply 30 cm by 0.2 cm/min. Stopping at 30 gives the rate per unit length instead of per minute."],["M17-O01.1","A particle has displacement s = t² − 8t metres. At t = 3 s what are its velocity and speed respectively?",["2 and 2 m/s","−2 and −2 m/s","−2 and 2 m/s","−15 and 15 m/s"],2,"Velocity is ds/dt = 2t − 8 = −2 m/s. Speed is its magnitude. The negative sign indicates motion in the negative direction."]]},{"subject":"Physics","topic":"Structure of matter and kinetic theory","add":[["P20-O01.1","Which sample consists of molecules of a single element?",["Helium gas","Oxygen gas, O₂","Water vapour","Solid sodium chloride"],1,"O₂ contains bonded pairs of oxygen atoms. Helium is monatomic. Water contains two elements and solid NaCl consists of an ionic lattice."],["P20-O01.2","In pure water the relative atomic masses are H = 1 and O = 16. What mass of oxygen combines with 3 g of hydrogen in water?",["3 g","12 g","24 g","48 g"],2,"H₂O fixes the hydrogen to oxygen mass ratio at 2:16 or 1:8. Multiply 3 g by 8. The atom ratio 2:1 is not a mass ratio."],["P20-O02.4","A liquid makes a contact angle of 120° measured through the liquid in a narrow clean tube. Predict the level and meniscus.",["Depressed and convex","Raised and convex","Depressed and concave","Raised and concave"],0,"The angle exceeds 90°, so the liquid does not wet the tube well. The vertical surface tension component acts downwards and the centre of the meniscus stands above its edges."],["P20-O04.3","A gas at 27°C occupies 300 cm³ beneath a freely moving piston at constant pressure. What volume is expected at 77°C?",["150 cm³","300 cm³","856 cm³","350 cm³"],3,"Use absolute temperatures 300 K and 350 K. For fixed amount at constant pressure the volume ratio is 350/300. Celsius ratios give a false result."],["P20-O04.5","A pure solid is heated steadily at constant pressure. During melting the temperature is constant. What happens to the energy supplied?",["It increases mean translational kinetic energy.","It increases intermolecular potential energy.","It destroys the atoms.","It reduces the total internal energy."],1,"The energy changes the arrangement of particles against attractions. Average kinetic energy does not rise during the equilibrium plateau. Heating raises temperature again once melting is complete."],["P20-O02.1","In a smoke cell the visible specks move erratically even after air currents settle. Which observation would indicate convection instead?",["Individual sudden turns","Different paths for nearby specks","A sustained common drift across the field","Smaller specks moving more erratically"],2,"Bulk flow carries many particles in a common direction. Brownian motion produces independent irregular deviations from unequal molecular impacts. Both can occur together."],["P20-O03.1","Why does a real gas usually depart more from the ideal model near condensation?",["Its molecules lose all mass.","Its molecules become stationary.","Its temperature is necessarily zero.","Attractive interactions become significant."],3,"At lower thermal energy molecules are less able to escape mutual attraction. Neglecting those interactions then gives a poor description."]]},{"subject":"Chemistry","topic":"Alkanoates, soaps and amines","add":[["C17-O26.1","Which natural material is rich in esters of glycerol and long-chain carboxylic acids?",["Palm oil","Rock salt","Cotton cellulose","Egg albumin"],0,"Palm oil contains triglycerides. Cellulose is a carbohydrate and albumin is protein. Neither consists chiefly of glycerol esters."],["C17-O27.2","An alkylbenzene has been sulfonated. What should be added to form the sodium salt used in a detergent?",["Hydrogen and nickel","Ethanol alone","Sodium hydroxide solution","Dilute hydrochloric acid"],2,"Neutralisation converts R–C₆H₄–SO₃H into R–C₆H₄–SO₃Na and water. The polar sulfonate head remains joined to a nonpolar chain."],["C17-O27.1","Complete hydrolysis of 0.20 mol of a triglyceride requires how much NaOH?",["0.20 mol","0.60 mol","0.40 mol","0.067 mol"],1,"Each triglyceride molecule has three ester links. Each link consumes one hydroxide ion. Multiply 0.20 mol by three."],["C17-O29.1","Which compound is a tertiary amine?",["CH₃CH₂CH₂NH₂","(CH₃)₂NH","CH₃CONH₂","(CH₃)₃N"],3,"Three methyl groups attach directly to nitrogen in trimethylamine. Propylamine has only one group on N. Dimethylamine is secondary and ethanamide has a carbonyl next to nitrogen."],["C17-O29.2","What species forms when methylamine accepts a proton from dilute hydrochloric acid?",["CH₃NH₃⁺","CH₃NH⁻","CH₃OH","CH₃COO⁻"],0,"The lone pair on N forms a bond to H⁺. The methyl group remains intact and the methylammonium ion has charge +1. Chloride is the counter-ion."],["C17-O28.1","Equal volumes of two cleaning solutions lather in distilled water. Only X gives a curdy precipitate on adding calcium chloride. What does this suggest?",["X is a common sulfonate detergent.","X contains no ionic species.","X is a fatty acid soap.","Calcium makes all cleaners insoluble."],2,"Calcium ions precipitate ordinary soap as (RCOO)₂Ca. Testing the same volume with distilled water provides a control. A typical sulfonate detergent resists this effect."]]}]){
   const lesson=expandedCourses[block.subject].find(x=>x.topic===block.topic);
   for(const [skill,q,o,a,e] of block.add)lesson.questions.push({batch:15,skill,q,o,a,e});
 }
}
{
 expandedCourses.Mathematics.find(l=>l.topic==='Permutation and combination').body.push(
 ['Test for overcounting','Select Ada and Bola. Swapping their names makes no difference on a committee but exchanges the roles of chair and secretary. Five people therefore offer 5 × 4 = 20 ordered pairs but only 20/2 = 10 two-person committees. For a number made from digits, handle zero separately because it cannot begin a multi-digit number.'],
 ['Apply a restriction','To seat five people with two friends together, treat the friends as one unit. Four units around an unmarked table give 3! arrangements. The friends may swap, giving 12. Of the 4! = 24 total arrangements, 12 separate them. Reflections count separately unless the question says otherwise.']);
 expandedCourses.Mathematics.find(l=>l.topic==='Probability').body.push(
 ['Measure before modelling','Record the number of sixes in successive batches of 20 die throws. If the counts are 2, 5 and 4, the combined experimental probability is 11/60. The theoretical probability for a fair die is 1/6. Variation in small samples is expected.'],
 ['List disjoint paths','For three red and two green counters, follow the branches without replacement. <svg width="100%" viewBox="0 0 310 172" role="img" aria-label="First draw red three fifths or green two fifths. After red, two of each remain. After green, three red and one green remain."><path d="M12 84L78 44M12 84L78 126M128 44L189 16M128 44L189 69M128 126L189 101M128 126L189 151" stroke="currentColor" fill="none"/><g font-size="13" fill="currentColor"><text x="81" y="48">R 3/5</text><text x="81" y="130">G 2/5</text><text x="195" y="20">R 2/4 → 3/10</text><text x="195" y="73">G 2/4 → 3/10</text><text x="195" y="105">R 3/4 → 3/10</text><text x="195" y="155">G 1/4 → 1/10</text></g></svg>Multiply along a path. Add mutually exclusive paths. The four probabilities sum to one. With replacement the second probabilities would still be 3/5 and 2/5.'],
 ['Avoid double counting','On one fair die, even gives {2,4,6} and greater than three gives {4,5,6}. Add 3/6 and 3/6, then subtract 2/6 for the shared faces. Independent events need not be disjoint.']);
 expandedCourses.Physics.find(l=>l.topic==='Heat transfer').body.push(
 ['From gradient to power','Across 0.10 m the temperature falls from 60°C to 40°C. The signed gradient is −200 K/m. Fourier’s law gives heat flux q = −k ΔT/Δx. For k = 0.5 W/(m K), q = +100 W/m² towards the cool end. Through 3 m² the power is 300 W. Over one minute 18,000 J crosses the wall. The model assumes steady one-dimensional flow and negligible side losses.'],
 ['Compare materials and surfaces','Use equal rods with wax dots at equal distances from one end. Warm the ends together in the same hot water bath. Earlier melting suggests faster heat spread, but heat capacity and density also affect timing. Steady flux at equal gradient is the better conductivity comparison. Copper conducts much better than wood. Compare identical black and polished cans under the same source for absorption, then compare their cooling in shade for emission.'],
 ['Trace the energy path','A vacuum limits conduction and convection across the gap but cannot block radiation. Silvered surfaces reduce radiation. A poorly conducting stopper limits conduction and prevents escaping vapour. By day warmer land drives rising air and an onshore surface breeze. At night land cools faster, reversing the circulation when local heating dominates.'],
 ['Combustion to motion','In a four-stroke petrol engine, intake admits a charge, compression raises pressure, spark ignition leads to expansion that drives the piston, and exhaust clears the cylinder. A diesel compresses air until injected fuel ignites. A turbojet compresses incoming air, burns fuel and drives a turbine linked to the compressor. The nozzle accelerates exhaust backwards. A chemical rocket carries both fuel and oxidiser and therefore needs no surrounding air for thrust.']);
 expandedCourses.Chemistry.find(l=>l.topic==='Chemical equilibria').body.push(
 ['State what changes','At equilibrium both reactions continue at equal rates. Concentrations stay constant but need not be equal. Changing concentration or compressing gases changes the reaction quotient Q. At fixed temperature the equilibrium constant K stays fixed. If Q is below K, net forward reaction restores equality. A catalyst speeds both reactions without changing K.'],
 ['Distinguish volume and pressure','For 3Fe(s) + 4H₂O(g) ⇌ Fe₃O₄(s) + 4H₂(g), both solids have constant activity while present. Four gaseous units occur on either side, so uniform compression of ideal gases gives no shift. Removing hydrogen favours production of more hydrogen. Adding more pure iron alone does not shift the position.'],
 ['Read a colour change','N₂O₄(g) ⇌ 2NO₂(g) absorbs heat in the forward direction. At fixed volume, warming gives a darker brown equilibrium mixture as more NO₂ forms and K increases. Cooling reverses the change. Compression at fixed temperature instead favours fewer gas molecules without changing K. Distinguish initial darkening due to reduced volume from the subsequent chemical adjustment.']);
  for(const block of [{"subject":"Mathematics","topic":"Permutation and combination","add":[["M22-O01.1","How many three-digit even numbers use distinct digits from 0, 1, 2 and 3?",["6","10","12","18"],1,"With zero last there are 3 × 2 choices. With 2 last the first digit must be 1 or 3, leaving two middle choices. The disjoint cases give 6 + 4 = 10."],["M22-O01.2","A team of three is chosen from five pupils. One member is then named captain. How many outcomes are possible?",["10","60","30","15"],2,"Choose the team in ⁵C₃ = 10 ways. Only the captain is distinguished, so multiply by 3. Ordering the remaining two players would double count."],["M22-O01.5","Four distinct people sit at a circular table. Rotations count as identical. How many arrangements put Ada opposite Bisi?",["2","4","6","8"],0,"Fix Ada as a reference. Bisi has only the opposite seat. The remaining pair can exchange places, giving two arrangements. Reflections count separately."],["M22-O01.4","How many distinct arrangements of MAMA have the two Ms together?",["12","6","4","3"],3,"Treat MM as one unit. The three objects MM, A and A give 3!/2! = 3. Swapping the identical Ms creates no new arrangement."]]},{"subject":"Mathematics","topic":"Probability","add":[["M23-O01.1","In 80 trials a spinner lands on green 18 times. It lands on green 12 more times in 20 further trials. Estimate P(green) using all trials.",["0.225","0.30","0.4125","0.60"],1,"Combine counts before dividing. There are 30 green results in 100 trials. Averaging the two percentages would incorrectly give the unequal batches equal weight."],["M23-O01.3","Of 40 pupils, 24 play football, 18 play tennis and 9 play both. Find the probability that a randomly selected pupil plays neither.",["7/40","9/40","33/40","1/20"],0,"The union contains 24 + 18 − 9 = 33 pupils because the overlap was counted twice. Seven pupils are outside the union."],["M23-O01.4","A and B are mutually exclusive and each has positive probability. Why are they not independent?",["They have equal probabilities.","Their union must be certain.","Their intersection is zero but the product of their probabilities is positive.","Their probabilities must add to more than one."],2,"Independence requires P(A∩B) = P(A)P(B). Disjointness makes the left side zero while the right side is positive here."],["M23-O01.5","A bag contains three red and two green counters. Two are drawn randomly without replacement. What is the probability of one of each colour?",["3/10","12/25","2/5","3/5"],3,"Red then green gives (3/5)(2/4). Green then red gives (2/5)(3/4). Add the two disjoint paths, each 3/10."]]},{"subject":"Physics","topic":"Heat transfer","add":[["P21-O02.2","Along a rod, temperature falls from 90°C at x = 0 to 30°C at x = 0.20 m. Find the signed mean temperature gradient in the positive x direction.",["300 K/m","−300 K/m","−12 K/m","−60 K/m"],1,"Use final minus initial temperature divided by distance. (30 − 90)/0.20 = −300 K/m. A temperature difference has the same numerical magnitude in kelvin and Celsius degrees."],["P21-O02.3","A panel of area 0.25 m² transfers 120 J in 4 s. Find its mean heat flux magnitude.",["30 W/m²","7.5 W/m²","120 W/m²","480 W/m²"],2,"The rate is 120/4 = 30 W. Flux is rate per unit area, hence 30/0.25 = 120 W/m²."],["P21-O02.4","Heat crosses a 4 cm slab steadily at 200 W/m² for a 10 K temperature difference. Determine its thermal conductivity.",["0.8 W/(m K)","80 W/(m K)","50 W/(m K)","0.08 W/(m K)"],0,"Use k = flux × thickness / temperature difference. Convert 4 cm to 0.04 m, giving 200 × 0.04 / 10 = 0.8 W/(m K)."],["P21-O07.1","In a four-stroke petrol engine which stroke normally delivers useful work from the expanding hot gases?",["Induction","Compression","Exhaust","Power"],3,"A spark ignites the compressed mixture near the end of compression. Expansion pushes the piston and turns the crankshaft on the power stroke."],["P21-O07.2","Why can a chemical rocket operate in a vacuum while an ordinary turbojet cannot?",["A rocket pushes against the air.","A rocket carries oxidiser and ejects mass backwards.","A turbojet needs gravity to burn fuel.","A rocket needs no momentum transfer."],1,"A turbojet draws oxygen from atmospheric air. A chemical rocket carries oxidiser. Momentum of backward exhaust gives forward thrust even in a vacuum."],["P21-O06.1","On a sunny afternoon, air over the coast rises as land warms rapidly. Which way does the replacement air flow near the surface?",["From sea to land","From land to sea","Straight upwards over the sea only","Along the coast only"],0,"Land warms faster than the sea. Air rises over the warmer land, so cooler air enters from the sea. The return flow is aloft."],["P21-O03.1","Two identical metal cans contain equal masses of hot water at the same temperature. Only their outer finishes differ. Which comparison best tests emission?",["Use different lid materials.","Vary both volume and finish.","Compare cooling in the same still room with identical lids.","Place only one in sunlight."],2,"Hold evaporation, exposed area and air flow as similar as possible. A dull black surface typically loses more energy by radiation than a polished one under these conditions."]]},{"subject":"Chemistry","topic":"Chemical equilibria","add":[["C14-O03.3","For an exothermic forward reaction, cooling an equilibrium mixture has what effect on its forward equilibrium constant?",["It falls.","It rises.","It becomes zero.","It is fixed by the catalyst."],1,"Cooling favours the heat-releasing direction. At the new equilibrium the product to reactant activity ratio, with the appropriate powers, is greater."],["C14-O03.1","More H₂ is added to N₂ + 3H₂ ⇌ 2NH₃ at fixed volume and temperature. What happens initially to the reaction quotient Q and to K?",["Both increase.","Q increases and K falls.","Q falls and K stays fixed.","Both stay fixed."],2,"Hydrogen occurs in the denominator of Q. Increasing it lowers Q before the reaction adjusts. The temperature is unchanged, so K remains fixed."],["C14-O02.2","Argon is added to an ideal gas equilibrium at constant temperature and volume. What happens to the equilibrium position?",["No shift","Always shifts towards fewer gas molecules","Always shifts towards more gas molecules","The forward reaction stops"],0,"Argon increases total pressure but leaves the partial pressures of reacting gases unchanged. Compression is different because it changes those partial pressures."],["C14-O02.1","A sealed tube containing colourless N₂O₄ and brown NO₂ darkens on warming. What does this imply about N₂O₄(g) ⇌ 2NO₂(g) at the new equilibrium?",["The forward reaction is exothermic.","A catalyst formed.","The reverse reaction stopped.","The forward reaction absorbs heat."],3,"A deeper brown colour in the same volume indicates more NO₂. Heating favours the endothermic direction. Both reactions continue at equilibrium."]]}]){
   const lesson=expandedCourses[block.subject].find(x=>x.topic===block.topic);
   for(const [skill,q,o,a,e] of block.add)lesson.questions.push({batch:16,skill,q,o,a,e});
 }
}
function lessonIndex(subject,topic){const list=[courses[subject],...(expandedCourses[subject]||[])];return list.findIndex(c=>c&&c.topic===topic);}
function openTopicLesson(subject,topic){const i=lessonIndex(subject,topic);if(i<0)return;document.querySelector('.nav-tab[data-tab="learn"]')?.click();openCourse(subject,i);}
function openSubject(name){activeSubject=name;const list=[courses[name],...(expandedCourses[name]||[])];const panel=$('learningPanel');panel.hidden=false;panel.innerHTML=`<div class="lesson-meta">${name.toUpperCase()} · LEARNING PATH</div><h3>Choose a lesson</h3><p class="muted">Start with the foundation, then continue through the additional topic lessons. Your progress stays on this device.</p><div class="lesson-actions" style="display:grid;grid-template-columns:1fr;">${list.map((c,i)=>`<button class="secondary" data-lesson="${i}" style="text-align:left">${i+1}. ${c.title}<br><small>${c.duration}</small></button>`).join('')}</div><button class="text-btn" id="closeLesson">Close</button>`;panel.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>openCourse(name,Number(b.dataset.lesson)));$('closeLesson').onclick=()=>{panel.hidden=true;};panel.scrollIntoView({behavior:'smooth',block:'nearest'});}
function openCourse(name,index){activeSubject=name;activeCourse=[courses[name],...(expandedCourses[name]||[])][index];const c=activeCourse,panel=$('learningPanel');panel.hidden=false;panel.innerHTML=`<div class="lesson-meta">${name.toUpperCase()} · LESSON ${index+1} · ${c.duration}</div><h3>${c.title}</h3>${c.body.map(([h,p])=>`<div class="lesson-body"><p><b>${h}</b><br>${p}</p></div>`).join('')}<div class="callout"><b>Worked example / key idea:</b> ${c.example}</div><div class="lesson-actions"><button class="primary" id="beginQuiz">I understand — practise</button><button class="secondary" id="backCourses">All lessons</button></div>`;$('beginQuiz').onclick=()=>showLessonQuestion(0);$('backCourses').onclick=()=>openSubject(name);panel.scrollIntoView({behavior:'smooth',block:'nearest'});}
function showLessonQuestion(i){const c=activeCourse,q=c.questions[i],panel=$('learningPanel');panel.dataset.answered='no';panel.innerHTML=`<div class="lesson-meta">${activeSubject.toUpperCase()} · CHECK YOUR UNDERSTANDING · QUESTION ${i+1} OF ${c.questions.length}</div>${passageHTML(q)}<h3>${q.q}</h3><div id="lessonOptions">${q.o.map((o,j)=>`<button class="quiz-option" data-answer="${j}">${String.fromCharCode(65+j)}. ${o}</button>`).join('')}</div><div id="lessonFeedback"></div><div class="lesson-actions"><button class="secondary" id="backLesson">Back to lesson</button><button class="primary" id="nextLesson" hidden>${i===c.questions.length-1?'Finish practice':'Next question'}</button></div>`;panel.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(panel.dataset.answered==='yes')return;panel.dataset.answered='yes';const chosen=Number(b.dataset.answer);panel.querySelectorAll('[data-answer]').forEach((x,j)=>{x.disabled=true;if(j===q.a)x.classList.add('correct');if(j===chosen&&chosen!==q.a)x.classList.add('wrong');});$('lessonFeedback').className='feedback';$('lessonFeedback').textContent=(chosen===q.a?'Correct. ':'Not quite. ')+q.e;$('nextLesson').hidden=false;});$('backLesson').onclick=()=>openCourse(activeSubject,[courses[activeSubject],...(expandedCourses[activeSubject]||[])].indexOf(c));$('nextLesson').onclick=()=>{if(i<c.questions.length-1)showLessonQuestion(i+1);else{data.attempts[activeSubject]=(data.attempts[activeSubject]||0)+1;if(!data.completed.includes(activeSubject))data.completed.push(activeSubject);save();panel.innerHTML=`<h3>Lesson practice complete</h3><p class="muted">You completed the ${c.title} knowledge check.</p><button class="primary" id="againLesson">Return to lessons</button>`;$('againLesson').onclick=()=>openSubject(activeSubject);}};}
$('subjectList').addEventListener('click',e=>{const b=e.target.closest('[data-subject]');if(b)openSubject(b.dataset.subject);});

const syllabus=OFFICIAL_SYLLABUS;
const SYL_KEY='jamb350syllabusv2';
let topicDone=safeRead(SYL_KEY,null);
const allTopicKeys=Object.entries(syllabus).flatMap(([s,groups])=>groups.flatMap(([g,topics])=>topics.map(t=>`${s}::${g}::${t}`)));
if(!topicDone){topicDone={};const old=safeRead('jamb350syllabusv1',{});Object.keys(old).forEach(k=>{const p=k.split('::');if(p.length===3)allTopicKeys.filter(n=>{const q=n.split('::');return q[0]===p[0]&&q[2]===p[2];}).forEach(n=>topicDone[n]=true);});saveChanges({[SYL_KEY]:topicDone});}
const subjectKey=name=>name==='Use of English'?'English':name;
function topicQuestionCount(subject,topic){return practicePools.get(subjectKey(subject)+'::'+topic)?.length||0;}
function renderSyllabus(filter=''){
 const count=allTopicKeys.filter(k=>topicDone[k]).length;
 $('syllabusProgress').innerHTML=`<div><strong>${count}/${allTopicKeys.length}</strong><small>official topics marked studied</small></div><div class="syllabus-track"><span style="width:${count/allTopicKeys.length*100}%"></span></div>`;
 const query=filter.trim().toLowerCase();
 $('syllabusGroups').innerHTML=Object.entries(syllabus).map(([subject,groups])=>{
  const visible=groups.map(([group,topics])=>[group,topics.filter(t=>!query||`${subject} ${group} ${t}`.toLowerCase().includes(query))]).filter(x=>x[1].length);
  if(!visible.length)return '';
  const all=groups.flatMap(([g,ts])=>ts.map(t=>`${subject}::${g}::${t}`));
  const done=all.filter(k=>topicDone[k]).length;
  return `<details class="syllabus-subject" ${query?'open':''}><summary><span>${subject}</span><small>${done}/${all.length} topics checked</small></summary>${visible.map(([group,topics])=>`<div class="syllabus-section"><h3>${group}</h3>${topics.map(topic=>{const key=`${subject}::${group}::${topic}`;const n=topicQuestionCount(subject,topic);return `<div class="topic-row"><label class="topic-check"><input type="checkbox" data-topic="${encodeURIComponent(key)}" ${topicDone[key]?'checked':''}><span>${topic}</span></label>${lessonIndex(subjectKey(subject),topic)>=0?`<button type="button" class="mini" data-learn="${encodeURIComponent(subjectKey(subject)+'::'+topic)}">Learn</button>`:''}${n?`<button type="button" class="mini" data-drill="${encodeURIComponent(subjectKey(subject)+'::'+topic)}">Practise · ${n}</button>`:''}</div>`;}).join('')}</div>`).join('')}</details>`;
 }).join('')||'<p class="muted">No matching topics.</p>';
}
$('topicSearch').addEventListener('input',e=>renderSyllabus(e.target.value));
$('syllabusGroups').addEventListener('change',e=>{const input=e.target.closest('[data-topic]');if(!input)return;const key=decodeURIComponent(input.dataset.topic);if(input.checked)topicDone[key]=true;else delete topicDone[key];saveChanges({[SYL_KEY]:topicDone});renderSyllabus($('topicSearch').value);renderProgress();});



// ---- Legacy generated items (used only to fill English to 60) ----
function makeItem(subject,topic,q,correct,wrong,explanation,serial){
 const opts=[...new Set([correct,...wrong].map(String))]; const fillers=['None of the other options','Not correct','Cannot be determined','All of the above']; for(const filler of fillers){if(opts.length>=4)break;if(!opts.includes(filler)&&filler!==correct)opts.push(filler);} const shift=serial%4; const rotated=opts.slice(shift).concat(opts.slice(0,shift));
 return {subject,topic,q,o:rotated,a:rotated.indexOf(correct),e:explanation};
}
function buildFullBank(){const out=[];let n=0;
 // USE OF ENGLISH — 60 questions: concord, vocabulary, grammar, comprehension and oral forms.
 const concord=[['The bouquet of flowers ___ on the table.','is','are','were','have'],['Every one of the candidates ___ a number.','has','have','are','were'],['The players, together with their coach, ___ arrived.','have','has','is','was'],['Neither Ada nor her sisters ___ at home.','are','is','was','has'],['Mathematics ___ a compulsory subject in this test.','is','are','were','have'],['A number of applicants ___ waiting outside.','are','is','was','has'],['The number of applicants ___ increasing.','is','are','have','were'],['Each boy and girl ___ a worksheet.','receives','receive','are receiving','have received'],['The news ___ encouraging.','is','are','were','have'],['Bread and butter ___ my usual breakfast.','is','are','were','have'],['The committee ___ reached its decision.','has','have','are','were'],['One of the machines ___ faulty.','is','are','were','have'],['The teacher as well as the students ___ present.','was','were','are','have'],['There ___ two reasons for the delay.','are','is','was','has'],['Ten kilometres ___ a long distance to walk.','is','are','were','have']];
 concord.forEach((x,i)=>{out.push(makeItem('English','Concord',x[0],x[1],[x[2],x[3],x[4]],(x[0].includes('bouquet')?'Bouquet is a single arrangement. Flowers is inside the of phrase, so use is.':'Every one singles out each candidate. Use singular has to express possession.'),++n));});
 const vocab=[['Choose the word nearest in meaning to “diligent”.','hardworking',['careless','idle','reckless']],['Choose the opposite of “expand”.','contract',['enlarge','extend','increase']],['Choose the word nearest in meaning to “obscure”.','unclear',['obvious','bright','famous']],['Choose the opposite of “hostile”.','friendly',['aggressive','unfriendly','bitter']],['Choose the word nearest in meaning to “reluctant”.','unwilling',['eager','ready','pleased']],['Choose the opposite of “ancient”.','modern',['old','historic','former']],['Choose the word nearest in meaning to “concise”.','brief',['lengthy','confusing','repetitive']],['Choose the opposite of “generous”.','selfish',['kind','charitable','giving']],['Choose the word nearest in meaning to “fragile”.','delicate',['strong','durable','solid']],['Choose the opposite of “transparent”.','opaque',['clear','obvious','visible']]];
 vocab.forEach((x,i)=>out.push(makeItem('English','Vocabulary',x[0],x[1],x[2],'Use the precise meaning of the target word; eliminate words with opposite or unrelated meanings.',++n)));
 const grammar=[['Choose the correct tense: By next June, she ___ here for five years.','will have worked',['works','worked','has work']],['Choose the correct completion: If he had studied, he ___ the test.','would have passed',['will pass','would pass','passes']],['Change to passive: “The mechanic repaired the engine.”','The engine was repaired by the mechanic.',['The engine is repaired by the mechanic.','The mechanic was repaired by the engine.','The engine repaired the mechanic.']],['Choose the correct reported speech: She said, “I can swim.”','She said that she could swim.',['She said that I can swim.','She says she could swim.','She said she can swims.']],['Choose the correct preposition: He is good ___ mathematics.','at',['in','on','for']],['Choose the correctly punctuated sentence.','“I am ready,” she said.',['“I am ready”, she said.','I am ready,” she said.','“I am ready” she, said.']],['The clause “because it was late” is a clause of ___.','reason',['purpose','contrast','condition']],['Choose the correct pronoun: The teacher spoke to Bisi and ___.','me',['I','myself','mine']],['Choose the correct plural of “criterion”.','criteria',['criterions','criterias','criteriones']],['Choose the correct spelling.','accommodation',['acommodation','accomodation','accommondation']]];
 grammar.forEach((x,i)=>out.push(makeItem('English','Grammar and usage',x[0],x[1],x[2],'Apply the relevant rule of tense, voice, reported speech, preposition, punctuation or word form.',++n)));
 const comprehension=[['A passage that gives reasons to support a claim is mainly ___.','argumentative',['descriptive','narrative','dramatic']],['The writer’s intended readers are the ___.','audience',['setting','plot','characters']],['A statement that can be checked against evidence is a ___.','fact',['opinion','hyperbole','prediction']],['Words such as “however” and “therefore” mainly signal ___.','relationships between ideas',['the author’s age','the passage length','the title']],['The writer’s attitude towards a subject is the ___.','tone',['setting','theme','rhyme']],['A concise restatement of the key points is a ___.','summary',['dialogue','metaphor','quotation']],['A conclusion supported by clues but not directly stated is an ___.','inference',['alliteration','title','example']],['The central message developed in a passage is its ___.','main idea',['footnote','caption','reference']],['A word’s meaning as used in a particular sentence is its ___ meaning.','contextual',['literal-only','historical-only','technical-only']],['A text arranged in time order follows ___ sequence.','chronological',['spatial','random','alphabetical']]];
 comprehension.forEach((x,i)=>out.push(makeItem('English','Comprehension',x[0],x[1],x[2],'Read the wording carefully and identify the function or meaning requested.',++n)));
 // Five passage-based items test inference, vocabulary-in-context and the writer's argument.
 const passage='Many communities treat reliable electricity as a convenience, but for small businesses it is also a productive tool. A tailor can finish orders after sunset, a phone technician can test devices without interruption, and a food seller can preserve stock safely. When power is unreliable, businesses spend more on fuel, lose working hours and sometimes turn customers away. Solar systems and efficient appliances can reduce these costs, although the initial investment may be difficult for a small business. Community energy projects, fair financing and careful maintenance can make reliable power more accessible. The greatest benefit is not simply brighter streets; it is the extra time and confidence people gain to work, learn and provide services.';
 const passageQs=[
  ['The main argument of the passage is that reliable electricity ___.','supports productivity and business activity',['is only useful for lighting streets','has no cost to small businesses','should replace every other source of energy'],'The examples show that dependable power helps businesses work, preserve goods and serve customers.'],
  ['Why may unreliable electricity increase business costs?','Businesses spend more on fuel and lose working time.',['Customers always pay higher prices.','Appliances become more efficient.','Solar systems stop working.'],'The passage directly links unreliable supply with fuel spending and lost working hours.'],
  ['The word “initial” in “initial investment” most nearly means ___.','first',['final','monthly','unnecessary'],'Initial means occurring at the beginning.'],
  ['Which statement is an inference from the passage?','Reliable power may help a small business serve more customers.',['Every small business can afford solar immediately.','Electricity is free in community projects.','Fuel is never needed when solar is installed.'],'More available working hours and fewer interruptions can improve service to customers.'],
  ['The writer’s tone is best described as ___.','informative and persuasive',['mocking and hostile','humorous and playful','angry and threatening'],'The writer explains practical effects and argues for ways to improve access.']
 ];
 passageQs.forEach(x=>out.push(makeItem('English','Comprehension passage',x[0],x[1],x[2],x[3],++n)));
 const oral=[
  ['Which word begins with the same consonant sound as “thin”?','think',['this','then','those'],'Thin begins with the voiceless dental fricative /θ/, as does think.'],
  ['Which word has a different vowel sound from the others?','food',['good','could','wood'],'Food has the long /uː/ vowel; the others commonly have /ʊ/.'],
  ['Which word is stressed on the first syllable?','TAble',['beGIN','aBOUT','reLAX'],'Table is a two-syllable word stressed on its first syllable.'],
  ['Which pair are homophones in standard pronunciation?','pair / pear',['rough / through','food / good','seat / sit'],'Pair and pear are pronounced alike in standard English, though they differ in spelling and meaning.'],
  ['In the sentence “I asked for the BLUE file, not the red one”, the emphatic stress on BLUE indicates ___.','contrast between the two colours',['a question about time','the speaker is whispering','the file is missing'],'The stressed word highlights the contrast between blue and red.']
 ];
 oral.forEach(x=>out.push(makeItem('English','Oral English',x[0],x[1],x[2],x[3],++n)));
 const lexis=[
  ['Choose the word nearest in meaning to “obsolete”.','outdated',['valuable','recent','essential'],'Obsolete describes something no longer in use because it is out of date.'],
  ['Choose the opposite of “reluctant”.','willing',['hesitant','unwilling','doubtful'],'Willing is the opposite of reluctant.'],
  ['Choose the correct completion: The principal insisted that every student ___ present.','be',['is','was','are'],'After insist in this formal subjunctive construction, the base form be is used.'],
  ['The expression “once in a blue moon” means ___.','very rarely',['every evening','at the right moment','without warning'],'The idiom means something happens very infrequently.'],
  ['Choose the correctly spelt word.','maintenance',['maintainance','maintenence','maintanance'],'Maintenance is the correct spelling.']
 ];
 lexis.forEach(x=>out.push(makeItem('English','Lexis and structure',x[0],x[1],x[2],x[3],++n)));
 // MATHEMATICS — 15 linear equations, 10 commercial arithmetic, 10 indices, 10 statistics.
 for(let i=1;i<=10;i++){let a=2+(i%6),x=2+i,b=3+(i%8),c=a*x+b;out.push(makeItem('Mathematics','Linear equations',`Solve ${a}x + ${b} = ${c}.`,String(x),[String(x+1),String(x-1),String(x+2)],`Subtract ${b} from both sides, then divide by ${a}: x=${x}.`,++n));}
 for(let i=1;i<=10;i++){let cost=1000+i*500,pct=5+i*2,profit=cost*pct/100;out.push(makeItem('Mathematics','Percentages',`An item costs ₦${cost.toLocaleString('en-NG')} and is sold at a profit of ${pct}%. Find the profit.`,`₦${profit.toLocaleString('en-NG')}`,[`₦${(profit+cost/20).toLocaleString('en-NG')}`,`₦${(profit+cost/10).toLocaleString('en-NG')}`,`₦${(profit-cost/20).toLocaleString('en-NG')}`],`Profit = ${pct}/100 × ₦${cost.toLocaleString('en-NG')} = ₦${profit.toLocaleString('en-NG')}.`,++n));}
 for(let i=1;i<=10;i++){let m=2+(i%5),a=2+(i%4),b=1+(i%3),ans=a+b;out.push(makeItem('Mathematics','Indices',`Simplify x^${a} × x^${b}.`,`x^${ans}`,[`x^${a*b}`,`x^${Math.abs(a-b)}`,`x^${a}`],`When multiplying powers with the same base, add the indices: ${a}+${b}=${ans}.`,++n));}
 for(let i=1;i<=10;i++){let a=2+i,b=4+i,c=6+i,mean=(a+b+c)/3;out.push(makeItem('Mathematics','Statistics',`Find the mean of ${a}, ${b} and ${c}.`,String(mean),[String(mean+1),String(mean-1),String(mean+2)],`Mean = (${a}+${b}+${c}) ÷ 3 = ${mean}.`,++n));}
 // PHYSICS — speed, acceleration, Newton's second law, electrical circuits.
 for(let i=1;i<=10;i++){let speed=3+i, time=5+(i%6),dist=speed*time;out.push(makeItem('Physics','Motion',`A vehicle travels ${dist} m in ${time} s. Find its average speed.`,`${speed} m/s`,[`${speed+2} m/s`,`${speed-1} m/s`,`${dist} m/s`],`Average speed = distance ÷ time = ${dist} ÷ ${time} = ${speed} m/s.`,++n));}
 for(let i=1;i<=10;i++){let u=2+i,v=u+4+(i%5),t=2+(i%4),acc=(v-u)/t;out.push(makeItem('Physics','Acceleration',`Velocity changes from ${u} m/s to ${v} m/s in ${t} s. Find the acceleration.`,`${acc} m/s²`,[`${acc+1} m/s²`,`${acc+2} m/s²`,`${(v+u)/t} m/s²`],`a=(v−u)/t=(${v}−${u})/${t}=${acc} m/s².`,++n));}
 for(let i=1;i<=10;i++){let mass=2+i,acc=1+(i%5),force=mass*acc;out.push(makeItem('Physics','Force',`A ${mass} kg body accelerates at ${acc} m/s². Find the resultant force.`,`${force} N`,[`${force+mass} N`,`${force-1} N`,`${mass+acc} N`],`Newton’s second law: F=ma=${mass}×${acc}=${force} N.`,++n));}
 for(let i=1;i<=10;i++){let current=1+(i%5),res=2+(i%6),vol=current*res;out.push(makeItem('Physics','Electricity',`A current of ${current} A flows through a ${res} Ω resistor. Find the potential difference.`,`${vol} V`,[`${vol+2} V`,`${vol-1} V`,`${current+res} V`],`Ohm’s law: V=IR=${current}×${res}=${vol} V.`,++n));}
 // CHEMISTRY — atomic structure, mole calculations, pH, bonding and reactions.
 for(let i=1;i<=10;i++){let z=5+i,a=z+5+(i%4),neut=a-z;out.push(makeItem('Chemistry','Atomic structure',`An atom has atomic number ${z} and mass number ${a}. How many neutrons does it contain?`,String(neut),[String(neut+1),String(z),String(a)],`Neutron number = mass number − atomic number = ${a} − ${z} = ${neut}.`,++n));}
 for(let i=1;i<=10;i++){let mol=i,particles=mol*6.02;out.push(makeItem('Chemistry','Mole concept',`How many moles are represented by ${particles.toFixed(2)} × 10²³ particles?`,`${mol} mol`,[`${mol+1} mol`,`${mol/2} mol`,`${mol*2} mol`],`Moles = number of particles ÷ Avogadro constant = ${particles.toFixed(2)} ÷ 6.02 = ${mol} mol.`,++n));}
 for(let i=1;i<=10;i++){let ph=1+i;let nature=ph<7?'acidic':ph===7?'neutral':'alkaline';let wrong=[nature==='acidic'?'alkaline':'acidic',nature==='neutral'?'acidic':'neutral','cannot be classified'];out.push(makeItem('Chemistry','Acids and bases',`A solution has pH ${ph}. It is ___.`,nature,wrong,`A pH below 7 is acidic, 7 is neutral, and above 7 is alkaline.`,++n));}
 const bonds=[['Sodium chloride','ionic','covalent','metallic','hydrogen'],['Methane','covalent','ionic','metallic','hydrogen'],['Copper','metallic','ionic','covalent','hydrogen'],['Magnesium oxide','ionic','covalent','metallic','hydrogen'],['Oxygen molecule','covalent','ionic','metallic','hydrogen'],['Water molecule','covalent','ionic','metallic','hydrogen'],['Aluminium','metallic','ionic','covalent','hydrogen'],['Calcium chloride','ionic','covalent','metallic','hydrogen'],['Carbon dioxide','covalent','ionic','metallic','hydrogen'],['Hydrogen chloride molecule','covalent','ionic','metallic','hydrogen']];
 bonds.forEach((x,i)=>out.push(makeItem('Chemistry','Chemical bonding',`The principal type of bonding in ${x[0]} is ___.`,x[1],[x[2],x[3],x[4]],`${x[0]} is held together primarily by ${x[1]} bonding.`,++n)));
 return out;
}
// ---------------------------------------------------------------------------
// v2.1 question bank: topic-tagged items from official.js, with a small legacy fill.
// Every item carries the exact official topic name used by the syllabus roadmap.
// ---------------------------------------------------------------------------
const LEGACY_TOPIC_MAP={'Concord':'Concord (agreement)','Vocabulary':'Synonyms','Grammar and usage':'Mood, tense, aspect and number','Comprehension':'Implied meaning and inference','Oral English':'Word stress','Lexis and structure':'Ordinary, figurative and idiomatic usage'};
const FILLERS=['None of the other options','Not correct','Cannot be determined','All of the above'];
function buildBank(){
  let serial=0;const out=[];
  const add=(subject,topic,q,c,w,e,extra)=>out.push(Object.assign(makeItem(subject,topic,q,c,w,e,++serial),extra||{}));
  ENGLISH_PASSAGE_ITEMS.forEach(([t,p,q,c,w,e])=>add('English',t,q,c,w,e,{p,g:'comp'}));
  CLOZE_ITEMS.forEach(([c,w,e],i)=>add('English','Cloze test',`Choose the best word for gap [${i+1}].`,c,w,e,{p:CLOZE_PASSAGE,g:'cloze'}));
  ENGLISH_ITEMS.forEach(([t,q,c,w,e])=>add('English',t,q,c,w,e));
  // Fill the English section to 60 from the earlier generated set (never the passage items, never filler options).
  const legacy=buildFullBank().filter(x=>x.subject==='English'&&x.topic!=='Comprehension passage'&&!x.o.some(o=>FILLERS.includes(o))&&!out.some(y=>y.q===x.q));
  const byTopic={};legacy.forEach(x=>(byTopic[x.topic]=byTopic[x.topic]||[]).push(x));
  const queues=Object.values(byTopic);
  while(out.length<60&&queues.some(q=>q.length)){queues.forEach(q=>{if(out.length<60&&q.length){const x=q.shift();out.push(Object.assign({},x,{topic:/opposite/i.test(x.q)?'Antonyms':/nearest in meaning/i.test(x.q)?'Synonyms':/consonant sound/i.test(x.q)?'Consonants and consonant clusters':(LEGACY_TOPIC_MAP[x.topic]||x.topic)}));}});}
  MATH_ITEMS.forEach(([t,q,c,w,e])=>add('Mathematics',t,q,c,w,e));
  PHYSICS_ITEMS.forEach(([t,q,c,w,e])=>add('Physics',t,q,c,w,e));
  CHEM_ITEMS.forEach(([t,q,c,w,e])=>add('Chemistry',t,q,c,w,e));
  return out;
}
performance.mark('bankStart');
const CURATED=buildBank();let questionBank=CURATED;
// Supplementary questions may also enter the adapted CBT.
const EXTRA_BANK=[];let _xs=1000;Object.entries(MORE_ITEMS).forEach(([subject,items])=>items.forEach(([t,q,c,w,e,p])=>{const it=makeItem(subject,t,q,c,w,e,++_xs);if(p)it.p=p;EXTRA_BANK.push(it);}));
const GENERATED=frozenRows.map(([subject,topic,q,o,a,e,p])=>({subject,topic,q,o,a,e,p}));
frozenRows.length=0;
// Reuse the checked lesson questions in topic practice as well as inside
// lessons. Append reconciled questions after every original slot.
const LESSON_BANK=[];let _ls=8000;
const existingPracticeStems=new Set(CURATED.concat(EXTRA_BANK,GENERATED).map(q=>q.subject+'|'+q.topic+'|'+q.q.trim().toLowerCase()));
for(const batch of [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]) for(const subject of SUBJECTS){
  for(const lesson of (expandedCourses[subject]||[])){
    if(!lesson||!lesson.topic||!Array.isArray(lesson.questions))continue;
    for(const q of lesson.questions){
      if((q.batch??(q?.phase3?(q.objective.startsWith('C05-')?7:q.objective.startsWith('E02-')?6:q.objective.startsWith('P36-')?5:q.objective==='M13-O01'?4:q.objective==='M01-O01'||q.objective==='M01-O03'?3:2):q?.reconciled?1:0))!==batch)continue;
      if(!q||!Array.isArray(q.o)||q.o.length!==4||!Number.isInteger(q.a)||q.a<0||q.a>3)continue;
      const stemKey=subject+'|'+lesson.topic+'|'+String(q.q).trim().toLowerCase();
      if(existingPracticeStems.has(stemKey))continue;
      existingPracticeStems.add(stemKey);
      const correct=q.o[q.a],wrong=q.o.filter((_,i)=>i!==q.a);
      const item=makeItem(subject,lesson.topic,q.q,correct,wrong,q.e,++_ls);
      if(q.p)item.p=q.p;
      if(q.skill)item.skill=q.skill;
      LESSON_BANK.push(item);
    }
  }
}
// Persisted CBT ids address this append-only array, including retired slots.
const examSlots=CURATED.concat(EXTRA_BANK,GENERATED,LESSON_BANK);
const retiredSlots=new Set(), slotIndex=new Map();
const aliases=new Map(legacySlots.filter(code=>code.includes('~')).map(code=>{
  const id=code.split(':')[0];
  return [id.split('~')[0],id];
}));
const generatedItems=new Set(GENERATED);
examSlots.forEach((item,i)=>{
  identify(item);
  if(generatedItems.has(item)&&aliases.has(item.id)){
    retiredSlots.add(i);
    item.id=aliases.get(item.id);
  }
  if(slotIndex.has(item.id)) throw Error('Duplicate question ID '+item.id);
  slotIndex.set(item.id,i);
});
generatedItems.clear();
for(const subject of SUBJECTS){
  for(const lesson of [courses[subject],...expandedCourses[subject]]){
    for(const q of lesson.questions) identify(Object.assign(q,{subject}));
  }
}
performance.measure('bank','bankStart');
const practiceBank=examSlots.filter((_,i)=>!retiredSlots.has(i));
const practicePools=new Map([['All',practiceBank]]);
for(const q of practiceBank){
  for(const key of [q.subject,q.subject+'::'+q.topic]){
    if(!practicePools.has(key))practicePools.set(key,[]);
    practicePools.get(key).push(q);
  }
}
const eligibleIds=examSlots.map((_,i)=>i).filter(i=>!retiredSlots.has(i));
const expectedSplit={English:60,Mathematics:40,Physics:40,Chemistry:40};
(function checkBank(){try{
  for(const [s,n] of Object.entries(expectedSplit)){const got=questionBank.filter(q=>q.subject===s).length;if(got!==n)console.warn('Question-bank split mismatch for',s,got,'expected',n);}
  const seen=new Set();questionBank.forEach(q=>{const key=q.subject+'|'+q.q+'|'+(q.p?q.p.length:0);if(seen.has(key))console.warn('Duplicate question',q.q);seen.add(key);if(new Set(q.o).size!==q.o.length||!(q.a>=0&&q.a<q.o.length))console.warn('Bad item',q.q);});
}catch(err){console.warn('Bank check failed',err);}})();
const AN_KEY='jamb350analytics-v3',RUN_KEY='jamb350cbt-run';
if(!cbtRecord.history)cbtRecord.history=[];
function recordAnalytics(an,q,ok){const a=an.subjects[q.subject]||(an.subjects[q.subject]={right:0,total:0});a.total++;if(ok)a.right++;const key=q.subject+'::'+q.topic;const t=an.topics[key]||(an.topics[key]={right:0,total:0});t.total++;if(ok)t.right++;}
const loadAnalytics=()=>safeRead(AN_KEY,{subjects:{},topics:{}});
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
function passageHTML(item){if(!item.p)return '';let p=esc(item.p);const m=/gap \[(\d+)\]/.exec(item.q);if(m)p=p.replace(`[${m[1]}]`,`<mark>[${m[1]}]</mark>`);return `<div class="passage"><small>${item.topic==='Cloze test'?'CLOZE PASSAGE':'READ THE PASSAGE'}</small><p>${p}</p></div>`;}

// ---------------------------------------------------------------------------
// Full CBT simulation: 120 minutes, subject sections, resumable, timestamp-based clock,
// UTME-style scoring (each subject converted to 100, total out of 400).
// ---------------------------------------------------------------------------
const clockText=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
let run=null,clock=null,finished=false,showAllReview=false;
function makeOrder(){const order=[];SUBJECTS.forEach(s=>{const blocks=[],groups={};questionBank.forEach((q,i)=>{if(q.subject!==s)return;if(q.p){const key=q.p;if(!groups[key]){groups[key]=[];blocks.push(groups[key]);}groups[key].push(i);}else blocks.push([i]);});shuffle(blocks).forEach(b=>order.push(...b));});return order;}
const saveRun=()=>saveChanges({[RUN_KEY]:encodeRun(run,examSlots)});
function savedRun(){return decodeRun(safeRead(RUN_KEY,null),examSlots,slotIndex);}
const qAt=pos=>questionBank[run.order[pos]];
const sectionPositions=s=>{const r=[];run.order.forEach((qi,pos)=>{if(questionBank[qi].subject===s)r.push(pos);});return r;};
function openCbt(){$('startCbt').hidden=true;$('cbtArea').hidden=false;finished=false;clearInterval(clock);clock=setInterval(tick,500);drawTest();$('cbtArea').scrollIntoView({behavior:'smooth',block:'start'});}
// Index eligible pools once. Passage questions travel as ordered blocks.
const englishGroups = new Map(), englishTopics = new Map();
const scienceTopics = {Mathematics:{}, Physics:{}, Chemistry:{}};
for (const id of eligibleIds) {
  const {subject,topic,p} = examSlots[id];
  if (subject !== 'English') {
    (scienceTopics[subject][topic] ||= []).push(id);
  } else if (topic !== 'Approved reading text') {
    const pool = p ? englishGroups : englishTopics;
    const key = p || topic;
    if (!pool.has(key)) pool.set(key, []);
    pool.get(key).push(id);
  }
}

function sampleEnglishIds(checked=false) {
  const ids = [];
  for (const size of [5,10]) {
    const blocks = (checked?readingBlocks:[...englishGroups.values()]).filter(block =>
      block.length === size && block.every(i => (examSlots[i].topic === 'Cloze test') === (size === 10)));
    if (!blocks.length) return [];
    ids.push(...shuffle(blocks)[0]);
  }
  // Main's adapted blueprint replaces the ten external novel slots with
  // six idiom/usage questions and four additional interpretation questions.
  const quotas = {
    'Synonyms':5, 'Antonyms':5, 'Sentence interpretation':9,
    'Concord (agreement)':3, 'Mood, tense, aspect and number':2,
    'Degree and question tags':2, 'Word classes and their functions':1,
    'Clause and sentence patterns':1, 'Mechanics: spelling and punctuation':1,
    'Vowels (monophthongs, diphthongs, triphthongs)':2,
    'Consonants and consonant clusters':2, 'Rhymes and homophones':2,
    'Word stress':2, 'Emphatic stress':2,
    'Ordinary, figurative and idiomatic usage':6
  };
  for (const [topic,count] of Object.entries(quotas)) {
    let pool = englishTopics.get(topic) || [];
    if(checked)pool=pool.filter(i=>reviewedSlots.has(i));
    // Conversational idioms remain available for recognition in topic practice.
    if(topic==='Ordinary, figurative and idiomatic usage'){
      pool=pool.filter(i=>formalExpressions.has(i) || (i>=5186&&i<=5205) ||
        [5544,5545,5549].includes(i) || examSlots[i].skill?.startsWith('E02-O01.'));
    }
    if (pool.length < count) return [];
    ids.push(...skillQueue(topic,pool).slice(0,count));
  }
  return ids;
}

function sampleTestIds(checked=false){const ids=sampleEnglishIds(checked);
  ['Mathematics','Physics','Chemistry'].forEach(s=>{const by=scienceTopics[s];
    const queues=shuffle(Object.keys(by)).map(t=>{
      const pool=checked?by[t].filter(i=>reviewedSlots.has(i)):by[t];
      return pool.length?skillQueue(t,pool):[];
    }).filter(q=>q.length),chosen=[];let guard=0;
    while(chosen.length<40&&guard++<200){for(const qu of queues){if(chosen.length>=40)break;if(qu.length)chosen.push(qu.shift());}}
    ids.push(...chosen);});
  return ids;}
function startNewRun(){
 const ids=sampleTestIds($('cbtPool').value==='checked');
 const counts={};ids.forEach(i=>{const q=examSlots[i];if(q)counts[q.subject]=(counts[q.subject]||0)+1;});
 if(ids.length!==180||counts.English!==60||counts.Mathematics!==40||counts.Physics!==40||counts.Chemistry!==40||new Set(ids).size!==180||new Set(ids.map(i=>examSlots[i]?.id)).size!==180){
  alert('The question bank could not produce a complete 180-question paper. Please update the app online and try again.');return;
 }
 questionBank=ids.map(i=>examSlots[i]);const n=questionBank.length,order=makeOrder();
 if(order.length!==n||new Set(order).size!==n||!order.every(i=>Number.isInteger(i)&&i>=0&&i<n)){
  alert('The test order could not be prepared safely. Please reload the app and try again.');return;
 }
 run={bankVersion:'2.8.0',ids,order,picks:Array(n).fill(null),flags:Array(n).fill(false),pos:0,endAt:Date.now()+120*60*1000};saveRun();openCbt();
}
function startTest(){const saved=savedRun();
let present;
try{present=readSnapshot()[RUN_KEY]!==null;}catch(e){storageNotice(e.message);return;}
if(!saved && present){
  storageNotice('This saved CBT cannot be read by this version. Keep the original data for recovery.');return;
}if(saved){questionBank=saved.ids.map(i=>examSlots[i]);if(saved.endAt<=Date.now()){finished=false;run=saved;$('startCbt').hidden=true;$('cbtArea').hidden=false;submitTest(true);return;}if(confirm('You have an unfinished CBT test. Press OK to resume it, or Cancel to discard it and start a new one.')){run=saved;openCbt();return;}}startNewRun();}
function tick(){if(!run||finished)return;const left=Math.max(0,Math.round((run.endAt-Date.now())/1000));const el=$('cbtClock');if(el){el.textContent=clockText(left);el.classList.toggle('low',left<=300);}if(left<=0)submitTest(true);}
function drawTest(){if(finished||!run)return;
  const item=qAt(run.pos),range=sectionPositions(item.subject),local=range.indexOf(run.pos)+1,left=Math.max(0,Math.round((run.endAt-Date.now())/1000));
  const tabs=SUBJECTS.map(s=>{const r=sectionPositions(s);const ans=r.filter(p=>run.picks[p]!==null).length;return `<button type="button" class="cbt-tab ${s===item.subject?'active':''}" data-sub="${s}">${s==='English'?'English':s==='Mathematics'?'Maths':s} <small>${ans}/${r.length}</small></button>`;}).join('');
  const last=run.pos===run.order.length-1;
  $('cbtArea').innerHTML=`<div class="cbt-top"><span class="cbt-badge">${item.subject==='English'?'USE OF ENGLISH':item.subject.toUpperCase()} · ${local}/${range.length}</span><span class="cbt-clock ${left<=300?'low':''}" id="cbtClock">${clockText(left)}</span></div><div class="cbt-tabs">${tabs}</div><div class="cbt-grid">${range.map((p,i)=>`<button type="button" class="cbt-number ${p===run.pos?'current':''} ${run.picks[p]!==null?'answered':''} ${run.flags[p]?'flagged':''}" data-go="${p}">${i+1}</button>`).join('')}</div>${passageHTML(item)}<div class="cbt-question">${item.q}</div><div>${item.o.map((o,j)=>`<button type="button" class="quiz-option ${run.picks[run.pos]===j?'selected':''}" data-choice="${j}">${String.fromCharCode(65+j)}. ${o}</button>`).join('')}</div><div class="cbt-actions"><button class="secondary" id="cbtPrev" ${run.pos===0?'disabled':''}>Previous</button><button class="secondary" id="cbtFlag">${run.flags[run.pos]?'Unmark review':'Mark for review'}</button><button class="primary" id="cbtNext">${last?'Submit test':'Next'}</button></div><p class="muted tiny">Green numbers are answered; orange underline means marked for review. Your test is saved automatically, so you can close the app and resume before time runs out.</p><button class="text-btn" id="cbtSubmitNow">Submit test now</button>`;
  const area=$('cbtArea');
  area.querySelectorAll('[data-sub]').forEach(b=>b.onclick=()=>{run.pos=sectionPositions(b.dataset.sub)[0];saveRun();drawTest();});
  area.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{run.pos=Number(b.dataset.go);saveRun();drawTest();});
  area.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{run.picks[run.pos]=Number(b.dataset.choice);saveRun();drawTest();});
  $('cbtPrev').onclick=()=>{run.pos--;saveRun();drawTest();};
  $('cbtNext').onclick=()=>{if(last)confirmSubmit();else{run.pos++;saveRun();drawTest();}};
  $('cbtFlag').onclick=()=>{run.flags[run.pos]=!run.flags[run.pos];saveRun();drawTest();};
  $('cbtSubmitNow').onclick=confirmSubmit;}
function confirmSubmit(){const unanswered=run.picks.filter(x=>x===null).length;if(confirm(`You have ${unanswered} unanswered question(s). Submit this ${run.order.length}-question test?`))submitTest(false);}
function submitTest(auto){if(finished||!run)return;clearInterval(clock);clock=null;
  const per={};SUBJECTS.forEach(s=>per[s]={right:0,total:0,blank:0});const an=loadAnalytics();
  run.order.forEach((qi,pos)=>{const q=questionBank[qi],ok=run.picks[pos]===q.a;per[q.subject].total++;if(ok)per[q.subject].right++;if(run.picks[pos]===null)per[q.subject].blank++;recordAnalytics(an,q,ok);});
  const scores=SUBJECTS.map(s=>Math.round(per[s].right/per[s].total*100)),total=scores.reduce((a,b)=>a+b,0),raw=SUBJECTS.reduce((n,s)=>n+per[s].right,0);
  const previous={...cbtRecord};
  cbtRecord.runs++;cbtRecord.last=raw;cbtRecord.best=Math.max(cbtRecord.best||0,raw);cbtRecord.last400=total;cbtRecord.best400=Math.max(cbtRecord.best400||0,total);cbtRecord.history=[...(cbtRecord.history||[]),total].slice(-10);
  if(!saveChanges({[AN_KEY]:an,'jamb350cbt-v15':cbtRecord,[RUN_KEY]:null})){
    cbtRecord=previous;
    $('cbtArea').innerHTML='<p>Result not saved. Free space, then retry submission.</p><button id="retrySave" class="primary">Retry saving</button>';
    $('retrySave').onclick=()=>submitTest(auto);
    return;
  }
  finished=true;
  const result=SUBJECTS.map((s,i)=>`<div class="progress-subject"><span>${s==='English'?'Use of English':s}</span><b>${scores[i]}/100 <small>(${per[s].right}/${per[s].total})</small></b></div>`).join('');
  run.summary={html:`<div class="lesson-meta">${auto?'TIME EXPIRED':'TEST SUBMITTED'}</div><h3>UTME-style score: ${total}/400</h3><p class="muted">${raw}/${run.order.length} correct · ${run.picks.filter(x=>x===null).length} unanswered. Each subject is converted to 100 and added up. This is an estimate for practice: JAMB’s official scaling can differ.</p><div class="bar"><div style="width:${total/4}%"></div></div>${result}`};
  drawResult();renderProgress();}
function drawResult(){const reviewRows=run.order.map((qi,pos)=>({q:questionBank[qi],pick:run.picks[pos],n:pos+1})).filter(r=>showAllReview||r.pick!==r.q.a);
  $('cbtArea').innerHTML=`${run.summary.html}<h3 style="margin-top:18px">Answer review</h3><p class="muted tiny">${showAllReview?'Showing all questions.':'Showing only questions you missed or skipped.'}</p><button class="secondary" id="toggleReview">${showAllReview?'Show only missed questions':'Show all questions'}</button>${reviewRows.map(({q,pick,n})=>`<div class="cbt-review"><b>${n}. ${q.subject} · ${q.topic}</b>${q.p?`<details><summary>Show passage</summary>${passageHTML(q)}</details>`:''}<p>${q.q}</p><span>${pick===null?'Not answered':`Your answer: ${q.o[pick]}`}</span><br><span>Correct answer: ${q.o[q.a]}</span><p class="muted">${q.e}</p></div>`).join('')||'<p class="muted">You answered every question correctly.</p>'}<button class="primary" id="retryCbt">Take another test</button>`;
  $('toggleReview').onclick=()=>{showAllReview=!showAllReview;drawResult();};$('retryCbt').onclick=()=>{$('cbtArea').hidden=true;$('startCbt').hidden=false;$('startCbt').textContent='Start CBT test';run=null;startNewRun();};}
$('startCbt').onclick=startTest;
if(savedRun())$('startCbt').textContent='Resume CBT test';


// ---------------------------------------------------------------------------
// Topic practice: subject + official-topic filters, weak-topic drill, results feed the analytics.
// ---------------------------------------------------------------------------
let practiceItems=[],practiceIndex=0,practiceScore=0,practiceAnswered=false,practiceLabel='';
function fillTopicSelect(){const s=$('practiceSubject').value,sel=$('practiceTopic');const topics=[...new Set((practicePools.get(s)||[]).map(q=>q.topic))].sort();sel.innerHTML='<option value="All">All topics</option>'+topics.map(t=>`<option value="${encodeURIComponent(t)}">${t}</option>`).join('');sel.disabled=s==='All';}
// One checked key per skill. Use stable IDs so reordering cannot change membership.
const baseSkills = [
  [
    "q19jy0qw-hqqedy",
    "q16a7xk0-14acdge",
    "qxixqvv-1ei0gp5",
    "q1qzbe7w-dqtkxw",
    "qxolfu3-1uzjipb",
    "qapgtaw-1nkvy36",
    "qbzbmb1-n8h25l",
    "ql7c2pp-1lxc48d",
    "qoaaqff-1e80qq1",
    "q195hrbp-ev1qz9",
    "q1oy1ofs-b4h1au",
    "q1obbtqo-jyilk6",
    "q1o2pa57-13d2umd",
    "qpxs4b1-vhcxdv"
  ],
  [
    "qskje4p-7wynjb",
    "q11nywjx-xe04v3",
    "q1oxcjdj-17vfpvz",
    "q54th40-1xb6rtc",
    "qva7qut-1bk62lt",
    "qvpz2zv-1852pjl",
    "q1eyjfq1-tzq8o7",
    "qpucgnt-h9x8vl",
    "q9wro18-71hyxo",
    "qxub4ux-19serqx",
    "qege6o2-1re8obm"
  ],
  [
    "q52bs88-1b3tymi",
    "q1q699gn-1c2evwf",
    "q1trf67g-1j0hwpw",
    "q1o6zets-1xmn6d6",
    "qj38xky-ulof1q",
    "ql6142y-zj7114",
    "q1k4yrgo-m4672m",
    "qe0nruy-11uf9a0",
    "q513c94-138ryng",
    "qnm1zrd-4a2cbv",
    "qaug9x7-z884bh"
  ],
  [
    "q1t0asz2-1togc6o",
    "q195vt9w-7xx8v4",
    "q1lxqtfn-1cpzjfl",
    "q1s0um8z-28njmp",
    "q1crj3t7-1jtnvmd",
    "q7trl7r-dw83y7",
    "q1nemb62-l9vwzg",
    "qi1e4f8-1x39us0",
    "q15y3jzt-1pvacn9",
    "q2sx9zg-13cyn34",
    "q2dsxbw-cswiu0",
    "q1xfbyey-1b87xa8"
  ],
  [
    "qi5snpm-s20heg",
    "q1cth1w1-1rspokt"
  ],
  [
    "q97v815-1rfkoyb",
    "qupjigf-s62n71",
    "qydmggy-yoaaqe",
    "q1ych5d3-7fg5f",
    "q1c6wtiu-d51ck2",
    "q1wd9j30-1an1dk8",
    "q185d4dg-13qlfzg",
    "qjlkp9v-1ur681r",
    "q6p74p1-7aiefh",
    "qf1pm14-8ubxem"
  ],
  [
    "q1nd16h2-1x2ogw",
    "q1xydzh2-wnldiu",
    "qswiwsv-18joh4t",
    "q190txnv-1u1t2gl",
    "q1yjn2o1-v90yx3",
    "q14yvzxj-1l9qlhz",
    "q7ohlvt-1dc5tqt",
    "q1kt7729-14w4dst",
    "q1qe8wdp-1pl5qwj",
    "qoiqajy-1uanzcc",
    "q1tz4s18-3n3j5c",
    "qtws7ux-hk1lt1"
  ],
  [
    "qogewz2-1wyzp0o",
    "q126qrpc-11ws9wm"
  ],
  [
    "q1wj2cls-das0xy",
    "q1up3tzo-gmrswi",
    "q1dsa5c6-1r1hohw"
  ],
  [
    "q4dqwaq-z2zqcc"
  ],
  [
    "q1e28t51-19hbujp",
    "qijq395-1srb023"
  ],
  [
    "qv219en-1wmlko3"
  ],
  [
    "q1qakp7z-vq90ur",
    "qhkb83b-gm0yqf",
    "qoa2bgb-6t5vdr"
  ],
  [
    "qdzv8xs-fh6o44"
  ]
];
const locusSkills=[
  [
    "qrdyf29-12sy75b",
    "qas1npf-xpvii9",
    "qax9klf-1241301",
    "q187uui7-dhgx2p",
    "q1xqoxif-53q4xd",
    "qjzsuf9-14l68gh",
    "quorxuv-1h9rzap",
    "qwqd67h-1mp913l",
    "qfn1a27-ba7re9",
    "q1fhne4z-1dk61m9",
    "q16u4tmf-jnyjjl",
    "q1dukxrf-vg38z5",
    "q1y67jtz-kz0969",
    "q1uspga7-lgap9t",
    "qnzuytz-f9t2sx",
    "q3p5eap-1n5jma1",
    "q1cyh5cd-gf0nen"
  ],
  [
    "q17rpked-l5esqz",
    "qwoe1o4-80egdw",
    "qf1ux7o-1qlaq6g",
    "qpqeifl-1wzt61",
    "q1tauae7-1uoz3b",
    "qsiwua3-2hxfs3",
    "qxfks6y-1ytsmyu",
    "q1kb1b5a-fx1oi",
    "q1arp5d4-1ai6kfk",
    "qazms7x-3vsitt",
    "q2a5df1-1bk1wbp",
    "q839xnz-1gc9xjn",
    "q9f53yw-1178rd0"
  ],
  [
    "qewy2bg-ioyajg",
    "q1rrv6ow-1i2xq6u",
    "q1nmdsuj-ytpyil",
    "q1jnyown-7m6myz",
    "qkqp9s1-1ie599t",
    "q1fny8zu-1arxo1a"
  ],
  [
    "q17eue8x-1b4krij",
    "q1vie5u1-maenrf",
    "q1s20mpb-1qr3gvf",
    "q1kxngn1-rqkg0b",
    "qklbbml-1ore0az",
    "q1k24nin-129e8rv",
    "qqfmbnx-ttdksr",
    "qr40hdp-knkwuj",
    "q1caujz3-1ogh1m3",
    "qvis633-7bdt9n",
    "q1uwtbnj-11wxd4b",
    "qvr08oe-u8lgg2",
    "q15qu7pc-13ef05w"
  ],
  [
    "q1a4o5ab-v134mv",
    "q4ezosr-u0wjcv",
    "q1l34of7-p3tzc1",
    "qy3tli4-1uvll9c",
    "q4uvwtk-pydivw",
    "qds0l7m-1nx900i"
  ],
  [
    "qsdlipr-n7ng8l",
    "q14tk0ke-1gptxla",
    "qmq63uo-pqrqwe",
    "q10si5pf-4htl0v",
    "q1n5o6cc-1d9sd5y",
    "q12b6lge-125pvyi"
  ],
  [
    "qvaehdo-1oc1apk",
    "qztbx8s-12awrqw",
    "qot4464-5fhc6w",
    "q1enafo2-1fzxmta",
    "q1e9le1y-1mmdgoq",
    "q1wnul18-hysgl4",
    "qvfy0z6-xvf5py",
    "qzvgo2m-4kj3u",
    "q144zyul-xgf0b5",
    "q1iocwj4-1pvt4xq"
  ],
  [
    "q1wutxxe-bl3wao"
  ],
  [
    "qvvvly7-1edz1gz"
  ],
  [
    "q7tginq-it1fpc"
  ]
];
// Sample one variant per skill before taking another from the same family.
const forceSkills=[
  [
    "qcyfx57-d9etrl",
    "q1diyw4k-1ypwmam",
    "qqee4k7-6ff8cb",
    "q1mw1myf-1g3lre1",
    "qwt8aub-s7wf4j",
    "q96l1u5-15o4jvh",
    "qs21925-a1br4d",
    "qvmpkif-pi1fab",
    "qgq27hq-1ft8tuc",
    "q1v39yzr-1rynqhv",
    "qy8p5rf-83ybc3",
    "qoud0go-8yixts",
    "q7avcuj-1lsndk3",
    "q1a5gii6-1qmz24i",
    "q4wi8j4-d4fjn8",
    "q1lckxfk-z04whc",
    "q1cfhokp-1mlggep",
    "q1cnqi6s-3rm20g",
    "q1eidw64-3u6q6c",
    "q1udmgpm-14kyg5s",
    "qozepbg-r50mo6",
    "q17wrmuw-1cpuu92",
    "q1ni8oxv-1edm1xv",
    "q1cmwy4p-1bb44ar",
    "q12dlna7-12b4onx",
    "qulo013-1mpn6yd",
    "quxp076-khoyum",
    "q1qkaz4z-127dshh",
    "qxd7yar-1f8zwpv",
    "qof6gow-1ni83yy",
    "q1k23o13-a0ab1j",
    "qk91z2m-df10cs",
    "q1gnokd6-1h4aeuc",
    "q1dsuvf0-1mttggy",
    "q1fban0t-ra3k6r",
    "q6rvdin-102e2zh",
    "qejvnrh-11h1h3x",
    "qhy835d-kwlbqj"
  ],
  [
    "q1nzb5l7-1l76ckv",
    "q12ttd8u-itnfti",
    "q14m662v-m2unpd",
    "q2wema7-1gnzn9p",
    "q1g9ce4r-vvmdj1"
  ],
  [
    "qf6l7b2-17f7i4y",
    "q1gf9ulv-1bd4hnz",
    "qfs1a8o-1dpn9m2"
  ],
  [
    "qvf4j00-1t2lu98",
    "q6v8xoo-139lx8w",
    "qrxmzm5-1sxddjd",
    "q1s14fc8-o8xwvq",
    "qgqe1fc-1ogxjzm",
    "qypjvsd-1o4jh9j",
    "q7cgpbu-1mia3sg",
    "qpvpq5b-1ezoj5z",
    "qxe2jn1-1thkjx7",
    "q9froe2-1pt9qam",
    "qlb72p-l84grb",
    "q1g4ktd9-1a4lytv",
    "qw6vx2w-1k2mejo",
    "q16exogn-1qxvzkt",
    "qnjmf8v-kr255p",
    "q1kfeh53-1is23f9",
    "qh2mudl-obqhxv",
    "qxv493k-1raaevk",
    "q55pegg-14grepq",
    "q1mcyr6u-1omrcgs",
    "q1iy7f8e-39mlko",
    "q7goz7j-16e6lbv",
    "q50yygp-9fmtpv"
  ],
  [
    "q1lu0jy8-13qd3ls",
    "q1j9ncf2-106ekok"
  ],
  [
    "qaqcp5t-1ttbcg9",
    "qj5llmv-v4zwu5"
  ],
  [
    "q1oguq0w-a2qtbi",
    "q1v43anv-1daqu0x"
  ],
  [
    "qdmbgvi-alhj6",
    "q1hc607g-1tbl3og"
  ],
  [
    "q1u5vqsw-rghy30"
  ],
  [
    "q12bc9az-6fgc1z"
  ],
  [
    "qp655uq-lubbc8"
  ],
  [
    "q93q5oe-1b8yi5g"
  ],
  [
    "q1i320vh-1oz4w0v"
  ],
  [
    "qbo1kuj-4k1okx"
  ],
  [
    "qrgoof5-1mkmpwl"
  ]
];
const airSkills=[
  [
    "q1kskj33-pq54qz",
    "q5nlpmo-3qex4c",
    "q1ks14pi-sfyt1o",
    "qfmkweb-90vn3v",
    "q19aurh8-ihwzwc",
    "q1ww3ipe-w63l5s",
    "q1id4pi9-1y2te57"
  ],
  [
    "qd4kzcl-1a56s0v",
    "q9bootx-z9qt5",
    "qzs7iis-1se6zx0",
    "q1uq8yca-rxpzpy",
    "q1oahvvj-16y3l47",
    "q1jiaafm-7vuu"
  ],
  [
    "q9rs5c5-1b1ef7b",
    "q1m23m3j-16th4y3",
    "qfi9kob-ncs5p",
    "qtoo0ou-1jjr168"
  ],
  [
    "q3smgqv-3q8i93",
    "qs6h7y6-wpb7c",
    "q8946rh-u47s39"
  ],
  [
    "qdh5xy4-8no74o",
    "q11qnw7n-folecb"
  ],
  [
    "q5pu6s1-7b9m5j",
    "q1h47tug-1xlub2c",
    "qllw57c-1tyu3b2",
    "q1x9pt76-15go07c",
    "q19w7kbg-1823dim"
  ],
  [
    "q181hbvh-1ybdr0j",
    "quqt6pe-1nyimsc"
  ],
  [
    "q15r0cxq-6upu78"
  ]
];
function skillQueue(topic,indices){
  const groups=topic==='Air'?airSkills:topic==='Force on a current-carrying conductor'?forceSkills:topic==='Loci'?locusSkills:topic==='Number bases and modular arithmetic'?baseSkills:null;
  if(!groups){
    const shuffled=shuffle(indices.slice());
    // Keep the same sentence or construction from occupying two of nine slots.
    if(topic==='Sentence interpretation'){
      const families=[[25,5221,5602],[26,5222,5224,5605],[27,5223],[5225,5227,5604],[5233,5601],[5603,5606]];
      const used=new Set(), unique=[], extras=[];
      for(const id of shuffled){
        const key=families.find(group=>group.includes(id)) || id;
        (used.has(key)?extras:unique).push(id);
        used.add(key);
      }
      return unique.concat(extras);
    }
    const map=examSkillIndex.get(topic);
    if(!map)return shuffled;
    const seen=new Set(),first=[],repeat=[];
    for(const i of shuffled){
      const skill=map.get(i);
      if(!skill || seen.has(skill))repeat.push(i);
      else{first.push(i);seen.add(skill);}
    }
    return first.concat(repeat);
  }
  const allowed=new Set(indices);
  const eligible=groups.map(group=>group.map(id=>slotIndex.get(id)).filter(i=>allowed.has(i))).filter(g=>g.length);
  const first=shuffle(eligible.map(group=>group[Math.floor(Math.random()*group.length)]));
  const used=new Set(first);
  return first.concat(shuffle(indices.filter(i=>!used.has(i))));
}
// Only previously reviewed, fingerprinted practice records are included.
// Rotate skills before reusing a family. Keep full practice available separately.
const reviewedGroups={"Consonants and consonant clusters":{"E03-O02.1":[43,44,55,202,5296,5297,5298,5299,5300,5301,5302,5303,5304,5305,5306,5307,5308,5309,5310,5311,5312,5313,5314,5315,5316,5317,5318,5319,5320,5321,5322,5323,5324,5325,5326,5327,5328,5329,5330,5331,5332,5333,5334,5335,5336,5337,5338,5339,5340,5341,5342,5343,5344,5345,5346,5347,5348,5349,5350,5351,5352,5353,5354,5355,5577,5578,5580,5582],"E03-O02.2":[5579,5581]},"Representation of data":{"M19-O02.2":[93,229,1427,1428,1433,1434,1438,1443,1444,1449,1450,1455,1456,1460,1461,1466,1467,1477,1478,1481,1482,1486,5880,5881,5884],"M19-O02.1":[228,1429,1435,1439,1445,1451,1457,1462,1468,1470,1474,1479,1483],"M19-O02.3":[1430,1436,1440,1446,1452,1458,1463,1471,1475,5882,5883,5885],"M19-O01.3":[1431,1441,1447,1453,1464,1472,1484],"M19-O01.2":[1432,1437,1442,1448,1454,1459,1465,1469,1473,1476,1480,1485],"M19-O02.4":[5886],"M20-O01.1":[5887]},"Measures of location":{"M20-O01.2":[94,1488,1489,1493,1494,1496,1497,1499,1500,1503,1504,1507,1508,1511,1512,1516,1517,1522,1523,1527,1528,1530,1531,1534,1535,1537,1538,1541,1542,1545,1546,5888,5891],"M20-O01.4":[95,1510,1520],"M20-O01.3":[230,1491,1495,1498,1501,1505,1509,1514,1519,1525,1529,1533,1536,1540,1543,5890],"M20-O01.1":[1487,1490,1492,1502,1506,1513,1515,1518,1521,1524,1526,1532,1539,1544,5889],"M20-O01.6":[5892],"M19-O02.3":[5893],"M20-O01.5":[5894],"M20-O02.2":[5895,5896],"M20-O01.7":[5897],"M20-O02.1":[5898]},"Measures of dispersion":{"M21-O01.3":[96,1548,1554,1559,1564,1570,1576,1582,1588,1594,1599,1604,5900,5903],"M21-O01.1":[231,1547,1553,1558,1563,1569,1575,1581,1587,1593,1598,1603,5899,5902],"M21-O01.2":[232,1550,1555,1560,1566,1572,1578,1584,1590,1596,1606,5905],"M21-O01.4":[1549,1565,1571,1577,1583,1589,1595,1600,1605],"M21-O01.5":[1551,1552,1556,1557,1561,1562,1567,1568,1573,1574,1579,1580,1585,1586,1591,1592,1597,1601,1602,5901],"M21-O01.8":[5904,5907],"M21-O01.9":[5906,5909],"M21-O01.7":[5908]},"Quantity of heat":{"P17-O03.1":[116,2567,2568,2573,2574,2579,2580,2584,2585,2590,2591,2595,2600,2601,2605,2606,2610,2611,2614,2615,2619,6032,6034,6036],"P17-O01.1":[262,2571,2577,2583,2588,2598,2612,2617,2621,2626],"P17-O02.1":[263,2569,2575,2581,2586,2592,2596,2602,2607,2620,2625,6033,6035],"P17-O02.2":[2570,2576,2582,2587,2593,2597,2603,2608,2616,2623,6038,6039],"P17-O03.2":[2572,2578,2589,2594,2599,2604,2609,2613,2618,2622,2624],"P17-O01.2":[6037],"P17-O02.3":[6040]},"Change of state":{"P18-O04.1":[117,2627,2630,2638,2640,2642,2647,2649,2651,2658,6041,6043,6044,6046],"P18-O03.1":[264,2631],"P18-O03.2":[265,2632],"P18-O04.2":[2628,2643,2655,2659,6047],"P18-O04.3":[2629,2634,2639,2641,2644,2645,2646,2648,2650,2652,2653,2654,2656,2657,2660,2661,2662,2663,2664,2665,2666],"P18-O02.1":[2633],"P18-O02.2":[2635,6042,6045],"P18-O01.2":[2636],"P18-O01.1":[2637]},"Water":{"C06-O04.1":[156,4238,4239,4240,4241,4242,6322],"C06-O07.1":[157,4255],"C06-O05.1":[322,4248,4249,4251,6319,6323],"C06-O08.1":[4243,4244,4245,4246,4247,6324],"C06-O01.2":[4250],"C06-O06.1":[4252,4253,6320,6321],"C06-O01.1":[4254]},"Environmental pollution":{"C08-O04.1":[160,325,4322,4323,4324,4325,4329,6331,6333,6334],"C08-O03.1":[324,4328],"C08-O02.1":[4316,4317,4318,4319,4320,4321],"C08-O04.2":[4326,4327,4331,6335],"C08-O05.1":[4330,6336],"C08-O01.2":[4332],"C08-O01.1":[4333],"C08-O05.2":[6332]},"Number bases and modular arithmetic":{"M01-O01.1":[60,349,355,361,367,373,379,384,390,396,401],"M01-O03.3":[61,351,357,363,369,375,381,386,392,398,403,5666],"M01-O02.1":[62,347,353,359,365,371,377,382,388,394,400,405,5655,5658],"M01-O02.2":[348,354,360,366,372,378,383,389,395,406,5656],"M01-O01.2":[350,356,362,368,374,380,385,391,397,402,5659],"M01-O03.2":[352,358,364,370,376,387,393,399,404,5665],"M01-O03.1":[5657,5664],"M01-O01.3":[5660],"M01-O01.4":[5661,5663],"M01-O02.4":[5662],"M01-O03.4":[5667,5668]},"Loci":{"M13-O01.2":[85,1069,1076,1083,1092,1096,1099,1102,1111,1113,1115,1117,1119,1121,1124,5828,5832],"M13-O01.4":[218,1067,1074,1081,1090,1094,1107,1110,1112,1114,1116,1120,1125],"M13-O01.3":[219,1072,1079,1104,5829],"M13-O01.1":[1068,1075,1082,1086,1091,1095,1098,1108,1109,1122,1126,5831],"M13-O01.5":[1070,1077,1084,1087,1097,1100],"M13-O01.6":[1071,1078,1088,1103,1105,1123],"M13-O01.7":[1073,1080,1085,1089,1093,1101,1106,1118,5830]},"Force on a current-carrying conductor":{"P36-O01.2":[134,3540,3547,3549,3551,3553,3556,3558,3560,3562,3563,3564,3566,3567,3568,3571,3572,3574,3575,3576,3578,3579,3581,3582,3583,3585,3587,3589,3591,3593,3594,3596,3597,3598,3599,6215,6216,6218],"P36-O01.1":[301,3542,6213,6217],"P36-O02.1":[302,3543],"P36-O07.2":[3541,3546,3548,3550,3552,3554,3555,3557,3559,3561,3565,3569,3570,3573,3577,3580,3584,3586,3588,3590,3592,3595,6220],"P36-O04.1":[3544],"P36-O08.1":[3545],"P36-O07.1":[6214],"P36-O01.3":[6219,6222],"P36-O02.2":[6221]},"Mechanics: spelling and punctuation":{"E02-O03.1":[39,199,4988,4989,4990,4991,4992,4993,4994,4995,4996,4997,4998,4999,5000,5001,5002,5003,5004,5005,5006,5007,5008,5009,5010,5011,5012,5013,5014,5015,5016,5017,5018,5019,5020,5021,5022,5023,5024,5025,5026,5027,5028,5029,5030,5031,5032,5033,5034,5035,5036,5037,5038,5039,5040,5041,5042,5043,5044,5045,5046,5047],"E02-O04.11":[40,5574,5575,5576,6414]},"Air":{"C05-O01.2":[319,4222,4223,4224,4225,6313,6316],"C05-O04.2":[320,4226,4227,4228,4229,4237],"C05-O02.2":[321,4232,6317],"C05-O04.1":[4230,4234],"C05-O01.1":[4231],"C05-O03.2":[4233,4236,6314,6315],"C05-O03.1":[4235],"C05-O02.1":[6318]},"Vowels (monophthongs, diphthongs, triphthongs)":{"E03-O01.1":[41,201,5236,5237,5238,5239,5240,5241,5242,5243,5244,5245,5246,5247,5248,5249,5250,5251,5252,5253,5254,5255,5256,5257,5258,5259,5260,5261,5262,5263,5264,5265,5266,5267,5268,5269,5270,5271,5272,5273,5274,5275,5276,5277,5278,5279,5280,5281,5282,5283,5284,5285,5286,5287,5288,5289,5290,5291,5292,5293,5294,5295,5550,5552,5555],"E03-O01.2":[42,5551,5553,5554]},"Word stress":{"E03-O03.4":[47,48,204,5416,5417,5418,5419,5420,5421,5422,5423,5424,5425,5426,5427,5428,5429,5430,5431,5432,5433,5434,5435,5436,5437,5438,5439,5440,5441,5442,5443,5444,5445,5446,5447,5448,5449,5450,5451,5452,5453,5454,5455,5456,5457,5458,5459,5460,5461,5462,5463,5464,5465,5466,5467,5468,5469,5470,5471,5472,5473,5474,5475,5583,5585,5586,5587,5588],"E03-O03.5":[5584],"E03-O03.6":[5589,5590,6415]},"Rhymes and homophones":{"E03-O03.1":[45,203,5356,5357,5358,5359,5360,5361,5362,5363,5364,5365,5366,5367,5368,5369,5370,5371,5372,5373,5374,5375,5376,5377,5378,5379,5380,5381,5382,5383,5384,5385,5386,5387,5388,5389,5390,5391,5392,5393,5394,5395,5396,5397,5398,5399,5400,5401,5402,5644,5645,5647],"E03-O03.2":[46,5403,5404,5405,5406,5407,5408,5409,5410,5411,5412,5413,5414,5415,5643,5646,5648]},"Emphatic stress":{"E03-O03.5":[49,50,205,5476,5477,5478,5479,5480,5481,5482,5483,5484,5485,5649,5650,5651,5652,5653,5654]},"Variation":{"M06-O01.4":[74,650,657,663,670,676,682,686,691,698,704,5770,5772],"M06-O01.3":[208,648,655,668,674,680,689,696,5767],"M06-O01.1":[209,647,654,661,667,673,679,684,688,695,702],"M06-O01.2":[649,653,656,660,662,666,669,672,675,678,681,685,687,690,694,697,701,703,706,5768,5771],"M06-O02.1":[651,658,664,692,699,5769],"M06-O01.5":[652,659,665,671,677,683,693,700,705,5773],"M06-O02.2":[5774]},"Progression (A.P. and G.P.)":{"M08-O01.4":[76,773,779,785,792,799,805,812,819,5786],"M08-O03.1":[77,772,791,798,804,811,818,824,5785],"M08-O02.1":[212,768,775,781,787,794,801,807,814,821,826,5790,5791],"M08-O01.1":[767,774,780,786,793,800,806,813,820,825,5784],"M08-O01.2":[769,776,782,788,795,808,815,822],"M08-O01.3":[770,777,783,789,796,802,809,816],"M08-O02.2":[771,778,784,790,797,803,810,817,823,5788,5789],"M08-O01.5":[5787]},"Pressure":{"P12-O05.1":[111,2268,2275,2281,2284,2289,2296,2299,2307,2311,2314,2323,2326],"P12-O01.1":[252],"P12-O01.2":[253,2267,2273,2274,2279,2280,2283,2287,2288,2291,2292,2295,2301,2303,2305,2306,2309,2310,2313,2316,2317,2318,2320,2321,2325,6001,6003,6005],"P12-O06.1":[2269,2276,2282,2285,2290,2293,2297,2300,2302,2308,2312,2315,2319,2322,2324,6004],"P12-O07.1":[2270,2277,2294],"P12-O02.1":[2271,2278,2286,2298,2304,6006],"P12-O03.1":[2272,6002],"P12-O02.2":[6007]},"Liquids at rest":{"P13-O03.1":[112,2335,2339,2349,2361,6008,6012],"P13-O01.1":[254,2327,2341,2344,2348,2351,2354,2382],"P13-O02.1":[255,2328,2333,2337,2342,2345,2352,2355,2357,2358,2360,2363,2364,2365,2366,2368,2370,2371,2372,2374,2375,2376,2377,2379,2380,2381,2383,2385,2386],"P13-O02.2":[2329,2331,2334,2338,2346,6009,6010,6011],"P13-O01.2":[2330,2336,2340,2343,2347,2350,2353,2356,2359,2362,2367,2369,2373,2378,2384],"P13-O03.2":[2332]},"Separation of mixtures and purification":{"C01-O06.3":[140,3902,3909,3918,6272],"C01-O02.1":[141,6437],"C01-O06.5":[313,3904,3910,3917,6273],"C01-O06.1":[3900,3911,6271],"C01-O06.2":[3901],"C01-O05.1":[3903],"C01-O06.4":[3905,3907,6275],"C01-O07.1":[3906,3908,3912,6274],"C01-O01.1":[3913],"C01-O04.1":[3914,3915],"C01-O03.1":[3916,3919],"C01-O02.2":[6276,6438]},"Chemistry and industry":{"C18-O05.2":[344,4886,4887],"C18-O03.1":[345,4883,4884],"C18-O02.1":[346,4877,4878,4879,4880,4881,4882,4888,6412],"C18-O05.1":[4885,4890],"C18-O04.2":[4889,6410],"C18-O01.1":[6408],"C18-O02.2":[6409,6411,6413]},"Synonyms":{"E02-O02.1":[15,16,17,18,19,52,56,4891,4892,4893,4894,4895,4896,4897,4898,4899,4900,4901,4902,4903,4904,4905,4906,4907,4908,4909,4910,4911,4912,4913,4914,4915,4916,4917,4918,4919,4920,4921,4922,4923,4924,4925,4926,4927,4928,4929,4930,4931,4932,4933,4934,4935,4936,4937,4938,4939,4940,4941,5591,5592,5593,5594,5595,5596]},"Antonyms":{"E02-O02.2":[20,21,22,23,24,58,4942,4943,4944,4945,4946,4947,4948,4949,4950,4951,4952,4953,4954,4955,4956,4957,4958,4959,4960,4961,4962,4963,4964,4965,4966,4967,4968,4969,4970,4971,4972,4973,4974,4975,4976,4977,4978,4979,4980,4981,4982,4983,4984,4985,4986,4987,5597,5598,5599,5600]},"Binary operations":{"M09-O02.1":[78,829,834,839,847,852,856,860,5793,5796,5797],"M09-O01.1":[213,827,828,832,833,837,838,842,843,845,846,850,851,854,855,858,859,861,862,864,865,867,868,870,871,873,874,876,877,878,879,881,882,884,885,5792,5795],"M09-O02.2":[214,830,835,840,844,848,853,857,863,866,869,872,875,880,883,886],"M09-O01.3":[831,836,841,849,5794],"M09-O01.2":[5798],"M09-O01.4":[5799],"M09-O01.5":[5800]},"Matrices and determinants":{"M10-O03.1":[79,894,905,921,942],"M10-O01.3":[80,889,895,900,906,911,916,922,927,932,937,943,5806],"M10-O02.1":[215,887,892,898,903,909,914,919,925,930,935,940,946,5801,5804],"M10-O02.3":[888,893,899,904,910,915,920,926,931,936,941,5802,5809],"M10-O01.2":[890,896,901,907,912,917,923,928,933,938,944,5808],"M10-O02.2":[891,897,902,908,913,918,924,929,934,939,945,5805,5807],"M10-O01.1":[5803,5810]},"Friction":{"P09-O02.1":[108,247,2087,2088,2090,2092,2093,2095,2097,2098,2099,2100,2101,2102,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,5987,5989,5990,5991],"P09-O04.1":[246,2089,5988],"P09-O02.2":[2091,2096,2103],"P09-O03.1":[2094]},"Elasticity":{"P11-O04.1":[110,2208,2212,2215,2217,2222,2224,2227,2230,2232,2234,2237,2239,2241,2244,2246,2248,2254,2258],"P11-O02.2":[250,251,5999],"P11-O02.1":[2207,2209,2211,2213,2214,2216,2218,2219,2220,2221,2223,2225,2226,2228,2229,2231,2233,2235,2236,2238,2240,2242,2243,2245,2247,2249,2250,2251,2252,2253,2255,2256,2257,2259,2260,2261,2262,2263,2264,2265,2266,5997,5998,6000],"P11-O01.1":[2210]},"Atomic structure and isotopes":{"C04-O04.2":[148,6303,4043,4059,4064,4071,4076,4084,4090,4099],"C04-O07.1":[149,4041,4054,4057,4062,4070,4074,4079,4083,4088,4092,4095,4098],"C04-O03.1":[314,6301,6304,6421,4040,4053,4055,4060,4065,4068,4072,4077,4081,4085,4087,4091,4093,4096],"C04-O06.1":[6302,6306,4044],"C04-O10.1":[6305],"C04-O02.1":[4045,4046,4047,4048],"C04-O02.2":[4049,4052],"C04-O09.1":[4050],"C04-O08.1":[4051],"C04-O04.1":[4042,4058,4063,4067,4075,4080,4086,4089],"C04-O03.2":[4056,4061,4066,4069,4073,4078,4082,4094,4097]},"Periodic table and periodicity":{"C04-O12.1":[150,6290,6293,4113,4119],"C04-O11.1":[315,316,4100,4101,4102,4103,4104,4105,4106,4107,4108,4109,4110,4111],"C04-O11.2":[6289,6294,4117,4118,4120,4121],"C04-O10.2":[6291],"C04-O12.2":[6292,4114],"C04-O12.3":[4115,4116],"C04-O10.1":[4112,4122,4123,4124,4125,4126,4127,4128,4129,4130,4131,4132,4133,4134,4135,4136,4137,4138]},"Sets and Venn diagrams":{"M04-O04.2":[70,207,535,543,550,564,569,576,577,584,585,5732,5734,5738],"M04-O03.1":[206,528,529,536,537,544,545,551,552,557,558,565,570,571,578,579,586],"M04-O02.1":[527,534,542,549,556,563,568,575,583,5729],"M04-O02.2":[530,531,538,539,546,553,559,560,572,580,5730,5742],"M04-O02.3":[532,540,547,554,561,566,573,581,5733],"M04-O04.1":[533,541,548,555,562,567,574,582,5739],"M04-O01.4":[5731],"M04-O04.3":[5735,5737,5740,5745],"M04-O04.4":[5736,5741,5746],"M04-O01.3":[5743],"M04-O03.2":[5744]},"Concord (agreement)":{"E02-O04.8":[30,31,32,51,57,5048,5049,5050,5051,5052,5053,5054,5055,5056,5057,5058,5059,5060,5061,5062,5063,5064,5065,5066,5067,5068,5069,5070,5071,5072,5073,5074,5075,5076,5077,5526,5527,5528,5529,5530,5531]},"Scalars and vectors":{"P03-O03.2":[101,1787,1795,1816,1831,1842,1846,5938],"P03-O02.1":[238,1794,1802,1809,1815,1822,1837,5936],"P03-O05.1":[239,1789,1790,1797,1798,1804,1805,1811,1812,1818,1819,1824,1833,1839,5937],"P03-O03.1":[1788,1796,1803,1810,1817,1823,1827,1832,1838,1843,5941],"P03-O04.1":[1791,1792,1799,1800,1806,1807,1813,1814,1820,1821,1825,1826,1828,1829,1834,1835,1840,1841,1844,1845],"P03-O04.2":[1793,1801,1808,1830,1836,5942],"P03-O03.3":[5939,5944],"P03-O05.2":[5940,5943]},"Chemical bonding and shapes of molecules":{"C04-O13.2":[151,4143,4160,6420],"C04-O16.2":[152,4148,4149,4150,4154,6297,6298],"C04-O16.1":[317,4151,4152,4153],"C04-O13.1":[4139,4140,4141,4142,4144,4145,4146,4147,4157,4159,6295,6296,6299,6300],"C04-O15.1":[4155,4161],"C04-O13.3":[4156,4158]},"Nuclear chemistry":{"C04-O21.1":[153,4164,4173,4176,4179,4181,4184,4187,4190,4193,4196,4199,4201,4204,4207,4209,4212,4215,4220,6309,6311,6312],"C04-O20.1":[154,4162,4172,4174,4177,4180,4182,4185,4188,4191,4194,4197,4200,4202,4205,4208,4210,4213,4216,4218,4221,6307,6310],"C04-O19.1":[318,4165,4166,4167,6308],"C04-O20.2":[4163,4175,4178,4183,4186,4189,4192,4195,4198,4203,4206,4211,4214,4217,4219],"C04-O17.1":[4168,4170],"C04-O22.1":[4169,4171]},"Sentence interpretation":{"E02-O05.1":[25,26,5221,5222,5224,5226,5228,5229,5230,5233,5234,5601,5602,5603,5605,5606],"E02-O05.2":[27,5223,5225,5227,5231,5232,5235,5604]},"Mood, tense, aspect and number":{"E02-O04.6":[33,34,53,5078,5079,5080,5084,5085,5086,5087,5089,5094,5095,5096,5538,5539,5540,5541,5542],"E02-O04.4":[59,198,5081,5083,5091,5092,5093,5543],"E02-O04.5":[5082,5088,5090],"E02-O01.1":[5097]},"Degree and question tags":{"E02-O04.10":[35,36,5098,5099,5100,5101,5102,5103,5104,5105,5106,5107,5108,5109,5110,5111,5112,5113,5114,5115,5116,5117,5118,5131,5132,5133,5608,5610,5611,5612],"E02-O04.9":[37,5119,5120,5121,5122,5123,5124,5125,5126,5127,5128,5129,5130,5607,5609]},"Word classes and their functions":{"E02-O04.3":[38,196,197,5134,5135,5136,5137,5138,5139,5140,5141,5142,5143,5144,5145,5146,5147,5148,5149,5150,5151,5568,5569,5570,5571,5572,5573]},"Clause and sentence patterns":{"E02-O04.1":[193,195,5213,5214,5215,5216,5217,5218,5219,5220,5532,5534,5535,5536],"E02-O04.2":[194,5206,5207,5208,5209,5210,5211,5212,5533,5537]},"Ordinary, figurative and idiomatic usage":{"E02-O01.3":[28,29,200,5152,5153,5154,5155,5156,5157,5158,5159,5160,5161,5162,5163,5164,5165,5166,5167,5168,5169,5170,5171,5172,5173,5174,5175,5176,5177,5178,5179,5180,5181,5182,5183,5184,5185,5546,5547,5548],"E02-O01.2":[5186,5187,5188,5189,5190,5191,5192,5193,5194,5195,5196,5197,5198,5199,5200,5201,5202,5203,5204,5205,5544,5545,5549]},"Application of differentiation":{"M17-O01.4":[91,225,1308,1309,1314,1315,1321,1322,1329,1330,1335,1336,1339,1340,1345,1346,1351,1352,1358,1359,1365,1366,5866,5867],"M17-O01.1":[224,1310,1311,1316,1317,1323,1324,1331,1332,1337,1341,1342,1347,1353,1354,1360,1361,5865],"M17-O01.3":[1307,1313,1320,1328,1334,1338,1344,1350,1357,1364,5864],"M17-O01.5":[1312,1319,1326,1327,1343,1349,1356,1363,5868],"M17-O01.2":[1318,1325,1333,1348,1355,1362,5869]},"Structure of matter and kinetic theory":{"P20-O04.2":[119,2713,2722,2724,2728,2732,6057],"P20-O02.1":[268,2714,2721,6056],"P20-O04.1":[269,2711,2712,2727,2729,2730,2731,6058,6059,6060],"P20-O02.3":[2715,2716,2719,2720],"P20-O02.2":[2717],"P20-O04.4":[2718,2725,2726],"P20-O03.1":[2723]},"Alkanoates, soaps and amines":{"C17-O26.2":[155,4833,4839,4841,4842,4843,4844,4845,4846,4847,4848,4849,4850,4851,6396,6399],"C17-O27.1":[339,4834,4835],"C17-O28.1":[340,4836,4837,6397,6400],"C17-O27.3":[4838],"C17-O26.1":[4840],"C17-O29.2":[6398],"C17-O29.1":[6401,6423]},"Permutation and combination":{"M22-O01.4":[97,1609,1616,1624,1637,1642,1648,1652,1658,1665,5912,5915],"M22-O01.2":[233,1608,1611,1613,1615,1618,1620,1623,1626,1629,1631,1633,1636,1638,1641,1643,1647,1649,1651,1654,1656,1657,1659,1660,1662,1666,5911,5914],"M22-O01.3":[234,1610,1617,1625,1630,1653,1663,5916,5917],"M22-O01.1":[1607,1612,1614,1619,1621,1622,1627,1628,1632,1634,1635,1639,1640,1644,1645,1646,1650,1655,1661,1664,5910,5913],"M22-O01.5":[5918,5919]},"Probability":{"M23-O01.5":[98,1669,1675,1679,1685,1690,1694,1700,1705,1710,1712,1716,1719,5922],"M23-O01.4":[99,1670,1676,1680,1686,1691,1695,1701,1706,1709,1717,1720,1723,1725,5921],"M23-O01.2":[235,1667,1668,1672,1678,1682,1683,1684,1688,1689,1692,1698,1699,1703,1704,1713,1715,1722,1726,5920],"M23-O01.6":[1671,1681,1696,1707,5926],"M23-O01.3":[1673,1674,1677,1687,1693,1697,1702,1708,1711,1714,1718,1721,1724,5924,5925,5927],"M23-O01.1":[5923]},"Heat transfer":{"P21-O05.1":[120,2737,6062,6065],"P21-O06.1":[270],"P21-O04.1":[271,2735,2740,6067],"P21-O02.1":[2733,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760,2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,6064,6066],"P21-O01.1":[2734,2739,6061,6063],"P21-O03.1":[2736]},"Chemical equilibria":{"C14-O02.1":[173,4612,4613,4617,4618,4622,4623,4627,4628,4632,4633,4637,4638,4642,4643,6367,6370],"C14-O02.3":[331,4650],"C14-O01.2":[332,4616,4621,4626,4631,4636,4641,4646,6368],"C14-O02.2":[4614,4615,4619,4620,4624,4625,4629,4630,4634,4635,4639,4640,4644,4645,6369],"C14-O03.2":[4647,4651,4652,4653],"C14-O01.1":[4648,6366,6371],"C14-O03.1":[4649]}};
// Full mock selection also includes new application items. Keep this map
// separate from reviewed practice, which only uses the checked records.
const examSkillIndex=new Map();
for(const [name,skills] of Object.entries(reviewedGroups)){
  const index=new Map();
  for(const [skill,ids] of Object.entries(skills))for(const id of ids)index.set(id,skill);
  examSkillIndex.set(name,index);
}
for(const i of eligibleIds){
  const q=examSlots[i];
  if(q.skill)examSkillIndex.get(q.topic)?.set(i,q.skill);
}
// Only complete passage groups from the fingerprinted English desk review.
const readingLabel='Reviewed English passages';
const readingBlocks=[...englishGroups.values()].filter(block=>
  [5,10].includes(block.length) && block.every(i=>
    (i<15 || (i>=5486 && i<=5525)) &&
    (examSlots[i].topic==='Cloze test')===(block.length===10)));
const reviewedSlots=new Set(readingBlocks.flat());
for(const group of Object.values(reviewedGroups)){
  for(const slots of Object.values(group))for(const i of slots)reviewedSlots.add(i);
}
const formalExpressions=new Set([5153,5166,5167,5172,5174,5178,5180,5181]);
function readingRound(){
  return [5,10].flatMap(size=>{
    const candidates=readingBlocks.filter(block=>block.length===size);
    return candidates[Math.floor(Math.random()*candidates.length)].map(i=>examSlots[i]);
  });
}
$('readingPractice').onclick=()=>{
  practiceItems=readingRound();
  practiceLabel=readingLabel;
  practiceIndex=practiceScore=0;
  drawPractice();
};

function reviewedRound(subject,topic){
  const result=[];
  for(const [name,skills] of Object.entries(reviewedGroups)){
    if(topic!=='All'&&name!==topic)continue;
    for(const group of Object.values(skills)){
      const id=group[Math.floor(Math.random()*group.length)];
      const q=examSlots[id];
      if(subject==='All'||q.subject===subject)result.push(q);
    }
  }
  return result;
}
$('reviewedPractice').onclick=()=>{
  const s=$('practiceSubject').value;
  const t=s==='All'?'All':decodeURIComponent($('practiceTopic').value);
  const round=reviewedRound(s,t);
  if(!round.length){
    const area=$('practiceArea');
    area.hidden=false;
    area.textContent='No reviewed set for this topic yet. Choose All topics or use regular practice.';
    return;
  }
  practiceItems=round;
  practiceLabel='Reviewed keys · '+t;
  practiceIndex=practiceScore=0;
  drawPractice();
};

function startBaseReview(){
  practiceItems=baseSkills.map(ids=>examSlots[slotIndex.get(ids[Math.floor(Math.random()*ids.length)])]);
  practiceLabel='Number bases · checked keys';
  practiceIndex=0;
  practiceScore=0;
  drawPractice();
}
$('baseReview').onclick=startBaseReview;
function startPractice(){const s=$('practiceSubject').value,t=s==='All'?'All':$('practiceTopic').value==='All'?'All':decodeURIComponent($('practiceTopic').value);practiceItems=(practicePools.get(t==='All'?s:s+'::'+t)||[]).slice();practiceLabel=t==='All'?(s==='All'?'All subjects':s):t;practiceIndex=0;practiceScore=0;drawPractice();}
function startDrill(subject,topic){$('practiceSubject').value=subject;fillTopicSelect();$('practiceTopic').value=encodeURIComponent(topic);document.querySelector('.nav-tab[data-tab="practice"]')?.click();startPractice();setTimeout(()=>$('practiceArea').scrollIntoView({behavior:'smooth',block:'start'}),350);}
function weakestTopics(n=3){const an=loadAnalytics();return Object.entries(an.topics).filter(([,v])=>v.total>=2&&v.right<v.total).sort((a,b)=>(a[1].right/a[1].total)-(b[1].right/b[1].total)||b[1].total-a[1].total).slice(0,n).map(([k])=>k);}
function startWeakDrill(){const weak=weakestTopics(3);if(!weak.length){alert('No weak topics yet. Finish a CBT test or some topic practice first, and your weakest topics will appear here.');return;}practiceItems=weak.flatMap(k=>practicePools.get(k)||[]);practiceLabel='Your weakest topics';practiceIndex=0;practiceScore=0;document.querySelector('.nav-tab[data-tab="practice"]')?.click();drawPractice();setTimeout(()=>$('practiceArea').scrollIntoView({behavior:'smooth',block:'start'}),350);}
function drawPractice(){const area=$('practiceArea');area.hidden=false;
  if(!practiceItems.length){area.innerHTML='<p class="muted">No questions match this choice yet.</p>';return;}
  if(practiceIndex>=practiceItems.length){const pct=Math.round(practiceScore/practiceItems.length*100);area.innerHTML=`<h3>Practice session complete</h3><p>${practiceLabel}: you scored ${practiceScore}/${practiceItems.length} (${pct}%).</p><button class="primary" id="restartPractice">Practise again</button>`;$('restartPractice').onclick=()=>{practiceItems=practiceLabel===readingLabel?readingRound():shuffle(practiceItems);practiceIndex=0;practiceScore=0;drawPractice();};return;}
  // Draw one step of a Fisher–Yates permutation only as the learner advances.
  const next=(practiceLabel===readingLabel || practiceLabel==='Number bases · checked keys')?practiceIndex:practiceIndex+Math.floor(Math.random()*(practiceItems.length-practiceIndex));
  [practiceItems[practiceIndex],practiceItems[next]]=[practiceItems[next],practiceItems[practiceIndex]];
  const q=practiceItems[practiceIndex];practiceAnswered=false;
  area.innerHTML=`<div class="lesson-meta">${q.subject.toUpperCase()} · ${q.topic.toUpperCase()} · QUESTION ${practiceIndex+1} OF ${practiceItems.length}</div>${passageHTML(q)}<h3>${q.q}</h3>${q.o.map((o,i)=>`<button class="quiz-option" data-pick="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join('')}<div id="practiceFeedback"></div><div class="lesson-actions"><button class="primary" id="practiceNext" hidden>Next question</button></div>`;
  area.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{if(practiceAnswered)return;practiceAnswered=true;const n=Number(b.dataset.pick),ok=n===q.a;if(ok)practiceScore++;const an=loadAnalytics();recordAnalytics(an,q,ok);saveChanges({[AN_KEY]:an});area.querySelectorAll('[data-pick]').forEach((x,i)=>{x.disabled=true;if(i===q.a)x.classList.add('correct');if(i===n&&!ok)x.classList.add('wrong');});$('practiceFeedback').className='feedback';$('practiceFeedback').textContent=(ok?'Correct. ':'Incorrect. ')+q.e;$('practiceNext').hidden=false;renderProgress();});
  $('practiceNext').onclick=()=>{practiceIndex++;drawPractice();};}
$('startPractice').onclick=startPractice;$('practiceSubject').onchange=fillTopicSelect;$('drillWeak').onclick=startWeakDrill;fillTopicSelect();
document.addEventListener('click',e=>{const l=e.target.closest('[data-learn]');if(l){const [sub,topic]=decodeURIComponent(l.dataset.learn).split('::');openTopicLesson(sub,topic);return;}const b=e.target.closest('[data-drill]');if(!b)return;const [sub,topic]=decodeURIComponent(b.dataset.drill).split('::');startDrill(sub,topic);});
renderSyllabus($('topicSearch').value||'');

// ---------------------------------------------------------------------------
// Focus timer: based on a target time, so it stays accurate when the phone sleeps or the tab is in the background.
// Whole minutes are credited when you pause, reset or finish.
// ---------------------------------------------------------------------------
let remaining=1500,interval=null,running=false,timerEnd=0,creditedMin=0;
function showTimer(){$('timerDisplay').textContent=clockText(remaining);}
const sessionSeconds=()=>Number($('sessionLength').value)*60;
function creditElapsed(){const elapsed=sessionSeconds()-remaining;const due=Math.floor(elapsed/60)-creditedMin;if(due>0){data.minutes+=due;creditedMin+=due;save();}}
function tickTimer(){remaining=Math.max(0,Math.round((timerEnd-Date.now())/1000));showTimer();if(remaining<=0){pauseTimer();creditElapsed();const len=Number($('sessionLength').value);remaining=len*60;creditedMin=0;showTimer();alert('Focus session complete. Your study time has been recorded.');}}
function pauseTimer(){if(running)remaining=Math.max(0,Math.round((timerEnd-Date.now())/1000));clearInterval(interval);interval=null;running=false;showTimer();}
$('sessionLength').onchange=e=>{pauseTimer();creditElapsed();creditedMin=0;remaining=Number(e.target.value)*60;showTimer();};
$('startTimer').onclick=()=>{if(running)return;running=true;timerEnd=Date.now()+remaining*1000;interval=setInterval(tickTimer,500);};
$('pauseTimer').onclick=()=>{pauseTimer();creditElapsed();};
$('resetTimer').onclick=()=>{pauseTimer();creditElapsed();creditedMin=0;remaining=sessionSeconds();showTimer();};
showTimer();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(running)tickTimer();tick();}});

// ---------------------------------------------------------------------------
// Progress dashboard
// ---------------------------------------------------------------------------
function renderProgress(){
  const an=loadAnalytics();
  $('subjectProgress').innerHTML=SUBJECTS.map(s=>{const a=an.subjects[s];const accuracy=a&&a.total?Math.round(a.right/a.total*100):null;const sylName=s==='English'?'Use of English':s;const keys=allTopicKeys.filter(k=>k.startsWith(sylName+'::'));const done=keys.filter(k=>topicDone[k]).length;return `<div class="progress-subject"><span>${sylName}<br><small>${done}/${keys.length} topics studied</small></span><b>${accuracy===null?'No practice yet':accuracy+'% accuracy'}</b></div>`;}).join('');
  const hist=cbtRecord.history||[];
  $('cbtStats').innerHTML=`<div><strong>${cbtRecord.runs||0}</strong><small>tests taken</small></div><div><strong>${cbtRecord.best400!=null?cbtRecord.best400+'/400':'—'}</strong><small>best score</small></div><div><strong>${cbtRecord.last400!=null?cbtRecord.last400+'/400':'—'}</strong><small>latest score</small></div>`;
  const trend=$('scoreTrend');if(trend)trend.innerHTML=hist.length>1?`<h3>Recent CBT scores (out of 400)</h3><div class="trend">${hist.map(v=>`<span style="height:${Math.max(6,v/4)}%" title="${v}"><i>${v}</i></span>`).join('')}</div>`:'';
  const weak=Object.entries(an.topics||{}).filter(([,v])=>v.total>=2).sort((a,b)=>(a[1].right/a[1].total)-(b[1].right/b[1].total)).slice(0,6);
  const el=$('weakTopics');if(el)el.innerHTML=weak.length?weak.map(([k,v])=>{const [s,t]=k.split('::');return `<div class="progress-subject"><span>${s} · ${t}</span><b>${Math.round(v.right/v.total*100)}% <button type="button" class="mini" data-drill="${encodeURIComponent(k)}">Drill</button></b></div>`;}).join(''):'<p class="muted">Complete a CBT or some topic practice to see your weakest topics.</p>';
  const revision=$('revisionList');if(revision){const undone=allTopicKeys.filter(k=>!topicDone[k]);const next=undone.slice(0,8);revision.innerHTML=next.length?next.map(k=>{const [s,g,t]=k.split('::');const n=topicQuestionCount(s,t);return `<div class="progress-subject"><span>${s} · ${t}</span>${n?`<button type="button" class="mini" data-drill="${encodeURIComponent(subjectKey(s)+'::'+t)}">Practise</button>`:'<small>Next to study</small>'}</div>`;}).join('')+`<p class="muted tiny">${undone.length} official topics left to study.</p>`:'<p class="muted">Every official topic is marked studied. Revisit your weak topics and keep taking full CBT tests.</p>';}
}
renderProgress();


// Navigation: explicit tab clicks and swipe gestures use the same page activation path.
(()=>{const keys=['home','learn','practice','progress'],viewport=$('tabViewport'),track=$('tabTrack');let current=0,touchX=0,touchY=0,tracking=false;function paint(){track.style.transform=`translate3d(${-current*25}%,0,0)`;document.querySelectorAll('.nav-tab').forEach((b,i)=>{const active=i===current;b.classList.toggle('active',active);b.setAttribute('aria-current',active?'page':'false');});}function activate(index,hash=true){current=Math.max(0,Math.min(3,index));paint();if(hash)history.replaceState(null,'','#'+keys[current]);}document.querySelectorAll('.nav-tab').forEach(b=>b.addEventListener('click',()=>activate(keys.indexOf(b.dataset.tab))));document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>activate(keys.indexOf(b.dataset.go))));viewport.addEventListener('touchstart',e=>{tracking=false;if(e.touches.length!==1)return;touchX=e.touches[0].clientX;touchY=e.touches[0].clientY;tracking=true;},{passive:true});viewport.addEventListener('touchcancel',()=>{tracking=false;},{passive:true});viewport.addEventListener('touchend',e=>{if(!tracking||!e.changedTouches.length)return;tracking=false;const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25)activate(current+(dx<0?1:-1));},{passive:true});document.addEventListener('keydown',e=>{if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return;if(e.key==='ArrowRight')activate(current+1);if(e.key==='ArrowLeft')activate(current-1);});addEventListener('popstate',()=>{const i=keys.indexOf(location.hash.slice(1));if(i>=0)activate(i,false);});const initial=keys.indexOf(location.hash.slice(1));activate(initial<0?0:initial,false);})();

// Export/import keeps progress portable when changing browser or device.
function downloadBackup(){
  let payload;
  try{payload=makeBackup();}catch(e){storageNotice('Backup failed. '+e.message);return;}
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='jamb-350-progress-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('exportProgress')?.addEventListener('click',downloadBackup);
$('importProgress')?.addEventListener('change',async e=>{
  const file=e.target.files?.[0];
  if(!file)return;
  try{
    const payload=JSON.parse(await file.text());
    const message=['2.7.0','2.8.0'].includes(payload.version)?
      'Replace all progress and your saved exam? The backup deadline stays unchanged.':
      'Replace study progress? This older backup will keep your local saved exam.';
    if(restoreBackup(payload,()=>confirm(message))){
      clearInterval(clock);
      location.reload();
    }
  }catch(err){alert('Restore failed. Your current progress was kept. '+err.message);}
  finally{e.target.value='';}
});

async function checkOffline(repair=false){
  const label=$('networkStatus');
  const controller=navigator.serviceWorker?.controller;
  label.textContent='Checking cache…';
  let ok=false;
  if(controller){
    const channel=new MessageChannel();
    ok=await new Promise(resolve=>{
      const timer=setTimeout(()=>resolve(false),4000);
      channel.port1.onmessage=e=>{clearTimeout(timer);resolve(e.data.ok);};
      controller.postMessage(repair===true?'repair':'offline-status',[channel.port2]);
    });
    channel.port1.close();
  }
  label.textContent=ok?(navigator.onLine?'Offline ready':'Offline · ready'):'Offline unavailable';
  label.dataset.ready=String(ok);
}
if('serviceWorker' in navigator && location.protocol!=='file:'){
  navigator.serviceWorker.addEventListener('controllerchange',checkOffline);
  for(const event of ['online','offline','pageshow','focus']) addEventListener(event,checkOffline);
  addEventListener('load',async()=>{
    const status=$('updateStatus');
    try{
      const reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
      const show=()=>{
        status.textContent=reg.waiting?'Update downloaded. Close all app tabs and reopen to apply it.':
          reg.installing?'Downloading offline files…':'Updates are checked when you open the app online.';
        checkOffline();
      };
      function observe(){
        const worker=reg.installing;
        worker?.addEventListener('statechange',()=>{
          if(worker.state==='redundant'){
            status.textContent='Update incomplete. Reconnect and check again.';
            checkOffline();
          }else show();
        });
        show();
      }
      reg.addEventListener('updatefound',observe);
      observe();
      $('checkUpdates').onclick=async()=>{
        try{
          if($('networkStatus').dataset.ready==='false')await checkOffline(true);
          await reg.update();
          show();
        }catch{status.textContent='Update check failed. Reconnect and try again.';checkOffline();}
      };
    }catch{status.textContent='Offline installation failed. Check your connection.';checkOffline();}
  });
}else checkOffline();
// Used by calc.js. Real UTME: no physical calculators, but a basic on-screen one for the calculation subjects.
// 'full' = study mode, 'basic' = CBT Maths/Physics/Chemistry sections, 'off' = CBT English section.
function calcContext(){if(run&&!finished&&$('cbtArea')&&!$('cbtArea').hidden){const it=qAt(run.pos);return it&&it.subject!=='English'?'basic':'off';}return 'full';}
