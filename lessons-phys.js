'use strict';
/* Physics lessons, one per official UTME topic (v2.4.0). g = 10 m/s² in worked examples. */
const LP=(topic,title,body,example,qs)=>({topic,title,duration:'10–20 min',body,example,questions:qs.map(([q,o,a,e])=>({q,o,a,e}))});

const LESSONS_PHYSICS=[
LP("Measurements and units","Measurements and units",[["Instruments","Length: metre rule (±0.5 mm), vernier calipers (±0.1 mm), micrometer screw gauge (±0.01 mm). Mass: beam or chemical balance. Time: stop-watch, pendulum. Volume: measuring cylinder, displacement for irregular solids."],["Base and derived units","Base SI units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole, candela. Derived: newton N = kg m s⁻², joule J = N m, watt W = J/s, pascal Pa = N/m², hertz Hz = s⁻¹."],["Dimensions","Write quantities with M, L, T: velocity LT⁻¹, acceleration LT⁻², force MLT⁻², energy ML²T⁻², pressure ML⁻¹T⁻². An equation is homogeneous only if both sides have the same dimensions."],["Errors, significant figures, standard form","Percentage error = (uncertainty ÷ measured value) × 100. Write numbers as A × 10ⁿ with 1 ≤ A < 10: 0.00045 = 4.5 × 10⁻⁴. Final answers should not have more significant figures than the data."],["Position, reference frames and graphs","Position is specified relative to an origin and reference direction; coordinates locate a point. Distance is the total path length (scalar), while displacement is the straight-line change in position with direction (vector). A position–time graph has gradient equal to velocity; a curved graph indicates changing velocity. Read scales and units carefully."]],"Check v = u + at: dimensions LT⁻¹ = LT⁻¹ + (LT⁻²)(T) = LT⁻¹ + LT⁻¹. The equation is homogeneous.",[["The dimensions of pressure are ___.",["ML⁻¹T⁻²","MLT⁻²","ML²T⁻²","ML⁻²T⁻¹"],0,"Force (MLT⁻²) ÷ area (L²)."],["0.0072 in standard form is ___.",["7.2 × 10⁻³","7.2 × 10³","72 × 10⁻⁴","0.72 × 10⁻²"],0,"Move the point three places."],["The dimensions of force are ___.",["MLT⁻²","ML²T⁻²","ML⁻¹T⁻²","MT⁻¹"],0,"Force = mass × acceleration, so dimensions are MLT⁻²."],["A vernier reading is 2.36 cm and its zero error is +0.04 cm. The corrected reading is ___.",["2.32 cm","2.40 cm","2.36 cm","2.30 cm"],0,"A positive zero error is subtracted: 2.36 − 0.04 = 2.32 cm."],["A car travels 150 m in 10 s. Its average speed is ___.",["15 m/s","10 m/s","1500 m/s","0.067 m/s"],0,"Average speed=distance/time=150/10=15 m/s."],["A student walks 3 m east and then 4 m west. The magnitude of the displacement is ___.",["1 m","7 m","4 m","3 m"],0,"Taking east as positive, displacement=+3−4=−1 m; magnitude=1 m."],["A position-time graph is a straight line rising uniformly with time. Its gradient represents ___.",["constant velocity","constant acceleration","distance travelled","momentum"],0,"The gradient of a position-time graph is velocity; a constant gradient means constant velocity."],["A micrometer screw gauge has a positive zero error of 0.03 mm. It reads 5.68 mm for a wire. What is the corrected diameter?",["5.65 mm","5.71 mm","5.68 mm","5.03 mm"],0,"For a positive zero error, subtract the error: 5.68−0.03=5.65 mm."],["A length is measured as (20.0 ± 0.2) cm. What is the percentage uncertainty?",["1%","0.1%","2%","10%"],0,"Percentage uncertainty=(0.2/20.0)×100=1%."]]),

LP("Scalars and vectors","Scalars and vectors",[["Definitions","A scalar has magnitude only (mass, speed, time, energy, work). A vector has magnitude and direction (displacement, velocity, acceleration, force, momentum)."],["Adding vectors","Same direction: add. Opposite directions: subtract. At right angles: R = √(a² + b²) with direction tan θ = b/a. In general use the triangle or parallelogram law, or components."],["Resolving","A force F at angle θ to the horizontal has components F cos θ (horizontal) and F sin θ (vertical). Special values: cos 30° = √3/2, sin 30° = ½, cos 60° = ½, cos 45° = sin 45° = 1/√2."],["Relative velocity","Velocity of A relative to B = v_A − v_B (vector subtraction). Same direction: subtract the speeds; opposite directions: add them."]],"Forces of 6 N and 8 N at right angles give R = √(36 + 64) = 10 N.",[["Which is a vector?",["velocity","speed","mass","work"],0,"Velocity has direction."],["A 20 N force acts at 60° to the horizontal. Its horizontal component is ___.",["10 N","17.3 N","20 N","40 N"],0,"20 cos 60° = 10 N."],["A displacement of 6 m east and 8 m north has magnitude ___.",["10 m","14 m","2 m","48 m"],0,"Resultant magnitude=√(6²+8²)=10 m."],["Two forces of 10 N and 10 N act at 120° to each other. Their resultant magnitude is ___.",["10 N","17.3 N","20 N","0 N"],0,"R²=10²+10²+2(10)(10)cos120°=100, so R=10 N."],["A vector of magnitude 10 N makes 30° with the horizontal. Its vertical component is ___.",["5 N","8.66 N","10 N","20 N"],0,"Vertical component=10 sin30°=5 N."],["Two forces of 12 N east and 5 N west act on an object. The resultant is ___.",["7 N east","17 N east","7 N west","17 N west"],0,"Choose east as positive: 12−5=7 N east."],["A boat moves north at 4 m/s relative to the water while the current flows east at 3 m/s. Its speed relative to the bank is ___.",["5 m/s","7 m/s","1 m/s","12 m/s"],0,"The velocities are perpendicular: v=√(4²+3²)=5 m/s."],["A 10 N force acts at 30° above the horizontal. What is its vertical component?",["5 N","5√3 N","10√3 N","8.66 N"],0,"Vertical component=10 sin30°=5 N."],["A vector has components 6 units east and 8 units north. What is its direction north of east?",["53.1°","36.9°","45°","60°"],0,"tanθ=8/6, so θ≈53.1° north of east."]]),

LP('Motion','Motion',[
 ['Linear motion','v = u + at; s = ut + ½at²; v² = u² + 2as; s = ½(u + v)t. Use g = 10 m/s² downwards for free fall. Gradient of a distance–time graph is speed; gradient of a displacement–time (position–time) graph is velocity; gradient of a velocity–time graph is acceleration; signed area under a velocity–time graph is displacement (total area by magnitude gives distance).'],
 ['Projectiles','Horizontal velocity is constant; vertical motion has acceleration g. For launch and landing at the same level, T = 2u sin θ/g; maximum height H = u² sin²θ/2g; range R = u² sin 2θ/g (greatest at 45°). From a height, solve vertical motion separately using sᵧ=uᵧt+½gt² (take downward as positive if convenient); then horizontal distance = uₓt. Do not use the same-level time formula when launch and landing heights differ.'],
 ['Velocity-time graphs and impulse','Gradient of a velocity-time graph is acceleration; signed area gives displacement and total absolute area gives distance. For constant force, impulse J=FΔt=Δp=m(v−u). On a force-time graph, the area under the graph is impulse; use the signed area if direction matters.'],
 ['Newton’s laws, momentum','1) A body stays at rest or in uniform motion unless a net force acts. 2) F = ma, or force = rate of change of momentum. 3) Action and reaction are equal and opposite. Momentum p = mv; impulse = Ft = change in momentum. Momentum is conserved in collisions.'],
 ['Circular motion and SHM','v = ωr; ω = 2π/T; centripetal acceleration a = v²/r; centripetal force F = mv²/r. For SHM, acceleration is proportional to displacement and directed towards the equilibrium position; speed is greatest at equilibrium and zero at the extreme positions.'],
 ['Forced vibration and resonance','A forced vibration occurs when an external periodic force makes a system vibrate. The system vibrates at the driving frequency. Resonance occurs when the driving frequency equals (or is very close to) the system’s natural frequency, producing a large amplitude. Examples include a swing pushed at the right rhythm and a tuning fork causing another fork of the same frequency to vibrate. Excessive resonance can damage structures; damping reduces the amplitude.']
],'Stone thrown up at 20 m/s: H = u²/2g = 400/20 = 20 m; time to the top = u/g = 2 s; total flight 4 s. Projectile from a 20 m cliff with horizontal speed 15 m/s: with g=10 m/s², 20=½gt² gives t=2 s, so horizontal range=15×2=30 m. Impulse example: a 0.2 kg ball changes velocity from 10 m/s east to 5 m/s west; taking east positive, Δp=0.2(−5−10)=−3 kg m/s, so impulse is 3 N s west.',[
 ['A car accelerates from rest at 3 m/s² for 4 s. The distance covered is ___.',['24 m','12 m','48 m','6 m'],0,'½ × 3 × 16.'],
 ['A 2 kg body moves at 5 m/s and hits a 3 kg body at rest; they stick. Their velocity is ___.',['2 m/s','5 m/s','2.5 m/s','1 m/s'],0,'2 × 5 = 5v.'],
 ["A body has initial velocity 5 m/s and accelerates at 2 m/s² for 4 s. Find its final velocity.",["13 m/s","8 m/s","20 m/s","10 m/s"],0,"v=u+at=5+2×4=13 m/s."],
 ["A projectile is launched at 20 m/s at 30° above the horizontal. Taking g=10 m/s², its time of flight is ___.",["2 s","1 s","4 s","√3 s"],0,"T=2u sinθ/g=2×20×0.5/10=2 s."],
 ["A body is projected vertically upward at 30 m/s. Taking g=10 m/s², its maximum height is ___.",["45 m","30 m","90 m","15 m"],0,"At the top v=0; v²=u²−2gh, so h=900/20=45 m."],
 ["A child pushes a swing periodically at its natural frequency. The swing develops a large amplitude because of ___.",["resonance","refraction","diffraction","damping"],0,"At resonance the driving frequency matches the natural frequency, so energy is transferred efficiently and amplitude increases."],
 ["A ball is projected horizontally at 15 m/s from a 20 m cliff. Take g=10 m/s². How far from the foot of the cliff does it land?",["30 m","15 m","20 m","60 m"],0,"Vertical fall: 20=½(10)t², so t=2 s. Horizontal distance=15×2=30 m."],
 ["A 0.2 kg ball changes velocity from 10 m/s east to 5 m/s west. Find the impulse.",["3 N s west","1 N s east","3 N s east","15 N s west"],0,"Take east positive: Δp=0.2(−5−10)=−3 kg m/s, so impulse is 3 N s west."],
 ["A velocity-time graph rises uniformly from 4 m/s to 12 m/s in 5 s. What displacement is represented?",["40 m","20 m","60 m","80 m"],0,"Displacement is the trapezium area: ½(4+12)×5=40 m."],
 ["A force-time graph is triangular, with a base of 4 s and a peak force of 10 N. What impulse does it represent?",["20 N s","40 N s","10 N s","5 N s"],0,"Impulse is the area under the force-time graph: ½×4×10=20 N s."],
 ["A 2 kg object moves at 10 m/s in a circle of radius 5 m. What centripetal force is required?",["40 N","20 N","10 N","100 N"],0,"F=mv²/r=2×10²/5=40 N."],
 ["An object completes one revolution in 4 s. Its angular speed is ___.",["π/2 rad/s","2π rad/s","4π rad/s","π/4 rad/s"],0,"ω=2π/T=2π/4=π/2 rad/s."],
 ["A projectile is launched horizontally at 12 m/s from a 15 m cliff with an upward vertical velocity of 10 m/s. Taking g=10 m/s², how far horizontally does it travel before landing?",["36 m","12 m","24 m","18 m"],0,"Taking upward as positive, vertical displacement is −15=10t−5t²; the positive root is t=3 s, so horizontal distance=12×3=36 m."]]),

LP('Gravitational field','Gravitational field',[
 ['Newton’s law of gravitation','F = Gm₁m₂/r². The force is proportional to each mass and inversely proportional to the square of the distance. Doubling the distance cuts the force to ¼.'],
 ['g and weight','g = GM/R² and varies with height and latitude (greater at the poles). Mass (kg) is constant; weight W = mg (N) changes with g. On the Moon g ≈ 1.6 m/s².'],
 ['Escape velocity','The speed needed to escape a planet is v = √(2GM/R) = √(2gR), independent of the mass of the body. A parking (geostationary) orbit has a period of 24 h and stays above one point on the equator.'],
 ['Gravitational potential and conservative fields','Gravitational potential V is the work done per unit mass in bringing a small test mass from infinity to a point: V = −GM/r (J kg⁻¹). Gravitational potential energy U = mV = −GMm/r. Gravity is a conservative field: work done depends only on initial and final positions, not the path; the work around a closed path is zero. The field strength is related to the rate of change of potential with distance.'],
 ['Variation of g and synchronous orbit','At height h above a spherical planet, g_h = GM/(R+h)² = g[R/(R+h)]². A geostationary satellite must move in a circular orbit above the equator, in the same direction as Earth’s rotation, with a period equal to one sidereal day; it then appears fixed above one point.'],
 ['Weightlessness','Astronauts feel weightless in orbit because they and the spacecraft are in free fall together, not because gravity is zero.']
],'A planet with 4 times Earth’s mass and 2 times its radius: g′ = 4/2² g = g.',[
 ['If the distance between two masses doubles, the force becomes ___ of the original.',['1/4','1/2','2 times','4 times'],0,'Inverse square law.'],
 ['The escape velocity of a planet depends on ___.',['its mass and radius','the mass of the body','the angle of launch','the shape of the body'],0,'v = √(2GM/R).'],
 ["An object weighs 60 N where g=10 m/s². Its mass is ___.",["6 kg","600 kg","50 kg","10 kg"],0,"m=W/g=60/10=6 kg."],
 ["A planet has the same mass as Earth but twice Earth's radius. Its surface gravitational field strength is ___.",["g/4","g/2","2g","4g"],0,"g=GM/R²; doubling R reduces surface g to one quarter."],
 ["At a height equal to Earth's radius above its surface, gravitational field strength is ___.",["g/4","g/2","g/8","2g"],0,"Distance from Earth's centre is 2R; g'∝1/(2R)²=g/4."],
 ["The gravitational potential at distance r from a mass M is ___.",["−GM/r","GM/r²","−GMr","GMm/r"],0,"Gravitational potential is potential energy per unit mass: V=−GM/r."],
 ["A gravitational field is conservative because the work done by gravity between two points ___.",["is independent of the path","depends on the route taken","is always zero","increases with path length"],0,"For a conservative field, work depends only on the endpoints; work around a closed path is zero."]]),

LP("Equilibrium of forces","Equilibrium of forces",[["Conditions","A body is in equilibrium if the resultant force is zero (translational) and the resultant moment about any point is zero (rotational). For three forces use the triangle of forces or Lami’s theorem: F₁/sin α = F₂/sin β = F₃/sin γ."],["Moments and couples","Moment = force × perpendicular distance from the pivot (N m). Principle of moments: sum of clockwise moments = sum of anticlockwise moments. A couple has equal and opposite parallel forces; its moment = F × d."],["Centre of gravity and stability","The centre of gravity is the point where the weight acts. Stable: the body returns when displaced (centre of gravity rises). Unstable: it falls over (centre of gravity falls). Neutral: it stays in the new position."],["Method","Choose a pivot, list upward and downward forces, take moments, and solve. Remember the weight of a uniform rule acts at its centre (50 cm mark)."]],"A 30 N load 30 cm left of the pivot balances F at 20 cm right: 30 × 30 = F × 20, so F = 45 N.",[["A 20 N force acts 0.5 m from a pivot. Its moment is ___.",["10 N m","40 N m","20 N m","0.5 N m"],0,"20 × 0.5."],["A cone standing on its point is in ___ equilibrium.",["unstable","stable","neutral","no"],0,"Any tilt lowers the centre of gravity."],["Two perpendicular forces of 3 N and 4 N act at a point. Their resultant is ___.",["5 N","7 N","12 N","1 N"],0,"R=√(3²+4²)=5 N."],["A uniform beam is in equilibrium under three vertical forces. If 40 N acts upward and 15 N downward, the other downward force is ___.",["25 N","55 N","15 N","40 N"],0,"For zero resultant force, total upward force equals downward force: 40=15+F."],["Three coplanar forces keep a particle in equilibrium. Their vector sum is ___.",["zero","equal to the largest force","always vertical","always horizontal"],0,"Equilibrium requires zero resultant force."],["Three forces of 6 N, 8 N and 10 N keep a particle in equilibrium. The angle opposite the 10 N force in the force triangle is ___.",["90°","60°","45°","120°"],0,"The 6-8-10 force triangle is right-angled because 6²+8²=10²."],["In Lami’s theorem, each force is divided by the sine of the angle ___.",["between the other two forces","between that force and the horizontal","between that force and the vertical","between that force and the resultant"],0,"Each force is opposite the angle between the other two forces: F₁/sinα=F₂/sinβ=F₃/sinγ."]]),

LP('Work, energy and power','Work, energy and power',[
 ['Definitions','Work = force × distance in the direction of the force (joule). Energy is the capacity to do work. Power = work ÷ time (watt); also P = Fv. 1 kWh = 3.6 × 10⁶ J.'],
 ['Forms and conservation','Kinetic energy ½mv²; potential energy mgh; elastic energy ½ke². Energy is conserved: a falling body gains K.E. equal to the P.E. it loses, so v = √(2gh). Efficiency = useful output ÷ input × 100%.'],
 ['Energy and society','Renewable: solar, wind, hydro, biomass. Non-renewable: coal, crude oil, natural gas, nuclear fuel. Burning fossil fuels adds CO₂ (global warming, greenhouse effect); oil spillage pollutes land and water. Dams store water to turn turbines (hydroelectric power); a solar panel converts sunlight to electricity.'],
 ['Nuclear and solar energy','Nuclear fission splits heavy nuclei and releases energy via E = Δmc². Solar collectors absorb heat radiation for water heating.']
],'A pump lifts 200 kg through 15 m in 20 s: P = 200 × 10 × 15 ÷ 20 = 1,500 W.',[
 ['The kinetic energy of a 4 kg body moving at 3 m/s is ___.',['18 J','12 J','36 J','6 J'],0,'½ × 4 × 9.'],
 ['Which is a renewable source of energy?',['wind','coal','crude oil','natural gas'],0,'Wind is naturally replenished.'],
 ["A force of 20 N moves an object 3 m in its direction. Work done is ___.",["60 J","23 J","6.7 J","17 J"],0,"W=Fs=20×3=60 J."],
 ["A machine converts 600 J of input energy into 450 J of useful output. Its efficiency is ___.",["75%","80%","25%","133.3%"],0,"Efficiency=(useful output/input)×100=450/600×100=75%."],
 ["A force increases uniformly from 0 to 10 N while a body moves 4 m. Work done is ___.",["20 J","40 J","10 J","80 J"],0,"Work is area under the force-distance graph: triangle area=½×4×10=20 J."]]),

LP('Friction','Friction',[
 ['Types','Static friction opposes the start of motion and rises to a maximum (limiting friction). Dynamic (sliding) friction acts when sliding occurs and is usually smaller. Rolling friction is smaller still.'],
 ['Coefficient','Limiting friction F = μR, where R is the normal reaction. On a horizontal surface R = mg. On a slope that is just about to slip, tan θ = μ.'],
 ['Advantages and reduction','Friction lets us walk, grip and brake. It wastes energy as heat and causes wear. Reduce it by lubrication, polishing, ball bearings or streamlining. Viscosity is the internal friction of a fluid; terminal velocity is reached when drag equals weight (Stokes’ law: F = 6πηrv).'],
 ['Steps','Draw the forces, find R, then use F = μR to find the friction or the force needed to start motion.']
],'A 5 kg block with μ = 0.4: R = 50 N; limiting friction = 0.4 × 50 = 20 N.',[
 ['A body of weight 50 N needs 20 N to start sliding. μ is ___.',['0.4','2.5','0.25','4'],0,'20/50.'],
 ['Friction is reduced by ___.',['lubrication','roughening the surface','adding load','using sandpaper'],0,'A lubricant separates the surfaces.'],
 ["A body has coefficient of limiting friction 0.4 and normal reaction 50 N. Limiting friction is ___.",["20 N","125 N","50.4 N","10 N"],0,"F=μR=0.4×50=20 N."],
 ["A 10 kg block rests on a horizontal surface where μ=0.3. Taking g=10 m/s², the limiting friction is ___.",["30 N","3 N","100 N","300 N"],0,"R=mg=100 N; F=μR=0.3×100=30 N."],
 ["A 5 kg block is pulled on a horizontal surface with normal reaction 50 N. If limiting friction is 15 N, the coefficient of friction is ___.",["0.3","3.0","0.15","0.75"],0,"μ=F/R=15/50=0.3."]]),

LP('Simple machines','Simple machines',[
 ['Definitions','Mechanical advantage M.A. = load ÷ effort. Velocity ratio V.R. = distance moved by effort ÷ distance moved by load. Efficiency = M.A./V.R. × 100%.'],
 ['Types and V.R.','Lever: V.R. = effort arm ÷ load arm. Pulley system: V.R. = number of rope sections supporting the load. Inclined plane: V.R. = length of slope ÷ vertical height. Screw jack and wheel-and-axle: V.R. = circumference ratio.'],
 ['Efficiency is always below 100%','Friction and the weight of moving parts mean the actual M.A. is less than V.R. A lubricated machine has higher efficiency.'],
 ['Worked method','Find M.A. from the forces, V.R. from the geometry, then efficiency.']
],'Load 400 N, effort 100 N, V.R. 5: M.A. = 4; efficiency = 4/5 × 100 = 80%.',[
 ['A pulley system has 4 supporting ropes. Its V.R. is ___.',['4','3','5','8'],0,'V.R. equals the number of supporting sections.'],
 ['A load of 300 N is lifted by an effort of 100 N in a machine of V.R. 4. The efficiency is ___.',['75%','25%','133%','80%'],0,'M.A. = 3; 3/4.'],
 ["A machine has mechanical advantage 4 and velocity ratio 5. Its efficiency is ___.",["80%","125%","20%","45%"],0,"Efficiency=MA/VR×100=4/5×100=80%."],
 ["A machine has a velocity ratio of 6 and efficiency of 75%. Its mechanical advantage is ___.",["4.5","8","6.75","0.125"],0,"Efficiency=MA/VR; MA=0.75×6=4.5."],
 ["A machine has mechanical advantage 3 and velocity ratio 5. Its efficiency is ___.",["60%","150%","40%","8%"],0,"Efficiency=MA/VR×100=3/5×100=60%."]]),

LP('Elasticity','Elasticity',[
 ['Hooke’s law','The extension e is proportional to the applied force F up to the elastic limit: F = ke, where k is the spring constant (N/m). Beyond the elastic limit the material is permanently deformed (plastic).'],
 ['Stress, strain, Young’s modulus','Stress = F/A (Pa); strain = extension/original length; Young’s modulus Y = stress/strain = FL/(Ae). The area under a force–extension graph is the work done: ½Fe = ½ke².'],
 ['Force–extension curves','The graph is straight to the limit of proportionality, then curves; yield point, then breaking point. A spring balance uses Hooke’s law to measure force.'],
 ['Method','Convert cm to m and mm² to m². Use ½ke² for energy stored.']
],'A spring of k = 200 N/m is stretched 5 cm: E = ½ × 200 × 0.05² = 0.25 J.',[
 ['A spring extends 2 cm under 10 N. The spring constant is ___.',['500 N/m','5 N/m','20 N/m','200 N/m'],0,'10/0.02.'],
 ['Young’s modulus is defined as ___.',['stress ÷ strain','strain ÷ stress','force × area','load ÷ extension'],0,'Y = stress/strain.'],
 ["A spring of force constant 200 N/m is extended by 0.05 m. The applied force is ___.",["10 N","4,000 N","250 N","0.25 N"],0,"Hooke’s law F=kx=200×0.05=10 N."],
 ["A wire of original length 2 m extends by 1 mm under a stress of 2×10⁷ Pa. Its Young's modulus is ___.",["4×10¹⁰ Pa","2×10¹⁰ Pa","4×10⁷ Pa","1×10¹⁰ Pa"],0,"Strain=0.001/2=5×10⁻⁴; Y=stress/strain=2×10⁷/(5×10⁻⁴)=4×10¹⁰ Pa."],
 ["A spring extends 4 cm under a force of 8 N. Assuming Hooke's law, the force needed for 7 cm extension is ___.",["14 N","12 N","16 N","7 N"],0,"F∝x; F=8×7/4=14 N."]]),

LP('Pressure','Pressure',[
 ['Definition','Pressure = force ÷ area (pascal, Pa = N/m²). The same force on a smaller area gives more pressure (a sharp knife).'],
 ['Pressure in liquids','P = ρgh (density × g × depth); it acts equally in all directions and increases with depth. Total pressure = atmospheric + ρgh. Pascal’s principle: pressure applied to an enclosed liquid is transmitted equally, so a hydraulic press gives F₂ = F₁ × A₂/A₁.'],
 ['Atmospheric pressure','About 1.0 × 10⁵ Pa (76 cm of mercury). It is measured by a mercury barometer (height of the column), an aneroid barometer, and gas pressure by a manometer. It falls with altitude, so a barometer can act as an altimeter.'],
 ['Steps','Convert units, choose the formula, substitute, and check the units.']
],'Pressure at 10 m depth in water: 1000 × 10 × 10 = 1.0 × 10⁵ Pa (plus 1.0 × 10⁵ Pa atmospheric).',[
 ['A 500 N force acts on 0.25 m². The pressure is ___.',['2,000 Pa','125 Pa','500 Pa','200 Pa'],0,'500/0.25.'],
 ['Atmospheric pressure ___ as altitude increases.',['decreases','increases','is constant','doubles'],0,'There is less air above.'],
 ["A force of 100 N acts normally on an area of 0.02 m². Find the pressure.",["5,000 Pa","2,000 Pa","500 Pa","50 Pa"],0,"P=F/A=100/0.02=5,000 Pa."],
 ["A hydraulic press has piston areas 5 cm² and 200 cm². What effort balances a 4,000 N load on the larger piston?",["100 N","400 N","1,000 N","16,000 N"],0,"F₁/A₁=F₂/A₂; F₁=4000×5/200=100 N."],
 ["A pressure of 2000 Pa acts on an area of 0.5 m². The force is ___.",["1000 N","4000 N","200 N","100 N"],0,"P=F/A, so F=PA=2000×0.5=1000 N."]]),

LP('Liquids at rest','Liquids at rest',[
 ['Density and relative density','Density = mass ÷ volume (kg/m³). Relative density = density of substance ÷ density of water = mass of substance ÷ mass of equal volume of water.'],
 ['Archimedes’ principle','The upthrust on a body in a fluid equals the weight of the fluid displaced: U = ρVg. Apparent weight in liquid = weight in air − upthrust.'],
 ['Floating','A body floats when its weight equals the upthrust (law of flotation): it displaces its own weight of liquid. Fraction submerged = density of body ÷ density of liquid. Ships float because their shape displaces enough water; a hydrometer measures density.'],
 ['Method','Draw the forces, equate upthrust to weight for floating bodies, or subtract the readings for immersed ones.']
],'A body weighs 10 N in air and 6 N in water: upthrust = 4 N; volume = 4/(1000 × 10) = 4 × 10⁻⁴ m³.',[
 ['A block of density 600 kg/m³ floats in water. The fraction submerged is ___.',['3/5','2/5','1/2','5/3'],0,'600/1000.'],
 ['Upthrust equals ___.',['the weight of fluid displaced','the weight of the body','the volume of the body','the density of the liquid'],0,'Archimedes’ principle.'],
 ["A body displaces 0.02 m³ of water. Taking water density as 1,000 kg/m³ and g=10 m/s², the upthrust is ___.",["200 N","20 N","2,000 N","0.2 N"],0,"Upthrust=ρgV=1000×10×0.02=200 N."],
 ["A cube of side 0.1 m is fully immersed in water. Taking ρ=1000 kg/m³ and g=10 m/s², the upthrust is ___.",["10 N","1 N","100 N","0.1 N"],0,"Displaced volume=0.1³=0.001 m³; U=ρgV=10 N."],
 ["A body floats in water with 60% of its volume submerged. Its average density is ___.",["600 kg/m³","1000 kg/m³","400 kg/m³","1667 kg/m³"],0,"For floating, density ratio equals submerged fraction: 0.60×1000=600 kg/m³."]]),

LP('Temperature and its measurement','Temperature and its measurement',[
 ['Scales','Celsius (°C), Kelvin (K) and Fahrenheit (°F). T(K) = θ(°C) + 273; F = 9C/5 + 32. A change of 1 K equals a change of 1 °C.'],
 ['Fixed points and calibration','Lower fixed point (ice point) 0 °C, upper fixed point (steam point) 100 °C. For a thermometer, θ = (X_θ − X₀)/(X₁₀₀ − X₀) × 100, where X is the thermometric property.'],
 ['Types','Liquid-in-glass (mercury, alcohol), clinical (constriction), resistance thermometer, thermocouple, optical pyrometer (very high temperatures, no contact). Mercury is opaque, expands evenly and conducts heat well.'],
 ['Method','Always convert to kelvin before using gas laws.']
],'Column 25 mm at 0 °C, 175 mm at 100 °C, 70 mm now: θ = 45/150 × 100 = 30 °C.',[
 ['27 °C in kelvin is ___.',['300 K','246 K','273 K','327 K'],0,'27 + 273.'],
 ['Which thermometer measures a furnace temperature?',['optical pyrometer','clinical thermometer','alcohol thermometer','mercury thermometer'],0,'It needs no contact.'],
 ["Convert 27°C to kelvin.",["300 K","246 K","27 K","310 K"],0,"T(K)=θ(°C)+273=300 K."],
 ["A thermometer reads 20 mm at 0°C and 120 mm at 100°C. A reading of 65 mm corresponds to ___.",["45°C","55°C","65°C","35°C"],0,"θ=(65−20)/(120−20)×100=45°C."],
 ["A temperature rise of 25°C is equivalent to a rise of ___.",["25 K","298 K","−248 K","45 K"],0,"A temperature interval has the same numerical value in Celsius and kelvin."]]),

LP('Thermal expansion','Thermal expansion',[
 ['Solids','ΔL = αLΔθ (α = linear expansivity). Area expansivity β ≈ 2α and cubic expansivity γ ≈ 3α. Uses and problems: gaps in railway lines, bridges with rollers, bimetallic strips in thermostats.'],
 ['Liquids','Liquids have only volume expansion. The real expansivity exceeds the apparent expansivity (the container expands too): γ_real = γ_apparent + γ_container.'],
 ['Anomalous expansion of water','Water contracts as it warms from 0 °C to 4 °C, so its density is greatest at 4 °C. Ice floats and lakes freeze from the top, so aquatic life survives.'],
 ['Method','Convert mm to m and keep α’s power of ten (10⁻⁵ K⁻¹).']
],'A 2 m rod, α = 1.2 × 10⁻⁵, heated by 50 K: ΔL = 1.2 × 10⁻⁵ × 2 × 50 = 1.2 mm.',[
 ['The cubic expansivity of a solid is about ___ times its linear expansivity.',['3','2','1','6'],0,'γ ≈ 3α.'],
 ['Water has its greatest density at ___.',['4 °C','0 °C','100 °C','−4 °C'],0,'Anomalous expansion.'],
 ["A 2 m rod has linear expansivity 2×10⁻⁵ K⁻¹. Find its extension for a 50 K rise.",["0.002 m","0.02 m","0.0002 m","0.2 m"],0,"ΔL=αLΔT=2×10⁻⁵×2×50=0.002 m."],
 ["A metal rod of length 1.5 m and expansivity 2×10⁻⁵ K⁻¹ is heated by 40 K. Its increase in length is ___.",["1.2 mm","12 mm","0.12 mm","3 mm"],0,"ΔL=αLΔT=2×10⁻⁵×1.5×40=0.0012 m=1.2 mm."],
 ["A brass rod expands by 0.2 mm when heated through 50 K. Its expansion for 100 K (same conditions) is ___.",["0.4 mm","0.2 mm","0.1 mm","1.0 mm"],0,"Linear expansion is proportional to temperature change; doubling ΔT doubles ΔL."]]),

LP('Gas laws','Gas laws',[
 ['The three laws','Boyle (constant T): PV = constant. Charles (constant P): V/T = constant. Pressure law (constant V): P/T = constant. T must be in kelvin. Absolute zero is −273 °C.'],
 ['Combined and ideal gas','P₁V₁/T₁ = P₂V₂/T₂ and PV = nRT (R = 8.31 J/mol K). At s.t.p. (273 K, 1 atm) one mole occupies 22.4 dm³. Van der Waals’ equation corrects for molecular volume and attractions in a real gas.'],
 ['Graphs','P–V for Boyle is a hyperbola; V–T (kelvin) for Charles is a straight line through the origin.'],
 ['Method','Convert °C to K, state what is constant, choose the law, and solve.']
],'600 cm³ at 27 °C heated to 127 °C at constant pressure: V = 600 × 400/300 = 800 cm³.',[
 ['A gas at 2 atm is compressed isothermally from 600 cm³ to 300 cm³. The new pressure is ___.',['4 atm','1 atm','2 atm','8 atm'],0,'P₁V₁ = P₂V₂.'],
 ['At constant volume, a gas at 300 K and 1 atm is heated to 600 K. The pressure is ___.',['2 atm','0.5 atm','1 atm','4 atm'],0,'P ∝ T.'],
 ["A gas at 100 kPa occupies 2 L at constant temperature. What pressure will it exert at 1 L?",["200 kPa","50 kPa","100 kPa","400 kPa"],0,"Boyle’s law: P₁V₁=P₂V₂; P₂=200 kPa."],
 ["A gas occupies 500 cm³ at 27°C. At constant pressure, its volume at 127°C is ___.",["666.7 cm³","550 cm³","750 cm³","333.3 cm³"],0,"Charles' law: V₂=500×400/300=666.7 cm³."],
 ["A gas at 27°C is heated at constant volume to 127°C. If its initial pressure is 90 kPa, the final pressure is ___.",["120 kPa","90 kPa","300 kPa","180 kPa"],0,"P₂/P₁=T₂/T₁=400/300; P₂=90×4/3=120 kPa."]]),

LP('Quantity of heat','Quantity of heat',[
 ['Heat capacity and specific heat capacity','Heat is energy transferred because of a temperature difference. Q = mcΔθ. Heat capacity = mc (J/K). For water c = 4200 J/kg K.'],
 ['Methods','Method of mixtures: heat lost by hot body = heat gained by cold body. Electrical method: Pt = mcΔθ. Newton’s law of cooling: the rate of cooling is proportional to the temperature excess over the surroundings.'],
 ['Steps','Convert grams to kg, write heat lost = heat gained (for mixtures), and solve for the unknown.'],
 ['Check','Equal masses of the same liquid at different temperatures mix at the average temperature.']
],'A 1,000 W heater warms 1 kg of water by 50 °C: t = 1 × 4200 × 50/1000 = 210 s.',[
 ['Heat needed to raise 0.5 kg of water by 40 °C (c = 4200 J/kg K) is ___.',['84,000 J','8,400 J','42,000 J','210,000 J'],0,'0.5 × 4200 × 40.'],
 ['100 g of water at 80 °C is mixed with 100 g at 20 °C. The final temperature is ___.',['50 °C','40 °C','60 °C','100 °C'],0,'The average.'],
 ["How much heat raises 0.5 kg of water by 10 K? (c=4,200 J kg⁻¹ K⁻¹)",["21,000 J","2,100 J","42,000 J","210 J"],0,"Q=mcΔT=0.5×4200×10=21,000 J."],
 ["A 0.2 kg metal at 100°C is placed in 0.3 kg water at 20°C. If the final temperature is 25°C and water c=4200 J kg⁻¹ K⁻¹, the metal's specific heat capacity is ___.",["420 J kg⁻¹ K⁻¹","840 J kg⁻¹ K⁻¹","210 J kg⁻¹ K⁻¹","1260 J kg⁻¹ K⁻¹"],0,"Heat gained by water=0.3×4200×5=6300 J. Thus c=6300/(0.2×75)=420 J kg⁻¹ K⁻¹."],
 ["How much heat is needed to raise the temperature of 2 kg of water by 5 K? (c=4200 J kg⁻¹ K⁻¹)",["42,000 J","21,000 J","8,400 J","4,200 J"],0,"Q=mcΔT=2×4200×5=42,000 J."]]),

LP('Change of state','Change of state',[
 ['Latent heat','Latent heat is the heat absorbed or released in a change of state at constant temperature: Q = ml. Water: l_f = 3.4 × 10⁵ J/kg (fusion), l_v = 2.26 × 10⁶ J/kg (vaporisation).'],
 ['Melting, evaporation, boiling','Melting: solid to liquid at the melting point. Evaporation happens at the surface at any temperature. Boiling occurs throughout the liquid when the saturated vapour pressure equals the external pressure. Raising the pressure raises the boiling point; dissolved impurities lower the freezing point and raise the boiling point.'],
 ['Applications','A refrigerator uses the latent heat of evaporation of a volatile liquid; a pressure cooker raises the boiling point; steam burns are worse because condensation releases latent heat.'],
 ['Method','Split a problem into stages: heat to the melting point, melt, heat the liquid, boil, and add the heats.']
],'0.1 kg of ice at 0 °C to water at 40 °C: 0.1 × 3.4 × 10⁵ + 0.1 × 4200 × 40 = 34,000 + 16,800 = 50,800 J.',[
 ['The heat required to melt 0.2 kg of ice at 0 °C (l = 3.4 × 10⁵ J/kg) is ___.',['6.8 × 10⁴ J','3.4 × 10⁴ J','6.8 × 10⁵ J','1.7 × 10⁶ J'],0,'0.2 × 3.4 × 10⁵.'],
 ['During boiling, the temperature of a pure liquid ___.',['stays constant','rises steadily','falls','doubles'],0,'Heat supplied becomes latent heat.'],
 ["Calculate the heat needed to melt 0.2 kg of ice at 0°C. (Specific latent heat=3.34×10⁵ J/kg)",["66,800 J","668 J","167,000 J","33,400 J"],0,"Q=mL=0.2×3.34×10⁵=66,800 J."],
 ["How much heat is required to melt 0.5 kg of ice at 0°C? (Specific latent heat of fusion = 3.36×10⁵ J/kg.)",["1.68×10⁵ J","6.72×10⁵ J","3.36×10⁵ J","1.68×10⁴ J"],0,"Q=mL=0.5×3.36×10⁵=1.68×10⁵ J."],
 ["During boiling at constant pressure, the temperature of a pure liquid ___.",["remains constant while it changes state","rises continuously","falls to zero","depends on the amount of liquid"],0,"Added heat supplies latent heat for the change of state rather than raising temperature."]]),

LP('Vapours','Vapours',[
 ['Saturated and unsaturated vapour','A vapour is saturated when it is in equilibrium with its liquid; its pressure is then the saturated vapour pressure (SVP), which rises quickly with temperature and does not depend on volume. Boiling occurs when SVP = external pressure.'],
 ['Humidity','Dew point is the temperature at which the air becomes saturated. Relative humidity = actual vapour pressure ÷ SVP at the same temperature × 100%. Dew, mist, fog and clouds form when air cools below its dew point.'],
 ['Hygrometry','A wet-and-dry bulb hygrometer gives the humidity from the difference of its two thermometers; the greater the difference, the drier the air. SVP can be found by the barometer-tube method.'],
 ['Method','Use relative humidity = e/E × 100%.']
],'Vapour pressure 12 mmHg, SVP 20 mmHg: R.H. = 12/20 × 100 = 60%.',[
 ['The dew point is the temperature at which ___.',['air becomes saturated','water boils','ice melts','air becomes dry'],0,'Cooling to it makes the vapour condense.'],
 ['An instrument for humidity is the ___.',['hygrometer','barometer','manometer','hydrometer'],0,'Wet-and-dry bulb type.'],
 ["Actual vapour pressure is 1.2 kPa and saturated vapour pressure is 1.5 kPa. Relative humidity is ___.",["80%","125%","20%","60%"],0,"Relative humidity=1.2/1.5×100=80%."],
 ["At a given temperature, the saturated vapour pressure of a liquid is ___.",["independent of the volume of liquid present","directly proportional to the liquid volume","inversely proportional to surface area","always equal to atmospheric pressure"],0,"For a pure liquid at fixed temperature, saturated vapour pressure is characteristic and does not depend on the amount present."],
 ["Relative humidity is 60% when saturated vapour pressure is 2.0 kPa. Actual vapour pressure is ___.",["1.2 kPa","3.33 kPa","0.6 kPa","2.6 kPa"],0,"RH=(actual/saturated)×100; actual=0.60×2.0=1.2 kPa."]]),

LP('Structure of matter and kinetic theory','Structure of matter and kinetic theory',[
 ['Molecular nature','Matter consists of atoms and molecules in motion. Brownian motion (random movement of smoke particles) and diffusion are evidence. Cohesion is attraction between like molecules; adhesion between unlike molecules. Surface tension, capillarity and contact angle result from these forces.'],
 ['Kinetic theory of gases','Assumptions: molecules are tiny, in constant random motion, collide elastically, with negligible attraction between collisions. Gas pressure results from molecular collisions with the walls. Average kinetic energy is proportional to the absolute temperature; r.m.s. speed ∝ √T.'],
 ['Explaining the laws','Boyle: smaller volume gives more frequent collisions, so more pressure. Charles and the pressure law: higher temperature gives faster molecules. Evaporation cools because the fastest molecules escape.'],
 ['Method','Link every macroscopic effect to molecular motion or intermolecular forces.']
],'If T is multiplied by 4, the r.m.s. speed doubles (√4 = 2).',[
 ['Brownian motion is evidence for ___.',['random molecular motion','gravity','attraction','expansion of solids'],0,'Particles are bombarded unevenly.'],
 ['Gas pressure is caused by ___.',['molecular collisions with the walls','molecular attraction','gravity','the weight of the gas'],0,'Collisions give a steady force.'],
 ["According to kinetic theory, the average kinetic energy of gas molecules is proportional to the ___.",["absolute temperature","pressure only","volume only","molecular mass"],0,"Mean translational kinetic energy is proportional to thermodynamic temperature."],
 ["At the same temperature, the ratio of the mean translational kinetic energies of hydrogen and oxygen molecules is ___.",["1:1","1:16","16:1","1:4"],0,"Mean translational kinetic energy per molecule is 3kT/2, independent of molecular mass."],
 ["At constant temperature, the average kinetic energy of gas molecules ___.",["is the same for all ideal gases","is greater for heavier molecules","is proportional to molecular mass","is zero at high pressure"],0,"Mean translational kinetic energy per molecule depends only on absolute temperature."]]),

LP('Heat transfer','Heat transfer',[
 ['Conduction','Heat flows through a material without the material moving. Rate H = kAΔθ/L (k = thermal conductivity). Metals are good conductors; air, wood and wool are good insulators. Temperature gradient = Δθ/L.'],
 ['Convection and radiation','Convection occurs in fluids as warm, less dense fluid rises (land and sea breezes). Radiation is by electromagnetic waves, needs no medium, and is best from dull black surfaces; shiny surfaces reflect and emit poorly.'],
 ['Applications','A vacuum flask reduces conduction and convection (vacuum), radiation (silvered walls) and conduction at the neck (cork). Land breeze: air flows from land to sea at night; sea breeze: from sea to land by day. Internal combustion and jet engines convert heat to work.'],
 ['Method','Identify the transfer mode, then use H = kAΔθ/L for conduction.']
],'k = 100 W/m K, A = 0.05 m², L = 0.1 m, Δθ = 10 K: H = 100 × 0.05 × 10/0.1 = 500 W.',[
 ['Heat from the Sun reaches Earth by ___.',['radiation','conduction','convection','evaporation'],0,'No medium is needed.'],
 ['The silvered walls of a vacuum flask reduce ___.',['radiation','conduction through the vacuum','evaporation','pressure'],0,'Silver reflects radiation.'],
 ["Which mode of heat transfer can occur through a vacuum?",["Radiation","Conduction","Convection","All three equally"],0,"Radiation does not require a material medium."],
 ["A wall has area 10 m², thickness 0.2 m and thermal conductivity 0.5 W m⁻¹ K⁻¹. If the temperature difference is 20 K, the steady heat flow rate is ___.",["500 W","50 W","200 W","1000 W"],0,"Rate=kAΔT/L=0.5×10×20/0.2=500 W."],
 ["Heat transfer through a vacuum flask's vacuum space is reduced mainly by limiting ___.",["conduction and convection","radiation only","evaporation only","all forms equally"],0,"A vacuum contains no material medium for conduction or convection; reflective surfaces reduce radiation."]]),

LP('Waves','Waves',[
 ['Basics','A wave transfers energy without transferring matter. v = fλ; f = 1/T. Amplitude is the maximum displacement; phase difference compares two points of a wave; wave number k = 2π/λ. Progressive wave: y = A sin[(2π/λ)(vt ± x)] = A sin(ωt ± kx), where ω=2πf and k=2π/λ.'],
 ['Types','Transverse: vibration perpendicular to travel (light, water, waves on a rope). Longitudinal: parallel (sound, a compressed spring). Mechanical waves need a medium; electromagnetic waves do not. Stationary waves have nodes and antinodes.'],
 ['Properties','Reflection, refraction, diffraction (spreading around obstacles and through gaps), polarisation (transverse waves only), interference by superposition, beats (frequency = f₁ − f₂), and the Doppler effect (apparent change of frequency with relative motion).'],
 ['Interference, beats and Doppler effect','Constructive interference occurs when waves arrive in phase; destructive interference when they arrive in antiphase. Beats arise from close frequencies: fbeat=|f1−f2|. For a stationary observer and moving source, f′=f v/(v±vs), using + when the source moves away and − when it approaches. For a moving observer and stationary source, f′=f(v±vo)/v, using + when the observer approaches.'],
 ['Method','Identify v, f and λ, convert units, and use v = fλ. For phase difference, one complete cycle is 2π radians or 360 degrees; a path difference of one wavelength gives 2π phase difference.']
],'A wave of f = 500 Hz and λ = 0.66 m has v = 330 m/s. Two tuning forks of 256 Hz and 260 Hz produce 4 beats per second. For a stationary listener and a source of 500 Hz approaching at 20 m/s, with sound speed 340 m/s, f′=500×340/(340−20)=531.25 Hz.',[
 ['A wave has a period of 0.05 s. Its frequency is ___.',['20 Hz','0.05 Hz','5 Hz','200 Hz'],0,'1/0.05.'],
 ['Which is a transverse wave?',['light','sound in air','a compression wave in a spring','ultrasound'],0,'Light vibrates perpendicular to its direction of travel.'],
 ["A wave has frequency 50 Hz and wavelength 0.4 m. Its speed is ___.",["20 m/s","125 m/s","50.4 m/s","0.008 m/s"],0,"v=fλ=50×0.4=20 m/s."],
 ["A wave has frequency 50 Hz and wavelength 0.8 m. Its speed is ___.",["40 m/s","62.5 m/s","0.016 m/s","25 m/s"],0,"v=fλ=50×0.8=40 m/s."],
 ["A wave completes 20 oscillations in 5 s. Its frequency is ___.",["4 Hz","5 Hz","0.25 Hz","100 Hz"],0,"Frequency=number of oscillations/time=20/5=4 Hz."],
 ["Two tuning forks have frequencies 256 Hz and 260 Hz. The beat frequency is ___.",["4 Hz","516 Hz","2 Hz","64 Hz"],0,"Beat frequency=|260−256|=4 Hz."],
 ["A stationary listener hears a 500 Hz source approaching at 20 m/s. If sound speed is 340 m/s, the observed frequency is approximately ___.",["531 Hz","471 Hz","500 Hz","520 Hz"],0,"f′=fv/(v−vs)=500×340/(340−20)=531.25 Hz."],
 ["A wave has a path difference of one-quarter wavelength between two points. Their phase difference is ___.",["π/2 rad (90°)","π rad (180°)","2π rad (360°)","π/4 rad (45°)"],0,"Phase difference=2π(path difference/λ)=2π(1/4)=π/2 rad, or 90°." ],
 ["A progressive wave has frequency 5 Hz and wavelength 2 m. Its speed is ___.",["10 m/s","2.5 m/s","7 m/s","0.4 m/s"],0,"v=fλ=5×2=10 m/s." ],
 ["Two coherent waves meet with a path difference of 2λ. The interference is ___.",["constructive","destructive","zero amplitude at every point","unrelated to phase"],0,"An integral number of wavelengths gives a phase difference of 2πn, so the waves arrive in phase." ],
 ["A 500 Hz sound source moves away from a stationary listener at 20 m/s. If sound speed is 340 m/s, the observed frequency is approximately ___.",["472 Hz","531 Hz","500 Hz","559 Hz"],0,"For a receding source f′=fv/(v+vs)=500×340/(340+20)=472.2 Hz." ],
 ["For a progressive wave y=A sin(ωt−kx), the wave travels in the ___.",["positive x-direction","negative x-direction","positive y-direction","negative y-direction"],0,"A constant phase has ωt−kx=constant, so x increases as t increases: propagation is in +x." ]]),

LP('Propagation of sound waves','Propagation of sound waves',[
 ['Medium and speed','Sound needs a medium. Its speed is about 330–340 m/s in air, 1,500 m/s in water and 5,000 m/s in steel. It increases with temperature and is almost unaffected by pressure alone.'],
 ['Reflection','An echo is a reflected sound. The reflector must be about 17 m away for the echo to be distinct. d = vt/2 for an echo. Reverberation is the persistence of sound by multiple reflections. Echoes are used in sonar and in measuring depths.'],
 ['Advantages and disadvantages','Reverberation can improve concert halls but blur speech; acoustic panels reduce it.'],
 ['Method','For echoes, remember the sound travels to the wall and back.']
],'An echo returns after 2 s; v = 340 m/s: d = 340 × 2/2 = 340 m.',[
 ['Sound cannot travel through ___.',['a vacuum','water','steel','air'],0,'It needs a medium.'],
 ['An echo returns after 1 s and v = 330 m/s. The wall is ___ away.',['165 m','330 m','660 m','82.5 m'],0,'d = vt/2.'],
 ["An echo returns after 0.4 s. If sound travels at 340 m/s, how far away is the reflecting wall?",["68 m","136 m","85 m","34 m"],0,"The sound travels to the wall and back: d=vt/2=340×0.4/2=68 m."],
 ["A sound wave travels 660 m in 2 s. Its speed is ___.",["330 m/s","1320 m/s","165 m/s","660 m/s"],0,"Speed=distance/time=660/2=330 m/s."],
 ["An echo is heard 0.6 s after a sound is produced. If sound speed is 340 m/s, the reflecting wall is ___.",["102 m away","204 m away","340 m away","56.7 m away"],0,"Sound travels to the wall and back; distance=vt/2=340×0.6/2=102 m."]]),

LP('Characteristics of sound waves','Characteristics of sound waves',[
 ['Properties of a note','Pitch depends on frequency; loudness on amplitude (intensity); quality (timbre) on the overtones present. Noise is irregular; a musical note is periodic.'],
 ['Strings and pipes','String: f₀ = (1/2L)√(T/μ), where μ is mass per unit length. Closed pipe: f₀ = v/4L; overtones are odd multiples (3f₀, 5f₀). Open pipe: f₀ = v/2L; all multiples (2f₀, 3f₀).'],
 ['Resonance','Resonance occurs when the driving frequency equals the natural frequency, giving a large amplitude (resonance tube experiment, tuning a radio). Forced vibrations are vibrations driven by an external source.'],
 ['Method','Identify the pipe or string type, use the right formula, and remember the pipe end corrections are ignored unless stated.']
],'A closed pipe 0.25 m long, v = 340 m/s: f₀ = 340/(4 × 0.25) = 340 Hz.',[
 ['The pitch of a note depends on its ___.',['frequency','amplitude','speed','waveform'],0,'Higher frequency, higher pitch.'],
 ['The fundamental frequency of an open pipe 0.5 m long (v = 340 m/s) is ___.',['340 Hz','170 Hz','680 Hz','85 Hz'],0,'v/2L.'],
 ["The pitch of a musical note depends mainly on its ___.",["frequency","amplitude","speed only","intensity"],0,"Higher frequency is perceived as higher pitch."],
 ["The intensity of a sound is increased by a factor of 100. The increase in sound level is ___.",["20 dB","10 dB","100 dB","2 dB"],0,"Δβ=10 log₁₀(100)=20 dB."],
 ["If the amplitude of a sound wave is doubled, its intensity becomes ___.",["four times","twice","half","eight times"],0,"For a given medium and frequency, intensity is proportional to amplitude squared."]]),

LP('Light energy','Light energy',[
 ['Sources','Natural (Sun, stars) and artificial (lamps) sources are luminous; the Moon and planets are non-luminous (they reflect light). Light travels in straight lines at c = 3 × 10⁸ m/s in a vacuum; c = fλ.'],
 ['Shadows and eclipses','A point source gives a sharp shadow; an extended source gives an umbra and a penumbra. A solar eclipse occurs when the Moon lies between the Sun and the Earth; a lunar eclipse when the Earth lies between the Sun and the Moon.'],
 ['Pin-hole camera','Image height/object height = image distance/object distance. The image is real, inverted and smaller for a distant object.'],
 ['Method','Draw straight rays and use similar triangles.']
],'Object 1 m tall, 4 m from the hole, screen 10 cm away: image = 1 m × 0.1/4 = 2.5 cm.',[
 ['A solar eclipse happens when ___.',['the Moon is between the Sun and Earth','the Earth is between the Sun and Moon','the Sun is between Earth and Moon','the Moon is far away'],0,'The Moon’s shadow falls on Earth.'],
 ['Which is a luminous object?',['the Sun','the Moon','a mirror','a planet'],0,'It makes its own light.'],
 ["The speed of light in a vacuum is approximately ___.",["3.0×10⁸ m/s","3.0×10⁶ m/s","3.0×10⁵ m/s","3.0×10¹⁰ m/s"],0,"The accepted vacuum speed is approximately 3.0×10⁸ m/s."],
 ["Light travels from air into glass of refractive index 1.5. Its speed in glass is approximately ___.",["2.0×10⁸ m/s","3.0×10⁸ m/s","4.5×10⁸ m/s","1.5×10⁸ m/s"],0,"n=c/v, so v=3×10⁸/1.5=2×10⁸ m/s."],
 ["A ray enters glass from air at an angle of incidence 30°. If the refracted angle is 19.5°, the refractive index is approximately ___.",["1.50","0.67","1.00","2.00"],0,"n=sin i/sin r=sin30°/sin19.5°≈0.5/0.333≈1.50."]]),

LP('Reflection of light','Reflection of light',[
 ['Laws','The incident ray, reflected ray and normal lie in one plane, and the angle of incidence equals the angle of reflection. A plane mirror forms a virtual image as far behind the mirror as the object is in front. If a mirror turns through θ, the reflected ray turns through 2θ.'],
 ['Curved mirrors and sign convention','For spherical mirrors use 1/f = 1/u + 1/v with the real-is-positive convention: u is positive for a real object in front; v is positive for a real image in front and negative for a virtual image behind; f is positive for concave and negative for convex mirrors. Radius R=2f. Signed magnification m=−v/u; a negative value means inverted and a positive value means erect. Concave mirrors form real, inverted images for objects beyond the focal point and virtual, erect, magnified images inside it. Convex mirrors form virtual, erect, diminished images.'],
 ['Principal-ray construction','Draw the principal axis and mirror, mark the pole P, focus F and centre C. From the top of the object draw (1) a ray parallel to the axis, reflected through F for a concave mirror (or appearing to come from F for a convex mirror); (2) a ray through C, which retraces its path; or (3) a ray through F, reflected parallel to the axis. The intersection of reflected rays gives the image; extend diverging rays backwards with dashed lines to locate a virtual image.'],
 ['Applications','Periscopes and kaleidoscopes use plane mirrors; car headlamps use concave reflectors and driving mirrors use convex mirrors. Two plane mirrors inclined at θ give N=360°/θ−1 images when 360°/θ is an integer; otherwise use the appropriate integer-count rule for the arrangement.']
],'Object 30 cm from a concave mirror of focal length 10 cm: 1/10=1/30+1/v, so v=15 cm. Signed magnification m=−15/30=−0.5: the image is real, inverted and half the object height.',[
 ['Mirrors inclined at 60° form ___ images.',['5','6','3','4'],0,'360/60 − 1.'],
 ['A convex mirror always forms an image that is ___.',['virtual, erect and diminished','real and inverted','virtual and magnified','real and magnified'],0,'It is a diverging mirror.'],
 ["An object is 4 cm in front of a plane mirror. Its image is formed ___.",["4 cm behind the mirror","2 cm behind the mirror","8 cm behind the mirror","4 cm in front of the mirror"],0,"A plane mirror forms an image as far behind it as the object is in front."],
 ["An object is 3 m in front of a plane mirror. The distance between the object and its image is ___.",["6 m","3 m","1.5 m","9 m"],0,"The image is 3 m behind the mirror, so separation is 3+3=6 m."],
 ["A plane mirror is rotated through 10° while the incident ray remains fixed. The reflected ray turns through ___.",["20°","10°","5°","40°"],0,"A mirror rotation by θ rotates the reflected ray by 2θ."],
 ["For a concave mirror, an object placed at the centre of curvature forms an image that is ___.",["real, inverted and the same size","virtual, erect and enlarged","real, erect and diminished","virtual, inverted and diminished"],0,"At C=2F, the reflected rays meet at C; the image is real, inverted and equal in size." ],
 ["An object is 20 cm in front of a concave mirror of focal length 10 cm. The image is formed ___.",["20 cm in front of the mirror","10 cm behind the mirror","20 cm behind the mirror","at infinity"],0,"1/f=1/u+1/v gives 1/10=1/20+1/v, so v=20 cm; the image is real and in front." ],
 ["A concave mirror forms an image 30 cm in front of it from an object 15 cm in front. The magnitude of linear magnification is ___.",["2","0.5","1","3"],0,"|m|=v/u=30/15=2." ],
 ["A ray parallel to the principal axis strikes a concave mirror. After reflection it passes through the ___.",["principal focus","centre of curvature","pole only","centre of the mirror surface"],0,"A principal ray parallel to the axis is reflected through the principal focus." ]]),

LP('Refraction of light','Refraction of light',[
 ['Snell’s law and refractive index','n₂₁=sin i/sin r=v₁/v₂. For air to a medium, n≈sin i/sin r=c/v. Frequency remains constant at a boundary while speed and wavelength change. Light bends towards the normal on entering a medium of higher refractive index. For near-normal viewing across a plane boundary, n≈real depth/apparent depth.'],
 ['Critical angle and total internal reflection','For light travelling from refractive index n₁ to a lower index n₂, sin C=n₂/n₁; for glass to air, sin C=1/n. Total internal reflection requires travel from optically denser to rarer medium and i>C. Uses include optical fibres and reflecting prisms.'],
 ['Prism: deviation and minimum deviation','The angle of deviation D is the angle between the direction of the incident ray produced and the emergent ray. At minimum deviation Dm, the path is symmetric: i=e and r₁=r₂=A/2. Refractive index n=sin[(A+Dm)/2]/sin(A/2), where A is the prism angle. Rearrange to find Dm or n; use degrees consistently.'],
 ['Lateral displacement through a parallel-sided slab','A ray entering a parallel-sided glass slab bends towards the normal and emerges parallel to the incident ray, but shifted sideways. Lateral displacement d=t sin(i−r)/cos r, where t is slab thickness, i is incidence angle and r is refraction angle. It increases with slab thickness and incidence angle (for a fixed material and wavelength); it is zero at normal incidence.'],
 ['Ray diagrams and lenses','For a converging lens, draw a ray parallel to the principal axis (refracts through the far focus) and a ray through the optical centre (continues undeviated); their intersection locates the image. A ray through the near focus emerges parallel to the axis. A diverging lens sends a parallel ray as if from its near focus; extend refracted rays backwards to locate a virtual image. For thin lenses use 1/f=1/u+1/v with real-is-positive distances (real object u>0; real image v>0; virtual image v<0; convex f>0; concave f<0). Signed magnification m=−v/u. Newton’s formula f²=xy, where x and y are the object and image distances measured from the respective focal points.'],
 ['Method','Draw the normal at the point of incidence, label i and r from the normal (not the surface), and show the ray bending correctly. For a slab, show parallel incident and emergent rays with the sideways shift. For a prism, mark A, i, e and D before substituting.']
],'For a prism with A=60° and minimum deviation Dm=40°, n=sin50°/sin30°≈1.532. For a slab with t=4 cm, i=60° and r=35°, d=4 sin25°/cos35°≈2.07 cm. For n=2, sin C=1/2 so C=30°.',[
 ['Find the critical angle for n = 2.',['30°','60°','45°','90°'],0,'sin C = 1/2.'],
 ['Real depth 6 m, n = 1.5. Apparent depth ___.',['4 m','9 m','3 m','6 m'],0,'6/1.5.'],
 ["The refractive index of glass is 1.5. Its critical angle in air is approximately ___.",["41.8°","30.0°","48.2°","60.0°"],0,"sin C=1/1.5=2/3, so C≈41.8°."],
 ["Light passes from air into glass. Which quantity remains unchanged?",["frequency","speed","wavelength","direction in every case"],0,"Frequency is fixed by the source; speed and wavelength change at the boundary."],
 ["The critical angle for a glass-air boundary is 42°. Total internal reflection occurs when light in glass strikes the boundary at ___.",["50°","30°","42°","20°"],0,"Total internal reflection requires incidence greater than the critical angle and travel from denser to rarer medium."],
 ["A glass slab is 5 cm thick. A ray enters at 60° and refracts at 30°. Its lateral displacement is approximately ___.",["2.89 cm","5.00 cm","4.33 cm","1.44 cm"],0,"d=t sin(i−r)/cos r=5 sin30°/cos30°≈2.89 cm." ],
 ["A prism has angle 60° and minimum deviation 40°. Its refractive index is approximately ___.",["1.53","1.00","1.73","2.00"],0,"n=sin[(A+Dm)/2]/sin(A/2)=sin50°/sin30°≈1.53." ],
 ["An object is placed at twice the focal length of a converging thin lens. The image is ___.",["real, inverted and the same size","virtual, erect and enlarged","real, erect and diminished","virtual, inverted and the same size"],0,"For an object at 2F, a converging lens forms a real, inverted image at 2F on the other side, equal in size." ],
 ["Light travels from glass (n=1.50) into water (n=1.33). The critical angle is approximately ___.",["62.5°","41.8°","48.6°","70.0°"],0,"sin C=n₂/n₁=1.33/1.50=0.8867, so C≈62.5°." ]]),

LP('Optical instruments','Optical instruments',[
 ['Power, lens combinations and image formation','Power P=1/f with f in metres; unit is dioptre (D). A convex lens has positive power and a concave lens negative power. For thin lenses in contact, Ptotal=P₁+P₂. Use 1/f=1/u+1/v (real-is-positive) and signed m=−v/u. The eye forms a real, inverted image on the retina; the near point of a normal eye is about 25 cm.'],
 ['Sight defects and corrections','Myopia (short sight): distant objects are blurred because the image would form in front of the retina; a diverging (concave) lens moves the focus back. Hypermetropia (long sight): near objects are blurred because the image would form behind the retina; a converging (convex) lens brings the focus forward.'],
 ['Magnifier and microscope','A simple magnifier is a convex lens with the object inside its focal length, producing a virtual, erect, magnified image. A compound microscope uses a short-focal-length objective to form a real enlarged intermediate image, then an eyepiece magnifies it. In normal adjustment, approximate angular magnification is M=(L/fₒ)(D/fₑ) for a compound microscope (final image at infinity), where L is tube length and D is the least distance of distinct vision.'],
 ['Astronomical telescope, camera and projector','For an astronomical telescope in normal adjustment, angular magnification magnitude M=fₒ/fₑ and tube length≈fₒ+fₑ. A camera uses a converging lens to form a real, inverted image on its sensor; focusing changes the lens-sensor distance. A projector forms a real, enlarged image on a screen with the object just beyond the focal point.'],
 ['Worked instrument calculations','A telescope with fₒ=100 cm and fₑ=5 cm has M=100/5=20. A compound microscope with L=16 cm, fₒ=0.8 cm, fₑ=4 cm and D=25 cm has M≈(16/0.8)(25/4)=125.']
],'Telescope fₒ=100 cm, fₑ=5 cm: M=20. Microscope example: (16/0.8)×(25/4)=125.',[
 ['A lens of focal length 25 cm has power ___.',['+4 D','+0.25 D','+25 D','+0.04 D'],0,'1/0.25.'],
 ['Short sight is corrected with a ___ lens.',['concave','convex','plane','cylindrical'],0,'It diverges the rays.'],
 ["A lens has power +2 dioptres. Its focal length is ___.",["0.5 m","2 m","4 m","0.2 m"],0,"P=1/f, so f=1/2=0.5 m."],
 ["An object is placed 30 cm from a converging lens of focal length 15 cm. The image distance is ___.",["30 cm","15 cm","45 cm","60 cm"],0,"1/f=1/u+1/v; 1/15=1/30+1/v, hence v=30 cm."],
 ["A convex lens forms a real image twice the object's height. If the object is 15 cm from the lens, the image distance magnitude is ___.",["30 cm","7.5 cm","15 cm","45 cm"],0,"Linear magnification magnitude=v/u=2; v=2×15=30 cm."],
 ["A compound microscope has tube length 12 cm, objective focal length 0.6 cm and eyepiece focal length 3 cm. For a relaxed eye, D=25 cm. Its approximate angular magnification is ___.",["166.7","20","41.7","250"],0,"M=(L/fₒ)(D/fₑ)=(12/0.6)(25/3)=20×8.333≈166.7." ],
 ["An astronomical telescope has objective focal length 120 cm and eyepiece focal length 4 cm. Its angular magnification magnitude in normal adjustment is ___.",["30","124","0.033","480"],0,"M=fₒ/fₑ=120/4=30." ],
 ["A normal eye viewing a distant object forms its image on the ___.",["retina","cornea","iris","pupil"],0,"The eye lens focuses light onto the light-sensitive retina." ],
 ["A camera and the human eye both form images that are ___.",["real and inverted","virtual and erect","virtual and inverted","real and erect"],0,"The camera lens and eye lens form real, inverted images on the sensor and retina respectively." ],
 ["A person has a near point farther than the normal 25 cm and has difficulty seeing nearby objects. The defect is ___.",["hypermetropia","myopia","colour blindness","astigmatism only"],0,"Long-sightedness (hypermetropia) makes near objects difficult to focus; it is corrected with a converging lens." ]]),

LP('Dispersion of light and electromagnetic spectrum','Dispersion of light and electromagnetic spectrum',[
 ['Dispersion and colour','A prism splits white light into the spectrum because different colours have different refractive indices (violet bends most, red least). Primary colours of light: red, green, blue; their sum is white. A coloured object reflects its own colour and absorbs the rest; filters transmit only their colour. A rainbow is formed by refraction, internal reflection and dispersion in raindrops.'],
 ['Electromagnetic spectrum','In order of increasing frequency: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. All travel at 3 × 10⁸ m/s in a vacuum; c = fλ.'],
 ['Uses','Radio and TV (radio waves), cooking and radar (microwaves), remote controls and heating (infrared), sterilising and security marks (ultraviolet), medical imaging (X-rays), cancer treatment (gamma rays).'],
 ['Method','Remember the order and use c = fλ.']
],'A wave of f = 10⁸ Hz has λ = 3 × 10⁸/10⁸ = 3 m.',[
 ['Which radiation has the shortest wavelength?',['gamma rays','X-rays','infrared','radio waves'],0,'It has the highest frequency.'],
 ['The primary colours of light are ___.',['red, green, blue','red, yellow, blue','cyan, magenta, yellow','red, green, yellow'],0,'Adding them gives white.'],
 ["Which visible colour has the longest wavelength?",["Red","Violet","Blue","Green"],0,"Red light has the longest wavelength in the visible spectrum."],
 ["Which colour is deviated least by an ordinary glass prism?",["red","violet","blue","green"],0,"Red light has the longest visible wavelength and generally the lowest refractive index in glass."],
 ["A prism separates white light into colours because the refractive index of glass ___.",["depends on wavelength","is the same for every wavelength","depends only on intensity","is zero for red light"],0,"Dispersion occurs because different wavelengths travel at different speeds in glass and refract by different amounts."],
 ["A converging lens has focal length 20 cm. Its power is ___.",["+5 D","−5 D","+0.05 D","−0.05 D"],0,"P=1/f in metres=1/0.20=+5 dioptres."],
 ["In a simple spectrometer, the narrow slit is placed at the focus of the collimator lens so that the light reaching the prism is ___.",["a parallel beam","a converging beam","a diverging beam from a point","completely absorbed"],0,"The collimator produces a parallel beam from the illuminated slit." ],
 ["A cyan filter and a yellow filter are placed in succession in a beam of white light. The colour transmitted by both is ___.",["green","red","blue","white"],0,"Cyan transmits green and blue; yellow transmits red and green. Their common transmitted component is green." ],
 ["Which instrument is commonly used to detect ionising radiation such as gamma rays?",["Geiger–Müller counter","thermometer","barometer","ammeter"],0,"A Geiger–Müller tube detects ionising radiation through the electrical pulses it produces." ],
 ["Which electromagnetic radiation is commonly detected using a thermopile because of its heating effect?",["infrared","ultraviolet","radio waves","gamma rays"],0,"Infrared radiation produces a measurable heating effect in a thermopile." ]]),

LP('Electrostatics','Electrostatics',[
 ['Charges','Like charges repel, unlike attract. Charging by friction, contact and induction. An electroscope detects and tests charge. Charge is conserved and quantised (e = 1.6 × 10⁻¹⁹ C).'],
 ['Coulomb’s law and fields','F = kq₁q₂/r² (k = 9 × 10⁹ N m²/C²). Field intensity E = F/q (N/C or V/m). Potential V = kq/r; work W = qV; between plates E = V/d.'],
 ['Discharge','Charge concentrates at points; lightning conductors use sharp points to discharge safely to earth.'],
 ['Method','Convert μC to C and square the distance correctly.']
],'2 μC and 3 μC, 0.3 m apart: F = 9 × 10⁹ × 6 × 10⁻¹² ÷ 0.09 = 0.6 N.',[
 ['Distance between two charges tripled. The force becomes ___.',['1/9','1/3','3 times','9 times'],0,'Inverse square.'],
 ['Work to move 5 C through 20 V ___.',['100 J','4 J','25 J','15 J'],0,'W = qV.'],
 ["If the distance between two point charges is doubled, the electrostatic force becomes ___.",["one-quarter","one-half","twice","four times"],0,"Coulomb force varies inversely as the square of separation."],
 ["Two point charges are separated by distance r. If each charge is doubled and the separation is also doubled, the electrostatic force becomes ___.",["the same","twice as large","four times as large","one quarter"],0,"F∝q₁q₂/r²; numerator ×4 and denominator ×4, so F is unchanged."],
 ["Two charges exert 18 N on each other. If their separation is tripled with charges unchanged, the new force is ___.",["2 N","6 N","54 N","162 N"],0,"Coulomb force varies as 1/r²; 18/3²=2 N."]
]),

LP('Capacitors','Capacitors',[
 ['Capacitance','C = Q/V (farad). For parallel plates C = εA/d. Larger area, smaller separation or a dielectric increases C.'],
 ['Combinations','Parallel: C = C₁ + C₂. Series: 1/C = 1/C₁ + 1/C₂ (two capacitors: C = C₁C₂/(C₁ + C₂)).'],
 ['Energy and uses','E = ½CV² = ½QV. Capacitors smooth rectified current, tune radios, store charge for flash units and filter noise.'],
 ['Method','Keep units consistent (μF with V gives μC).']
],'4 μF and 12 μF in series: 48/16 = 3 μF.',[
 ['2 μF and 3 μF in parallel give ___.',['5 μF','1.2 μF','6 μF','0.83 μF'],0,'They add.'],
 ['The energy stored in 100 μF at 10 V is ___.',['5 × 10⁻³ J','0.1 J','0.5 J','1 J'],0,'½CV².'],
 ["A capacitor stores 6 μC at a potential difference of 3 V. Its capacitance is ___.",["2 μF","18 μF","0.5 μF","9 μF"],0,"C=Q/V=6/3=2 μF."],
 ["A 4 μF capacitor is charged to 12 V. The charge stored is ___.",["48 μC","3 μC","16 μC","0.33 μC"],0,"Q=CV=4 μF×12 V=48 μC."],
 ["Two capacitors of 6 μF and 3 μF are connected in series. Their equivalent capacitance is ___.",["2 μF","9 μF","3 μF","18 μF"],0,"1/C=1/6+1/3=1/2, hence C=2 μF."],
 ["A 2 μF capacitor is charged to 100 V. The energy stored is ___.",["0.01 J","0.1 J","0.001 J","1 J"],0,"E=½CV²=½×2×10⁻⁶×100²=0.01 J."]]),

LP('Electric cells','Electric cells',[
 ['Cells','Primary cells cannot be recharged (simple voltaic, Daniell, Leclanché wet and dry, mercury). Secondary cells can (lead-acid accumulator, nickel-iron/NiFe, nickel-cadmium, lithium-ion).'],
 ['Defects of a simple cell','Polarisation: hydrogen bubbles on the copper plate; cure with a depolariser such as manganese(IV) oxide. Local action: impurities in the zinc; cure by amalgamating the zinc.'],
 ['Internal resistance and arrangement','E = V + Ir. Series cells: emfs add and so do internal resistances. n identical cells in parallel: emf unchanged, internal resistance r/n. Efficiency = V/E. Maintain accumulators by keeping them charged and topped up with distilled water.'],
 ['Method','Find the total emf and internal resistance of the arrangement first, then use I = E/(R + r).']
],'E = 6 V, r = 1 Ω, R = 5 Ω: I = 1 A; terminal p.d. = 5 V.',[
 ['Polarisation is reduced by ___.',['a depolariser','amalgamation','a salt bridge','heating'],0,'It removes hydrogen.'],
 ['Four identical cells (r = 2 Ω each) in parallel have internal resistance ___.',['0.5 Ω','8 Ω','2 Ω','6 Ω'],0,'r/n.'],
 ["When identical cells are connected in series aiding, their total e.m.f. is ___.",["the sum of their e.m.f.s","the average e.m.f.","zero","the product of their e.m.f.s"],0,"Series-aiding cell e.m.f.s add."],
 ["Three identical cells each of emf 1.5 V are connected in series aiding. Their total emf is ___.",["4.5 V","1.5 V","3.0 V","0.5 V"],0,"Series-aiding emfs add: 1.5+1.5+1.5=4.5 V."],
]),

LP('Current electricity','Current electricity',[
 ['Ohm’s law','V = IR. e.m.f. is the energy per unit charge supplied by a cell; p.d. is the energy per unit charge used. Lost volts = Ir. Resistance R = ρL/A, where ρ is the resistivity.'],
 ['Series/parallel networks and Kirchhoff laws','Series: Rₜ=R₁+R₂+…; the same current flows through each component and supply voltage is shared. Parallel: 1/Rₜ=1/R₁+1/R₂+…; the same p.d. is across each branch and branch currents add. Kirchhoff junction rule: algebraic sum of currents at a junction is zero (current in=current out). Loop rule: algebraic sum of potential changes around a closed loop is zero. Choose a current direction; a negative answer means the actual direction is opposite.'],
 ['Worked Kirchhoff loop method','For a single loop with a 12 V source and 2 Ω and 4 Ω series resistors, I=12/(2+4)=2 A. Voltage drops are 4 V and 8 V, summing to 12 V. In a two-branch parallel network, write the junction equation I=I₁+I₂ and use V=I₁R₁=I₂R₂ for the common branch voltage.'],
 ['Meter bridge and potentiometer','A metre bridge is a practical Wheatstone bridge. At balance, if unknown resistance X is in the left gap and known S in the right gap, X/S=l/(100−l), where l is the balance length in cm measured from the left end. A potentiometer compares emfs by balancing potential drops: E₁/E₂=l₁/l₂ for the same uniform wire current. It measures a cell’s emf without drawing current at balance. To find internal resistance r, compare open-circuit emf E and terminal p.d. V with a known external resistance R: r=R(E/V−1).'],
 ['Method','Draw the circuit, mark assumed current directions and polarities, then apply junction and loop equations consistently. For a metre bridge, state which gap contains X before using the length ratio.']
],'30 Ω and 60 Ω in parallel: Rₜ=30×60/(30+60)=20 Ω. For a metre bridge with X in the left gap, S=5 Ω and l=40 cm: X/5=40/60, so X=3.33 Ω. For a potentiometer, l₁=60 cm and l₂=45 cm: E₁/E₂=60/45=4/3.',[
 ['Three 6 Ω resistors in parallel give ___.',['2 Ω','18 Ω','6 Ω','0.5 Ω'],0,'6/3.'],
 ['A wire is doubled in length with the same area. Its resistance is ___.',['doubled','halved','the same','quadrupled'],0,'R ∝ L.'],
 ["A 12 V battery is connected across a 4 Ω resistor. The current is ___.",["3 A","48 A","0.33 A","8 A"],0,"I=V/R=12/4=3 A."],
 ["A cell has emf 2 V and internal resistance 0.5 Ω. When it supplies 2 A, terminal voltage is ___.",["1 V","2 V","3 V","0.5 V"],0,"V=E−Ir=2−(2×0.5)=1 V."],
 ["A 6 Ω resistor and a 3 Ω resistor are connected in parallel. Their equivalent resistance is ___.",["2 Ω","9 Ω","4.5 Ω","3 Ω"],0,"1/R=1/6+1/3=1/2, so R=2 Ω."]]),

LP('Electrical energy and power','Electrical energy and power',[
 ['Formulas','Energy W = VIt = I²Rt = V²t/R. Power P = VI = I²R = V²/R. 1 kWh = 3.6 × 10⁶ J. Cost = kWh × price.'],
 ['Heating effect','Heat produced = I²Rt, used in heaters, kettles, irons and fuses.'],
 ['House wiring and fuses','Appliances are in parallel with the live wire through a fuse and switch. A fuse melts if the current is too large; choose a fuse rating just above the normal current (I = P/V). Power is transmitted at high voltage to reduce I²R losses.'],
 ['Method','Convert power to kW and time to hours when pricing energy.']
],'A 2 kW heater for 3 h at ₦60/kWh costs 6 × 60 = ₦360.',[
 ['A 60 W bulb on 240 V draws ___.',['0.25 A','4 A','14,400 A','0.5 A'],0,'P/V.'],
 ['The fuse is placed in the ___ wire.',['live','neutral','earth','any'],0,'It must cut off the live supply.'],
 ["A 100 W lamp operates for 2 hours. Energy used is ___.",["0.2 kWh","2 kWh","200 kWh","0.05 kWh"],0,"Energy=0.1 kW×2 h=0.2 kWh."],
 ["A 2 kW heater is used for 3 hours. The electrical energy consumed is ___.",["6 kWh","5 kWh","1.5 kWh","6000 kWh"],0,"Energy=P×t=2 kW×3 h=6 kWh."],
 ["A 100 W lamp operates for 5 hours. Energy consumed is ___.",["0.5 kWh","5 kWh","20 kWh","500 kWh"],0,"100 W=0.1 kW; energy=0.1×5=0.5 kWh."],
]),

LP('Magnets and magnetic fields','Magnets and magnetic fields',[
 ['Magnets','Natural magnets (lodestone) and artificial magnets (iron, steel, nickel, cobalt). Soft iron is easily magnetised and demagnetised (electromagnet cores); steel retains magnetism (permanent magnets). Methods: stroking, electrical (solenoid); demagnetise by heating, hammering or an a.c. solenoid.'],
 ['Fields','A magnetic field is the region where a magnet experiences a force. Field lines leave north poles and enter south poles. Around a straight wire they are concentric circles; a solenoid behaves like a bar magnet. Flux Φ = BA; flux density B in tesla.'],
 ['Earth’s field','Magnetic meridian, angle of dip (inclination) and angle of declination describe the Earth’s field. The compass and mineral exploration use it.'],
 ['Method','Use the right-hand grip rule to find the polarity of a solenoid.']
],'B = 0.2 T over 0.05 m²: Φ = 0.01 Wb.',[
 ['Which material is used for an electromagnet core?',['soft iron','steel','copper','wood'],0,'It magnetises and demagnetises easily.'],
 ['The angle between the geographic and magnetic meridians is the angle of ___.',['declination','dip','incidence','deviation'],0,'Declination.'],
 ["Outside a bar magnet, magnetic field lines run from the ___.",["north pole to the south pole","south pole to the north pole","centre to both poles","equator to the poles"],0,"By convention, external field lines emerge from north and enter south."],
 ["A material commonly used for making a permanent magnet should have ___.",["high retentivity and high coercivity","low retentivity and low coercivity","high permeability only","zero coercivity"],0,"A permanent magnet must retain magnetisation and resist demagnetisation."],
]),

LP('Force on a current-carrying conductor','Force on a current-carrying conductor',[
 ['The force','F = BIL sin θ on a conductor; F = qvB on a moving charge. Direction by Fleming’s left-hand rule: first finger = field, second finger = current, thumb = motion.'],
 ['Applications','The d.c. motor (coil in a field with a split-ring commutator), moving-coil galvanometer and loudspeaker, electromagnets, and the force between parallel wires (same direction attract). The carbon microphone and moving-iron instruments rely on related effects.'],
 ['Meters','Galvanometer to ammeter: add a low-resistance shunt Rs = IgRg/(I − Ig). To voltmeter: add a high series resistance R = V/Ig − Rg. Sensitivity rises with more turns, stronger field, larger area and weaker control spring.'],
 ['Method','Draw the field and current directions and apply the left-hand rule.']
],'0.5 m wire, 4 A, 0.3 T: F = 0.3 × 4 × 0.5 = 0.6 N.',[
 ['In Fleming’s left-hand rule, the thumb shows ___.',['the force (motion)','the current','the field','the e.m.f.'],0,'Thumb for motion.'],
 ['A shunt is connected in ___ with a galvanometer to make an ammeter.',['parallel','series','a loop','no way'],0,'It carries most of the current.'],
 ["A 0.5 m wire carries 5 A at right angles to a 0.2 T magnetic field. The force is ___.",["0.5 N","2.5 N","0.05 N","5 N"],0,"F=BIL=0.2×5×0.5=0.5 N."],
 ["A 0.5 m wire carrying 4 A is perpendicular to a magnetic field of flux density 0.2 T. The force is ___.",["0.4 N","0.1 N","2.5 N","4 N"],0,"F=BIL=0.2×4×0.5=0.4 N."],
 ["The direction of force on a current-carrying wire in a magnetic field is determined by ___.",["Fleming's left-hand rule","Fleming's right-hand rule","the right-hand grip rule only","Ohm's law"],0,"Fleming's left-hand rule gives the motor-force direction."]]),

LP('Electromagnetic induction','Electromagnetic induction',[
 ['Faraday and Lenz','Faraday’s law: induced e.m.f. = −NΔΦ/Δt. Lenz’s law: the induced current opposes the change that produces it (conservation of energy). For a moving conductor E = BLv.'],
 ['Generators and transformers','a.c. generator: coil rotating in a field with slip rings; d.c. generator uses a commutator. Transformer: Vs/Vp = Ns/Np; ideal VpIp = VsIs; efficiency = output/input. Step-up: more secondary turns. The induction coil produces high voltages from a d.c. supply.'],
 ['Faraday’s laws, flux linkage and Lenz’s law','Magnetic flux Φ=BA cosθ through one turn; flux linkage=NΦ. The magnitude of induced emf is |ε|=N|ΔΦ|/Δt (or N|dΦ/dt|); the minus sign in ε=−N dΦ/dt represents Lenz’s law. The induced current opposes the change in flux linkage that produces it. A larger number of turns or faster flux change gives a larger induced emf. For a straight conductor moving perpendicular to a uniform field, ε=BLv.'],
 ['Self and mutual inductance','Self-induced emf ε=−L(ΔI/Δt); L is measured in henry. Energy stored in an inductor is U=½LI². Mutual induction occurs when changing current in one coil changes flux linkage in a neighbouring coil and induces emf there. Inductors in series (uncoupled): Lₜ=L₁+L₂+…; in parallel (uncoupled): 1/Lₜ=1/L₁+1/L₂+…. Eddy currents in solid cores cause heating; laminated cores reduce them.'],
 ['Generators and transformers','An a.c. generator uses a rotating coil and slip rings; a simple d.c. generator uses a split-ring commutator. For an ideal transformer Vs/Vp=Ns/Np and VpIp=VsIs. A step-up transformer has Ns>Np and lower secondary current; a step-down has Ns<Np. Transformers require changing magnetic flux and therefore operate with a.c., not steady d.c.'],
 ['Worked induction calculations','A 200-turn coil has flux per turn change from 0.03 Wb to 0.01 Wb in 0.20 s: |ε|=200×0.02/0.20=20 V. A 0.4 m rod moves at 5 m/s perpendicular to a 0.3 T field: ε=BLv=0.3×0.4×5=0.6 V. An inductor of 0.5 H carries 2 A: U=½×0.5×2²=1 J.']
],'200 primary turns, 50 secondary, 240 V: Vs=240×50/200=60 V. For the 200-turn coil above, induced emf magnitude=20 V.',[
 ['A step-up transformer has ___.',['more turns on the secondary','more turns on the primary','equal turns','no core'],0,'Vs/Vp = Ns/Np.'],
 ['Lenz’s law is an example of conservation of ___.',['energy','charge','mass','volume'],0,'The induced current opposes the change.'],
 ["According to Lenz’s law, an induced current flows in a direction that ___.",["opposes the change producing it","supports the change producing it","is always clockwise","is independent of magnetic flux"],0,"The induced effect opposes the change in magnetic flux that causes it."],
 ["A coil of 100 turns experiences a flux change of 0.02 Wb in 0.1 s. The magnitude of induced emf is ___.",["20 V","2 V","0.2 V","200 V"],0,"Faraday's law: |E|=NΔΦ/Δt=100×0.02/0.1=20 V."],
 ["A transformer has 500 turns in its primary and 100 turns in its secondary. If the primary voltage is 240 V, the secondary voltage is ___.",["48 V","120 V","240 V","1200 V"],0,"Vs/Vp=Ns/Np=100/500; Vs=240×0.2=48 V."]]),

LP('Simple a.c. circuits','Simple a.c. circuits',[
 ['Peak, r.m.s. and phase','For a sinusoidal supply, Vᵣₘₛ=V₀/√2 and Iᵣₘₛ=I₀/√2; f=1/T and ω=2πf. Mains supply is nominally about 230 V r.m.s. at 50 Hz in Nigeria. In a pure resistor, current and voltage are in phase. In a pure inductor, current lags voltage by 90°; in a pure capacitor, current leads voltage by 90°.'],
 ['Reactance and impedance','Inductive reactance X_L=2πfL; capacitive reactance X_C=1/(2πfC). For a series RLC circuit, net reactance X=X_L−X_C and impedance Z=√[R²+(X_L−X_C)²]. Current Iᵣₘₛ=Vᵣₘₛ/Z; tanφ=(X_L−X_C)/R; power factor cosφ=R/Z. Average power P=VᵣₘₛIᵣₘₛcosφ=Iᵣₘₛ²R.'],
 ['Phasor interpretation and resonance','Represent sinusoidal voltages or currents as rotating vectors (phasors). In a series RLC circuit, take current as the reference: V_R is in phase with I, V_L leads I by 90° and V_C lags I by 90°. The supply-voltage phasor is the vector sum, so V=√[V_R²+(V_L−V_C)²]. At resonance X_L=X_C, the reactive voltages cancel, Z=R (minimum) and current is maximum; f₀=1/(2π√LC). Below resonance the circuit is capacitive; above resonance it is inductive.'],
 ['Method','Calculate X_L and X_C separately before subtracting. Do not add their magnitudes. Draw V_R horizontally and V_L−V_C vertically to construct the supply-voltage phasor triangle. Use r.m.s. values in power calculations.']
],'For R=6 Ω and net reactance X=8 Ω, Z=√(6²+8²)=10 Ω and power factor=6/10=0.6. At Vᵣₘₛ=100 V, Iᵣₘₛ=10 A. If L=0.20 H and f=50 Hz, X_L=2π×50×0.20≈62.8 Ω.',[
 ['The r.m.s. value of a voltage with peak 200 V is ___.',['100√2 V','200√2 V','100 V','400 V'],0,'200/√2 = 100√2.'],
 ['At resonance in a series R-L-C circuit, the impedance is ___.',['a minimum','a maximum','zero','infinite'],0,'It equals R.'],
 ["An alternating voltage has peak value 100 V. Its r.m.s. value is approximately ___.",["70.7 V","100 V","141.4 V","50 V"],0,"Vᵣₘₛ=V₀/√2=100/√2≈70.7 V."],
 ["An alternating voltage has a peak value of 200 V. Its r.m.s. value is approximately ___.",["141 V","200 V","100 V","283 V"],0,"For a sinusoidal supply, Vᵣₘₛ=V₀/√2=200/1.414≈141 V."],
 ["A sinusoidal alternating current has a peak value of 10 A. Its r.m.s. value is approximately ___.",["7.07 A","10 A","5 A","14.14 A"],0,"Iᵣₘₛ=I₀/√2=10/1.414≈7.07 A."],
 ["A series R-L-C circuit has R = 8 Ω, X_L = 10 Ω and X_C = 4 Ω. Its impedance is ___.",["10 Ω","14 Ω","6 Ω","22 Ω"],0,"Z=√(R²+(X_L−X_C)²)=√(8²+6²)=√100=10 Ω."],
 ["A series R-L-C circuit has R = 8 Ω, X_L = 10 Ω and X_C = 4 Ω. Its power factor is ___.",["0.8","0.6","1.0","0.4"],0,"Net reactance=6 Ω and Z=10 Ω; power factor=R/Z=8/10=0.8."]]),

LP('Conduction of electricity through liquids and gases','Conduction of electricity through liquids and gases',[
 ['Electrolysis','Electrolytes conduct by movement of ions; non-electrolytes (sugar, pure water) do not. Faraday’s first law: m = Zit (Z = electrochemical equivalent). Second law: the masses deposited by the same charge are proportional to the chemical equivalents.'],
 ['Applications','Electroplating (object as cathode), purifying metals, extraction of aluminium and sodium, and calibrating an ammeter (by measuring the mass deposited).'],
 ['Gases','At normal pressure gases are insulators. At low pressure a gas discharge glows because ionised atoms emit light (fluorescent tubes, neon signs). At very low pressure cathode rays are produced.'],
 ['Method','Convert minutes to seconds and use Q = It.']
],'Z = 0.0003 g/C, 5 A for 200 s: m = 0.0003 × 5 × 200 = 0.3 g.',[
 ['In electroplating the object to be plated is the ___.',['cathode','anode','electrolyte','salt bridge'],0,'Metal ions gain electrons there.'],
 ['Which device uses a gas discharge?',['fluorescent tube','kettle','transformer','electroplating bath'],0,'It glows when ions recombine.'],
 ["During electrolysis, reduction takes place at the ___.",["cathode","anode","electrolyte surface only","salt bridge"],0,"Cations gain electrons at the cathode; reduction is electron gain."],
 ["During electrolysis of molten lead(II) bromide, the product at the cathode is ___.",["lead","bromine","hydrogen","oxygen"],0,"Pb²⁺ ions gain electrons at the cathode: Pb²⁺+2e⁻→Pb."],
 ["During electrolysis of concentrated aqueous sodium chloride using inert electrodes, the gas commonly released at the anode is ___.",["chlorine","hydrogen","oxygen","nitrogen"],0,"Chloride ions are discharged at the anode in concentrated brine, producing chlorine."]]),

LP('Elementary modern physics','Elementary modern physics',[
 ['Atom and quanta','Models: Thomson (plum pudding), Rutherford (nucleus), Bohr (energy levels). Photon energy E = hf (h = 6.6 × 10⁻³⁴ J s). Photoelectric effect: hf = φ + ½mv²_max; threshold frequency f₀ = φ/h; stopping potential eV_s = ½mv²_max. Thermionic emission releases electrons from a hot metal.'],
 ['Radioactivity','Alpha (helium nucleus, strongly ionising, stopped by paper), beta (electron, stopped by aluminium) and gamma (EM wave, penetrating, stopped by lead). Half-life T½ and decay constant λ: T½ = 0.693/λ. After n half-lives the fraction left is (1/2)ⁿ.'],
 ['Nuclear energy, X-rays and duality','Binding energy and mass defect: E = Δmc². Fission and fusion release energy. X-rays are produced when fast electrons hit a metal target. de Broglie: λ = h/p; electron diffraction shows wave–particle duality; the uncertainty principle limits the precision of simultaneous measurements.'],
 ['Method','Count half-lives and use E = hf for photon problems.']
],'Half-life 4 days: after 12 days (3 half-lives) 1/8 remains.',[
 ['After 3 half-lives the fraction remaining is ___.',['1/8','1/6','1/3','1/4'],0,'(1/2)³.'],
 ['Gamma rays are ___.',['electromagnetic waves','helium nuclei','electrons','neutrons'],0,'They are high-energy photons.'],
 ["A radioactive sample has a half-life of 4 hours. What mass remains from 80 g after 8 hours?",["20 g","40 g","10 g","5 g"],0,"Eight hours is two half-lives: 80→40→20 g."],
 ["A photon has frequency 6×10¹⁴ Hz. Taking h=6.6×10⁻³⁴ J s, its energy is ___.",["3.96×10⁻¹⁹ J","1.1×10⁻¹⁹ J","6.6×10⁻²⁰ J","3.96×10⁻²⁰ J"],0,"E=hf=6.6×10⁻³⁴×6×10¹⁴=3.96×10⁻¹⁹ J."],
 ["In the photoelectric effect, increasing the frequency of incident light above the threshold frequency increases the maximum kinetic energy of emitted electrons because ___.",["photon energy increases","light intensity must decrease","the work function increases","the electron charge increases"],0,"Photon energy E=hf; greater frequency gives greater energy and hence greater maximum kinetic energy."]]),

LP('Introductory electronics','Introductory electronics',[
 ['Semiconductors','Conductors have overlapping bands; insulators a large band gap; semiconductors a small band gap. Intrinsic (pure silicon, germanium) and extrinsic. n-type (doped with a pentavalent atom): majority carriers are electrons. p-type (trivalent atom): majority carriers are holes.'],
 ['Diodes','A p-n junction diode conducts when forward biased and blocks in reverse bias. Rectification converts a.c. to d.c.; a full-wave rectifier uses both halves of each cycle; a capacitor smooths the output.'],
 ['Transistors','A transistor (n-p-n or p-n-p) has emitter, base and collector. A small base current controls a large collector current: current gain β = Ic/Ib; Ie = Ib + Ic. Used as an amplifier or a switch.'],
 ['Method','Identify the carrier type, the bias, and the current relationships.']
],'Ib = 50 μA and β = 100: Ic = 5 mA.',[
 ['The majority carriers in a p-type semiconductor are ___.',['holes','electrons','protons','neutrons'],0,'Trivalent doping creates holes.'],
 ['A transistor is used mainly for ___.',['amplification','transformation','insulation','rectification only'],0,'It also acts as a switch.'],
 ["A conventional semiconductor diode allows substantial current most readily when it is ___.",["forward biased","reverse biased","unconnected","heated to any temperature"],0,"Forward bias lowers the junction barrier and permits current."],
 ["In a transistor operating as an amplifier, the emitter-base junction is usually ___.",["forward biased","reverse biased","unbiased","short-circuited"],0,"In the active region, the emitter-base junction is forward biased and collector-base junction reverse biased."],
 ["A transistor in the active region has its collector-base junction ___.",["reverse biased","forward biased","unbiased","short-circuited"],0,"In the active region, emitter-base is forward biased and collector-base is reverse biased."]])
];
