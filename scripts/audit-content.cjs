#!/usr/bin/env node
'use strict';
// Dependency-free source audit for the JAMB 350+ PWA.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const errors = [];
const warnings = [];
const check = (ok, message) => { if (!ok) errors.push(message); };
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const files = [
  'official.js', 'more.js', 'gen-math.js', 'gen-phys.js', 'gen-chem.js', 'gen-eng.js',
  'lessons-math.js', 'lessons-phys.js', 'lessons-chem-eng.js'
];
// Parse every runtime JavaScript entry point before evaluating data modules.
for (const file of [...files, 'app.js', 'calc.js', 'sw.js']) {
  try { new vm.Script(read(file), { filename: file }); }
  catch (error) { errors.push(`${file} has a JavaScript syntax error: ${error.message}`); }
}
const context = vm.createContext({});
for (const file of files) vm.runInContext(read(file), context, { filename: file });

const data = vm.runInContext(`({
  OFFICIAL_SYLLABUS, ENGLISH_STRUCTURE, ENGLISH_PASSAGE_ITEMS, CLOZE_ITEMS,
  ENGLISH_ITEMS, MATH_ITEMS, PHYSICS_ITEMS, CHEM_ITEMS, MORE_ITEMS,
  LESSONS_MATHS, LESSONS_PHYSICS, LESSONS_CHEM_ENG, buildGeneratedMaths, buildGeneratedPhysics,
  buildGeneratedChemistry, buildGeneratedEnglish
})`, context);

const syllabusTopics = new Set();
let syllabusTopicCount = 0;
for (const [subject, sections] of Object.entries(data.OFFICIAL_SYLLABUS)) {
  for (const [section, topics] of sections) {
    for (const topic of topics) {
      syllabusTopicCount++;
      syllabusTopics.add(topic);
    }
  }
}
check(syllabusTopicCount === 109, `Expected 109 roadmap topics; found ${syllabusTopicCount}`);

function validateRows(name, rows, shape = 'standard') {
  let bad = 0;
  rows.forEach((row, index) => {
    let valid = Array.isArray(row);
    if (shape === 'standard') {
      valid = valid && row.length >= 5 &&
        typeof row[0] === 'string' && typeof row[1] === 'string' &&
        typeof row[2] === 'string' && Array.isArray(row[3]) &&
        row[3].length === 3 && typeof row[4] === 'string' &&
        new Set([row[2], ...row[3]].map(String)).size === 4 &&
        row[1].trim().length > 0 && row[4].trim().length > 0;
    } else if (shape === 'passage') {
      valid = valid && row.length === 6 && typeof row[0] === 'string' &&
        typeof row[1] === 'string' && typeof row[2] === 'string' && typeof row[3] === 'string' &&
        typeof row[5] === 'string' && Array.isArray(row[4]) &&
        row[4].length === 3 && new Set([row[3], ...row[4]]).size === 4;
    } else if (shape === 'cloze') {
      valid = valid && row.length === 3 && typeof row[0] === 'string' &&
        Array.isArray(row[1]) && row[1].length === 3 && typeof row[2] === 'string' &&
        new Set([row[0], ...row[1]]).size === 4;
    }
    if (!valid) { bad++; errors.push(`${name}[${index}] has invalid structure/options`); }
  });
  return { count: rows.length, invalid: bad };
}

const primary = {
  English: validateRows('ENGLISH_ITEMS', data.ENGLISH_ITEMS),
  Mathematics: validateRows('MATH_ITEMS', data.MATH_ITEMS),
  Physics: validateRows('PHYSICS_ITEMS', data.PHYSICS_ITEMS),
  Chemistry: validateRows('CHEM_ITEMS', data.CHEM_ITEMS)
};
const passage = validateRows('ENGLISH_PASSAGE_ITEMS', data.ENGLISH_PASSAGE_ITEMS, 'passage');
const cloze = validateRows('CLOZE_ITEMS', data.CLOZE_ITEMS, 'cloze');
const supplementary = {};
for (const [subject, rows] of Object.entries(data.MORE_ITEMS)) {
  supplementary[subject] = validateRows(`MORE_ITEMS.${subject}`, rows);
}

// Exhaust the initial-value template, including every zero integration constant.
const initialValue = vm.runInContext("GEN_MATHS.Integration[4]", context);
for (let m=1; m<=4; m++) for (let x=1; x<=3; x++) for (let y=2; y<=9; y++) {
  const inputs = [m,x,y];
  const [stem,key,wrong] = initialValue({int: () => inputs.shift()});
  const pairs = [key,...wrong].map(option => {
    const match = /^y = (\d*)x²(?: ([+−]) (\d+))?$/.exec(option);
    if (!match) throw new Error('Invalid quadratic: ' + option);
    return [Number(match[1] || 1), Number(match[3] || 0) * (match[2] === '−' ? -1 : 1)];
  });
  check(new Set(pairs.map(String)).size === 4, 'Equivalent choices: ' + stem);
  check(pairs[0][0] === m && pairs[0][1] === y-m*x*x, 'Incorrect key: ' + stem);
}

function validateGenerated(name, rows) {
  const seen = new Set();
  rows.forEach((item, i) => {
    const options = [item.c, ...(item.w || [])].map(x => String(x).trim());
    if (!item.q || !item.topic || typeof item.e !== 'string' ||
        options.length !== 4 || new Set(options).size !== 4) {
      errors.push(`${name} generated item ${i} has invalid question/options/explanation`);
    }
    // Generated English items intentionally reuse stems such as spelling and stress prompts.
    // Treat an item as a duplicate only when topic, stem, passage and all four options match.
    const key = item.topic + '|' + item.q + '|' + String(item.p || '') + '|' + options.slice().sort().join('\u001f');
    if (seen.has(key)) errors.push(`${name} contains an exact duplicate item: ${item.q}`);
    seen.add(key);
    if (!syllabusTopics.has(item.topic)) warnings.push(`${name} topic not found in roadmap: ${item.topic}`);
  });
  return rows.length;
}


// Stronger authored-bank checks: valid answer shape, exact duplicate stems and
// per-subject/topic inventory. These checks are structural, not a substitute
// for a subject expert verifying the key and explanation.
function auditAuthoredBank(name, rows) {
  const seen = new Set();
  const byTopic = {};
  rows.forEach((row, i) => {
    if (!Array.isArray(row) || row.length < 5) return;
    const [topic, stem, answer, distractors, explanation] = row;
    const options = [answer, ...(Array.isArray(distractors) ? distractors : [])]
      .map(x => String(x).trim().toLowerCase());
    if (!topic.trim() || !stem.trim()) errors.push(`${name}[${i}] has an empty topic or stem`);
    if (options.length !== 4 || options.some(x => !x) || new Set(options).size !== 4) {
      errors.push(`${name}[${i}] has blank or repeated answer options`);
    }
    if (!String(explanation).trim()) errors.push(`${name}[${i}] has no explanation`);
    const key = topic.trim().toLowerCase() + '|' + stem.trim().toLowerCase();
    if (seen.has(key)) errors.push(`${name} has duplicate stem under topic "${topic}": ${stem}`);
    seen.add(key);
    byTopic[topic] = (byTopic[topic] || 0) + 1;
  });
  return byTopic;
}
const authoredTopicInventory = {
  English: auditAuthoredBank('ENGLISH_ITEMS', data.ENGLISH_ITEMS),
  Mathematics: auditAuthoredBank('MATH_ITEMS', data.MATH_ITEMS),
  Physics: auditAuthoredBank('PHYSICS_ITEMS', data.PHYSICS_ITEMS),
  Chemistry: auditAuthoredBank('CHEM_ITEMS', data.CHEM_ITEMS)
};
for (const [subject, rows] of Object.entries(data.MORE_ITEMS)) {
  auditAuthoredBank(`MORE_ITEMS.${subject}`, rows);
}

// Every dedicated lesson must have a usable structure and defensible option
// mechanics. This still cannot determine whether the marked answer is true.
function auditLessonSet(subject, lessons, minQuestions = 3) {
  const seenTopics = new Set();
  for (const [i, lesson] of lessons.entries()) {
    if (!lesson.topic || !lesson.title || !Array.isArray(lesson.body) ||
        lesson.body.length < 3 || !lesson.example ||
        !Array.isArray(lesson.questions) || lesson.questions.length < minQuestions) {
      errors.push(`${subject} lesson ${i} is missing topic/title/teaching/example/questions`);
    }
    if (seenTopics.has(lesson.topic)) warnings.push(`${subject} has more than one lesson tagged "${lesson.topic}"`);
    seenTopics.add(lesson.topic);
    for (const [j, q] of (lesson.questions || []).entries()) {
      if (!q.q || !Array.isArray(q.o) || q.o.length !== 4 ||
          q.o.some(x => typeof x !== 'string' || !x.trim()) ||
          new Set(q.o.map(x => x.trim().toLowerCase())).size !== 4 ||
          !Number.isInteger(q.a) || q.a < 0 || q.a > 3 ||
          typeof q.e !== 'string' || !q.e.trim()) {
        errors.push(`${subject} lesson "${lesson.title}" question ${j} has invalid options/key/explanation`);
      }
    }
  }
}
auditLessonSet('Mathematics', data.LESSONS_MATHS);
auditLessonSet('Physics', data.LESSONS_PHYSICS, 2);
for (const [subject, lessons] of Object.entries(data.LESSONS_CHEM_ENG)) auditLessonSet(subject, lessons, subject === 'Chemistry' ? 6 : 4);

const generatedMaths = data.buildGeneratedMaths(60);
const generatedPhysics = data.buildGeneratedPhysics(60);
const generatedChemistry = data.buildGeneratedChemistry(60);
const generatedEnglish = data.buildGeneratedEnglish(60);
const generated = {
  Mathematics: validateGenerated('Mathematics', generatedMaths),
  Physics: validateGenerated('Physics', generatedPhysics),
  Chemistry: validateGenerated('Chemistry', generatedChemistry),
  English: validateGenerated('English', generatedEnglish)
};
check(generated.Mathematics === 1380, `Expected 1,380 generated Mathematics items; found ${generated.Mathematics}`);
check(generated.Physics >= 2000, `Expected at least 2,000 generated Physics items; found ${generated.Physics}`);
check(generated.Chemistry >= 500, `Expected at least 500 generated Chemistry items; found ${generated.Chemistry}`);
check(generated.English >= 500, `Expected at least 500 generated English items; found ${generated.English}`);

const lessonCounts = {
  Mathematics: data.LESSONS_MATHS.length,
  Physics: data.LESSONS_PHYSICS.length
};
check(lessonCounts.Mathematics === 23, `Expected 23 Mathematics topic lessons; found ${lessonCounts.Mathematics}`);
check(lessonCounts.Physics === 39, `Expected 39 Physics topic lessons; found ${lessonCounts.Physics}`);
const subjectLessonCounts = {
  English: data.LESSONS_CHEM_ENG.English.length,
  Chemistry: data.LESSONS_CHEM_ENG.Chemistry.length
};
check(subjectLessonCounts.English >= 22, 'Expected 22 English topic lessons (approved reading text is external self-study)');
check(subjectLessonCounts.Chemistry >= 24, 'Expected all 24 dedicated Chemistry topic lessons');

// Topic-heading coverage gate. The official reading-text item is an explicit
// external self-study exception; all other roadmap headings must have a
// dedicated lesson with an exact topic label. This is not objective-level proof.
const lessonTopicsBySubject = {
  English: data.LESSONS_CHEM_ENG.English.map(x => x.topic),
  Mathematics: data.LESSONS_MATHS.map(x => x.topic),
  Physics: data.LESSONS_PHYSICS.map(x => x.topic),
  Chemistry: data.LESSONS_CHEM_ENG.Chemistry.map(x => x.topic)
};
const topicCoverage = {};
for (const subject of Object.keys(data.OFFICIAL_SYLLABUS)) {
  const required = data.OFFICIAL_SYLLABUS[subject].flatMap(section => section[1])
    .filter(topic => !(subject === 'Use of English' && topic === 'Approved reading text'));
  const lessonSubject = subject === 'Use of English' ? 'English' : subject;
  const available = new Set(lessonTopicsBySubject[lessonSubject]);
  const missing = required.filter(topic => !available.has(topic));
  topicCoverage[subject] = { required: required.length, mapped: required.length - missing.length, missing };
  check(missing.length === 0, `${subject} roadmap topics without an exact lesson mapping: ${missing.join('; ')}`);
  const duplicates = lessonTopicsBySubject[lessonSubject].filter((topic, i, all) => all.indexOf(topic) !== i);
  check(duplicates.length === 0, `${subject} has duplicate lesson topic labels: ${duplicates.join('; ')}`);
}
for (const [subject, lessons] of Object.entries(data.LESSONS_CHEM_ENG)) {
  for (const lesson of lessons) {
    if (!syllabusTopics.has(lesson.topic)) errors.push(`${subject} lesson topic not found in syllabus roadmap: ${lesson.topic}`);
    if (!Array.isArray(lesson.body) || lesson.body.length < 3 || !Array.isArray(lesson.questions) || lesson.questions.length < 3) {
      errors.push(`${subject} lesson "${lesson.title}" is missing teaching sections or practice questions`);
    }
    for (const q of lesson.questions || []) {
      if (!q.q || !Array.isArray(q.o) || q.o.length !== 4 || new Set(q.o).size !== 4 ||
          !Number.isInteger(q.a) || q.a < 0 || q.a > 3 || !q.e) {
        errors.push(`${subject} lesson "${lesson.title}" has a malformed lesson question`);
      }
    }
  }
}
for (const [subject, lessons] of Object.entries({
  Mathematics: data.LESSONS_MATHS, Physics: data.LESSONS_PHYSICS
})) {
  for (const lesson of lessons) {
    if (!syllabusTopics.has(lesson.topic)) warnings.push(`${subject} lesson topic not in roadmap: ${lesson.topic}`);
  }
}

const lessonPracticeBySubject = {
  Mathematics: data.LESSONS_MATHS.reduce((n, lesson) => n + (lesson.questions || []).length, 0),
  Physics: data.LESSONS_PHYSICS.reduce((n, lesson) => n + (lesson.questions || []).length, 0),
  English: data.LESSONS_CHEM_ENG.English.reduce((n, lesson) => n + (lesson.questions || []).length, 0),
  Chemistry: data.LESSONS_CHEM_ENG.Chemistry.reduce((n, lesson) => n + (lesson.questions || []).length, 0)
};
const lessonPracticeRows = Object.values(lessonPracticeBySubject).reduce((a, b) => a + b, 0);
check(lessonPracticeBySubject.Mathematics >= 116, `Expected at least 116 Mathematics lesson checks; found ${lessonPracticeBySubject.Mathematics}`);
check(lessonPracticeBySubject.Physics >= 204, `Expected at least 204 Physics lesson checks; found ${lessonPracticeBySubject.Physics}`);
check(lessonPracticeBySubject.English >= 134, `Expected at least 134 English lesson checks; found ${lessonPracticeBySubject.English}`);
check(lessonPracticeBySubject.Chemistry >= 144, `Expected at least 144 Chemistry lesson checks; found ${lessonPracticeBySubject.Chemistry}`);
check(lessonPracticeRows >= 598, `Expected at least 598 dedicated lesson practice checks; found ${lessonPracticeRows}`);
const versionText = read('VERSION.txt');
const version = (versionText.match(/Version:\s*([0-9.]+)/) || [])[1];
const html = read('index.html');
const sw = read('sw.js');
const app = read('app.js');
check(app.includes('const LESSON_BANK=[]'), 'Topic lesson checks are not added to the practice bank');
check(app.includes('existingPracticeStems.has(stemKey)'), 'Lesson practice items are not deduplicated against existing practice items');
check(app.includes('examSlots=CURATED.concat(EXTRA_BANK,GENERATED,LESSON_BANK)') && app.includes('practiceBank=examSlots.filter'), 'Practice bank assembly omits lesson checks');
check(app.includes('buildGeneratedChemistry(60)') && app.includes('buildGeneratedEnglish(60)'), 'Practice bank does not include the Chemistry and English generators');
const manifest = JSON.parse(read('manifest.webmanifest'));
check(app.includes("function savedRun(){") && app.includes("!r.flags.every(x=>typeof x==='boolean')"), 'Saved CBT run validation is missing its flags/type guard');
check(app.includes("split.English!==60||split.Mathematics!==40||split.Physics!==40||split.Chemistry!==40"), 'Saved CBT run validation does not enforce the 60/40/40/40 subject split');
check(app.includes("new Set(ids).size!==180"), 'New CBT creation does not reject duplicate or incomplete 180-question papers');
check(app.includes("order.length!==n||new Set(order).size!==n"), 'New CBT creation does not validate question ordering');
check(!!version, 'VERSION.txt has no version identifier');
check(html.includes(`Version ${version}`), 'index.html footer version does not match VERSION.txt');
check(sw.includes(`jamb350-v${version}`), 'Service-worker cache name does not match VERSION.txt');
check(sw.includes('cache.addAll(CORE)'), 'Service worker must install the complete core cache atomically');
check(!sw.includes('Install is tolerant'), 'Service-worker comments must not describe atomic installation as best-effort caching');
check(app.includes(`version:'${version}'`), 'Progress-backup metadata version does not match VERSION.txt');

// Static CBT workflow contracts. These guards catch accidental removal of
// core behaviours; browser-level interaction testing is still a release gate.
const cbtContracts = {
  persistsRun: app.includes("const saveRun=()=>{try{localStorage.setItem(RUN_KEY,JSON.stringify(run));}catch{}}"),
  createsTimedPaper: app.includes("endAt:Date.now()+120*60*1000"),
  enforcesPaperSplit: app.includes("counts.English!==60||counts.Mathematics!==40||counts.Physics!==40||counts.Chemistry!==40"),
  validatesQuestionOrder: app.includes("order.length!==n||new Set(order).size!==n"),
  savesAnswerAndFlag: app.includes("run.picks[run.pos]=Number(b.dataset.choice);saveRun();drawTest();") && app.includes("run.flags[run.pos]=!run.flags[run.pos];saveRun();drawTest();"),
  supportsNavigation: app.includes("area.querySelectorAll('[data-go]')") && app.includes("area.querySelectorAll('[data-sub]')"),
  resumesSavedRun: app.includes("function startTest(){const saved=savedRun();"),
  autoSubmitsOnExpiry: app.includes("if(left<=0)submitTest(true)"),
  recordsResults: app.includes("localStorage.setItem(AN_KEY,JSON.stringify(an))") && app.includes("localStorage.setItem('jamb350cbt-v15',JSON.stringify(cbtRecord))"),
  clearsCompletedRun: app.includes("localStorage.removeItem(RUN_KEY)"),
  supportsBackupRestore: app.includes("function downloadBackup()") && app.includes("localStorage.setItem(key,v);") && app.includes("location.reload();")
};
for (const [name, ok] of Object.entries(cbtContracts)) check(ok, `CBT workflow contract missing: ${name}`);


for (const icon of manifest.icons || []) {
  check(fs.existsSync(path.join(root, icon.src)), `Manifest icon is missing: ${icon.src}`);
}
for (const match of html.matchAll(/<script\s+src="([^"]+)"/g)) {
  check(fs.existsSync(path.join(root, match[1])), `HTML script asset is missing: ${match[1]}`);
}
const coreMatch = sw.match(/const CORE=\[([\s\S]*?)\];/);
if (!coreMatch) errors.push('Service worker CORE asset list could not be parsed');
else {
  for (const match of coreMatch[1].matchAll(/'([^']+)'/g)) {
    const asset = match[1].replace(/^\.\//, '');
    check(fs.existsSync(path.join(root, asset)), `Service-worker core asset is missing: ${asset}`);
  }
}

const totalSupplementary = Object.values(supplementary).reduce((n, x) => n + x.count, 0);
const report = {
  version,
  roadmapTopics: syllabusTopicCount,
  primaryQuestionRows: primary,
  authoredTopicInventory,
  topicCoverage,
  lessonPracticeRows,
  lessonPracticeBySubject,
  cbtContracts,
  englishPassageRows: passage.count,
  clozeRows: cloze.count,
  supplementaryPracticeRows: totalSupplementary,
  generatedPracticeRows: generated,
  topicLessons: lessonCounts,
  additionalTopicLessons: subjectLessonCounts,
  warnings: warnings.slice(0, 30),
  errors
};
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
