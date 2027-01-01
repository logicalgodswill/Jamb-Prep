# Phase 4 study and examination readiness

## Separate measures

- Teaching evidence lives in curriculum/teaching-skills.csv and teaching-objectives.csv. Rebuild with python scripts/trace.py. Read the actual explanation, check the reasoning, units and worked application, then record named sections in scripts/teaching.py. Never promote a keyword hit automatically. Shared Physics objectives inherit their original evidence parent. Broad goals are retained separately in coverage.csv.
- Assessment representation lives in reviewed-skills.csv and reviewed-objectives.csv. Keep the 974 skills, 594 objectives and zero pending identity checks intact. The prescribed novel stays excluded.
- Depth lives in assessment-depth.csv and the two CBT sampling reports. Review singletons and spelling first, then compare contexts, methods and misconceptions even when wording differs. Use worked calculations or independent subject review before pool admission. Editorial difficulty needs learner trials.
- Technical evidence follows below. A development build is for private study testing only. Leave Study-release untouched.

## Learning interface checkpoint

Local Chromium mobile emulation passed offline launch with 18 assets, theme persistence, system changes, density aliases and formula, section focus, history and scroll, resume, tabs and swipe. Source, identity, cache, scoring, backup, two pools of 1,000 papers and interrupted update recovery from cba99ad passed. Test physical Android Back, TalkBack, large fonts, SVG contrast, calculator and CBT in both themes on itel A06 before sign-off. Check search latency with a cold index. Theme and resume are device preferences. Lesson completion travels inside progress backups. Legacy subject totals cannot identify specific lessons and are retained without guessing.

## Teaching sequence

Start with the 53 nonmatching and 27 short candidates. Check synonyms, wrong scope and discoverability before deciding material is absent. Inspect the remaining 891 candidates by subject. Teach prerequisites, intuition, precise definitions, worked reasoning, transfer and a misconception check. Add relevant accessible figures or experiments. Review search retrieval and mapped questions together at each topic boundary. Keep ordinary comprehension and cloze. Official UTME 2027 applicability remains open.

## Local teaching and examination evidence

Rebuild the syllabus ledger with `python scripts/trace.py`, then run `python scripts/diversity.py`, `python scripts/cbt_depth.py` and `python scripts/cbt_depth.py --fresh-tabs`. Teaching checks associate worked reasoning and self-checks with complete section fingerprints or the earlier named sections. The retrieval checks are study prompts, outside the scored question pool. Neither a body fingerprint nor an offline search pass independently validates an explanation. Shared parent mappings remain in effect. Recheck teaching quality with returning learners and compare with the final official 2027 syllabus when available.

|Subject|Locally checked objectives|Locally checked skills|Skills with exactly two reviewed IDs|Skills with no labelled application|Application draws in 1,000 rotating mocks|
|---|---:|---:|---:|---:|---:|
|English|12|51|10|5|8,043 / 60,000|
|Mathematics|66|209|64|84|9,266 / 40,000|
|Physics|300|416|223|144|13,003 / 40,000|
|Chemistry|216|298|163|117|11,572 / 40,000|

The editorial labels describe the task. Foundation includes recall, word selection and direct recognition. Procedure generally requires executing a familiar method. Application asks for interpretation, comparison or transfer. These labels do not measure candidate success or time. The supplemental ledger rates 136 linked identities and 54 additional English items. Blank skill cells deliberately confer no new syllabus credit. Earlier M01, M13 and P36 ratings are also included. The consolidated topic review takes precedence.

The diversity CSV inspects linked identities per skill. A dominant prompt is a repeated number-masked stem accounting for at least half the items. Similar vocabulary means at least half the items have a partner sharing at least 80% of the union of their distinct word tokens after masking numerals. Answer comparisons ignore case and outer whitespace. Symbols, passages and choices can change the task even when stems match. All flags are triage and can overlap.

- Spelling E02-O03.1 has 62 instances of one prompt among 66 items. Word choices differ, so retain useful recall and favour editing a sentence when expanding. English cloze gap numbering also collapses in masked comparisons. Preserve complete passage groups.
- Conduction P21-O02.1 has 53/55 in one direct substitution form. A useful contrast would have the learner decide whether two materials can be compared when both length and area change. P36-O01.2 has 34/38 in one perpendicular force form. Prefer inferring an unknown active length from force measurements.
- For P40-O14.1 the dominant group is 36/52. Prioritise background-corrected counts and interpreting survival from a graph over further direct halving. For all 16 same-answer skills, inspect whether the target necessarily fixes the answer before editing.
- Of 460 skills represented by exactly two questions, 86 have no application label. Check existing unmapped items first. Prefer tasks that require a different decision or representation. Do not expand a narrow factual requirement solely to satisfy a count.

Both sampled mock series reached every mapped skill. Rotation reached 7,186/7,373 eligible slots with zero immediate repeats. Fresh sessions reached 7,164 and averaged 9.93 English, 1.82 Mathematics, 1.36 Physics and 2.10 Chemistry repeated slots across adjacent papers. Unseen slots in a finite sample need a reachability check before a conclusion about exclusion. Application draws were 41,884/180,000 with rotation. Editorial categories and simulated scores cannot establish readiness for 350+. Collect response accuracy, time, distractor selection and repeated exposure by stable ID before calibrating difficulty.
