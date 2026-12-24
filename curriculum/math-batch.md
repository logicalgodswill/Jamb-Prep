# Mathematics topic evidence · Statistics

The supplied Mathematics PDF covers these topics on physical page 5. The three topics satisfy the local teaching and assessment rubric. Their 25 subskills are pedagogical subdivisions of five printed objectives. Difficulty is an instructional judgment, pending trial with learners.

| Group | Requirements and objectives | Baseline keys | Added applications |
|---|---|---:|---:|
| Representation of data | M19-C01–03 and M19-O01–02 | 71 | 4 |
| Measures of location | M20-C01–03 and M20-O01–02 | 74 | 4 |
| Measures of dispersion | M21-C01–02 and M21-O01 | 74 | 5 |

* **Representation** begins with a missing frequency and a bar chart from the same household survey. The learner moves between counts and sector angles, reads unequal-width histogram areas and decides when a truncated vertical axis misleads. Finally a change in the total requires redrawing a pie sector. The midpoint, cumulative total and density procedures remain available for fluency.
* **Location** distinguishes the effect of extreme values on the mean and median and explains ties. Midpoint weights, median interpolation and mode estimates precede a plotted cumulative-frequency graph. Follow the projection lines to read the median, then estimate quartiles and an unfamiliar percentile. Grouped straight-line estimates depend on approximate uniformity within a class.
* **Dispersion** distinguishes exact discrete summaries from interval estimates. The grouped example works through boundary range, weighted absolute deviation, population variance and standard deviation with their units. The scale factor for standard deviation is |k|, correcting a rule which failed for negative transformations. The new recalibration application separates scale, reflection and shift. Treat the listed sets as complete populations unless a sample estimator is specified.

## Verification and compatibility

Run `python scripts/math_check.py export.json` against a JSON export of the served examSlots. It checks the three topics in the first 6,474 historical positions by parsing quantities and using means, medians, mode counts, population statistics and explicit grouped derivations. Each of the 215 numerical answers must match exactly one displayed option, allowing rounding to two decimals. Four further choices address a class label, histogram density, scaling and the definition of standard deviation. New checks are author-reviewed separately.

Seven original mode questions contradicted the premise of a unique keyed mode. Slots 1491, 1498, 1501 and 1529 had ties including the key. Slots 1495, 1533 and 1540 did not have the original key among the most frequent values. Revised lists have a unique maximum count for the historical key. The generator now requires the intended frequency to exceed both alternatives. Older defensible choices need credit on recovery. Existing slot 5887 belongs pedagogically to the mean skill M20-O01.1 and 5893 to M19-O02.3. Their historical lesson positions remain intact.
