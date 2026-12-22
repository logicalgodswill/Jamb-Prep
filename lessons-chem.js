'use strict';
/* Chemistry lessons, one per study topic of the official UTME Chemistry syllabus (v2.5.0). */
const LC=(topic,title,body,example,qs)=>({topic,title,duration:'10–20 min',body,example,questions:qs.map(([q,o,a,e])=>({q,o,a,e}))});

const LESSONS_CHEMISTRY=[
LC('Separation of mixtures and purification','Separation of mixtures and purification',[
 ['Pure and impure substances','A pure substance has a sharp, fixed melting and boiling point. Impurities lower the melting point, raise the boiling point and make both ranges wide. Elements have one kind of atom; compounds have fixed ratios of different atoms and new properties; mixtures keep the properties of their parts. Physical changes make no new substance; chemical changes do.'],
 ['Separation methods','Filtration (insoluble solid from liquid); evaporation and crystallisation (dissolved solid); simple distillation (solvent from solution); fractional distillation (miscible liquids with different boiling points, e.g. ethanol and water, crude oil, liquid air); sublimation (iodine, ammonium chloride); magnet (iron); separating funnel (immiscible liquids); decantation; paper and column chromatography (different solubility and attraction to the medium).'],
 ['Choosing the method','Ask: is it a solid in a liquid, two liquids, or two solids? Are the liquids miscible? Does one component sublime or respond to a magnet?']
],'To get salt from salt and sand: dissolve in water, filter off the sand, then evaporate the filtrate.',[
 ['Ethanol and water are best separated by ___.',['fractional distillation','filtration','sublimation','decantation'],0,'They are miscible with different boiling points.'],
 ['Which of the following is a chemical change?',['burning magnesium','melting ice','dissolving sugar','boiling water'],0,'A new substance, MgO, forms.']]),

LC('Chemical combination and the mole','Chemical combination and the mole',[
 ['Laws','Conservation of mass; definite proportions (a compound always has the same composition); multiple proportions (masses of one element combining with a fixed mass of another are in simple ratios, e.g. CO and CO₂); reciprocal proportions; Gay-Lussac’s law of combining volumes; Avogadro’s law (equal volumes of gases contain equal numbers of molecules at the same T and P).'],
 ['The mole','1 mole contains 6.02 × 10²³ particles. Moles = mass ÷ molar mass = volume at s.t.p. ÷ 22.4 dm³ = number of particles ÷ 6.02 × 10²³. Relative atomic masses are based on ¹²C = 12.'],
 ['Calculations','Percentage by mass = (atoms × Ar ÷ Mr) × 100. Empirical formula: divide masses by Ar, then divide by the smallest and clear fractions. Stoichiometry: write the balanced equation, convert the given quantity to moles, use the mole ratio, convert to the wanted unit.']
],'CaCO₃ → CaO + CO₂. 50 g CaCO₃ is 0.5 mol, giving 0.5 mol CO₂ = 11.2 dm³ at s.t.p. and 28 g CaO.',[
 ['The mass of 0.25 mol of CaCO₃ is ___. (Ca = 40, C = 12, O = 16)',['25 g','100 g','12.5 g','50 g'],0,'0.25 × 100.'],
 ['What volume of oxygen is needed to burn 20 dm³ of hydrogen (2H₂ + O₂ → 2H₂O)?',['10 dm³','20 dm³','40 dm³','5 dm³'],0,'2 volumes of H₂ need 1 volume of O₂.']]),

LC('Kinetic theory of matter and gas laws','Kinetic theory of matter and gas laws',[
 ['Kinetic theory','Matter consists of particles in constant motion: solids vibrate in fixed positions, liquids move past one another, gases move freely. Melting, vaporisation, boiling, freezing and condensation are changes in molecular motion and attraction. Brownian motion supports the theory.'],
 ['Gas laws','Boyle (constant T): PV = k. Charles (constant P): V/T = k. Pressure law: P/T = k. Combined: P₁V₁/T₁ = P₂V₂/T₂, with T in kelvin. Dalton: total pressure = sum of partial pressures; partial pressure = mole fraction × total. Graham: rate of diffusion ∝ 1/√M.'],
 ['Ideal gas and density','PV = nRT. Molar volume at s.t.p. = 22.4 dm³. Vapour density = Mr/2. Density of a gas at s.t.p. = M/22.4 g/dm³.']
],'A gas at 27 °C occupies 600 cm³. At 127 °C and the same pressure, V = 600 × 400/300 = 800 cm³.',[
 ['At constant temperature, 4 dm³ of a gas at 2 atm is compressed to 8 atm. The volume is ___.',['1 dm³','16 dm³','2 dm³','8 dm³'],0,'P₁V₁ = P₂V₂.'],
 ['The ratio of the rate of diffusion of H₂ to O₂ is ___.',['4','16','2','8'],0,'√(32/2).']]),

LC('Atomic structure and isotopes','Atomic structure and isotopes',[
 ['History','Dalton: indivisible atoms. Thomson: electrons. Millikan: charge of the electron. Rutherford: the nucleus. Moseley: atomic number. Bohr: energy levels. Chadwick: the neutron.'],
 ['Particles and configuration','Atomic number Z = protons; mass number A = protons + neutrons. Ions: electrons = protons − charge. Shells hold 2, 8, 8, 2 for elements 1–20, so Na (Z = 11) is 2,8,1. s orbitals are spherical (2 electrons); p orbitals are dumb-bell shaped (6 electrons in three orbitals).'],
 ['Isotopes','Isotopes have the same Z but different A. Relative atomic mass = Σ(mass number × % abundance)/100: chlorine 75% ³⁵Cl and 25% ³⁷Cl gives 35.5.']
],'Aluminium-27 (Z = 13) has 14 neutrons and 10 electrons in Al³⁺.',[
 ['The number of neutrons in ²³₁₁Na is ___.',['12','11','23','34'],0,'23 − 11.'],
 ['An element with atomic number 17 has the configuration ___.',['2,8,7','2,8,8','2,7,8','2,8,6'],0,'Fill 2, 8, then 7.']]),

LC('Periodic table and periodicity','Periodic table and periodicity',[
 ['Organisation','Elements are arranged by atomic number in periods (rows = number of shells) and groups (columns = valence electrons). Families: alkali metals (Group 1), alkaline-earth metals (Group 2), halogens (Group 7), noble gases (Group 0/8), and the transition metals in between.'],
 ['Trends','Across a period: atomic radius decreases; ionisation energy, electron affinity and electronegativity increase; metallic character falls. Down a group: radius increases; ionisation energy and electronegativity decrease; reactivity of metals increases and of halogens decreases.'],
 ['Why','Across a period the nuclear charge rises with the same shell; down a group more shells and shielding make the outer electrons easier to remove.']
],'Group 1 reactivity increases down the group because the outer electron is lost more easily.',[
 ['Which has the largest atomic radius?',['potassium','sodium','lithium','magnesium'],0,'It is farthest down Group 1 of those listed.'],
 ['Across Period 3 the electronegativity ___.',['increases','decreases','stays the same','becomes zero'],0,'Nuclear charge increases.']]),

LC('Chemical bonding and shapes of molecules','Chemical bonding and shapes of molecules',[
 ['Types of bond','Ionic (transfer of electrons: NaCl, MgO) gives high melting points and conduction when molten or dissolved. Covalent (sharing: CH₄, H₂O) gives low melting points and non-conductors. Coordinate bond: both shared electrons come from one atom (NH₄⁺, [Cu(NH₃)₄]²⁺). Metallic: ions in a sea of delocalised electrons. Hydrogen bonding explains the high boiling point of water. Van der Waals’ forces are weak forces between molecules.'],
 ['Shapes','Linear: H₂, O₂, Cl₂, HCl, CO₂. Non-linear (V-shaped): H₂O. Tetrahedral: CH₄ and NH₄⁺. Pyramidal: NH₃ (three bond pairs and one lone pair).'],
 ['Properties','Giant covalent structures (diamond, silica) are hard with very high melting points; graphite conducts because of delocalised electrons between layers.']
],'NH₃ has three bonds and a lone pair on nitrogen, so it is pyramidal.',[
 ['The shape of the water molecule is ___.',['non-linear','linear','tetrahedral','pyramidal'],0,'Two bond pairs and two lone pairs.'],
 ['Which compound has a coordinate bond?',['NH₄⁺','NaCl','CH₄','HCl'],0,'The lone pair on N is donated to H⁺.']]),

LC('Nuclear chemistry','Nuclear chemistry',[
 ['Radiation','Alpha (α, helium nucleus, ⁴₂He) is stopped by paper; beta (β, electron) by aluminium; gamma (γ, electromagnetic wave) is the most penetrating, stopped by thick lead. In an electric field α curves to the negative plate, β to the positive plate and γ is undeflected.'],
 ['Nuclear equations','Alpha emission: A − 4 and Z − 2. Beta emission: A unchanged and Z + 1. The sum of mass numbers and the sum of atomic numbers balance on both sides. Natural radioactivity occurs in heavy elements; artificial radioactivity is produced by bombarding nuclei.'],
 ['Half-life and uses','After n half-lives the amount left is original ÷ 2ⁿ. Uses: radiocarbon dating, tracers and cancer therapy, sterilisation, and power from fission. Nuclear reactions involve the nucleus; ordinary reactions involve only outer electrons.']
],'80 g with a half-life of 6 h leaves 80/2⁴ = 5 g after 24 h.',[
 ['After one alpha emission the atomic number ___.',['falls by 2','rises by 1','falls by 4','is unchanged'],0,'α = ⁴₂He.'],
 ['The most penetrating radiation is ___.',['gamma rays','alpha particles','beta particles','all equally'],0,'It needs thick lead.']]),

LC('Air','Air',[
 ['Composition','Dry air is about 78% nitrogen, 21% oxygen, 0.9% argon and about 0.04% carbon(IV) oxide, with traces of neon, helium and water vapour. It is a mixture because its components keep their properties and can be separated physically.'],
 ['Separation and uses','Air is liquefied and separated by fractional distillation (nitrogen boils off first at −196 °C, then argon, then oxygen). Uses: nitrogen for ammonia and as a coolant; oxygen for welding, respiration and steel making; argon in bulbs; neon in advertising signs; helium in balloons.'],
 ['Variation','Water vapour and CO₂ vary with place and time; pollutants vary near cities and industries.']
],'Passing air through KOH solution removes CO₂, and passing it over heated copper removes oxygen.',[
 ['The percentage of oxygen in air is about ___.',['21%','78%','1%','50%'],0,'Nitrogen is about 78%.'],
 ['Air is separated industrially by ___.',['fractional distillation of liquid air','filtration','electrolysis','crystallisation'],0,'Different boiling points.']]),

LC('Water','Water',[
 ['Properties and composition','Water forms when hydrogen burns in oxygen (2 volumes of H₂ to 1 of O₂). It is a good solvent for polar and ionic substances; dissolved oxygen supports aquatic life and dissolved CO₂ makes it slightly acidic.'],
 ['Hardness','Temporary hardness is caused by calcium or magnesium hydrogentrioxocarbonate(IV) and is removed by boiling. Permanent hardness is caused by calcium or magnesium sulphate or chloride and is removed by washing soda (Na₂CO₃) or ion-exchange resins. Hard water forms scum with soap.'],
 ['Water of crystallisation and treatment','Efflorescent substances lose water to air (Na₂CO₃·10H₂O). Deliquescent substances absorb water and dissolve (NaOH, CaCl₂, FeCl₃). Hygroscopic substances absorb water (conc. H₂SO₄). Treatment for town supply: screening, sedimentation, coagulation, filtration, chlorination.']
],'Boiling removes Ca(HCO₃)₂ as insoluble CaCO₃ but not CaSO₄.',[
 ['Permanent hardness is removed by ___.',['washing soda','boiling','filtering','adding salt'],0,'Na₂CO₃ precipitates Ca²⁺ and Mg²⁺.'],
 ['A substance that absorbs water from air and dissolves is ___.',['deliquescent','efflorescent','amphoteric','volatile'],0,'e.g. NaOH.']]),

LC('Solubility, solutions and colloids','Solubility, solutions and colloids',[
 ['Solutions','Unsaturated, saturated (holds all it can at that temperature) and supersaturated solutions. Solubility is the mass of solute in 100 g of solvent (or mol/dm³). Solubility usually rises with temperature; on cooling a saturated solution, the excess crystallises: mass crystallised = (S₁ − S₂) × mass of water/100.'],
 ['Solvents','Water dissolves polar and ionic substances; organic solvents dissolve fats, oils, paints and grease and are used to remove stains.'],
 ['Colloids and suspensions','A true solution has particles below 1 nm and is clear; a suspension (harmattan haze, muddy water, water paint) settles; a colloid (milk, fog, aerosol spray, rubber latex, emulsion paint) has particles of 1–1000 nm and shows the Tyndall effect.']
],'36 g NaCl dissolves in 100 g water. 250 g water dissolves 36 × 2.5 = 90 g.',[
 ['Harmattan haze is a ___.',['suspension','true solution','colloid','compound'],0,'The particles settle.'],
 ['A solution holding more solute than normal for its temperature is ___.',['supersaturated','saturated','dilute','unsaturated'],0,'It crystallises when disturbed.']]),

LC('Environmental pollution','Environmental pollution',[
 ['Air pollutants','CO (incomplete combustion; combines with haemoglobin), SO₂ (burning sulphur-containing fuels; acid rain), oxides of nitrogen (engines; acid rain), H₂S (decaying matter), CFCs (aerosols, refrigerators; destroy the ozone layer), lead compounds, dust and CO₂ (global warming).'],
 ['Water and soil pollution','Sewage and fertiliser run-off cause eutrophication; oil spills kill marine life and pollute beaches; heavy metals poison. Soil is polluted by oil spills, pesticides and non-biodegradable waste (plastics) that micro-organisms cannot break down; biodegradable waste decays.'],
 ['Control','Catalytic converters, unleaded fuel, treating sewage, recycling, afforestation, and using renewable energy.']
],'SO₂ + H₂O → H₂SO₃, which is oxidised to H₂SO₄ and falls as acid rain.',[
 ['CFCs mainly cause ___.',['depletion of the ozone layer','acid rain','eutrophication','smog only'],0,'They release chlorine atoms in the stratosphere.'],
 ['Which is non-biodegradable?',['polythene','paper','vegetable peels','dung'],0,'Microorganisms cannot break it down.']]),

LC('Acids, bases and salts','Acids, bases and salts',[
 ['Concepts','An acid gives H⁺ (H₃O⁺) in water or is a proton donor; a base is a proton acceptor and an alkali is a soluble base. Basicity is the number of replaceable H per molecule (HCl 1, H₂SO₄ 2, H₃PO₄ 3). Strong acids ionise completely, weak ones partially, which is why they conduct less. Indicators: litmus red/blue, methyl orange red/yellow, phenolphthalein colourless/pink.'],
 ['Salts','Normal salts (NaCl), acid salts (NaHSO₄), basic salts (Zn(OH)Cl), double salts (alum). Preparation: neutralisation, precipitation (insoluble salts), action of acids on metals or carbonates. Hydrolysis: salts of a strong acid and weak base are acidic (NH₄Cl, AlCl₃); of a weak acid and strong base are alkaline (Na₂CO₃, CH₃COONa); strong–strong salts are neutral.'],
 ['pH and titration','pH = −log[H⁺]; pOH = −log[OH⁻]; pH + pOH = 14. Titration: use MₐVₐ/Mᵦ Vᵦ = nₐ/nᵦ with the mole ratio from the equation. Concentration in g/dm³ = mol/dm³ × molar mass; dilution C₁V₁ = C₂V₂.']
],'25 cm³ of 0.1 M NaOH neutralises 20 cm³ of HCl: M = 0.1 × 25/20 = 0.125 M.',[
 ['The pH of 0.001 mol/dm³ HCl is ___.',['3','11','1','0.001'],0,'−log 10⁻³.'],
 ['An aqueous solution of ammonium chloride is ___.',['acidic','alkaline','neutral','amphoteric'],0,'NH₄⁺ hydrolyses.']]),

LC('Oxidation and reduction','Oxidation and reduction',[
 ['Definitions','Oxidation: gain of oxygen, loss of hydrogen, loss of electrons, increase in oxidation number. Reduction: the opposite. The oxidising agent is reduced and the reducing agent is oxidised.'],
 ['Oxidation numbers','Elements 0; simple ions = charge; H +1 (−1 in hydrides); O −2 (−1 in peroxides); the sum equals the charge. Examples: Mn in KMnO₄ +7, Cr in K₂Cr₂O₇ +6, S in H₂SO₄ +6, N in HNO₃ +5.'],
 ['Naming and tests','Use the oxidation number in names: iron(III) chloride, copper(II) oxide, potassium tetraoxomanganate(VII), sodium trioxocarbonate(IV). Acidified KMnO₄ (purple → colourless) and K₂Cr₂O₇ (orange → green) are oxidising agents used to test for reducing agents.']
],'Zn + CuSO₄ → ZnSO₄ + Cu: Zn is oxidised (reducing agent); Cu²⁺ is reduced (oxidising agent).',[
 ['The oxidation number of chromium in K₂Cr₂O₇ is ___.',['+6','+3','+7','+12'],0,'2 + 2x − 14 = 0.'],
 ['In 2Fe³⁺ + Sn²⁺ → 2Fe²⁺ + Sn⁴⁺ the reducing agent is ___.',['Sn²⁺','Fe³⁺','Fe²⁺','Sn⁴⁺'],0,'It loses electrons.']]),

LC('Electrolysis and electrochemical cells','Electrolysis and electrochemical cells',[
 ['Electrolysis','Electrolytes conduct by ions; non-electrolytes (sugar) do not. Cathode (−): reduction. Anode (+): oxidation. Products depend on the ions present, their position in the series and their concentration: dilute H₂SO₄ gives H₂ and O₂; concentrated NaCl gives H₂ and Cl₂; fused NaCl gives Na and Cl₂; CuSO₄ with platinum gives Cu and O₂; with copper electrodes, Cu is deposited and the anode dissolves.'],
 ['Faraday’s laws','Mass deposited ∝ charge (Q = It). One faraday (96,500 C) deposits one mole of a monovalent metal; mass = (Q/96,500) × M/z. 1 F liberates 11.2 dm³ of H₂ or Cl₂ and 5.6 dm³ of O₂ at s.t.p.'],
 ['Cells and corrosion','E°cell = E°(cathode) − E°(anode). The electrochemical series ranks metals by their tendency to lose electrons: K, Ca, Na, Mg, Al, Zn, Fe, Sn, Pb, H, Cu, Hg, Ag, Au. Rusting is an electrolytic process; protect iron by painting, greasing, galvanising, electroplating or sacrificial (cathodic) protection with Mg or Zn. Uses: electroplating, purifying copper, extracting Al, Na and making NaOH and Cl₂.']
],'2 A for 965 s through CuSO₄: Q = 1,930 C = 0.02 F; mass of Cu = 0.01 × 64 = 0.64 g.',[
 ['The product at the anode in concentrated NaCl solution is ___.',['chlorine','hydrogen','oxygen','sodium'],0,'Cl⁻ is discharged.'],
 ['E° Zn = −0.76 V and Cu = +0.34 V. The cell e.m.f. is ___.',['1.10 V','0.42 V','−1.10 V','0.76 V'],0,'0.34 − (−0.76).']]),

LC('Energy changes','Energy changes',[
 ['Enthalpy','Exothermic reactions release heat (ΔH negative); endothermic reactions absorb heat (ΔH positive). Examples: dissolving NaOH and combustion are exothermic; dissolving NH₄Cl, melting, thermal decomposition and photosynthesis are endothermic. q = mcΔT (c of water = 4.2 J g⁻¹ °C⁻¹); ΔH per mole = −q/n.'],
 ['Calculating ΔH','ΔH = Σ ΔHf(products) − Σ ΔHf(reactants) or bonds broken − bonds formed. Hess’s law: the enthalpy change depends only on the start and end states, so ΔH values along a path add up.'],
 ['Entropy and spontaneity','Entropy S measures disorder (gas > liquid > solid; dissolving and mixing increase S). ΔG = ΔH − TΔS. Spontaneous: ΔG < 0; equilibrium: ΔG = 0; non-spontaneous: ΔG > 0. Remember to convert J to kJ.']
],'ΔH = −50 kJ, ΔS = −100 J/K at 300 K: ΔG = −50 + 30 = −20 kJ/mol (spontaneous).',[
 ['A reaction with ΔH negative is ___.',['exothermic','endothermic','non-spontaneous always','at equilibrium'],0,'It releases heat.'],
 ['For which change does entropy increase?',['melting of a solid','condensation of steam','freezing of water','formation of a solid'],0,'The disorder increases.']]),

LC('Rates of chemical reaction','Rates of chemical reaction',[
 ['Collision theory','A reaction occurs when particles collide with at least the activation energy and with the right orientation. Rate = change in concentration ÷ time.'],
 ['Factors','Temperature (more particles exceed the activation energy; the rate roughly doubles for every 10 °C rise); concentration or pressure (more frequent collisions); surface area (powder reacts faster than lumps); catalyst (lower activation energy, unchanged at the end, e.g. MnO₂ for H₂O₂); light (halogenation of alkanes).'],
 ['Graphs','The gradient of a concentration–time curve gives the rate; it is steepest at the start and flattens as reactants are used up. Experiments: Na₂S₂O₃ + HCl (time for a cross to disappear), Mg or marble + HCl, iodine clock.']
],'If the rate doubles per 10 °C, a reaction taking 120 s at 20 °C takes 30 s at 40 °C.',[
 ['A catalyst speeds up a reaction by ___.',['lowering the activation energy','raising ΔH','being consumed','raising the temperature'],0,'It offers an easier route.'],
 ['Powdered marble reacts faster than lumps because of ___.',['larger surface area','higher temperature','lower density','a catalyst'],0,'More collisions occur.']]),

LC('Chemical equilibria','Chemical equilibria',[
 ['Reversible reactions','At dynamic equilibrium the forward and reverse rates are equal; concentrations stay constant but the reactions continue. K = [products]^coefficients/[reactants]^coefficients; only temperature changes K.'],
 ['Le Chatelier’s principle','A system at equilibrium opposes any change. Adding a reactant or removing a product shifts it right. Raising the temperature favours the endothermic direction. Raising the pressure favours the side with fewer gas moles. A catalyst changes the speed only, not the position.'],
 ['Examples','N₂ + 3H₂ ⇌ 2NH₃ (exothermic, 4 → 2 gas moles), N₂O₄ ⇌ 2NO₂ (endothermic), steam on hot iron. No calculations are required by the syllabus.']
],'N₂O₄ ⇌ 2NO₂ is endothermic, so heating gives a darker brown mixture (more NO₂).',[
 ['Raising the pressure on N₂ + 3H₂ ⇌ 2NH₃ shifts the equilibrium ___.',['to the right','to the left','not at all','to the right only if heated'],0,'Fewer gas moles on the right.'],
 ['A catalyst ___ the equilibrium position.',['does not change','shifts to the right','shifts to the left','doubles'],0,'It speeds up both directions equally.']]),

LC('Non-metals and their compounds','Non-metals and their compounds',[
 ['Laboratory gases','H₂: Zn + dil. HCl. O₂: heat KClO₃ with MnO₂ or decompose H₂O₂. Cl₂: MnO₂ + conc. HCl. CO₂: marble + dil. HCl. NH₃: NH₄Cl + Ca(OH)₂ heated. SO₂: Cu + conc. H₂SO₄. H₂S: FeS + dil. HCl. HCl: NaCl + conc. H₂SO₄. NO: Cu + dil. HNO₃; NO₂: Cu + conc. HNO₃.'],
 ['Tests','O₂ relights a glowing splint; H₂ burns with a pop; CO₂ turns lime water milky; Cl₂ bleaches damp litmus; NH₃ turns damp red litmus blue; SO₂ turns acidified K₂Cr₂O₇ green; H₂S blackens lead(II) ethanoate paper. Dry NH₃ with quicklime and Cl₂ with conc. H₂SO₄.'],
 ['Industrial processes and properties','Haber (NH₃): iron catalyst, about 450 °C, 200 atm. Contact (H₂SO₄): V₂O₅ catalyst. Ostwald: Pt oxidises NH₃ to NO. Conc. H₂SO₄ is a dehydrating, oxidising and hygroscopic agent. CO is poisonous (carboxyhaemoglobin); diamond and graphite are allotropes of carbon; rhombic and monoclinic are allotropes of sulphur.']
],'N₂ + 3H₂ → 2NH₃: 10 dm³ of N₂ gives 20 dm³ of NH₃.',[
 ['The catalyst in the Haber process is ___.',['iron','platinum','vanadium(V) oxide','nickel'],0,'V₂O₅ is for the contact process.'],
 ['CO₂ turns lime water ___.',['milky','blue','green','colourless'],0,'CaCO₃ precipitates.']]),

LC('Metals and their compounds','Metals and their compounds',[
 ['Extraction','Very reactive metals (Na, Al, Mg, Ca) by electrolysis (aluminium: alumina in molten cryolite). Less reactive metals by reduction with carbon or CO (iron in a blast furnace with limestone to remove silica as slag; Zn, Sn, Pb). Ores: haematite (Fe₂O₃), bauxite (Al₂O₃), cassiterite (SnO₂), galena (PbS), zinc blende (ZnS), chalcopyrite (CuFeS₂).'],
 ['Compounds and tests','NaOH by electrolysis of brine; Na₂CO₃ by the Solvay process; CaO from limestone or sea shells; cement from limestone and clay. Ion tests with NaOH: Cu²⁺ pale blue precipitate; Fe²⁺ green; Fe³⁺ reddish-brown; Zn²⁺, Al³⁺, Pb²⁺ white precipitates soluble in excess; Ca²⁺ white, insoluble in excess. Excess NH₃: Zn²⁺ dissolves, Al³⁺ does not, Cu²⁺ gives a deep blue solution.'],
 ['Transition metals and alloys','Transition metals have variable oxidation states, coloured ions, complexes and catalytic activity. Alloys: brass (Cu, Zn), bronze (Cu, Sn), steel (Fe, C), solder (Pb, Sn), duralumin (Al, Cu, Mg), stainless steel (Fe, Cr, Ni).']
],'Cryolite lowers the melting point of alumina from over 2,000 °C to about 950 °C.',[
 ['Brass is an alloy of ___.',['copper and zinc','copper and tin','iron and carbon','lead and tin'],0,'Bronze is copper and tin.'],
 ['Aluminium is extracted by ___.',['electrolysis of alumina in cryolite','reduction with carbon','roasting','the Solvay process'],0,'It is too reactive for carbon reduction.']]),

LC('Organic compounds: nomenclature and hydrocarbons','Organic compounds: nomenclature and hydrocarbons',[
 ['Homologous series','Carbon is tetravalent and catenates. Alkanes CₙH₂ₙ₊₂ (methane, ethane, propane, butane, pentane…); alkenes CₙH₂ₙ; alkynes CₙH₂ₙ₋₂. Name branched alkanes by the longest chain and number the substituent from the end giving the lowest number: CH₃CH(CH₃)CH₂CH₃ is 2-methylbutane. Isomers have the same molecular formula and different structures (butane has 2, pentane 3, hexane 5).'],
 ['Reactions','Alkanes: substitution with halogens in light. Alkenes and alkynes: addition (bromine water is decolourised; hydrogenation; polymerisation). Combustion of CₙH₂ₙ₊₂ uses (3n + 1)/2 volumes of O₂. Empirical formula from percentage composition: divide by the atomic masses and then by the smallest.'],
 ['Petroleum and aromatics','Crude oil is separated by fractional distillation into gas, petrol, kerosene, diesel, lubricating oil and bitumen; cracking breaks large molecules into smaller ones; reforming raises octane number. Ethyne comes from CaC₂ + H₂O. Benzene is an aromatic compound with delocalised electrons.']
],'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O: 10 cm³ of propane gives 30 cm³ of CO₂.',[
 ['The general formula of the alkenes is ___.',['CₙH₂ₙ','CₙH₂ₙ₊₂','CₙH₂ₙ₋₂','CₙHₙ'],0,'One double bond.'],
 ['Bromine water is decolourised by ___.',['ethene','ethane','methane','propane'],0,'Unsaturated compounds undergo addition.']]),

LC('Alkanols, alkanals, alkanones and alkanoic acids','Alkanols, alkanals, alkanones and alkanoic acids',[
 ['Functional groups','Alkanol –OH; alkanal –CHO; alkanone C=O inside the chain; alkanoic acid –COOH. CH₃CHO is ethanal, CH₃COCH₃ propanone, CH₃COOH ethanoic acid, C₂H₅OH ethanol. Glycerol is propane-1,2,3-triol.'],
 ['Reactions and tests','Ethanol: fermentation of sugar by yeast, then distillation (gin from palm wine). Oxidation: primary alkanol → alkanal → alkanoic acid; secondary → alkanone; tertiary resists oxidation (Lucas test distinguishes the classes). Fehling’s or Tollens’ test distinguishes alkanals (positive) from alkanones (negative).'],
 ['Acids','Alkanoic acids neutralise bases and carbonates and form esters with alkanols (esterification). Ethanedioic acid is a dicarboxylic acid; benzoic acid is an aromatic acid.']
],'Ethanol with acidified K₂Cr₂O₇ (excess) gives ethanoic acid; the orange mixture turns green.',[
 ['The functional group of alkanoic acids is ___.',['–COOH','–OH','–CHO','–CO–'],0,'The carboxyl group.'],
 ['Oxidation of a secondary alkanol gives ___.',['an alkanone','an alkanal','an acid','an alkene'],0,'Ketones resist further oxidation.']]),

LC('Alkanoates, soaps and amines','Alkanoates, soaps and amines',[
 ['Esters','Alkanoic acid + alkanol → ester + water. Naming: alkyl group of the alcohol first, then the acid with “-oate”: ethanoic acid + ethanol gives ethyl ethanoate. Esters smell fruity (flavours and perfumes). Fats and oils are esters of glycerol and fatty acids.'],
 ['Soaps and detergents','Saponification: fat + NaOH → soap + glycerol. Soap forms scum with hard water (insoluble calcium and magnesium salts); detergents (e.g. alkylbenzenesulphonates) do not. Hydrogenating unsaturated oils with H₂ and nickel gives margarine.'],
 ['Amines','Alkanamines contain –NH₂: primary (CH₃NH₂), secondary ((CH₃)₂NH) and tertiary ((CH₃)₃N) according to the number of alkyl groups on nitrogen.']
],'Methanoic acid + propan-1-ol → propyl methanoate + water.',[
 ['The by-product of saponification is ___.',['glycerol','ethanol','carbon dioxide','methane'],0,'Fats contain glycerol.'],
 ['(CH₃)₂NH is a ___ amine.',['secondary','primary','tertiary','quaternary'],0,'Two alkyl groups.']]),

LC('Carbohydrates, proteins and polymers','Carbohydrates, proteins and polymers',[
 ['Carbohydrates','Monosaccharides (glucose, fructose), disaccharides (sucrose, maltose, lactose) and polysaccharides (starch, cellulose, glycogen). Hydrolysis: sucrose → glucose + fructose; maltose → 2 glucose; lactose → glucose + galactose; starch and cellulose → glucose. Tests: Fehling’s solution (red precipitate with reducing sugars; sucrose is non-reducing); iodine gives a blue-black colour with starch; conc. H₂SO₄ dehydrates sugar to carbon.'],
 ['Proteins and enzymes','Proteins are polymers of amino acids joined by peptide bonds. Tests: Biuret (violet), Millon’s (red), ninhydrin (purple), xanthoproteic (yellow to orange). Enzymes are biological catalysts that are specific and are denatured by heat.'],
 ['Polymers','Addition polymers: polythene (ethene), PVC (chloroethene), polystyrene. Condensation polymers: nylon (diamine + dicarboxylic acid) and terylene (diol + diacid), with water lost. Thermoplastics soften on heating (polythene); thermosetting plastics do not (Bakelite). Natural rubber (isoprene) is vulcanised with sulphur.']
],'Starch + dilute acid, heated → glucose; the product gives a red precipitate with Fehling’s solution.',[
 ['Sucrose on hydrolysis gives ___.',['glucose and fructose','two glucose','glucose and galactose','starch'],0,'Sucrose is a non-reducing disaccharide.'],
 ['Nylon is formed by ___ polymerisation.',['condensation','addition','hydrolysis','fermentation'],0,'Water is lost.']]),

LC('Chemistry and industry','Chemistry and industry',[
 ['Chemical industries','Heavy chemicals are made in very large quantities (H₂SO₄, Na₂CO₃, NaOH, NH₃, cement); fine chemicals in small quantities and high purity (drugs, dyes, perfumes). Raw materials: soap (fats/oils + NaOH), cement (limestone + clay), glass (sand, Na₂CO₃, CaCO₃), ammonia (N₂ + H₂), sulphuric acid (sulphur, air, water), margarine (vegetable oil + H₂).'],
 ['Location and relevance','Industries are located near raw materials, energy, water, transport and markets. They create jobs, supply goods and earn foreign exchange but can pollute.'],
 ['Biotechnology','Use of living organisms or enzymes: yeast for brewing and baking, microorganisms for antibiotics (penicillin), enzymes in detergents, biogas (mainly methane) from waste, and genetic engineering for crops and medicines.']
],'Fermentation: glucose → ethanol + CO₂ catalysed by zymase from yeast.',[
 ['Which is a heavy chemical?',['sulphuric acid','a vitamin tablet','a perfume','a dye'],0,'Made in very large quantities.'],
 ['Biogas consists mainly of ___.',['methane','ethene','oxygen','carbon(II) oxide'],0,'Produced by anaerobic fermentation.']])
];
