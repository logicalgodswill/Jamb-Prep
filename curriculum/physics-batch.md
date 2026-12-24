# Physics · Thermal energy and changes of state

## Scope and decision

Working reference is the supplied Physics syllabus, PDF pp. 8–9. The printed topics are 15 and 16. Their persistent extraction groups are P17 and P18. The local topic rubric is met for these two groups. Specific UTME 2027 applicability, external moderation, difficulty calibration and practical device testing remain open.

| Group | Source coverage | Skills | Existing identities | Computed keys | Concept keys checked by reasoning | New author checks |
|---|---|---:|---:|---:|---:|---:|
| Quantity of heat | P17-C01–04 and P17-O01–03 | 7 | 72 | 72 | 0 | 5 |
| Change of state | P18-C01–06 and P18-O01–04 | 9 | 50 | 40 | 10 | 6 |

The figures count each existing identity once, even if a lesson also presents it. Existing checks can overlap earlier independent rules. The global verification ledger determines the net change. The eleven authored additions do not count as independently reviewed.

## Teaching evidence and progression

* P17-O01 starts with energy transfer, units and sample size. Compare the same material before and after cutting. Heat capacity scales with mass, whereas specific heat capacity does not.
* P17-O02 now includes a metal and water experiment, heat capacity of the vessel, a corrected energy balance, electrical measurement with a graph gradient, insulation and error direction, and a Newton cooling comparison using excess temperature. An equal-mass water mixture gives the arithmetic mean only with equal heat capacities, negligible heat loss and negligible vessel contribution.
* P17-O03 moves from a single temperature change to the effects of heater efficiency, elapsed time and a nonzero initial temperature.
* P18-O01 and O02 distinguish total from mass-specific latent heat, heat transfer and molecular rearrangement, the plateau on a labelled heating curve, steam condensation, evaporative cooling and refrigeration. The graph is schematic. A change of phase does not split water molecules into their elements.
* P18-O03 contrasts a pressure cooker and high altitude, the unusual pressure dependence of ordinary ice near one atmosphere, and the effect of nonvolatile dissolved salt. The original solute items use the school-level assumption of a dilute solution forming essentially pure ice. Their feedback states the salt example.
* P18-O04 covers the forward and inverse use of Q = mL, partial melting, and separate latent and sensible terms. Use the latent heat specified by each problem. The supplied practice items intentionally differ in rounding.

Reference principles for review include OpenStax University Physics Volume 2 §§1.4–1.5 (specific heat, calorimetry and phase changes), OpenStax Chemistry 2e §§10.4 and 11.4 (phase diagrams and colligative properties), and Newton’s linear cooling model under approximately fixed heat-transfer conditions. No empirical claims about difficulty or student results follow from these checks.

## Verification and limitations

Run `python scripts/physics_check.py /path/to/runtime.json` on an exported object containing examSlots. It checks all 122 historical records against independently modelled numeric expressions or explicit conceptual answers. It converts the scientific notation, checks unit suffixes, requires distinct option values, and accepts the stated one-decimal rounding for slot 6039. The old stems at baseline 0617f27 are pinned by slot. Numeric rules do not establish the quality of written explanations. Concept checks use the definitions above, including constant pressure for pure-substance transitions and equal mass for the steam versus water comparison.

The 33 selected numerical choice sets had weak unit-offset fillers or quantities that added mass to a specific heat. Replacements model mistakes such as confusing a sample with one kilogram, treating a reported time in minutes as seconds, and misplacing a decimal. Parameter-only variants in old calorimetry and melting records support fluency and should not be counted as distinct assessment skills. No earlier identity needs retirement.
