'use strict';
/* JAMB 350+ Study Companion — official-syllabus data (v2.1.0)
   Topic lists below follow the four UTME syllabus documents supplied for this build:
   Use of English, Mathematics, Physics and Chemistry. Topic names are the SAME strings used
   to tag questions, so practice results map straight back onto the roadmap. */

const OFFICIAL_SYLLABUS = {
'Use of English': [
 ['A. Comprehension and summary', [
  'Comprehension passages (description, narration, exposition, argumentation)',
  'Main points and topic sentences',
  'Implied meaning and inference',
  'Words, phrases, clauses and idioms in context',
  'Writer’s intention, mood and attitude',
  'Synthesis of ideas (summary)',
  'Cloze test',
  'Approved reading text']],
 ['B. Lexis and structure', [
  'Synonyms',
  'Antonyms',
  'Sentence interpretation',
  'Clause and sentence patterns',
  'Word classes and their functions',
  'Mood, tense, aspect and number',
  'Concord (agreement)',
  'Degree and question tags',
  'Mechanics: spelling and punctuation',
  'Ordinary, figurative and idiomatic usage']],
 ['C. Oral forms', [
  'Vowels (monophthongs, diphthongs, triphthongs)',
  'Consonants and consonant clusters',
  'Rhymes and homophones',
  'Word stress',
  'Emphatic stress']]
],
'Mathematics': [
 ['Section I: Number and numeration', [
  'Number bases and modular arithmetic',
  'Fractions, decimals, approximations and percentages',
  'Indices, logarithms and surds',
  'Sets and Venn diagrams']],
 ['Section II: Algebra', [
  'Polynomials, factor/remainder theorems and simultaneous equations',
  'Variation',
  'Inequalities',
  'Progression (A.P. and G.P.)',
  'Binary operations',
  'Matrices and determinants']],
 ['Section III: Geometry and trigonometry', [
  'Euclidean geometry and construction',
  'Mensuration',
  'Loci',
  'Coordinate geometry',
  'Trigonometry']],
 ['Section IV: Calculus', [
  'Differentiation',
  'Application of differentiation',
  'Integration']],
 ['Section V: Statistics and probability', [
  'Representation of data',
  'Measures of location',
  'Measures of dispersion',
  'Permutation and combination',
  'Probability']]
],
'Physics': [
 ['Mechanics (topics 1–9)', [
  'Measurements and units',
  'Scalars and vectors',
  'Motion',
  'Gravitational field',
  'Equilibrium of forces',
  'Work, energy and power',
  'Friction',
  'Simple machines',
  'Elasticity']],
 ['Fluids and heat (topics 10–19)', [
  'Pressure',
  'Liquids at rest',
  'Temperature and its measurement',
  'Thermal expansion',
  'Gas laws',
  'Quantity of heat',
  'Change of state',
  'Vapours',
  'Structure of matter and kinetic theory',
  'Heat transfer']],
 ['Waves, sound and light (topics 20–27)', [
  'Waves',
  'Propagation of sound waves',
  'Characteristics of sound waves',
  'Light energy',
  'Reflection of light',
  'Refraction of light',
  'Optical instruments',
  'Dispersion of light and electromagnetic spectrum']],
 ['Electricity and magnetism (topics 28–36)', [
  'Electrostatics',
  'Capacitors',
  'Electric cells',
  'Current electricity',
  'Electrical energy and power',
  'Magnets and magnetic fields',
  'Force on a current-carrying conductor',
  'Electromagnetic induction',
  'Simple a.c. circuits']],
 ['Modern physics and electronics (topics 37–39)', [
  'Conduction of electricity through liquids and gases',
  'Elementary modern physics',
  'Introductory electronics']]
],
'Chemistry': [
 ['Matter, atoms and bonding (topics 1–4)', [
  'Separation of mixtures and purification',
  'Chemical combination and the mole',
  'Kinetic theory of matter and gas laws',
  'Atomic structure and isotopes',
  'Periodic table and periodicity',
  'Chemical bonding and shapes of molecules',
  'Nuclear chemistry']],
 ['Air, water and solutions (topics 5–8)', [
  'Air',
  'Water',
  'Solubility, solutions and colloids',
  'Environmental pollution']],
 ['Reactions (topics 9–14)', [
  'Acids, bases and salts',
  'Oxidation and reduction',
  'Electrolysis and electrochemical cells',
  'Energy changes',
  'Rates of chemical reaction',
  'Chemical equilibria']],
 ['Inorganic chemistry (topics 15–16)', [
  'Non-metals and their compounds',
  'Metals and their compounds']],
 ['Organic chemistry and industry (topic 17)', [
  'Organic compounds: nomenclature and hydrocarbons',
  'Alkanols, alkanals, alkanones and alkanoic acids',
  'Alkanoates, soaps and amines',
  'Carbohydrates, proteins and polymers',
  'Chemistry and industry']]
]
};

/* Official UTME paper structure for Use of English (60 questions). */
const ENGLISH_STRUCTURE = [
 ['Comprehension passage', 5], ['Cloze passage', 10], ['Approved reading text', 10],
 ['Sentence interpretation', 5], ['Antonyms', 5], ['Synonyms', 5], ['Basic grammar', 10],
 ['Oral forms (vowels, consonants, rhymes, word stress, emphatic stress)', 10]
];

/* ------------------------------------------------------------------ */
/* New topic-tagged question bank. Format: [topic, question, correct, [3 wrong], explanation]
   These are original practice items, not official or past JAMB questions. */

const COMP_PASSAGE = 'Many communities treat reliable electricity as a convenience, but for small businesses it is also a productive tool. A tailor can finish orders after sunset, a phone technician can test devices without interruption, and a food seller can preserve stock safely. When power is unreliable, businesses spend more on fuel, lose working hours and sometimes turn customers away. Solar systems and efficient appliances can reduce these costs, although the initial investment may be difficult for a small business. Community energy projects, fair financing and careful maintenance can make reliable power more accessible. The greatest benefit is not simply brighter streets; it is the extra time and confidence people gain to work, learn and provide services.';

const CLOZE_PASSAGE = 'Education is one of the most powerful tools for national development. A nation that invests [1] its young people prepares them to face the challenges of the future. Schools do not only teach reading and arithmetic; they also [2] discipline, teamwork and respect for others. However, many children in rural areas still [3] to attend classes because their parents cannot afford the fees. This situation [4] be corrected if governments provide free textbooks and build more schools. When every child has access to quality learning, the [5] of poverty on families will gradually weaken. Teachers, too, deserve better pay, [6] they are the ones who shape the nation’s future leaders. If teachers are well motivated, they will perform [7] than they do now. In the same way, parents must show [8] interest in their children’s progress. A society that values learning will certainly [9] great heights, and its citizens will enjoy a better standard of living [10] that of their grandparents.';

const T_COMP = 'Comprehension passages (description, narration, exposition, argumentation)';

const ENGLISH_PASSAGE_ITEMS = [
 // [topic, passage, question, correct, wrong[], explanation]
 [T_COMP, COMP_PASSAGE, 'The main argument of the passage is that reliable electricity ___.', 'supports productivity and business activity', ['is only useful for lighting streets', 'has no cost to small businesses', 'should replace every other source of energy'], 'The examples (tailor, technician, food seller) show that dependable power helps businesses work, preserve goods and serve customers.'],
 [T_COMP, COMP_PASSAGE, 'Why may unreliable electricity increase business costs?', 'Businesses spend more on fuel and lose working time.', ['Customers always pay higher prices.', 'Appliances become more efficient.', 'Solar systems stop working.'], 'The passage directly links unreliable supply with extra fuel spending and lost working hours.'],
 ['Words, phrases, clauses and idioms in context', COMP_PASSAGE, 'The word “initial” in “initial investment” most nearly means ___.', 'first', ['final', 'monthly', 'unnecessary'], '“Initial” means occurring at the beginning.'],
 ['Implied meaning and inference', COMP_PASSAGE, 'Which statement is an inference that the passage supports?', 'Reliable power may help a small business serve more customers.', ['Every small business can afford solar immediately.', 'Electricity is free in community projects.', 'Fuel is never needed when solar is installed.'], 'More working hours and fewer interruptions can improve service to customers; the other options go beyond the text.'],
 ['Writer’s intention, mood and attitude', COMP_PASSAGE, 'The writer’s tone is best described as ___.', 'informative and persuasive', ['mocking and hostile', 'humorous and playful', 'angry and threatening'], 'The writer explains practical effects and argues for ways to improve access to power.']
];

const CLOZE_ITEMS = [
 ['in', ['on', 'at', 'with'], 'Invest takes the preposition “in” when it means to put resources into something: invests in its young people.'],
 ['instil', ['instils', 'instilling', 'instilled'], 'The subject “they” is plural and the verb follows “do not only teach … also”, so the base form “instil” is needed.'],
 ['struggle', ['struggles', 'struggling', 'struggled'], 'After the plural subject “children” and the adverb “still”, the present-tense base form is required.'],
 ['can', ['have', 'must have', 'has'], '“Can be corrected” is a modal passive; “have”, “has” and “must have” would need “been”.'],
 ['hold', ['hole', 'hall', 'held'], 'The noun “hold” means influence or grip: the hold of poverty on families.'],
 ['because', ['although', 'unless', 'whereas'], 'The clause after the comma gives the reason for better pay, so “because” is needed.'],
 ['better', ['good', 'best', 'more good'], 'The sentence compares two situations (“than they do now”), so the comparative “better” is required.'],
 ['keen', ['keenly', 'keenness', 'keening'], 'An adjective is needed before the noun “interest”: keen interest.'],
 ['reach', ['reaches', 'reaching', 'reached'], 'After the modal “will certainly”, the base form of the verb is used.'],
 ['than', ['then', 'to', 'from'], 'A comparative (“better standard”) is completed with “than”.']
];

const ENGLISH_ITEMS = [
 // Synonyms
 ['Synonyms', 'Choose the word nearest in meaning to “unequivocal” in: The committee’s decision was unequivocal.', 'clear and unambiguous', ['doubtful', 'delayed', 'hostile'], '“Unequivocal” means leaving no doubt; clear and unambiguous.'],
 ['Synonyms', 'Choose the word nearest in meaning to “frugal” in: He is a frugal man.', 'thrifty', ['wealthy', 'generous', 'lazy'], 'A frugal person spends carefully and avoids waste; thrifty has the same meaning.'],
 ['Synonyms', 'Choose the word nearest in meaning to “candid” in: The witness gave a candid account.', 'frank', ['brief', 'false', 'rehearsed'], 'Candid means open and honest; frank is the nearest word.'],
 ['Synonyms', 'Choose the word nearest in meaning to “commended” in: The principal commended the prefects.', 'praised', ['punished', 'ignored', 'transferred'], 'To commend is to praise formally.'],
 ['Synonyms', 'Choose the word nearest in meaning to “eloquent” in: The speaker was eloquent.', 'fluent and persuasive', ['nervous', 'boring', 'loud'], 'An eloquent speaker expresses ideas fluently and persuasively.'],
 // Antonyms
 ['Antonyms', 'Choose the word opposite in meaning to “benevolent”.', 'malevolent', ['kind', 'generous', 'charitable'], 'Benevolent means well-meaning and kind; malevolent means wishing harm to others.'],
 ['Antonyms', 'Choose the word opposite in meaning to “transparent”.', 'opaque', ['clear', 'thin', 'visible'], 'Transparent allows light through; opaque does not.'],
 ['Antonyms', 'Choose the word opposite in meaning to “diminish”.', 'augment', ['reduce', 'lessen', 'weaken'], 'To diminish is to make smaller; to augment is to make greater.'],
 ['Antonyms', 'Choose the word opposite in meaning to “taciturn”.', 'talkative', ['silent', 'reserved', 'quiet'], 'A taciturn person says very little; talkative is the opposite.'],
 ['Antonyms', 'Choose the word opposite in meaning to “ephemeral”.', 'permanent', ['brief', 'fleeting', 'temporary'], 'Ephemeral things last a very short time; permanent things last.'],
 // Sentence interpretation
 ['Sentence interpretation', 'Despite his wealth, Mr. Bello lives modestly. This means that Mr. Bello ___.', 'lives more simply than his income would suggest', ['is poor', 'lives extravagantly', 'has lost his wealth'], '“Despite” signals contrast: he is wealthy, yet his lifestyle is simple.'],
 ['Sentence interpretation', 'No sooner had the teacher entered than the noise stopped. This means that ___.', 'the noise stopped immediately after the teacher entered', ['the noise grew louder after he entered', 'the teacher entered after the noise had stopped', 'the teacher ignored the noise'], '“No sooner … than” links two events that follow each other almost at once.'],
 ['Sentence interpretation', 'Only a fool would reject such an offer. This implies that ___.', 'any sensible person would accept the offer', ['fools often make offers', 'the offer was foolish', 'nobody made an offer'], 'The sentence stresses that rejecting the offer would be unwise.'],
 ['Ordinary, figurative and idiomatic usage', 'The expression “she bit off more than she could chew” means that she ___.', 'attempted more than she could manage', ['ate too quickly', 'spoke angrily', 'refused help'], 'The idiom describes taking on a task that is too big to handle.'],
 ['Ordinary, figurative and idiomatic usage', 'The manager “burnt the midnight oil” before the audit. This means that he ___.', 'worked late into the night', ['wasted fuel', 'set fire to documents', 'left work early'], 'To burn the midnight oil is to work or study late at night.'],
 // Basic grammar
 ['Concord (agreement)', 'Neither the principal nor the teachers ___ aware of the change.', 'were', ['was', 'is', 'has been'], 'With neither … nor, the verb agrees with the nearer subject, “teachers”, which is plural.'],
 ['Concord (agreement)', 'One of the boys who ___ late was punished.', 'were', ['was', 'is', 'has been'], 'The relative pronoun “who” refers to the plural “boys”, so the verb is plural.'],
 ['Concord (agreement)', 'The furniture in the rooms ___ new.', 'is', ['are', 'were', 'have'], '“Furniture” is an uncountable noun and takes a singular verb.'],
 ['Mood, tense, aspect and number', 'Choose the form showing completed escape before rescue. By the time the rescue team arrived, the villagers ___ the flood.', 'had escaped', ['have escaped', 'escape', 'were escaping'], 'The past perfect shows an action completed before another past action (the arrival).'],
 ['Mood, tense, aspect and number', 'I ___ him since 2019.', 'have known', ['know', 'knew', 'am knowing'], '“Since” with a point in time needs the present perfect; “know” is a stative verb and is not used in the continuous form.'],
 ['Degree and question tags', 'Let’s go home, ___?', 'shall we', ['will we', 'don’t we', 'can’t we'], 'The tag for “Let’s …” is “shall we?”.'],
 ['Degree and question tags', 'She hardly ever visits us, ___?', 'does she', ['doesn’t she', 'hasn’t she', 'is she'], '“Hardly ever” makes the statement negative in meaning, so the tag is positive.'],
 ['Degree and question tags', 'Of the two brothers, Tunde is the ___.', 'taller', ['tallest', 'more tall', 'most tall'], 'When two people are compared, the comparative “taller” is used.'],
 ['Word classes and their functions', 'In “Everyone came but Ola”, the word “but” is a ___.', 'preposition', ['conjunction', 'adverb', 'noun'], 'Here “but” means “except” and is followed by a noun, so it functions as a preposition.'],
 ['Mechanics: spelling and punctuation', 'Choose the correctly spelt word.', 'accommodation', ['accomodation', 'acommodation', 'accommodasion'], 'Accommodation has double c and double m.'],
 ['Mechanics: spelling and punctuation', 'Choose the correctly punctuated sentence.', 'It’s clear that the dog has lost its collar.', ['Its clear that the dog has lost it’s collar.', 'It’s clear that the dog has lost it’s collar.', 'Its clear that the dog has lost its’ collar.'], '“It’s” means “it is”; the possessive “its” has no apostrophe.'],
 // Oral forms
 ['Vowels (monophthongs, diphthongs, triphthongs)', 'Choose the word that has the same vowel sound as “bird”.', 'fern', ['beard', 'bore', 'barn'], 'In this British model the strong vowel in bird and fern is /ɜː/. Compare bore /ɔː/, barn /ɑː/, beard /ɪə/. Listen for vowel quality even when the spelling changes.'],
 ['Vowels (monophthongs, diphthongs, triphthongs)', 'Which of these words contains a diphthong?', 'boy', ['bit', 'bed', 'pool'], 'The vowel in “boy” glides from /ɔ/ to /ɪ/ (/ɔɪ/); the others are single vowels.'],
 ['Consonants and consonant clusters', 'Choose the word with the same final consonant sound as “laugh”.', 'rough', ['though', 'bough', 'thorough'], 'Laugh and rough end in /f/. In though, bough and thorough the final gh is silent, leaving a vowel sound.'],
 ['Consonants and consonant clusters', 'Choose the word that begins with the same consonant sound as “church”.', 'cheese', ['chef', 'choir', 'character'], 'Church and cheese begin with /tʃ/; chef begins with /ʃ/ and choir and character with /k/.'],
 ['Rhymes and homophones', 'Choose the word that rhymes with “weigh”.', 'obey', ['eight', 'we', 'wag'], 'The rhyme starts at the last stressed vowel. Both weigh and obey end in /eɪ/ in this British model. Compare all sounds after the vowel as well as the vowel itself.'],
 ['Rhymes and homophones', 'Which pair of words are homophones?', 'right / write', ['bomb / tomb', 'heart / hurt', 'cord / cod'], 'Both words in right / write are pronounced /raɪt/. Homophones match from the first sound through the last, even though the spellings and meanings differ.'],
 ['Word stress', 'Choose the word with the main stress on the third syllable.', 'volunteer', ['photograph', 'economy', 'category'], 'Count from the beginning of each word. Primary stress falls on syllable 3 in volunteer, syllable 1 in photograph, syllable 2 in economy, syllable 1 in category. Only volunteer matches the requested position.'],
 ['Word stress', 'Choose the word with the main stress on the second syllable.', 'economy', ['category', 'photograph', 'volunteer'], 'Count from the beginning of each word. Primary stress falls on syllable 1 in category, syllable 1 in photograph, syllable 3 in volunteer, syllable 2 in economy. Only economy matches the requested position.'],
 ['Emphatic stress', 'In the sentence “Musa did not steal the MONEY”, the emphatic stress on MONEY suggests that Musa ___.', 'took something other than the money', ['was not the person who took it', 'only borrowed the money', 'took the money later'], 'The stressed object MONEY invites a contrast with another object. This is a possible implication. The sentence alone does not prove that anything was taken.'],
 ['Emphatic stress', 'In “She bought a BLACK dress, not a white one”, the emphatic stress shows ___.', 'contrast in colour', ['a question about price', 'a change of time', 'surprise about size'], 'The stressed word contrasts black with white.']
];

const MATH_ITEMS = [
 ['Number bases and modular arithmetic', 'Evaluate 321₅ + 43₅, giving your answer in base five.', '414₅', ['420₅', '404₅', '424₅'], '321₅ = 86 and 43₅ = 23 in base ten; 86 + 23 = 109 = 4×25 + 1×5 + 4, which is 414₅. (Add column by column: 1+3 = 4; 2+4 = 6 = 11₅, write 1 carry 1; 3+1 = 4.)'],
 ['Number bases and modular arithmetic', 'Evaluate 6 × 5 (mod 7).', '2', ['4', '5', '3'], '6 × 5 = 30 and 30 − 28 = 2, so the answer is 2 (mod 7).'],
 ['Number bases and modular arithmetic', 'Convert 110101₂ to a number in base ten.', '53', ['51', '49', '43'], '32 + 16 + 0 + 4 + 0 + 1 = 53.'],
 ['Fractions, decimals, approximations and percentages', 'A trader sold a phone for ₦72,000 at a loss of 10%. Find the cost price.', '₦80,000', ['₦79,200', '₦64,800', '₦82,000'], 'Selling price = 90% of cost price, so cost price = 72,000 ÷ 0.9 = ₦80,000.'],
 ['Fractions, decimals, approximations and percentages', 'At what rate per annum will ₦12,000 yield ₦2,880 simple interest in 4 years?', '6%', ['5%', '7.2%', '8%'], 'I = PRT/100, so R = 2,880 × 100 ÷ (12,000 × 4) = 6%.'],
 ['Fractions, decimals, approximations and percentages', 'Share ₦9,600 among A, B and C in the ratio 2 : 3 : 7. How much does C receive?', '₦5,600', ['₦4,800', '₦2,400', '₦6,400'], 'C’s share = 7/12 × 9,600 = ₦5,600.'],
 ['Fractions, decimals, approximations and percentages', 'A VAT of 7.5% is added to a bill of ₦40,000. Find the total amount payable.', '₦43,000', ['₦3,000', '₦42,500', '₦43,500'], 'VAT = 0.075 × 40,000 = ₦3,000, so the total is 40,000 + 3,000 = ₦43,000.'],
 ['Indices, logarithms and surds', 'If log₂ x = 5 − log₂ 4, find x.', '8', ['16', '32', '4'], 'log₂ x + log₂ 4 = 5, so 4x = 2⁵ = 32 and x = 8.'],
 ['Indices, logarithms and surds', 'Rationalise 6/(√5 − √2).', '2(√5 + √2)', ['6(√5 + √2)', '2(√5 − √2)', '3(√5 + √2)'], 'Multiply by (√5 + √2)/(√5 + √2): denominator 5 − 2 = 3, so the result is 6(√5 + √2)/3 = 2(√5 + √2).'],
 ['Indices, logarithms and surds', 'Evaluate log₃ 81 + log₂ 8 − log₁₀ 100.', '5', ['9', '7', '3'], 'log₃ 81 = 4, log₂ 8 = 3 and log₁₀ 100 = 2, so 4 + 3 − 2 = 5.'],
 ['Sets and Venn diagrams', 'In a class of 50 students, 30 offer Physics, 25 offer Chemistry and 8 offer neither. How many offer both?', '13', ['17', '8', '22'], '50 − 8 = 42 offer at least one subject, so 30 + 25 − both = 42 and both = 13.'],
 ['Polynomials, factor/remainder theorems and simultaneous equations', 'Find the remainder when x³ − 2x² + 3x − 4 is divided by (x − 2).', '2', ['0', '−4', '6'], 'By the remainder theorem, p(2) = 8 − 8 + 6 − 4 = 2.'],
 ['Polynomials, factor/remainder theorems and simultaneous equations', 'Factorise x³ − 4x completely.', 'x(x − 2)(x + 2)', ['x(x − 4)', '(x − 2)(x² + 2x + 4)', 'x²(x − 4)'], 'x³ − 4x = x(x² − 4) = x(x − 2)(x + 2), using the difference of two squares.'],
 ['Polynomials, factor/remainder theorems and simultaneous equations', 'Solve the simultaneous equations y = x + 1 and x² + y² = 25. The values of x are ___.', '3 or −4', ['3 or 4', '−3 or 4', '4 or −3'], 'Substituting gives 2x² + 2x − 24 = 0, so x² + x − 12 = 0 and (x − 3)(x + 4) = 0.'],
 ['Variation', 'y varies directly as x² and inversely as z. If y = 12 when x = 2 and z = 3, find y when x = 3 and z = 6.', '13.5', ['18', '27', '4.5'], 'y = kx²/z; 12 = k(4)/3 gives k = 9. Then y = 9 × 9 ÷ 6 = 13.5.'],
 ['Inequalities', 'Find the range of values of x for which x² − 5x + 6 < 0.', '2 < x < 3', ['x < 2 or x > 3', '−3 < x < −2', 'x < −3 or x > −2'], '(x − 2)(x − 3) < 0 is true only between the roots, so 2 < x < 3.'],
 ['Progression (A.P. and G.P.)', 'The 3rd term of a G.P. is 12 and the 6th term is 96. Find the first term.', '3', ['6', '4', '2'], 'r³ = 96/12 = 8, so r = 2. Then ar² = 12 gives a = 3.'],
 ['Progression (A.P. and G.P.)', 'Find the sum to infinity of the series 8 + 4 + 2 + 1 + …', '16', ['12', '15', '32'], 'a = 8 and r = 1/2, so S∞ = a/(1 − r) = 8 ÷ 0.5 = 16.'],
 ['Binary operations', 'A binary operation * is defined on the real numbers by a * b = a + b − ab. Find its identity element.', '0', ['1', '−1', '2'], 'We need a * e = a: a + e − ae = a, so e(1 − a) = 0 for all a, giving e = 0.'],
 ['Matrices and determinants', 'Find the inverse of the matrix with rows (3, 1) and (5, 2).', '[[2, −1], [−5, 3]]', ['[[2, 1], [5, 3]]', '[[3, −1], [−5, 2]]', '[[−2, 1], [5, −3]]'], 'Determinant = 3×2 − 1×5 = 1. Swap the diagonal entries and change the signs of the others: [[2, −1], [−5, 3]].'],
 ['Matrices and determinants', 'If A = [[1, 2], [3, 4]] and B = [[0, 1], [1, 0]], find AB.', '[[2, 1], [4, 3]]', ['[[1, 2], [3, 4]]', '[[0, 2], [3, 0]]', '[[3, 4], [1, 2]]'], 'Row × column: (1×0 + 2×1, 1×1 + 2×0) and (3×0 + 4×1, 3×1 + 4×0) give [[2, 1], [4, 3]]. Note that BA would be different.'],
 ['Euclidean geometry and construction', 'PQRS is a cyclic quadrilateral with ∠P = 78° and ∠Q = 105°. Find ∠R.', '102°', ['75°', '78°', '98°'], 'Opposite angles of a cyclic quadrilateral add up to 180°. R is opposite P, so ∠R = 180° − 78° = 102°.'],
 ['Euclidean geometry and construction', 'Each exterior angle of a regular polygon is 24°. How many sides has the polygon?', '15', ['12', '18', '16'], 'Exterior angles add up to 360°, so n = 360 ÷ 24 = 15.'],
 ['Mensuration', 'A sector of a circle of radius 12 cm subtends an angle of 60° at the centre. Find the length of its arc. (Take π = 22/7.)', '88/7 cm', ['44/7 cm', '264/7 cm', '176/7 cm'], 'Arc = (60/360) × 2 × (22/7) × 12 = (1/6) × 528/7 = 88/7 cm.'],
 ['Mensuration', 'A cone has base radius 7 cm and height 24 cm. Find its curved surface area. (Take π = 22/7.)', '550 cm²', ['528 cm²', '154 cm²', '704 cm²'], 'Slant height = √(7² + 24²) = 25 cm, so CSA = πrl = (22/7) × 7 × 25 = 550 cm².'],
 ['Loci', 'The locus of points equidistant from two fixed points A and B is ___.', 'the perpendicular bisector of AB', ['a circle with diameter AB', 'the bisector of the angle at A', 'a line parallel to AB'], 'Every point on the perpendicular bisector is the same distance from both endpoints.'],
 ['Coordinate geometry', 'Find the equation of the line through (1, 2) that is perpendicular to 2x + y = 5.', 'x − 2y + 3 = 0', ['2x − y = 0', 'x + 2y − 5 = 0', '2x + y − 4 = 0'], 'The given line has gradient −2, so the perpendicular has gradient 1/2: y − 2 = ½(x − 1), which gives x − 2y + 3 = 0.'],
 ['Trigonometry', 'From a point 60 m from the base of a tower, the angle of elevation of its top is 30°. Find the height of the tower.', '20√3 m', ['60√3 m', '30 m', '40√3 m'], 'h = 60 tan 30° = 60/√3 = 20√3 m.'],
 ['Trigonometry', 'A ship sails 8 km due north and then 6 km due east. Find its bearing from the starting point.', '037°', ['053°', '127°', '143°'], 'tan θ = 6/8 = 0.75, so θ ≈ 36.9° east of north, which is a bearing of 037°.'],
 ['Differentiation', 'Find dy/dx if y = (2x + 1)³.', '6(2x + 1)²', ['3(2x + 1)²', '2(2x + 1)³', '6x²'], 'By the chain rule, dy/dx = 3(2x + 1)² × 2 = 6(2x + 1)².'],
 ['Differentiation', 'Find the gradient of the curve y = x³ − 3x² + 2 at x = 3.', '9', ['0', '6', '18'], 'dy/dx = 3x² − 6x; at x = 3 this is 27 − 18 = 9.'],
 ['Application of differentiation', 'Find the minimum value of y = x² − 6x + 11.', '2', ['3', '11', '20'], 'dy/dx = 2x − 6 = 0 gives x = 3, and y = 9 − 18 + 11 = 2.'],
 ['Integration', 'Evaluate the integral of (3x² + 2x) dx from x = 1 to x = 2.', '10', ['12', '14', '8'], 'The antiderivative is x³ + x². At 2 it is 12 and at 1 it is 2, so the value is 10.'],
 ['Representation of data', 'In a pie chart, Mathematics is represented by a sector of angle 72°. What percentage of the total does it represent?', '20%', ['72%', '25%', '15%'], 'The whole group corresponds to 360°. Equate the fraction of the group to the sector angle divided by 360°. 72 ÷ 360 × 100 = 20%.'],
 ['Measures of location', 'Find the median of 3, 9, 4, 7, 5, 8, 6, 10.', '6.5', ['6', '7', '7.5'], 'Arranged in order: 3, 4, 5, 6, 7, 8, 9, 10. The middle two values are 6 and 7, so the median is 6.5.'],
 ['Measures of location', 'Find the mean of x = 1, 2, 3, 4 with frequencies 2, 3, 4, 1 respectively.', '2.4', ['2.5', '2', '3'], 'Σfx = 2 + 6 + 12 + 4 = 24 and Σf = 10, so the mean is 2.4.'],
 ['Measures of dispersion', 'Find the variance of 2, 4, 6, 8 (use Σ(x − mean)²/n).', '5', ['20', '4', '2.5'], 'Mean = 5; squared deviations are 9, 1, 1, 9 (total 20). Variance = 20 ÷ 4 = 5.'],
 ['Permutation and combination', 'In how many ways can the letters of the word BANANA be arranged?', '60', ['120', '720', '30'], 'There are 6 letters with A repeated 3 times and N twice: 6!/(3! 2!) = 720/12 = 60.'],
 ['Probability', 'A bag contains 4 red and 6 blue balls. Two balls are drawn without replacement. Find the probability that both are red.', '2/15', ['4/25', '1/3', '6/25'], 'P = 4/10 × 3/9 = 12/90 = 2/15.'],
 ['Probability', 'The probability that Ada passes is 3/5 and that Bola passes is 2/3, independently. Find the probability that exactly one of them passes.', '7/15', ['2/5', '13/15', '1/15'], 'P = (3/5)(1/3) + (2/5)(2/3) = 3/15 + 4/15 = 7/15.']
];

const PHYSICS_ITEMS = [
 ['Measurements and units', 'The dimensions of pressure are ___.', 'ML⁻¹T⁻²', ['MLT⁻²', 'ML²T⁻²', 'ML⁻²T⁻¹'], 'Pressure = force/area = MLT⁻² ÷ L² = ML⁻¹T⁻².'],
 ['Scalars and vectors', 'Two forces of 6 N and 8 N act at right angles to each other. Find the magnitude of their resultant.', '10 N', ['14 N', '2 N', '7 N'], 'R = √(6² + 8²) = √100 = 10 N.'],
 ['Motion', 'A stone is thrown vertically upwards at 20 m/s. Find the maximum height reached. (g = 10 m/s²)', '20 m', ['10 m', '40 m', '4 m'], 'H = u²/2g = 400/20 = 20 m.'],
 ['Motion', 'Ignoring air resistance and assuming equal launch and landing heights, a projectile is launched at 30° to the horizontal with speed 40 m/s. Find its time of flight. (g = 10 m/s²)', '4 s', ['2 s', '8 s', '6.9 s'], 'The vertical speed falls to zero at the peak. Double the ascent time for a return to launch height. T = 2u sin θ / g = 2 × 40 × 0.5 / 10 = 4 s.'],
 ['Motion', 'A car accelerates uniformly from 10 m/s to 30 m/s over a distance of 200 m. Find the acceleration.', '2 m/s²', ['1 m/s²', '4 m/s²', '0.5 m/s²'], 'v² = u² + 2as gives a = (900 − 100) ÷ (2 × 200) = 2 m/s².'],
 ['Gravitational field', 'A planet has 4 times the mass and 2 times the radius of the Earth. The acceleration due to gravity on it, in terms of g on Earth, is ___.', 'g', ['2g', 'g/2', '4g'], 'g ∝ M/R², so g′ = (4/2²) g = g.'],
 ['Equilibrium of forces', 'A uniform metre rule is pivoted at the 50 cm mark. A 30 N weight hangs at the 20 cm mark. At which mark must a 20 N weight hang to balance the rule?', '95 cm', ['75 cm', '65 cm', '80 cm'], 'Clockwise moment = anticlockwise moment: 30 × 30 = 20 × d, so d = 45 cm from the pivot, which is the 95 cm mark.'],
 ['Work, energy and power', 'A pump raises 200 kg of water through 15 m in 20 s. Find its power. (g = 10 m/s²)', '1500 W', ['3000 W', '150 W', '600 W'], 'Work = mgh = 200 × 10 × 15 = 30,000 J; power = 30,000 ÷ 20 = 1,500 W.'],
 ['Friction', 'A 5 kg body rests on a rough horizontal surface. The limiting friction is 20 N. Find the coefficient of limiting friction. (g = 10 m/s²)', '0.4', ['0.25', '2.5', '0.04'], 'At impending slip, limiting friction equals the coefficient times the normal reaction. μ = F/R = 20 ÷ (5 × 10) = 0.4.'],
 ['Simple machines', 'A machine of velocity ratio 5 needs an effort of 40 N to raise a load of 150 N. Its efficiency is ___.', '75%', ['60%', '80%', '87.5%'], 'MA = 150/40 = 3.75; efficiency = MA/VR × 100 = 3.75/5 × 100 = 75%.'],
 ['Elasticity', 'A spring extends by 4 cm under a load of 10 N. Assuming Hooke’s law, find the energy stored when it is extended by 6 cm.', '0.45 J', ['0.90 J', '0.30 J', '0.15 J'], 'For a linear spring the triangular area under the load graph gives stored energy. k = 10/0.04 = 250 N/m; E = ½kx² = ½ × 250 × 0.06² = 0.45 J.'],
 ['Pressure', 'Find the pressure due to water alone at a depth of 5 m. (density of water = 1000 kg/m³, g = 10 m/s²)', '5 × 10⁴ Pa', ['5 × 10³ Pa', '5 × 10⁵ Pa', '500 Pa'], 'Use vertical depth below the free surface. Only the liquid contribution is required. P = ρgh = 1000 × 10 × 5 = 5 × 10⁴ Pa.'],
 ['Liquids at rest', 'A block of density 600 kg/m³ floats in water of density 1000 kg/m³. What fraction of its volume is submerged?', '3/5', ['2/5', '1/2', '3/4'], 'Set displaced water weight equal to block weight. The gravitational field strength cancels. For floating bodies, fraction submerged = density of body ÷ density of liquid = 600/1000 = 3/5.'],
 ['Temperature and its measurement', 'A mercury column is 25 mm long at the ice point and 175 mm long at the steam point. Find the temperature when the column is 70 mm long.', '30 °C', ['45 °C', '40 °C', '25 °C'], 'θ = (70 − 25)/(175 − 25) × 100 = 45/150 × 100 = 30 °C.'],
 ['Thermal expansion', 'A metal rod 2 m long expands by 1.2 mm when heated through 50 °C. Find its linear expansivity.', '1.2 × 10⁻⁵ K⁻¹', ['1.2 × 10⁻⁶ K⁻¹', '2.4 × 10⁻⁵ K⁻¹', '6 × 10⁻⁶ K⁻¹'], 'α = ΔL/(LΔθ) = 1.2 × 10⁻³ ÷ (2 × 50) = 1.2 × 10⁻⁵ K⁻¹.'],
 ['Gas laws', 'A gas occupies 600 cm³ at 27 °C and 1 atm. Find its volume at 127 °C and the same pressure.', '800 cm³', ['1,200 cm³', '450 cm³', '2,820 cm³'], 'Use Charles’ law with kelvin temperatures: V₂ = 600 × 400/300 = 800 cm³.'],
 ['Quantity of heat', 'How much heat raises the temperature of 0.5 kg of water from 20 °C to 60 °C? (c = 4200 J/kg K)', '8.4 × 10⁴ J', ['4.2 × 10⁴ J', '1.26 × 10⁵ J', '8.4 × 10³ J'], 'The rise is 60 − 20 = 40 K. Multiply the heat capacity of the sample, 0.5 × 4200 = 2100 J/K, by 40 K to obtain 84000 J.'],
 ['Change of state', 'How much heat is needed to change 200 g of ice at 0 °C to water at 0 °C? (specific latent heat of fusion = 3.4 × 10⁵ J/kg)', '6.8 × 10⁴ J', ['6.8 × 10⁵ J', '3.4 × 10⁴ J', '1.7 × 10⁶ J'], 'Convert 200 g to 0.20 kg. The temperature stays at the melting point. Use Q = mLf = 0.20 × 340000 = 68000 J.'],
 ['Vapours', 'Relative humidity is the ratio of ___.', 'the actual vapour pressure to the saturated vapour pressure at the same temperature', ['the saturated vapour pressure at dew point to atmospheric pressure', 'the mass of air to the mass of water vapour', 'the boiling point to the dew point'], 'Relative humidity compares the water vapour actually present with the amount needed for saturation at that temperature.'],
 ['Structure of matter and kinetic theory', 'According to the kinetic theory, the pressure exerted by a gas is caused by ___.', 'collisions of its molecules with the walls of the container', ['repulsion between neighbouring molecules', 'the weight of the gas', 'attraction between the molecules'], 'Each collision transfers momentum to the wall; the combined effect is pressure.'],
 ['Heat transfer', 'In a vacuum flask, heat loss by radiation is reduced by ___.', 'the silvered walls', ['the vacuum between the walls', 'the cork stopper', 'the plastic outer case'], 'Silvering reflects radiation; the vacuum stops conduction and convection and the stopper reduces conduction and convection at the neck.'],
 ['Waves', 'A wave has a frequency of 500 Hz and a wavelength of 0.66 m. Find its speed.', '330 m/s', ['660 m/s', '750 m/s', '33 m/s'], 'v = fλ = 500 × 0.66 = 330 m/s.'],
 ['Propagation of sound waves', 'A man 170 m from a cliff claps and hears the echo after 1 s. Find the speed of sound.', '340 m/s', ['170 m/s', '680 m/s', '85 m/s'], 'The sound travels there and back: v = 2 × 170 ÷ 1 = 340 m/s.'],
 ['Characteristics of sound waves', 'Find the fundamental frequency of a closed pipe 0.25 m long. (speed of sound = 340 m/s)', '340 Hz', ['680 Hz', '170 Hz', '1360 Hz'], 'For a closed pipe, f = v/4L = 340 ÷ (4 × 0.25) = 340 Hz.'],
 ['Light energy', 'Which of the following describes an eclipse of the Sun?', 'the Moon lies between the Sun and the Earth', ['the Earth lies between the Sun and the Moon', 'the Sun lies between the Earth and the Moon', 'light from the Sun is refracted by the Moon'], 'A solar eclipse occurs when the Moon’s shadow falls on the Earth.'],
 ['Reflection of light', 'An object is 30 cm from a concave mirror of focal length 10 cm. Find the image distance.', '15 cm', ['7.5 cm', '30 cm', '20 cm'], '1/v = 1/f − 1/u = 1/10 − 1/30 = 2/30, so v = 15 cm.'],
 ['Refraction of light', 'Light passes from air into glass with an angle of incidence of 60° and an angle of refraction of 30°. Find the refractive index of the glass.', '√3', ['1.5', '2.0', '1/√3'], 'n = sin 60° / sin 30° = 0.866/0.5 = 1.73 = √3.'],
 ['Optical instruments', 'A lens has a focal length of 25 cm. Its power is ___.', '+4 D', ['+0.25 D', '+25 D', '+0.04 D'], 'Power = 1/f (in metres) = 1/0.25 = 4 dioptres.'],
 ['Dispersion of light and electromagnetic spectrum', 'Which of these electromagnetic radiations has the shortest wavelength?', 'gamma rays', ['X-rays', 'ultraviolet rays', 'infrared rays'], 'In the usual ordering, gamma rays have the highest frequency and shortest wavelength.'],
 ['Electrostatics', 'Two point charges of +2 μC and +3 μC are 0.3 m apart in air. Find the force between them. (k = 9 × 10⁹ N m²/C²)', '0.6 N', ['6 N', '0.06 N', '1.8 N'], 'F = kq₁q₂/r² = 9 × 10⁹ × 2 × 10⁻⁶ × 3 × 10⁻⁶ ÷ 0.09 = 0.6 N.'],
 ['Capacitors', 'Two capacitors of 4 μF and 12 μF are connected in series. Their effective capacitance is ___.', '3 μF', ['16 μF', '8 μF', '6 μF'], 'For series, C = (4 × 12)/(4 + 12) = 48/16 = 3 μF.'],
 ['Electric cells', 'Which of the following is a secondary cell?', 'lead-acid accumulator', ['Daniell cell', 'Leclanché cell', 'simple voltaic cell'], 'A secondary cell can be recharged; the lead-acid accumulator can, whereas the others cannot be recharged effectively.'],
 ['Current electricity', 'A cell of e.m.f. 6 V and internal resistance 1 Ω is connected to a 5 Ω resistor. Find the terminal potential difference.', '5 V', ['6 V', '1 V', '4 V'], 'I = 6/(5 + 1) = 1 A, and the terminal p.d. = IR = 1 × 5 = 5 V.'],
 ['Electrical energy and power', 'A 2 kW heater is used for 3 hours daily. At ₦60 per kWh, find the cost of using it for 5 days.', '₦1,800', ['₦360', '₦900', '₦3,600'], 'Energy = 2 × 3 × 5 = 30 kWh; cost = 30 × 60 = ₦1,800.'],
 ['Force on a current-carrying conductor', 'A conductor 0.5 m long carries a current of 4 A at right angles to a magnetic field of 0.3 T. Find the force on it.', '0.6 N', ['6 N', '2.4 N', '0.06 N'], 'F = BIL = 0.3 × 4 × 0.5 = 0.6 N.'],
 ['Electromagnetic induction', 'An ideal transformer has 200 primary turns and 50 secondary turns. The primary voltage is 240 V. Find the secondary voltage.', '60 V', ['960 V', '48 V', '12 V'], 'Vs/Vp = Ns/Np, so Vs = 240 × 50/200 = 60 V.'],
 ['Simple a.c. circuits', 'The peak value of a sinusoidal alternating voltage is 311 V. Its r.m.s. value is approximately ___.', '220 V', ['311 V', '440 V', '155 V'], 'V(rms) = V₀/√2 = 311/1.414 ≈ 220 V.'],
 ['Elementary modern physics', 'A radioactive sample has a half-life of 4 days. What fraction remains after 12 days?', '1/8', ['1/4', '1/6', '1/3'], '12 days is 3 half-lives, so (1/2)³ = 1/8 remains.'],
 ['Elementary modern physics', 'Light of frequency 1.0 × 10¹⁵ Hz falls on a metal of work function 3.3 × 10⁻¹⁹ J. Find the maximum kinetic energy of the photoelectrons. (h = 6.6 × 10⁻³⁴ J s)', '3.3 × 10⁻¹⁹ J', ['6.6 × 10⁻¹⁹ J', '9.9 × 10⁻¹⁹ J', '3.3 × 10⁻³⁴ J'], 'E = hf = 6.6 × 10⁻¹⁹ J; K.E. = hf − φ = 6.6 × 10⁻¹⁹ − 3.3 × 10⁻¹⁹ = 3.3 × 10⁻¹⁹ J.'],
 ['Introductory electronics', 'In a p-type semiconductor, the majority charge carriers are ___.', 'holes', ['electrons', 'neutrons', 'negative ions'], 'Doping with a trivalent impurity creates holes, which act as the majority positive carriers.']
];

const CHEM_ITEMS = [
 ['Separation of mixtures and purification', 'Which technique is most suitable for separating two miscible liquids with boiling points of 78 °C and 100 °C?', 'fractional distillation', ['filtration', 'decantation', 'sublimation'], 'Each evaporation and condensation stage enriches the vapour in the more volatile liquid. A filter cannot separate dissolved liquids.'],
 ['Separation of mixtures and purification', 'A pure solid substance is characterised by ___.', 'a sharp, fixed melting point', ['melting over a wide range of temperatures', 'variable composition', 'dissolving in every solvent'], 'A typical pure crystalline solid melts over a narrow interval at fixed pressure. Many soluble impurities depress and broaden that interval.'],
 ['Chemical combination and the mole', 'Calculate the mass of 0.25 mol of CaCO₃. (Ca = 40, C = 12, O = 16)', '25 g', ['100 g', '12.5 g', '50 g'], 'Molar mass = 100 g/mol, so mass = 0.25 × 100 = 25 g.'],
 ['Chemical combination and the mole', 'Carbon and oxygen form CO and CO₂. The masses of oxygen that combine with a fixed mass of carbon are in the ratio 1 : 2. This illustrates the law of ___.', 'multiple proportions', ['definite proportions', 'conservation of mass', 'reciprocal proportions'], 'Different compounds of the same two elements show simple whole-number ratios of the masses of one element.'],
 ['Chemical combination and the mole', 'What volume of oxygen at s.t.p. is needed to burn 2 mol of hydrogen completely? (2H₂ + O₂ → 2H₂O; molar volume = 22.4 dm³)', '22.4 dm³', ['44.8 dm³', '11.2 dm³', '67.2 dm³'], '2 mol of H₂ needs 1 mol of O₂, which occupies 22.4 dm³ at s.t.p.'],
 ['Kinetic theory of matter and gas laws', 'A gas occupies 500 cm³ at 2 atm. At constant temperature, what is its volume at 5 atm?', '200 cm³', ['1,250 cm³', '250 cm³', '125 cm³'], 'Boyle’s law: V₂ = P₁V₁/P₂ = 2 × 500/5 = 200 cm³.'],
 ['Kinetic theory of matter and gas laws', 'Under the same conditions, hydrogen (M = 2) diffuses ___ times as fast as oxygen (M = 32).', '4', ['16', '2', '8'], 'Graham’s law: rate ∝ 1/√M, so the ratio is √(32/2) = 4.'],
 ['Kinetic theory of matter and gas laws', 'How many moles of gas are present in 4.48 dm³ at s.t.p.?', '0.2 mol', ['0.1 mol', '2.0 mol', '0.5 mol'], 'n = 4.48 ÷ 22.4 = 0.2 mol.'],
 ['Atomic structure and isotopes', 'An element X has the electronic configuration 2, 8, 3. Its ion is ___.', 'X³⁺', ['X³⁻', 'X⁻', 'X²⁺'], 'The atom loses its three outer electrons to reach the stable neon configuration, forming X³⁺.'],
 ['Atomic structure and isotopes', 'Chlorine consists of 75% ³⁵Cl and 25% ³⁷Cl. Calculate its relative atomic mass.', '35.5', ['36', '35', '36.5'], '(75 × 35 + 25 × 37)/100 = (2,625 + 925)/100 = 35.5.'],
 ['Periodic table and periodicity', 'Which property decreases across Period 3 from sodium to chlorine?', 'atomic radius', ['ionisation energy', 'electronegativity', 'nuclear charge'], 'Nuclear charge increases while the shielding stays the same, so atoms become smaller across a period.'],
 ['Chemical bonding and shapes of molecules', 'A bond in which both electrons of the shared pair come from one atom is called a ___.', 'coordinate (dative) covalent bond', ['ionic bond', 'metallic bond', 'hydrogen bond'], 'This is the definition of a coordinate bond, as in NH₄⁺ and [Cu(NH₃)₄]²⁺.'],
 ['Chemical bonding and shapes of molecules', 'The shape of the ammonia molecule is ___.', 'pyramidal', ['linear', 'tetrahedral', 'V-shaped (non-linear)'], 'Three bond pairs and one lone pair around nitrogen give a pyramidal shape.'],
 ['Nuclear chemistry', 'Uranium-238 (atomic number 92) emits an alpha particle. The atomic number and mass number of the product are ___ respectively.', '90 and 234', ['91 and 238', '92 and 234', '88 and 234'], 'An alpha particle carries away 2 protons and 4 mass units: 92 − 2 = 90 and 238 − 4 = 234.'],
 ['Nuclear chemistry', 'A radioactive isotope has a half-life of 6 hours. What mass of an 80 g sample remains after 24 hours?', '5 g', ['10 g', '20 g', '2.5 g'], '24 hours is 4 half-lives: 80 → 40 → 20 → 10 → 5 g.'],
 ['Alkanoates, soaps and amines', 'Ethanoic acid reacts with ethanol in the presence of concentrated acid to give water and ___.', 'ethyl ethanoate', ['ethyl methanoate', 'methyl ethanoate', 'ethanal'], 'Esterification: the acid’s ethanoate part and the alcohol’s ethyl group give ethyl ethanoate.'],
 ['Water', 'Temporary hardness of water is caused by ___.', 'calcium hydrogen trioxocarbonate(IV)', ['calcium tetraoxosulphate(VI)', 'magnesium chloride', 'sodium chloride'], 'Soluble hydrogentrioxocarbonates of calcium or magnesium cause temporary hardness; boiling removes it.'],
 ['Water', 'A substance that absorbs moisture from the air without dissolving in it is described as ___.', 'hygroscopic', ['deliquescent', 'efflorescent', 'amphoteric'], 'Deliquescent substances absorb moisture and dissolve; efflorescent ones lose water of crystallisation.'],
 ['Solubility, solutions and colloids', 'The solubility of a salt is 36 g per 100 g of water at 25 °C. What mass of the salt saturates 250 g of water at that temperature?', '90 g', ['72 g', '144 g', '36 g'], '36 × 250/100 = 90 g.'],
 ['Solubility, solutions and colloids', 'Which of the following is an emulsion colloid?', 'milk', ['muddy river water', 'sodium chloride solution', 'copper(II) tetraoxosulphate(VI) solution'], 'Milk is an emulsion colloid. Muddy river water is a suspension, while the salt solutions are true solutions.'],
 ['Environmental pollution', 'Which gas is mainly responsible for acid rain?', 'sulphur(IV) oxide', ['carbon(II) oxide', 'hydrogen', 'argon'], 'SO₂ dissolves in rain water and is oxidised to form sulphuric acid.'],
 ['Acids, bases and salts', 'The basicity of tetraoxophosphate(V) acid, H₃PO₄, is ___.', '3', ['1', '2', '4'], 'Basicity is the number of replaceable hydrogen ions per molecule of the acid; H₃PO₄ has three.'],
 ['Acids, bases and salts', 'Calculate the pH of 0.001 M HCl solution.', '3', ['1', '11', '0.001'], 'pH = −log[H⁺] = −log 10⁻³ = 3.'],
 ['Acids, bases and salts', 'A volume of 25.0 cm³ of 0.1 M NaOH neutralises 20.0 cm³ of HCl solution. Find the concentration of the HCl.', '0.125 M', ['0.08 M', '0.10 M', '0.20 M'], 'For a 1 : 1 reaction, M₁V₁ = M₂V₂, so M(HCl) = 0.1 × 25/20 = 0.125 M.'],
 ['Acids, bases and salts', 'An aqueous solution of ammonium chloride is ___.', 'acidic', ['alkaline', 'neutral', 'amphoteric'], 'NH₄⁺ hydrolyses to give H₃O⁺, while Cl⁻ does not; the solution is acidic.'],
 ['Oxidation and reduction', 'Determine the oxidation number of chromium in K₂Cr₂O₇.', '+6', ['+3', '+7', '+2'], '2(+1) + 2x + 7(−2) = 0, so 2x = 12 and x = +6.'],
 ['Oxidation and reduction', 'In the reaction Zn + CuSO₄ → ZnSO₄ + Cu, the oxidising agent is ___.', 'CuSO₄ (Cu²⁺ ions)', ['Zn', 'ZnSO₄', 'Cu'], 'Cu²⁺ gains electrons (is reduced), so it is the oxidising agent.'],
 ['Electrolysis and electrochemical cells', 'Find the mass of copper deposited when a current of 2 A flows for 965 s through copper(II) tetraoxosulphate(VI) solution. (Cu = 64; 1 F = 96,500 C)', '0.64 g', ['1.28 g', '0.32 g', '6.4 g'], 'Q = 2 × 965 = 1,930 C = 0.02 F. Cu²⁺ needs 2 F per mole, so 0.01 mol = 0.64 g.'],
 ['Electrolysis and electrochemical cells', 'During the electrolysis of concentrated sodium chloride solution with inert electrodes, the product at the anode is ___.', 'chlorine', ['hydrogen', 'oxygen', 'sodium'], 'In concentrated solution Cl⁻ is preferentially discharged at the anode.'],
 ['Electrolysis and electrochemical cells', 'Given E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V, the standard e.m.f. of the Zn–Cu cell is ___.', '1.10 V', ['0.42 V', '−1.10 V', '0.76 V'], 'E°cell = E°(cathode) − E°(anode) = 0.34 − (−0.76) = 1.10 V.'],
 ['Electrolysis and electrochemical cells', 'Attaching a block of magnesium to an iron pipe protects the pipe from rusting by ___.', 'cathodic (sacrificial) protection', ['painting', 'coating with grease', 'alloying with carbon'], 'Magnesium is more reactive, so it corrodes in preference and the iron becomes the cathode.'],
 ['Energy changes', 'For a reaction, ΔH = −50 kJ/mol and ΔS = −100 J/mol/K. Calculate ΔG at 300 K.', '−20 kJ/mol', ['+20 kJ/mol', '−80 kJ/mol', '−47 kJ/mol'], 'ΔG = ΔH − TΔS = −50,000 − 300(−100) = −20,000 J = −20 kJ/mol.'],
 ['Rates of chemical reaction', 'Which change would NOT increase the rate of reaction between marble chips and dilute hydrochloric acid?', 'using larger lumps of marble', ['using more concentrated acid', 'powdering the marble', 'raising the temperature'], 'Larger lumps have less surface area, so the reaction is slower.'],
 ['Chemical equilibria', 'For N₂O₄(g) ⇌ 2NO₂(g), the forward reaction is endothermic. Raising the temperature will ___.', 'shift the equilibrium to the right', ['shift the equilibrium to the left', 'have no effect on the equilibrium', 'stop the reaction'], 'Le Chatelier’s principle: heat favours the endothermic (forward) direction.'],
 ['Non-metals and their compounds', 'Which catalyst is used in the Haber process for ammonia?', 'finely divided iron', ['vanadium(V) oxide', 'platinum', 'nickel'], 'The Haber process uses iron; vanadium(V) oxide is for the contact process and platinum for the oxidation of ammonia.'],
 ['Non-metals and their compounds', 'Concentrated tetraoxosulphate(VI) acid turns sugar black because it acts as a ___.', 'dehydrating agent', ['reducing agent', 'bleaching agent', 'catalyst'], 'It removes water from the sugar, leaving carbon.'],
 ['Non-metals and their compounds', 'Carbon(II) oxide is poisonous because it ___.', 'forms a stable compound with haemoglobin and prevents oxygen transport', ['is strongly acidic', 'dissolves in blood to form carbonic acid', 'is a strong oxidising agent'], 'CO binds to haemoglobin much more strongly than oxygen does.'],
 ['Metals and their compounds', 'In the electrolytic extraction of aluminium, cryolite is added to the alumina in order to ___.', 'lower the melting point of the electrolyte', ['raise the melting point', 'reduce the alumina chemically', 'act as the cathode'], 'Cryolite dissolves alumina at about 950 °C instead of over 2,000 °C, saving energy.'],
 ['Organic compounds: nomenclature and hydrocarbons', 'What is the IUPAC name of CH₃CH(CH₃)CH₂CH₃?', '2-methylbutane', ['2-methylpropane', '3-methylbutane', 'pentane'], 'The longest chain has four carbons (butane) with a methyl group on carbon 2.'],
 ['Organic compounds: nomenclature and hydrocarbons', 'Which of these compounds will decolourise bromine water?', 'ethene', ['ethane', 'methane', 'propane'], 'Ethene is unsaturated and undergoes addition with bromine; the alkanes do not.']
];
