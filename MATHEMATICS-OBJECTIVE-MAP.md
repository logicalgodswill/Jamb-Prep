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
| 1. Number bases / modular arithmetic — four operations in bases 2–10; conversion between bases including fractional parts; modular operations | **Partial** | Place value, base conversion, carrying, one fractional-conversion method and modular remainders are taught. However, the lesson does not demonstrate all four operations (especially subtraction and division) across non-decimal bases; fractional conversion has no worked example/check; modulo practice is limited. |
| 2. Fractions, decimals, approximations and percentages — four operations; significant figures; decimal places; percentage error; simple interest; profit/loss; ratio/proportion/rate; shares and VAT | **Partial** | Basic fraction operations, rounding, percentage error formula, simple interest, profit/loss, ratio sharing, VAT and dividends are mentioned. No worked/check coverage of all four fraction/decimal operations; percentage-error calculation is not demonstrated; proportion/rate are not developed; VAT and share calculations have no dedicated worked assessment; percentage/decimal-place coverage is thin. |
| 3. Indices, logarithms and surds — index laws/equations; standard form; log laws; arbitrary positive bases; change of base; index-log relationship; simplify, rationalise and operate on surds | **Partial** | Index laws/equations, log laws, change of base, one log equation, surd simplification and rationalisation are taught. Standard form is absent; arbitrary-base logarithm is only implicit; relationship between indices and logarithms is not explicitly explained; basic addition/subtraction/multiplication/division of surds is not systematically taught or assessed. |
| 4. Sets — types; set algebra and symbols; cardinality; Venn diagrams up to three sets | **Partial** | Empty, universal, subset, finite, infinite and disjoint sets; union, intersection, complement, difference and cardinality are taught. Two-set examples dominate. The three-set inclusion–exclusion rule is mentioned but not worked through; no three-set Venn assessment is present in the lesson checks. |

## Section II — Algebra

| Official topic and objective areas | Verdict | Audit evidence and specific gaps |
|---|---|---|
| 5. Polynomials — change subject; add/subtract/multiply/divide; factorise and find roots up to degree 3; factor/remainder theorems; simultaneous linear/quadratic equations; graphs up to degree 3 and maxima/minima | **Partial** | Change of subject, basic operations, factor/remainder theorem, cubic factorisation strategy and one linear–quadratic worked example are taught. Polynomial division is not demonstrated; cubic roots are not worked through; polynomial graphs and their maximum/minimum interpretation are absent. |
| 6. Variation — direct, inverse, joint, partial; percentage increase/decrease | **Partial** | Direct/inverse/joint/partial forms and a percentage increase for square variation are explained. Partial variation is not solved in a worked example; percentage decrease and varied percentage-change cases are not assessed; the question set does not establish breadth across all four variation types. |
| 7. Inequalities — analytical and graphical linear solutions; quadratic inequalities with integral roots; graph interpretation | **Partial** | Sign reversal, number-line notation, quadratic sign intervals and integer solutions are taught. A graphical method is described but no actual boundary-line/shading worked example or graph interpretation assessment is supplied. |
| 8. Progression — nth term; sums of AP and GP; sum to infinity | **Partial** | AP/GP nth-term and sum formulae and a convergent GP sum to infinity are taught, with an AP worked example. There is no worked finite GP sum; no assessment of sum of AP or finite GP; the GP sum formula's special case r = 1 is not stated. |
| 9. Binary operations — closure, commutativity, associativity, distributivity, identity and inverse (simple cases) | **Partial** | Definitions, identity and inverse are illustrated. Closure, commutativity and associativity are defined but not demonstrated with worked tests; distributivity is only named, with no example/check. |
| 10. Matrices and determinants — algebra up to 3×3; determinants up to 3×3; inverse of 2×2 | **Partial** | Matrix order, addition/subtraction, scalar multiplication, matrix multiplication, 2×2 determinant and 2×2 inverse are taught. No worked 3×3 matrix operations or 3×3 determinant expansion; the checks focus on 2×2 determinants and matrix order. |

## Section III — Geometry and Trigonometry

| Official topic and objective areas | Verdict | Audit evidence and specific gaps |
|---|---|---|
| 11. Euclidean geometry — lines/angles; triangles, quadrilaterals and polygons; circle theorems; intersecting chords; construction of special angles | **Partial** | Core angle rules, polygon angle sums, several circle theorems, intersecting-chord product and constructions of 30°, 45°, 60°, 75°, 90° and 120° are explained. Construction procedures are text-only, without construction diagrams or assessment; 105° is not addressed; quadrilateral properties beyond cyclic quadrilaterals are thin. |
| 12. Mensuration — plane lengths/areas; arcs/chords/sectors/segments; surface areas/volumes of solids and composites; Earth as sphere, longitude/latitude distance | **Partial** | Common plane figures, arcs, chords, sectors, segments, cuboid/cylinder/cone/sphere/prism formulae and latitude/longitude formulae are given. Pyramid formula is absent; composite solids are not demonstrated; total surface areas are incomplete; no Earth-distance worked example/check; some required perimeter/area applications lack practice. |
| 13. Loci — interpret loci for parallel lines, perpendicular bisectors, angle bisectors and circles | **Covered at teaching-route level** | All four required locus families are explicitly taught, with construction methods and relevant checks. More diagram-based practice would improve confidence, but no named objective is clearly absent from the lesson. |
| 14. Coordinate geometry — midpoint, gradient, distance, parallel/perpendicular conditions; line equations in two-point, point-slope, slope-intercept and general forms; section formula, collinearity and coordinate-triangle area | **Partial** | Midpoint, distance, gradient, line equations and parallel/perpendicular conditions are taught and assessed. Session 13 adds internal section formula, collinearity and coordinate-triangle area with worked rules and checks. A full objective-by-objective comparison against the current official syllabus and broader coordinate-geometry problem variety remain outstanding. |
| 15. Trigonometry — sin/cos/tan for −360° to 360°; special angles; identities and simple equations; elevation/depression; bearings; triangle area and sine/cosine rules; sine/cosine graphs | **Partial** | Ratios, quadrant signs, selected special angles, elevation/depression, bearings, sine/cosine rules, triangle area and graph key points/transformations are taught. Session 13 adds the Pythagorean identity, tangent quotient identity and solving a simple sine equation over a stated interval. Actual plotted graph exercises and broader identity/equation assessment remain outstanding. |

## Section IV — Calculus

| Official topic and objective areas | Verdict | Audit evidence and specific gaps |
|---|---|---|
| 16. Differentiation — limits; derivatives of explicit algebraic and simple trigonometric functions (sine, cosine, tangent) | **Partial** | Power rule, constants, sums, chain rule and derivatives of sine, cosine and tangent are explicitly listed; one algebraic derivative and one factor-cancellation limit are shown. Limit methods are narrow; no trigonometric differentiation worked example/check; no explicit assessment of tangent derivative. |
| 17. Application of differentiation — rates of change; maxima and minima | **Covered at teaching-route level** | Related rates/chain rule, stationary points, second-derivative test, optimisation and a rectangle maximum-area example are taught, with relevant checks. |
| 18. Integration — explicit algebraic and simple trigonometric functions; area under curve (simple cases) | **Partial** | Power rule, sine/cosine integrals, definite integrals, constants and area above/below the axis are taught. Tangent/secant-squared integration is not addressed; no worked area for a curve crossing the axis or between two curves (the syllabus only requires simple cases); trig integration has no dedicated check. |

## Section V — Statistics

| Official topic and objective areas | Verdict | Audit evidence and specific gaps |
|---|---|---|
| 19. Representation of data — frequency distributions; histogram, bar chart and pie chart interpretation | **Partial** | Frequency tables, class width, histogram frequency density, bar-chart distinction and pie-sector calculations are taught. No actual chart/graph is included for interpretation; questions are formula-based rather than reading supplied histograms/bar/pie charts. |
| 20. Measures of location — mean, mode, median for ungrouped/grouped data; cumulative frequency; ogive for median, quartiles and percentiles | **Partial** | Ungrouped and grouped mean, median-class/mode-class ideas, cumulative frequency and ogive plotting are described. No worked ogive or graph-reading example; grouped median/mode calculation methods are not fully demonstrated; checks mainly test ungrouped data. |
| 21. Measures of dispersion — range, mean deviation, variance and standard deviation for ungrouped and grouped data | **Partial** | Range, ungrouped mean deviation/variance/standard deviation, and grouped-frequency mean deviation, population variance and standard deviation are now demonstrated with a worked frequency example and direct checks. For interval-grouped data, learners are told to use class midpoints and treat results as estimates. More varied interval-table practice and full independent answer-key review remain. |
| 22. Permutation and combination — linear/circular arrangements; repeated objects | **Partial** | Factorials, linear permutations, combinations, repeated-letter arrangements and circular formula are taught. No worked circular arrangement example or dedicated circular-arrangement check; restriction cases are only briefly described. |
| 23. Probability — experimental probability; addition/multiplication rules for mutually exclusive and independent cases | **Covered at teaching-route level** | Experimental probability, complement, mutually exclusive addition, general addition, independent multiplication and without-replacement calculation are taught, with relevant checks. Ensure assessments distinguish mutually exclusive from independent events. |

## Summary of results

- **Covered at teaching-route level:** 3 topics (Loci; Coordinate Geometry; Application of Differentiation; Probability) — four topics.
- **Partial:** 19 topics.
- **Missing:** No whole topic is absent, but several sub-objectives are effectively missing inside partially covered topics.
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
