# Physics objective-by-objective syllabus audit

**Official source:** JAMB IBASS, *Physics* syllabus (39 numbered topics), retrieved 21 December 2026:  
https://ibass.jamb.gov.ng/static/media/Physics%20edited.65b8f641c277efa3d4c8.pdf  
**Portal:** https://ibass.jamb.gov.ng/e-syllabus  
**App source inspected:** `lessons-phys.js`, all 39 lesson objects, including every body section, worked example and in-lesson check.  
**App build:** 2.5.8.  
**Audit date:** 21 December 2026.

## Verdict

**PARTIAL — not syllabus-complete.**

- 39/39 official topic routes exist in the app.
- **3 topics Covered, 36 Partial, 0 wholly Missing.**
- “Covered” means the published objective has an identifiable teaching route, a relevant worked example and assessment. It does not certify every answer key or guarantee mastery.
- “Partial” means the topic exists but at least one objective is absent, only named, too briefly treated, or not demonstrated/assessed adequately.
- This is a coverage audit, not a complete academic validation of all 214 Physics lesson checks.

The distinction matters: matching all 39 syllabus topic titles is not the same as teaching every objective under those titles.

## Detailed objective map

| # | Official topic | Verdict | Evidence in the actual lesson | Objective-level gaps / limitations |
|---:|---|---|---|---|
| 1 | Measurements and units | **Partial** | SI base/derived units, dimensions, homogeneity, standard form, percentage error, instrument precision, position/reference frames, displacement and position–time graph gradient are taught. A dimensional worked example, corrected micrometer zero-error question and percentage-uncertainty calculation are now present; the lesson has nine checks. | Instrument use is still mostly described rather than demonstrated. Measuring surface areas/volumes of regular and irregular bodies, mass/time measurement procedures, and compass/protractor direction work need worked practical-style examples. |
| 2 | Scalars and vectors | **Partial** | Definitions, vector addition, perpendicular resultants, component resolution, relative velocity and vector direction are taught. The lesson now has nine checks, including vertical component resolution and direction from east/north components. | Graphical vector construction/resolution remains absent: no scaled triangle/parallelogram or polygon-of-forces diagram and no graphical worked assessment. |
| 3 | Motion | **Partial** | Equations of uniformly accelerated motion, free fall, projectile equations (including a launch from a height), Newton’s laws, momentum/impulse, circular motion, SHM, forced vibration and resonance are taught. The lesson now assesses velocity–time graph area, force–time graph impulse area, numerical centripetal force, angular speed from period, and a projectile launched from a cliff with both horizontal and upward vertical velocity. It contains 13 checks. | Still needs explicit treatment and assessment of all motion types and causes, contact versus field forces, instantaneous velocity/acceleration from curved graphs, angular acceleration, SHM period/frequency/amplitude/velocity/energy, and fuller graph interpretation (including non-uniform and piecewise motion). No actual plotted graph is embedded; current graph questions describe graph shapes in text. **Technical correction retained:** distance–time gradient is speed; displacement–time/position–time gradient is velocity. |
| 4 | Gravitational field | **Partial** | Newton’s law, (g=GM/R^2), mass versus weight, escape velocity, gravitational potential, potential energy, conservative-field path independence, altitude variation, geostationary orbit and weightlessness are taught. One worked scaling example and seven checks exist. | Non-conservative fields are not explained or exemplified; causes of variation of (g) at different locations on Earth (latitude/rotation and Earth’s shape) are only briefly stated; no numerical escape-velocity or gravitational-potential worked calculation. The early description calls a geostationary orbit a “parking” orbit; these terms should not be treated as interchangeable. |
| 5 | Equilibrium of forces | **Partial** | Translational/rotational equilibrium, Lami’s theorem, moments, couples, centre of gravity and stability are introduced. A beam-moment example, 6–8–10 force-triangle check and Lami angle-definition check are present; the lesson now has seven checks. | A numerical Lami’s-theorem application, polygon-of-forces construction, force resolution in two axes, non-parallel rigid-body equilibrium and couple calculation are still missing or too thin. |
| 6 | Work, energy and power | **Partial** | Work, energy, power, kinetic/potential/elastic energy, conservation, efficiency, energy sources, environmental effects, dams, nuclear fission and solar collectors/panels are discussed. A power example and force–distance triangle check are present. | Energy transition/diversification, energy crisis, safe energy use and local uses are not developed. The force–distance graph objective has a check but no actual plotted graph or varied graph interpretation. The energy-and-society objectives need stronger assessment, including devices and conversion pathways. |
| 7 | Friction | **Partial** | Static/dynamic/limiting friction, coefficient, advantages/disadvantages, reduction, viscosity, terminal velocity and Stokes’ law are introduced. A limiting-friction example and five checks exist. | Stokes’ law is only written as a formula; no worked application. Factors affecting viscosity and terminal velocity are not analysed or assessed. |
| 8 | Simple machines | **Covered** | Machine types (lever, pulley, inclined plane, screw jack and wheel-and-axle), mechanical advantage, velocity ratio and efficiency are taught. A complete MA/VR/efficiency example and multiple numerical checks are provided. | The treatment is introductory; diagrams and fuller machine-specific examples would improve depth, but the published broad objectives have a teaching route and worked assessment. |
| 9 | Elasticity: Hooke’s law and Young’s modulus | **Partial** | Hooke’s law, elastic limit, stress, strain, Young’s modulus, force–extension curve landmarks, spring balance and elastic energy are taught, with a spring-energy example and five checks. | The official objective includes work done per unit volume in springs/elastic strings. The lesson treats total spring energy, not energy per unit volume or elastic strings. There is no actual force–extension graph to interpret. |
| 10 | Pressure | **Partial** | Pressure units, (P=F/A), atmospheric pressure, mercury/aneroid barometers, manometer, altitude variation, (P=\rho gh), Pascal’s principle and hydraulic press are taught. One liquid-pressure example and five checks exist. | Barometer-as-altimeter use is only asserted, not demonstrated with a height calculation or interpretation. The instruments are described but not compared/read from diagrams. |
| 11 | Liquids at rest | **Covered** | Density and relative density, upthrust, Archimedes’ principle, apparent weight, law of floatation, fraction submerged, ships and hydrometers are taught. A buoyancy worked example and five checks assess the main objectives. | More instrument/experimental detail would improve the lesson, but the syllabus objectives have explicit teaching and relevant numerical checks. |
| 12 | Temperature and its measurement | **Covered** | Thermometric properties, fixed points/calibration, Celsius/Kelvin/Fahrenheit conversion, liquid-in-glass, clinical, resistance, thermocouple and optical pyrometer are taught. A calibration example and conversion/type checks are provided. | The treatment is concise, but the listed objectives have an explicit route and worked assessment. |
| 13 | Thermal expansion | **Partial** | Linear, area and volume expansion, relationships between expansivities, real/apparent liquid expansion, applications and anomalous expansion of water are explained. A rod-expansion example and checks exist. | Real/apparent expansion is given as a relationship but has no worked numerical determination of real and apparent expansivity. No worked liquid-expansivity problem. |
| 14 | Gas laws | **Partial** | Boyle’s, Charles’s and pressure laws, absolute zero, combined gas law, ideal gas equation, STP molar volume and basic graph shapes are taught. A Charles’s-law example and numerical checks exist. | The Van der Waals equation is mentioned without being written or interpreted; the one-mole form and meaning of its constants are missing. |
| 15 | Quantity of heat | **Partial** | Heat capacity, specific heat capacity, (Q=mc\Delta T), method of mixtures, electrical heating and Newton’s law of cooling are introduced. A heater example and mixture/calorimetry checks exist. | Newton’s law of cooling is only stated, with no worked or assessed application. Electrical-method determination is not developed as an experiment with heat-loss considerations. |
| 16 | Change of state | **Covered** | Latent heat and specific latent heats, melting/evaporation/boiling, pressure and dissolved-substance effects, appliances and staged heating calculations are taught. A worked ice-to-water heating example and numerical/concept checks are present. | More multi-stage heating curves would strengthen the lesson, but the published core objectives have explicit teaching and assessment. |
| 17 | Vapours | **Partial** | Saturated/unsaturated vapour, saturated vapour pressure, boiling, dew point, relative humidity and wet/dry bulb hygrometry are taught. A relative-humidity example and checks exist. | Barometer-tube determination of saturated vapour pressure is only named; formation of mist, fog, clouds and rain is compressed into one sentence and rain formation is not explained; no wet/dry-bulb table or worked hygrometer estimation. |
| 18 | Structure of matter and kinetic theory | **Partial** | Atoms/molecules, Brownian motion, diffusion, cohesion/adhesion, surface tension/capillarity, gas assumptions, pressure and qualitative explanations of gas laws are introduced. A kinetic-theory example and checks exist. | The law of definite proportions is absent. Contact angle, surface tension and capillarity are named but not properly explained or assessed. Kinetic-theory explanations of melting, boiling, vaporisation and evaporation are incomplete. |
| 19 | Heat transfer | **Partial** | Conduction, convection, radiation, thermal conductivity, temperature gradient, surface effects, vacuum flask, land/sea breeze and engines are covered. A conduction-rate example and checks exist. | The operation of internal-combustion engines, jet engines and rockets is not explained; “convert heat to work” is insufficient for the objective. Heat-flux/temperature-gradient calculations have limited worked depth. |
| 20 | Waves | **Partial** | Wave energy transfer, wave speed, frequency, wavelength, amplitude, phase, wave number, transverse/longitudinal and stationary/progressive waves are taught. Checks now assess quarter-wavelength phase difference, wave speed, constructive interference, Doppler shift for approaching and receding sources, and propagation direction from the progressive-wave equation. The equation notation has been corrected to y=A sin[(2π/λ)(vt±x)] or y=A sin(ωt±kx). | Wave-vector representation and graphical superposition remain underdeveloped; interference patterns and stationary-wave node/antinode spacing need visual worked examples. The full official objective set still needs line-by-line audit. |
| 21 | Propagation of sound waves | **Partial** | Need for a medium, approximate speeds in air/water/steel, temperature/pressure effects, echo, reverberation, applications and echo-distance calculation are taught. A worked echo example and checks exist. | Speed comparisons are largely memorised values; no worked calculation comparing media or detailed reverberation problem. The effects of pressure and temperature are asserted but not demonstrated. |
| 22 | Characteristics of sound waves | **Partial** | Noise versus musical notes, pitch, loudness, intensity, quality, strings, open/closed pipes, overtones and resonance are taught. A closed-pipe example and checks exist. | No worked string-frequency example; the checks focus mainly on pitch, open-pipe frequency and intensity. Closed-pipe overtone sequence, harmonics/overtones and acoustic applications need broader assessment. |
| 23 | Light energy | **Partial** | Natural/artificial and luminous/non-luminous sources, (c=f\lambda), shadows/eclipses and pin-hole camera are addressed. A pin-hole camera example and five checks exist. | Eclipse/shadow geometry is not developed with ray diagrams; lunar versus solar eclipse and umbra/penumbra are not fully explained or assessed. |
| 24 | Reflection of light at plane and curved surfaces | **Partial** | Laws of reflection, plane/concave/convex mirrors, mirror formula, magnification, mirror rotation, principal-ray rules and optical applications are taught. Eleven checks include concave-mirror virtual-image magnification and a convex-mirror image-distance calculation. | Full diagram-based ray construction, virtual-image ray extensions, angular magnification and broader practical mirror applications still need visual practice. |
| 25 | Refraction of light through plane and curved surfaces | **Partial** | Snell’s law, refractive index, apparent depth, critical angle, total internal reflection, prism minimum deviation, lens formula, magnification, optical fibre, mirage and lateral displacement are taught. Eleven checks include a converging-lens image-distance calculation and optical-fibre total-internal-reflection principle. | Full lens ray-diagram practice, curved-surface refraction breadth and more varied numerical applications remain limited; confirm every detailed IBASS objective during the final line-by-line audit. |
| 26 | Optical instruments | **Partial** | Lens power and combinations, eye structure and defects, simple/compound microscope, astronomical telescope, camera and projector are introduced. Thirteen checks include projector focusing and image-size calculations, plus a numerical convex-lens correction for hypermetropia. | Detailed near/far point cases beyond the new worked example, and fuller microscope/telescope construction diagrams remain limited. |
| 27 | Dispersion of light and electromagnetic spectrum | **Partial** | Prism dispersion, spectrum order, primary colours, object/filter colours, rainbow and common radiation uses are taught. Twelve checks include spectrometer collimation, subtractive filter mixing, radiation detectors and a numerical frequency-to-wavelength conversion. | Pure-spectrum apparatus, broader subtractive colour mixing and detector coverage still need fuller treatment. |
| 28 | Electrostatics | **Partial** | Charge, charging methods, electroscope, Coulomb’s law, electric field intensity, potential, potential difference, plate field and lightning conductors are taught. A Coulomb-force example and checks exist. | Field-line patterns for isolated and interacting charges are not illustrated or assessed. Charge distribution on conductors and the electroscope’s uses need more explicit treatment. |
| 29 | Capacitors | **Covered** | Capacitor types/uses, (C=Q/V), parallel-plate factors, series/parallel combinations and stored energy are taught. A series-capacitor example and numerical/concept checks are provided. | The treatment is concise, but each published objective has a teaching route and relevant worked assessment. |
| 30 | Electric cells | **Partial** | Simple-cell polarisation/local action and remedies, Daniell/Leclanché, lead-acid, NiFe and lithium-ion cells, series/parallel combinations, internal resistance and efficiency are taught. A cell-current example and checks exist. | Solar cells are absent despite the official objective; comparison of lead-acid and NiFe advantages is not developed. Cell efficiency is stated but not demonstrated with a worked calculation. |
| 31 | Current electricity | **Partial** | EMF, p.d., current, internal resistance/lost volts, Ohm’s law, resistivity, series/parallel networks, metre bridge, potentiometer and Kirchhoff’s laws are taught. Fourteen checks include a potentiometer e.m.f. comparison, internal-resistance determination, simultaneous mesh-current solution and metre-bridge balance calculation. | Circuit-diagram practice, conductivity/resistivity relationship and broader multi-loop network configurations still need explicit treatment and visual assessment. |
| 32 | Electrical energy and power | **Partial** | Electrical energy/power equations, kWh, heating effect, house wiring, fuse selection, and high-voltage transmission are taught. The topic now includes a fuse-load suitability calculation, line-loss calculation using I²R, and a comparison showing how raising transmission voltage reduces current for fixed power. | More explicit assessment of series/parallel domestic wiring advantages, electrical safety/earthing and practical household-circuit interpretation is still needed; no circuit diagram is embedded. |
| 33 | Magnets and magnetic fields | **Partial** | Natural/artificial magnets, soft iron/steel, magnetisation/demagnetisation, bar-magnet/straight-wire/solenoid fields, flux, flux density and Earth’s magnetic elements are introduced. Checks now include same- and opposite-direction parallel currents and solenoid north-pole identification by the right-hand grip rule. | Field patterns for interacting poles and Earth’s field are not diagrammed; magnetic field around a circular coil and practical plotting/compass procedures need fuller treatment. Variation of Earth’s field and mineral exploration remain brief. |
| 34 | Force on a current-carrying conductor in a magnetic field | **Partial** | Fleming’s left-hand rule, (F=BIL\sin\theta), force on a moving charge, DC motor, electromagnets, microphone, moving-coil/iron instruments, galvanometer conversion and sensitivity are taught. New assessment calculates force per unit length between parallel conductors and force at an oblique angle. | Attractive/repulsive parallel-wire diagrams and a comparison of moving-iron versus moving-coil instruments remain absent. Broader apparatus/practical interpretation is still needed. |
| 35 | Electromagnetic induction | **Partial** | Faraday’s/Lenz’s laws, induced EMF, moving conductor, AC/DC generators, transformers, induction coil, self/mutual inductance, stored energy and eddy currents are covered. Twelve checks include a numerical self-induced e.m.f., inductor energy and mutual-induction concept. | Series/parallel equivalent inductance calculations, generator diagrams and fuller factors/applications assessment remain. |
| 36 | Simple AC circuits | **Partial** | Peak/RMS values, resistor/inductor/capacitor reactance, series RLC impedance, phase, power factor, average power and resonance are taught. Thirteen checks now include capacitor phase relation and the resonance condition. | Vector/phasor diagrams are absent; instantaneous power and complete capacitive-only/inductive-only numerical circuit treatments remain limited. |
| 37 | Conduction of electricity through liquids and gases | **Partial** | Electrolytes/non-electrolytes, electrolysis, both Faraday laws, electroplating, purification/extraction and gas discharge applications are taught. A first-law deposition example and checks exist. | No worked numerical application of Faraday’s second law; gas discharge is brief and does not explain the key discharge conditions/types. |
| 38 | Elementary modern physics / Bohr’s theory | **Partial** | Thomson/Rutherford/Bohr models, photon energy, photoelectric equation, stopping potential, thermionic emission, alpha/beta/gamma, half-life, fission/fusion, mass-energy, de Broglie relation and uncertainty principle are introduced. A half-life example and five checks exist. | Atomic model limitations, atomic structure, energy-level transitions/spectra, X-ray properties/applications, stable/unstable nuclei, isotopes, mass defect/binding energy calculations and uncertainty-principle numerical problems are absent or insufficient. Photoelectric stopping-potential calculations are not worked. |
| 39 | Introductory electronics | **Partial** | Conductors/semiconductors/insulators, band-gap concept, intrinsic/extrinsic materials, n-/p-type carriers, diode bias/rectification and transistor amplification are taught. A transistor-current-gain example and checks exist. | Electron-versus-hole carrier distinction is not explicitly assessed; no worked diode rectifier output or transistor circuit analysis. |

## Cross-topic and assessment findings

1. **Topic-title matching is not enough.** The app has 39 matching Physics lessons, but 36 have objective-level omissions or insufficient worked/assessed treatment.
2. **Graph/diagram dependence is a recurring weakness.** Vector construction, motion graphs, force–time and force–distance graphs, ray diagrams, wave patterns, electric/magnetic field patterns, phasors and circuit diagrams need actual visual teaching and interpretation.
3. **Practical measurement and apparatus use is underdeveloped.** Measuring instruments, barometers/manometers, potentiometers, meter bridges, hygrometers and spring balances are often described rather than demonstrated.
4. **Some checks are cross-topic or duplicated.** Examples found include a prism-colour question inside Electrostatics, a capacitor-charge question inside Electric Cells, a capacitor/resistance question inside Current Electricity, and an electrical-energy question inside Magnets and Magnetic Fields. Current Electricity also repeats a battery-current stem. These should be moved to their correct topics or replaced.
5. **A known conceptual wording error exists:** distance–time graph gradient is speed, not velocity. Use displacement–time/position–time for velocity.
6. **Question count is not mastery evidence.** The lesson module contains 214 checks, but the count does not establish full objective coverage or academic correctness.

## Priority remediation order

**Priority 1 — objective gaps with high exam value**
- Motion: graphs, force–time impulse, circular motion, SHM numericals, projectiles from height, instantaneous quantities.
- Equilibrium: Lami’s theorem, triangle/polygon of forces, 2D force resolution and rigid-body equilibrium.
- Waves and sound: wave equation, phase/wave vector, interference, beats, Doppler effect, string harmonics and sound applications.
- Geometrical optics: ray diagrams, lateral displacement, minimum deviation, lens/mirror image construction, optical-instrument calculations.
- Electricity and magnetism: Kirchhoff networks, metre bridge/potentiometer, fuse ratings, parallel-wire force, inductance combinations and phasor diagrams.
- Modern physics: atomic spectra, X-rays, isotope/stability concepts, stopping potential, binding energy and uncertainty calculations.

**Priority 2 — practical/qualitative objectives**
- Instrument use and uncertainty; experimental measurement of density, expansivity, heat capacity and vapour pressure.
- Energy and society/safe energy use; viscosity/Stokes’ law; molecular phenomena and law of definite proportions; engines and gas discharge.
- Solar cells, Earth’s magnetic field, and electronics carrier/rectifier details.

**Priority 3 — quality control**
- Correct the distance–time graph wording.
- Remove cross-topic and duplicate checks.
- Independently verify every Physics answer key, distractor and explanation.

## Scope and limitations

- The official PDF was read through the JAMB IBASS document text, including the general objectives and all 39 numbered topics. Its extracted text contains some formatting/typographical irregularities; this audit preserves the published objective scope rather than silently rewriting it.
- All 39 actual lesson objects were inspected. The audit compared teaching text, the single worked-example field and in-lesson question stems; it did not independently solve all 204 checks.
- “Covered” is a syllabus-route verdict only, not external expert certification or proof of learner mastery.
- The app is an independent study aid, not a JAMB product or endorsement.


## Session 15 — measurement, vector and equilibrium assessment remediation (21 December 2026)
- Measurements and units: added a positive micrometer zero-error correction problem and a percentage-uncertainty calculation. The topic now has nine checks.
- Scalars and vectors: added vertical force-component resolution and direction from perpendicular vector components. The topic now has nine checks.
- Equilibrium of forces: added a force-triangle 6–8–10 application and a Lami’s-theorem angle-definition check. The topic now has seven checks. A full numerical Lami application and graphical force construction remain outstanding.
- Validation: all 39 Physics lesson objects parsed; 214 total checks; every check has four distinct options, a valid answer index and a non-empty explanation; zero exact duplicate stems and zero structural errors.
- Lesson-source commit: 5a2691c80faa6912e12383df19dc6c93714519ea.
- Scope: focused remediation only. Physics remains PARTIAL (3 covered, 36 partial); diagrams, practical measurement tasks, remaining objective gaps and independent academic answer-key review remain open.


## Session 19 — electrostatics, capacitors, electric cells and solar cells (21 December 2026)
- Electrostatics: added five checks on unlike-charge Coulomb force, cancellation of equal-charge fields at the midpoint, electric potential energy, charge quantisation and uniform-field potential difference.
- Capacitors: added five checks on dielectric effect, stored energy, isolated-capacitor charge conservation, parallel charge and capacitance from Q/V.
- Electric cells: added five checks on loaded-cell current, terminal voltage, parallel-cell e.m.f., internal-resistance calculation and the effect of electrode area.
- Introductory electronics: added four checks on the photovoltaic effect, charge-controller purpose, illumination/current relationship and semiconductor classification of solar cells.
- These four lessons gained 19 checks. Current Physics inventory: 260 checks across 39 lesson objects. Topic counts: Electrostatics 10; Capacitors 11; Electric cells 9; Introductory electronics 9.
- Source-level structural validation: 39 lessons; 260 checks; zero malformed question structures, duplicate options, invalid answer indices, empty explanations or exact duplicate stems. This does not constitute independent academic review or browser testing.
- Lesson-source commit: 5120d3bab6978dda0de265038b5597be59f8fbde.
- Remaining: diagrams and circuit/field representations, fuller practical/electronics objective coverage, broader topic-specific question banks and independent answer-key verification.


## Session 20 — current electricity, electrical power and magnetic fields (21 December 2026)
- Current electricity: five checks added for mixed series/parallel networks, Kirchhoff junction calculation, resistivity scaling and metre-bridge balance.
- Electrical energy and power: five checks added for tariff calculation, appliance resistance/current, fuse selection and high-voltage transmission losses.
- Magnets and magnetic fields: five checks added for right-hand grip direction, flux, flux linkage, parallel-wire interaction and electromagnet strength.
- Force on a current-carrying conductor: three checks added for perpendicular and angled conductor force and galvanometer-to-voltmeter conversion.
- Added 18 checks. Physics now has 278 checks across 39 lesson objects. Topic totals: Current electricity 10; Electrical energy and power 10; Magnets and magnetic fields 9; Force on a current-carrying conductor 8.
- Structural audit: all 278 question rows parsed; zero malformed rows, duplicate options, invalid answer indices, empty explanations or exact duplicate stems. Source-level check only; academic and Android runtime review remain open.
- Lesson-source commit: f14667f2c58f4acd1fb3a28f28ad230906bfa523.


## Session 21 — induction, transformers, a.c. circuits and conduction (21 December 2026)
- Electromagnetic induction: added four distinct application checks covering self-induced emf from a changing current, motional emf, ideal-transformer current ratio and transformer efficiency. Topic now has 9 checks.
- Simple a.c. circuits: added four checks covering period/frequency, inductive reactance, capacitive reactance and series-RLC resonant frequency. Topic now has 11 checks.
- Conduction through liquids and gases: added five checks covering charge transfer, electrochemical equivalent, anion migration, Faraday charge for a divalent deposit and gas-discharge emission. Topic now has 10 checks.
- Added 13 checks. Physics now has 291 checks across 39 lesson objects.
- Source-level validation: all 291 question rows parsed; four distinct options, valid answer index and non-empty explanation per row; zero exact duplicate stems or structural errors. This does not certify independent academic review or full syllabus coverage.
- Remaining: objective-level syllabus traceability, diagrams/graphs and practical coverage where required, wider gaps in other topics, independent answer-key review and Android runtime tests.


## Session 22 — simple harmonic motion and force equilibrium (21 December 2026)
- Motion: expanded teaching on SHM displacement/acceleration, angular frequency, maximum speed and acceleration, energy, simple-pendulum period and mass-spring period; clarified angular motion and contact versus field forces. Added five checks spanning spring-period calculation, pendulum period, maximum SHM speed, acceleration at the extremes and force classification. Motion now has 18 checks.
- Equilibrium of forces: expanded three-force equilibrium, Lami's theorem conditions, closed force triangles/polygons, couples/torque and stability. Added four checks on couple moment, a 5-12-13 force triangle, polygon closure and stability. Topic now has 11 checks.
- Added nine checks. Physics now has 300 checks across 39 lesson objects.
- Structural validation: all 300 rows parse; each has four distinct options, a valid answer index and a non-empty explanation; zero exact duplicate stems or structural errors. This is not independent academic certification or complete objective traceability.
- Remaining: objective-by-objective syllabus mapping, diagrams/graphs/practical tasks where needed, remaining topic gaps, independent answer-key audit and Android runtime validation.


## Session 23 — thermal physics expansion (21 December 2026)
- Expanded teaching notes and added two topic-specific assessment checks each for Thermal expansion, Gas laws, Quantity of heat, Change of state, Vapours and Heat transfer.
- New coverage includes experimental linear-expansion gradients and hole expansion; molecular interpretation and constant-pressure/constant-volume gas-law applications; specific heat capacity and electrical energy; latent heat calculations; dew-point/relative-humidity interpretation; and conduction-rate scaling.
- Added 12 checks. All six topics now have seven checks each; Physics inventory is 312 checks across 39 lesson objects.
- Structural validation parsed all 39 lessons and 312 question rows: four distinct options, valid answer indices, non-empty explanations, zero exact duplicate stems and zero structural errors.
- This is structural validation, not independent academic review. Full answer-key audit, official-objective traceability, visual/practical coverage and Android runtime testing remain outstanding.
- Lesson source commit: 72be570c1b6bb0e57f043f5c6cf2ee9f0e285809.


## Session 24 — waves and sound expansion (21 December 2026)
- Expanded Waves teaching on stationary-wave nodes/antinodes, coherent-source interference conditions and the absence of progressive energy transfer in a stationary wave. Added three checks on node–antinode spacing, destructive interference and wavelength from node spacing.
- Expanded Propagation of sound waves on temperature dependence, sonar round-trip timing and reverberation. Added two checks on sonar depth and sound speed at 20 °C.
- Expanded Characteristics of sound waves on pipe harmonics, string tension and decibel changes. Added three checks on a closed-pipe first overtone, string-frequency scaling and sound-level difference.
- Added eight checks. Topic totals: Waves 15; Propagation of sound waves 7; Characteristics of sound waves 8. Physics inventory: 320 checks across 39 lesson objects.
- Structural validation: 39 lessons, 320 questions; four distinct options, valid answer indices, non-empty explanations; zero exact duplicate stems and zero structural errors. Academic review and real-device testing remain outstanding.
- Lesson-source commit: 362c5eb872622586b1a6d950b1c8fb9eaf592ae2.


## Session 25 — geometrical optics and spectrum assessment (21 December 2026)
- Reflection of light: +2 checks; now 11. Added a concave-mirror virtual, erect, magnified image calculation and a convex-mirror image-distance calculation.
- Refraction of light: +2 checks; now 11. Added converging-lens image-distance calculation and optical-fibre total-internal-reflection principle.
- Optical instruments: +3 checks; now 13. Added projector focusing, projector image-size and numerical hypermetropia correction.
- Dispersion/EM spectrum: +2 checks; now 12. Added frequency-to-wavelength conversion and photoelectric detection of ultraviolet radiation.
- Total added: 9. Physics inventory: 39 lesson objects, 329 in-lesson checks.
- Structural validation: 39 lessons, 329 questions; four distinct options, valid answer indices, non-empty explanations; zero exact duplicate stems and zero malformed question structures. This is structural validation only, not independent academic certification.
- Lesson-source commit: e6b58571007360487b73533d849c16a77c427680.
- Full objective-level traceability, ray/construction diagrams, practical coverage, independent answer-key audit and Android runtime tests remain open.
