# UTME 2027 working evidence

The four supplied PDFs are primary references. Their 44 physical pages include reference lists and a header-only Maths page 6. No explicit 2027 edition was established. The IBASS endpoint returned HTTP 403. Preserve the editions by SHA-256 in sources.csv. Obtain a dated official listing or circular and compare changes before claiming year alignment. Do not infer an examination year from creation metadata.

Run `python scripts/extract-syllabus.py /path/to/pdf-directory` with PyMuPDF for the four inputs. Compare source-layout.txt against the PDFs, especially superscripts, cross-page breaks and printed numbering. The 683 requirement blocks preserve group headings, content and blueprint text. A block may contain several subtopics. The 594 detailed rows count printed statements including compounds. Fourteen broad aims are separate. Reconcile any future split or reordering against these IDs before importing another edition.

## Reading coverage.csv

Run `python scripts/trace.py` with Playwright and Chromium after `python scripts/integrity.py`. Source group references indicate shared scope, not a claim that each subtopic applies to every statement. Candidate lessons use an explicit subject sequence crosswalk. Physics page 13 assigns two gravitation objectives to the colour sequence. Their source IDs P29-O04 and P29-O05 remain there while evidence comes from gravitational field. General aims use subject-wide searches.

Body headings, worked examples and stems are indexed by overlapping word prefixes and selected synonyms. SVG entries show diagrams within the lesson scope. These searches can miss mathematical notation and cross-topic material and return irrelevant matches. New checks carry explicit objective tags. No match means a retrieval gap only. A candidate remains unclassified academically until someone checks the whole requirement, teaching sequence, example, stimulus, distinct tasks, distractors and feedback. Partial reviewed means evidence addresses part of that scope. Full reviewed here means the narrow printed action is taught, exemplified and assessed with a checked solution. This is a developer judgment pending external moderation.

* M01-O02 covers integer conversion by place value and division, exact fractional regrouping and recurring remainders.
* P40-O12 covers isotope recognition from particle counts and from mass minus neutron count, including distinctions from charge and mass number.
* C15-O27 covers the uses of coke and synthesis gas in iron and methanol production. One paired application checks both uses. Include an unseen transfer task in moderation.
* P02-O06 still needs independent graph construction assessment. C01-O02 needs broader experimental evidence. C03-O02 needs additional phase transitions. C15-O25 needs wider industrial comparisons. The English passage samples E01-O01 through O04. Expand genres and grammatical roles.

## Review scope

verification.csv deduplicates lesson and practice appearances by persistent ID. QUESTION-INTEGRITY.csv is a separate screen of appearances and retains its narrower arithmetic counter. Never add the two totals. Calculation rules select frozen stem patterns and evaluate numerical inputs independently. A unique matching option is required for the new families. Five families allow half a hundredth for rounded keys and horizontal components use one decimal place. Review precision assumptions separately. The earlier arithmetic checks compare the keyed answer. Neither method establishes explanation quality. English desk review covered slots 0–14, 5221–5235 and 5486–5525 in the original order. Reviewed fingerprints include text, passage, choices, answer index and explanation. Re-read changed items before updating snapshots.

The adapted English CBT retains a five-item comprehension block and ten-item cloze. The ten prescribed-text slots remain replaced by six usage and four interpretation questions. Page 1 refers to three passages while the page 3 breakdown differs. Check the official 2027 blueprint before changing the simulator. Scores are practice estimates. No official score conversion or 350+ outcome is established.
