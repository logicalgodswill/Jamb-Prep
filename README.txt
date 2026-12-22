JAMB 350+ STUDY COMPANION — VERSION 2.6.0

NEW IN 2.5.0 AND 2.6.0 (Chemistry and English complete)
- Every one of the 109 official syllabus topics now has its own lesson (Mathematics 23, Physics 39, Chemistry 24, Use of English 23). Open them from Learn or the Learn button in the Syllabus tab.
- The practice pool holds about 5,500 questions. Calculation topics use computed answers; descriptive topics use fact tables with distractors taken from the same table, so wrong options are plausible. Practice questions are aimed at the usual JAMB level (recall plus one or two calculation steps).
- Chemistry: about 1,000 practice questions (17 to 60 per topic). English: about 635 generated questions (word lists, rules, oral English, passages) on top of the earlier ones.
- The full CBT draws a fresh paper each time. English now follows the official paper structure: one reading passage with 5 questions, a 10-question cloze passage, 5 synonyms, 5 antonyms, 5 sentence-interpretation, 10 grammar, 10 oral and 10 further vocabulary/idiom questions. The 10 approved-reading-text questions are replaced by vocabulary and idiom questions because the prescribed novel is not included.
- Topics with fewer than 50 questions are mostly conceptual ones: the reading-comprehension topics (7 to 10 each), Chemistry Air, Water, Pollution and Industry (17 to 21), and a few Physics topics (25 to 47).

NEW IN 2.4.0 (Physics complete)
- 39 new Physics lessons, one for every official topic (lessons-phys.js), reachable from Learn or the Learn button in the Syllabus tab.
- About 1,800 Physics practice questions (gen-phys.js): computed calculation questions plus concept questions. Every Physics topic has at least 25 questions; most have 60. The thinnest are Structure of matter and kinetic theory (25), Dispersion of light and the EM spectrum (39), Refraction (41) and Change of state (43).
- The CBT pool now covers Mathematics and Physics generated questions.
- Still to do: Chemistry and English lessons and larger question banks.

NEW IN 2.3.0 (Mathematics complete; other subjects still to come)
- 23 new Mathematics lessons, one for every official topic (sets, matrices, variation, binary operations, probability, and so on). Each has key ideas, a worked example and check questions. Open them from Learn, or tap Learn beside a topic in the Syllabus tab.
- 1,380 generated Mathematics practice questions (60 per topic). Answers are computed in code, with wrong options based on common mistakes, so every variant is exact. Every Maths topic now has 60+ questions to drill.
- The full CBT now draws a fresh paper every time. English keeps the fixed official-structure set; Mathematics, Physics and Chemistry are sampled topic by topic from the whole practice pool (1,700+ questions). An unfinished test resumes with its own questions.
- Physics, Chemistry and English still have topic lessons only for the original 24 lessons, and 3 to 11 questions per topic for most topics. They are next.

NEW IN 2.2.0
- 167 extra practice questions (more.js): every official topic now has at least 3 questions, so every Practise button has something to drill. They are used in topic practice and drills only; the 180-question CBT is unchanged. The approved English reading text still depends on the JAMB-prescribed novel.
- Built-in calculator (floating button). Study mode is scientific (degrees/radians, trig, logs, powers, roots, factorial, percent, Ans, keyboard input). During a CBT test it switches to a basic calculator (+ − × ÷ √ %) in the Mathematics, Physics and Chemistry sections and is unavailable in English. This follows published reports that JAMB bans physical calculators but embeds a basic on-screen one; those reports are from news and prep sites, not JAMB itself, so confirm in your slip or the JAMB briefing.

WHAT CHANGED IN 2.1.0
- FIXED: icons/ folder was missing, so the service worker install failed and offline mode could not work. Icons are now included and install tolerates a missing file.
- FIXED: five English comprehension questions referred to "the passage" but never showed it. Passages (comprehension and cloze) now display above the question.
- Roadmap rebuilt from the four official syllabus documents (109 topics). Old tick marks carry over where topic names match.
- Question bank rewritten: 180 questions, each tagged to an official topic; multi-step, exam-level maths/physics/chemistry items replace repetitive templated ones. English follows the official structure (5 comprehension, 10 cloze, etc.).
- CBT: subject sections, automatic saving and resume, accurate clock (survives phone sleep), UTME-style score out of 400, missed-question review.
- Practice by official topic, "Drill my weakest topics", Practise buttons on the roadmap and progress pages; practice results now feed weak-topic analysis.
- Focus timer is accurate in the background and credits partial sessions.
- Score trend chart; stronger backup/import validation.

WHAT IS INCLUDED
- Installable, offline-first Progressive Web App. After one successful online load, the app shell, lessons, syllabus checklist and question bank are cached for offline use.
- Four subjects: Use of English, Mathematics, Physics and Chemistry.
- 24 guided lessons: four foundation lessons plus twenty additional structured lessons. Each lesson has a knowledge check with explanations.
- Editable syllabus roadmap covering major subject areas and subtopics. It is a practical checklist, not a verbatim or officially certified reproduction of the JAMB syllabus. Check the current subject documents in JAMB IBASS before relying on it as an exhaustive list: https://ibass.jamb.gov.ng/e-syllabus
- 180 distinct original multiple-choice questions in a 60/40/40/40 split: 60 Use of English, 40 Mathematics, 40 Physics and 40 Chemistry.
- 120-minute CBT simulation, question navigation, answer selection, review flags, submission confirmation, score and explanations.
- Subject accuracy and topic-level weak-area analysis after CBT attempts.
- Revision queue, focus timer, adjustable daily study goal and study-time tracking.
- Four-tab navigation with swipe gestures.
- Export/import of progress as a JSON backup file.
- Update check for hosted PWA releases.

IMPORTANT ACCURACY NOTES
- The questions are original practice items, not official JAMB past questions, leaked questions or guaranteed predictions.
- Use of English is represented with 60 questions; the three other subject sections contain 40 questions each. The full test contains 180 questions and is timed for 120 minutes.
- The 109-topic roadmap is a working preparation roadmap, not a line-by-line verified transcription of all four official syllabuses. The official JAMB IBASS portal is authoritative for the current syllabus, subject objectives and any revisions. The IBASS e-syllabus interface requires JavaScript; this build was checked against the official portal entry point and accessible official English and Physics syllabus documents, but a complete four-document audit was not possible from the public text view.
- JAMB's currently accessible Use of English syllabus identifies three sections: Comprehension, Lexis and Structure, and Oral Forms. The app's English practice includes items across these broad areas.
- No app can guarantee a 350+ score. A high score depends on complete syllabus study, accurate understanding, repeated practice and performance on exam day.
- Progress is stored locally in the browser. There is no account, cloud sync or remote data collection. Export backups periodically.

INSTALL
1. Extract the ZIP.
2. Host the extracted folder on an HTTPS static host. Service workers do not run from a file:// path.
3. Open the hosted app online and allow the first load to finish.
4. In the Android browser menu, choose Install app or Add to Home screen.
5. Open it once more online so the service worker can cache the app files. It can then run offline.

UPDATES
- Upload the contents of a newer release to the same HTTPS hosting location.
- The service-worker cache version changes with releases. When the user opens the app online, it checks for an update and activates the new cached files.
- The in-app Check for updates button requests an update check.
- Progress remains in browser local storage when the same browser/site origin is retained. Export a backup before changing hosts or browsers.

TESTING PERFORMED FOR THIS BUILD
- JavaScript syntax check (node --check).
- Question-bank integrity check: exactly 180 items, 60/40/40/40 subject split, unique question prompts within the bank, four distinct options per item, and valid answer indices.
- ZIP archive integrity check.
- Lesson data count check: 24 total lessons, 20 additional lessons.

OFFICIAL REFERENCE
JAMB website: https://jamb.gov.ng/
JAMB IBASS e-syllabus: https://ibass.jamb.gov.ng/e-syllabus
Official Use of English syllabus PDF: https://ibass.jamb.gov.ng/static/media/Use%20of%20English.d103d53b91e0ef776e71.pdf
Official Physics syllabus PDF: https://ibass.jamb.gov.ng/static/media/Physics%20edited.65b8f641c277efa3d4c8.pdf
