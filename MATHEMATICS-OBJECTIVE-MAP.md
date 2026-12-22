# Mathematics — detailed objective-to-lesson syllabus audit

**Official source:** JAMB IBASS Mathematics syllabus PDF  
**Official PDF:** https://ibass.jamb.gov.ng/static/media/MATHS%20SYLLABUS.e38b5e51e2f2c5eb7b9e.pdf  
**IBASS portal:** https://ibass.jamb.gov.ng/e-syllabus  
**Audit date:** 21 December 2026  
**App build inspected:** 2.5.8  
**Lesson source inspected:** `lessons-math.js` (all 23 lesson objects, body sections, worked examples and checks)

## Verdict definitions

- **Covered:** The objective is explicitly taught and there is a relevant worked example or check. This does not certify every answer key.
- **Partial:** Some relevant explanation or assessment exists, but a stated syllabus subtopic, application, worked example, graph/diagram or assessment route is missing or too thin to verify.
- **Missing:** No adequate teaching and assessment route was found in the current lesson.
- A topic-level label or a few checks do not count as complete objective coverage.

## General objectives

| Official general objective | Verdict | Evidence / gap |
|---|---|---|
| Acquire computational and manipulative skills | Partial | All 23 lessons contain procedural mathematics, but breadth and difficulty are uneven; several official subskills have no worked example or check. |
| Develop precise, logical and formal reasoning | Partial | Algebraic methods and explanations exist. There is no systematic proof/reasoning strand or consistent multi-step reasoning assessment across topics. |
| Develop deductive skills in interpreting graphs, diagrams and data | Partial | Some lessons explain graph interpretation, histograms and ogives, but several required graphs are only named or described; no verified diagram-rich assessment set. |
| Apply mathematical concepts to daily-life problems | Partial | Phone pricing, interest, shares and practical examples occur, but contextual applications are not consistently spread across all topics. |

## Section I — Number and Numeration

| Official topic and objective areas | Verdict | Audit evidence and specific gaps |
|---|---|---|
| 1. Number bases / modular arithmetic — four operations in bases 2–10; conversion between bases including fractional parts; modular operations | **Partial** | Four base-arithmetic operations are demonstrated with base-4/base-5 examples; fractional conversion has a worked 0.625₁₀ = 0.101₂ example. Session 29 adds explicit modular addition, subtraction (including negative residues), multiplication, congruence solving with a non-invertible coefficient, and modular division via a multiplicative inverse. The topic still lacks broad base-by-base coverage across bases 2–10 and a fuller range of fractional conversions; the topic remains PARTIAL. |
| 2. Fractions, decimals, approximations and percentages — four operations; significant figures; decimal places; percentage error; simple interest; profit/loss; ratio/proportion/rate; shares and VAT | **Partial** | Fraction operations, decimal operations, recurring-decimal conversion, rounding/bounds and percentage error are taught and checked. Assessment now includes percentage increase/decrease, successive discounts, ratio sharing, direct and inverse proportion, unit pricing, simple-interest amount, VAT-inclusive price reversal and dividend yield. The lesson now has 31 checks, including reverse-percentage/marked-price recovery, explicit profit and loss calculations, ratio simplification across units, fraction addition, decimal subtraction, speed-unit conversion, finding a simple-interest rate, and cost-price recovery from a loss. Remaining work is a final objective-by-objective syllabus cross-check, broader mixed multi-step assessment where warranted, and independent answer-key verification; no completion claim is made. |
| 3. Indices, logarithms and surds — index laws/equations; standard form; log laws; arbitrary positive bases; change of base; index-log relationship; simplify, rationalise and operate on surds | **Covered (teaching + assessment)** | Official IBASS Topic 3 objectives are traced to the lesson and 29 checks: (1) index laws/fractional powers — Q1, Q11–12, Q18–19, Q27; (2) index–log relationship — teaching sections 3 and 6, Q2, Q6–7, Q29; (3) index equations — Q4, Q11–12, Q18–19; (4) logarithms in different bases, laws and domain — Q2, Q4, Q6–7, Q13–14, Q20–21, Q28–29; (5) simplify/rationalise surds — Q3, Q15, Q22, Q24; (6) basic surd operations — Q8–10, Q16, Q23, Q25. Standard-form representation and operations are taught and assessed in Q5, Q17 and Q26. All 29 answer indices, calculations and explanations were rechecked against the stems and options in this pass; no answer-key mismatch found. Topic 3 passes the current teaching-route and assessment audit. This is not a claim of external examiner certification.
| 4. Sets — types; set algebra and symbols; cardinality; Venn diagrams up to three sets | **Covered (teaching + assessment)** | Official IBASS objectives verified: identify empty, universal, complement, subset, finite, infinite and disjoint sets; solve cardinality problems; use set symbols; and solve Venn problems involving up to three sets. Teaching covers set types, subset/power-set counts, union, intersection, complement, difference, absorption, two-set and three-set inclusion–exclusion. The labelled SVG separates all seven interior regions and the outside region; its lower labels were repositioned to avoid overlap. The 18 checks now include disjointness, symbolic set algebra, two-set cardinality, exactly-one, three-set inclusion–exclusion, pair-only, single-only and neither-region calculations. All 18 answer indices, calculations and explanations were rechecked against their stems and options in this pass; no mismatch found. This is a teaching-route and assessment audit, not external examiner certification. |

## Section II — Algebra

| Official topic and objective areas | Verdict | Audit evidence and specific gaps |
|---|---|---|
| 5. Polynomials — change subject; add/subtract/multiply/divide; factorise and find roots up to degree 3; factor/remainder theorems; simultaneous linear/quadratic equations; graphs up to degree 3 and maxima/minima | **Partial** | Official IBASS objective groups are mapped to teaching and checks: change subject; polynomial operations and defined/undefined quotients; factor/remainder theorem; factorisation by common factors, regrouping, difference of squares, perfect squares and cubic factors; roots through degree 3; one-linear/one-quadratic systems; cubic graph roots, intercepts and local extrema. Added a plotted SVG for y=x³−3x and 11 checks spanning operations, quotient restrictions, remainder theorem, cubic factorisation, simultaneous substitution and graph extrema. This strengthens coverage but does not close the topic: additional independent graph-reading and mixed problem sets, objective-to-question traceability, and independent answer-key verification remain.
| 6. Variation — direct, inverse, joint, partial; percentage increase/decrease | **Partial** | Direct, inverse, joint and partial variation are taught; a two-constant partial-variation model is solved from observations and used to predict a value. Percentage increase and decrease are demonstrated, including the non-linear percentage effect for square and reciprocal-square variation. More varied mixed-form assessment is still needed. |
| 7. Inequalities — analytical and graphical linear solutions; quadratic inequalities with integral roots; graph interpretation | **Partial** | Linear sign reversal, number-line notation, quadratic sign intervals and integer solutions are taught. A system of two linear inequalities is now worked using solid/dashed boundaries, test points, shading and the intersection point. A plotted shaded-region graphic and broader graph-reading questions are still absent. |
| 8. Progression — nth term; sums of AP and GP; sum to infinity | **Partial** | AP/GP nth-term methods, finite AP and GP sums, the r=1 special case and a convergent GP sum to infinity are taught and assessed. Session 14 adds two finite-AP sum checks. The topic has eight checks, but broader mixed progression problems remain limited. |
| 9. Binary operations — closure, commutativity, associativity, distributivity, identity and inverse (simple cases) | **Partial** | Closure, commutativity, associativity and distributivity are defined and tested with examples; identity and inverse are solved algebraically, with attention to the underlying set. More varied assessment across different finite and infinite sets is still needed. |
| 10. Matrices and determinants — algebra up to 3×3; determinants up to 3×3; inverse of 2×2 | **Partial** | Matrix order and compatibility, addition/subtraction, scalar multiplication, matrix multiplication including a 3×3-by-3×1 example, 3×3 addition, 3×3 determinant expansion and the 2×2 inverse are taught. The assessment bank remains small relative to the range of matrix operations and determinant calculations. |

## Section III — Geometry and Trigonometry

| Official topic and objective areas | Verdict | Audit evidence and specific gaps |
|---|---|---|
| 11. Euclidean geometry — lines/angles; triangles, quadrilaterals and polygons; circle theorems; intersecting chords; construction of special angles | **Partial** | Angle/line rules, triangle and polygon sums, circle theorems, cyclic quadrilaterals, intersecting chords, quadrilateral properties and compass procedures for perpendicular bisectors, angle bisectors, perpendiculars and 30°, 45°, 60°, 75°, 90° and 120° constructions are taught. The construction procedures are text-only and no construction diagrams are embedded; visual construction practice remains a gap. |
| 12. Mensuration — plane lengths/areas; arcs/chords/sectors/segments; surface areas/volumes of solids and composites; Earth as sphere, longitude/latitude distance | **Partial** | Plane figures, arcs, chords, sectors, segments, cuboids, cylinders, cones, spheres, prisms and pyramids are covered. A cylinder–hemisphere composite includes volume and exposed surface area; Earth-distance examples cover meridian and latitude-parallel distances. Practice across total surface areas and varied composite figures remains limited. |
| 13. Loci — interpret loci for parallel lines, perpendicular bisectors, angle bisectors and circles | **Covered at teaching-route level** | All four required locus families are explicitly taught, with construction methods and relevant checks. More diagram-based practice would improve confidence, but no named objective is clearly absent from the lesson. |
| 14. Coordinate geometry — midpoint, gradient, distance, parallel/perpendicular conditions; line equations in two-point, point-slope, slope-intercept and general forms; section formula, collinearity and coordinate-triangle area | **Partial** | The four required straight-line forms, midpoint, gradient, distance and parallel/perpendicular conditions are taught and checked. Session 13 adds internal section formula, collinearity and coordinate-triangle area with worked rules and checks. These additions extend beyond the core coordinate-geometry list; broader problem variety and independent answer review remain. |
| 15. Trigonometry — sin/cos/tan for −360° to 360°; special angles; elevation/depression; bearings; triangle area and sine/cosine rules; sine/cosine graphs | **Partial** | Trig ratios, quadrant signs for negative and reflex angles, special values including 75°, 105° and 135°, elevation/depression, bearings, sine/cosine rules, triangle area and sine/cosine graph key points and transformations are taught. Session 13 adds core identities and interval-based equation solving. No embedded plotted graph or diagram-based assessment is present. |

## Section IV — Calculus

| Official topic and objective areas | Verdict | Audit evidence and specific gaps |
|---|---|---|
| 16. Differentiation — limits; derivatives of explicit algebraic and simple trigonometric functions (sine, cosine, tangent) | **Partial** | Algebraic limits by factor cancellation and conjugate rationalisation, the derivative limit definition, power/chain rules and derivatives of sine, cosine and tangent (with radians specified) are taught. Composite trigonometric derivative examples/checks have been added. Product/quotient-rule breadth and a wider set of limit forms remain limited. |
| 17. Application of differentiation — rates of change; maxima and minima | **Covered at teaching-route level** | Related rates/chain rule, stationary points, second-derivative test, optimisation and a rectangle maximum-area example are taught, with relevant checks. |
| 18. Integration — explicit algebraic and simple trigonometric functions; area under curve (simple cases) | **Partial** | Algebraic power-rule integration, definite integrals, constants of integration, area for simple curves above/below the axis, and simple trigonometric antiderivatives including sec², cosec², sec·tan and cosec·cot are taught and checked. More varied area-under-curve problems remain limited. |

## Section V — Statistics

| Official topic and objective areas | Verdict | Audit evidence and specific gaps |
|---|---|---|
| 19. Representation of data — frequency distributions; histogram, bar chart and pie chart interpretation | **Partial** | Frequency tables, bar-chart/histogram distinctions, pie-sector calculations, frequency density and unequal-width histogram interpretation are taught with worked numerical examples. There are no embedded plotted histograms, bar charts or pie charts for direct visual reading. |
| 20. Measures of location — mean, mode, median for ungrouped/grouped data; cumulative frequency; ogive for median, quartiles and percentiles | **Partial** | Ungrouped and grouped mean, median and mode methods are taught, including grouped median/mode calculations, cumulative-frequency coordinates, ogive quartile/percentile reading and interpolation. The ogive is described by coordinate data rather than supplied as a plotted chart; direct visual graph reading remains limited. |
| 21. Measures of dispersion — range, mean deviation, variance and standard deviation for ungrouped and grouped data | **Partial** | Range, ungrouped mean deviation/variance/standard deviation, and grouped-frequency mean deviation, population variance and standard deviation are demonstrated with worked calculations and checks. Interval-grouped estimates use class midpoints. More varied interval tables and independent answer-key review remain. |
| 22. Permutation and combination — linear/circular arrangements; repeated objects | **Partial** | Linear arrangements, selections, repeated-letter arrangements, circular arrangements, together/not-together restrictions and block methods are taught and assessed. The current question count is still modest for the range of possible restrictions and contexts. |
| 23. Probability — experimental probability; addition/multiplication rules for mutually exclusive and independent cases | **Partial** | Experimental probability, complement, mutually exclusive addition, general addition, independent multiplication and without-replacement calculations are taught and checked. Session 14 adds explicit experimental, mutually exclusive, overlapping-event and complement questions. The lesson still needs more varied multi-stage tree-diagram practice. |

## Summary of results

- **Covered at teaching-route level:** 2 topics (Loci; Application of Differentiation).
- **Partial:** 21 topics.
- **Missing:** No whole topic is absent, but several sub-objectives remain too thin, lack visual assessment, or need broader question coverage.
- **Overall Mathematics verdict: PARTIAL — not syllabus-complete.**

### Highest-priority missing sub-objectives

1. **Trigonometry:** sine and cosine graphs.
2. **Polynomials:** polynomial graphs up to degree 3 and interpretation of maxima/minima.
3. **Matrices:** 3×3 operations and determinants.
4. **Statistics:** ogive interpretation; grouped median/mode; grouped mean deviation.
5. **Number and Numeration:** non-decimal subtraction/division, fractional-base conversion practice, standard form, full surd operations.
6. **Mensuration:** pyramids, composite solids and an Earth-surface distance application.
7. **Geometry:** visual construction procedures and graph/diagram practice.
8. **Data representation:** interpretation of actual histogram, bar-chart and pie-chart displays.

### Academic-content warnings discovered during the audit

- The Number Bases lesson says the easiest method for operations is to convert to base ten, but its practice does not cover all four operations in bases 2–10.
- The GP finite-sum formula is written in two equivalent forms, but the r = 1 case is omitted.
- The matrices lesson includes 3×3 determinant expansion in the prose but no worked numerical 3×3 example or assessment.
- The Measures of Dispersion lesson uses the population variance divisor (n or total frequency). The app should explicitly state that convention and avoid silently mixing population and sample variance.
- Several topics have only three or four checks, so the current 116 Mathematics checks are not sufficient evidence of mastery or complete objective coverage.

## Method and limitations

The official IBASS Mathematics PDF was checked using its indexed page content for pages 2–5, including the detailed topic/objective tables. The 23 current lesson objects in `lessons-math.js` were inspected, including teaching sections, worked examples and check stems. This is a syllabus coverage audit, not a full mathematical proofread of every option, answer index and explanation. The original PDF should still receive a final visual page-by-page check before release. All answer keys and distractors require a separate independent academic validation pass.

The app is an independent study aid, not a JAMB product or endorsement.


## Remediation update — 21 December 2026 (Sessions 9–10)

- Measures of Location now includes a worked grouped-mean calculation using class midpoints and a direct assessment; it also explains reading quartiles from an ogive and calculating the interquartile range.
- Measures of Dispersion now includes a fully worked frequency-table calculation of mean deviation, population variance and population standard deviation, plus direct grouped-data checks. For interval-grouped data, class midpoints are used and results are estimates.
- These additions close the specifically identified teaching gaps for grouped mean deviation and grouped standard deviation at introductory worked-example level. The overall topic remains PARTIAL because broader varied practice, visual chart/ogive interpretation, and independent academic validation are still outstanding.
- The objective map's earlier audit snapshot remains the baseline; use this remediation update alongside it rather than treating every older gap statement as current.


## Remediation update — Session 11 (21 December 2026)

- Differentiation now explains removable limits using factor cancellation and conjugates, connects the derivative to the limit definition, and explicitly teaches sine, cosine and tangent derivatives in radians with the chain rule.
- Added a worked trigonometric derivative example and three direct checks: a composite sine/cosine derivative, a composite tangent derivative, and a radical limit evaluated by conjugate rationalisation. Differentiation now has seven checks.
- Removed the repeated angle-bisector locus stem and replaced it with a distinct fixed-distance-from-a-line question. Replaced a repeated rectangle-maximum question in Application of Differentiation with a related-rates area calculation.
- A whole-bank exact-stem scan found one additional cross-topic duplicate: a mean-algebra question appeared in both Representation of Data and Measures of Location. The Representation of Data copy was replaced with a histogram frequency-density interpretation check.
- Validation after the corrections: JavaScript source parsed; 23 Mathematics lesson objects; 192 total Mathematics checks; every check has four distinct options, a valid answer index and a non-empty explanation; exact duplicate-stem scan returned zero; zero structural errors.
- Scope: this closes specific teaching and assessment gaps in elementary trigonometric differentiation and selected limit techniques, and removes the duplicate stems found by the exact-text scan. It does not certify all limit techniques, all Mathematics objectives, mathematical correctness of every pre-existing answer key, visual graph interpretation or the requested 40–100 questions per topic. Overall Mathematics remains PARTIAL.


## Remediation update — Session 12 (21 December 2026)

- Variation: added a fully solved partial-variation model y=a+bx² using two observations to determine both constants, plus an assessment requiring the learner to solve for the law and predict a third value. Added a worked percentage-decrease case for square variation (10% decrease in x produces 19% decrease in y), with a direct check. Variation now has eight checks. The reciprocal-square percentage-change example also distinguishes the effect of a decrease in x from the effect on y.
- Measures of Location: added a grouped-mode worked calculation for equal-width classes and a direct assessment. Added an ogive coordinate-reading example using cumulative-frequency points, including interpolation for the median and estimates for Q1/Q3, plus a direct interpolation question. Measures of Location now has 11 checks.
- Representation of Data: clarified why unequal-width histogram bar height is frequency density while bar area represents frequency. Added an assessment that distinguishes the class with the tallest bar from the class with the greatest frequency. Representation of Data now has eight checks.
- Validation: JavaScript source parsed; 23 Mathematics lesson objects; 197 total Mathematics checks; all checks have four distinct options, valid answer indices and non-empty explanations; exact duplicate-stem scan returned zero; zero structural errors.
- Limitation: these additions provide worked numerical and coordinate-reading practice, not embedded plotted histogram/ogive graphics or full diagram-reading assessment. The objective-level Mathematics audit, independent academic verification and 40–100 questions-per-topic expansion remain incomplete. Overall Mathematics remains PARTIAL.


## Remediation update — Session 13 (21 December 2026)
- Coordinate geometry: added the internal section formula with a worked example, the zero-area/collinearity criterion, and the coordinate-triangle area formula. Added three direct checks covering section division, coordinate area and collinearity, plus a second ratio-division problem. Coordinate geometry now has 10 checks.
- Trigonometry: added the Pythagorean identity sin²θ+cos²θ=1, tanθ=sinθ/cosθ and the derived secant identity; explained the reference-angle/quadrant method for solving a trigonometric equation over a stated interval. Added four checks on identity use, equation roots in 0°–360°, triangle-ratio inference and the derived identity. Trigonometry now has 15 checks.
- Validation: JavaScript parsed successfully; 23 Mathematics lessons; 205 checks; every check has four distinct options, a valid answer index and a non-empty explanation; zero exact duplicate stems and zero structural errors.
- Scope: these are targeted additions, not a completed official-syllabus audit. Actual plotted graph/diagram tasks, full objective reconciliation and independent mathematical review remain outstanding. Mathematics remains PARTIAL; the 40–100 questions-per-topic target has not been met.


## Session 14 — Official IBASS cross-check and assessment-gap remediation (21 December 2026)
- Rechecked the official Mathematics syllabus PDF on JAMB IBASS (five sections; 23 topic units) against the current 23 Mathematics lesson objects. The official objective list includes four operations in bases 2–10, fraction/decimal operations, polynomial graphs, inequality graph interpretation, progression sums, 3×3 matrices/determinants, construction, Earth-distance calculations, calculus, statistics and probability.
- Corrected stale objective-map statements that still claimed earlier remediations were missing. The updated rows now reflect the actual lesson source and retain PARTIAL wherever visual interpretation, breadth or independent answer verification is insufficient.
- Progression: added two finite arithmetic-progression sum questions; progression now has eight checks.
- Probability: replaced an unrelated committee-count item with experimental probability and added explicit mutually exclusive addition, general addition for overlapping events, complement and combined-event checks. Probability now has eight checks.
- Structural validation after source edit: 23 Mathematics lessons; 211 lesson checks; four distinct options, valid answer index and non-empty explanation for every check; zero exact duplicate stems and zero structural errors.
- Lesson-source commit: 7d8db472ebc16c5defab03c8df7d9c3d6f6516e1.
- Official syllabus: https://ibass.jamb.gov.ng/static/media/MATHS%20SYLLABUS.e38b5e51e2f2c5eb7b9e.pdf
- Scope: this is an objective-map correction and targeted assessment remediation, not a full academic review. Mathematics remains PARTIAL; the target of 40–100 independently reviewed questions per topic is not yet met, and actual plotted diagrams/graphs remain absent.
