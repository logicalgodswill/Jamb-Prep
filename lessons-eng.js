'use strict';
/* Use of English lessons, one per official UTME topic (v2.6.0). */
const LE=(topic,title,body,example,qs)=>({topic,title,duration:'10–15 min',body,example,questions:qs.map(([q,o,a,e])=>({q,o,a,e}))});

const LESSONS_ENGLISH=[
LE('Comprehension passages (description, narration, exposition, argumentation)','Comprehension passages',[
 ['Four kinds of passage','Description paints a picture (places, people, sensations). Narration tells events in order. Exposition explains or informs (facts, processes). Argumentation or persuasion defends a viewpoint and tries to convince.'],
 ['How to read','Read the passage once for the general idea, then read the questions, then go back to the lines you need. Underline names, dates and linking words (however, therefore, although).'],
 ['Answering','Choose the option supported by the passage, not the one that is merely true. Beware of extremes (always, never, only) and of options that repeat words from the passage but change the meaning.']
],'A passage that lists causes and effects of erosion is exposition; one that urges the government to act is argumentation.',[
 ['A passage that tells what happened to a character in time order is ___.',['narration','description','exposition','argumentation'],0,'Narration tells a story.'],
 ['A writer who tries to convince the reader to accept a view is using ___.',['argumentation','description','narration','a table'],0,'It defends a position.']]),

LE('Main points and topic sentences','Main points and topic sentences',[
 ['The topic sentence','It states the main idea of a paragraph, usually the first or last sentence. The other sentences explain, give examples or prove it.'],
 ['Finding the main idea','Ask: what is every sentence about? The answer should be broad enough to cover the paragraph but not so broad that it covers other things. A good title expresses it.'],
 ['Traps','Details (examples, numbers, names) are not main points. An option that is true but covers only one sentence is a detail.']
],'“Sleep is a period of intense repair” is the topic sentence; the hormones and memories mentioned are supporting details.',[
 ['The topic sentence of a paragraph usually states ___.',['the main idea','a minor example','a quotation','the date'],0,'The rest of the paragraph supports it.'],
 ['A detail in a passage is ___.',['a supporting fact','the main idea','the title','the writer’s name'],0,'It supports the main idea.']]),

LE('Implied meaning and inference','Implied meaning and inference',[
 ['Reading between the lines','An inference is a conclusion drawn from clues: if “Ngozi counted her money twice”, we infer that she was worried about having enough.'],
 ['Rules','Base every inference on the passage; do not add outside facts. Choose the option that must or most probably follows. Words like “suggests”, “implies” and “it can be inferred” signal inference questions.'],
 ['Tone clues','Choice of words, contrast (“Yet”, “However”) and rhetorical questions show what the writer really thinks.']
],'“Yet governments prefer new projects” implies mild criticism of governments.',[
 ['“He hardly ever visits us” implies that he ___.',['rarely visits','visits daily','never knows us','lives with us'],0,'“Hardly ever” means almost never.'],
 ['An inference must be ___.',['supported by the passage','based on outside knowledge only','the opposite of the passage','a direct quotation'],0,'It follows from the clues in the text.']]),

LE('Words, phrases, clauses and idioms in context','Words, phrases, clauses and idioms in context',[
 ['Meaning from context','The meaning of a word depends on the sentence around it. Replace the word with each option and see which fits the sentence and the passage as a whole. A word can have several meanings (“beat”, “hard”, “set”).'],
 ['Phrases and clauses','A phrase is a group of words without a subject–verb pair (in the morning). A clause has a subject and a verb. Questions may ask the function of an underlined group (adverbial of time, relative clause, noun clause).'],
 ['Idioms and figures','Idioms have meanings different from the words (to beat about the bush). Figures of speech add meaning: simile, metaphor, personification, hyperbole, irony, euphemism.']
],'“The sun beat down” does not mean the sun hit anything; it means it shone fiercely.',[
 ['“Conservation” in “teaching conservation” most nearly means ___.',['careful protection and saving','pollution','construction','conversation'],0,'It is contrasted with wasting water.'],
 ['In “The boy who won is my cousin”, “who won” is a ___.',['relative (adjectival) clause','noun clause','adverbial clause','main clause'],0,'It describes the noun boy.']]),

LE('Writer’s intention, mood and attitude','Writer’s intention, mood and attitude',[
 ['Purpose','Writers aim to inform, persuade, entertain, criticise or warn. Ask “Why was this written?”'],
 ['Mood and tone','Mood is the feeling created (cheerful, gloomy, tense). Tone is the writer’s attitude (critical, sympathetic, mocking, balanced, appreciative, sarcastic). Look at adjectives, verbs and contrasts.'],
 ['Opinion words','Strong words (“disgraceful”, “wonderful”) show opinion; neutral words show a factual or balanced tone.']
],'A writer who says “This view ignores their advantages” is disapproving of the opposing view.',[
 ['A writer who gives both advantages and disadvantages is probably ___.',['balanced','biased','hostile','humorous'],0,'A balanced writer weighs both sides.'],
 ['The mood of a passage describing a gloomy, empty street at night is ___.',['gloomy','cheerful','excited','proud'],0,'The setting creates a gloomy mood.']]),

LE('Synthesis of ideas (summary)','Synthesis of ideas (summary)',[
 ['What a summary is','A summary combines the main ideas of the passage in fewer words and your own words. It keeps the conclusion and the reasons, and drops examples and detail.'],
 ['Steps','Find the main point of each paragraph; join them with linking words; check that nothing important is lost and nothing new is added.'],
 ['In objective questions','The best summary is the option that covers the whole passage, not just one part, and does not contradict it.']
],'Main ideas: phones help learning; they distract; so teach discipline. Summary: phones help learning but distract, so students need discipline.',[
 ['A good summary should ___.',['contain the main ideas in fewer words','copy the passage','include every detail','add new facts'],0,'It is a short account of the main points.'],
 ['Which belongs in a summary?',['the writer’s conclusion','a minor example','a name in passing','a repeated phrase'],0,'Conclusions and key reasons are included.']]),

LE('Cloze test','Cloze test',[
 ['What it tests','A cloze passage has gaps; you choose the word that fits grammar and meaning. It tests vocabulary, grammar and understanding of the whole passage.'],
 ['Strategy','Read the whole passage first. For each gap check: Which word class is needed (noun, verb, adjective)? Is it singular or plural? What tense? Which preposition goes with the word before it? Does the word fit the meaning?'],
 ['Collocations','Some words go together: set an example, make a decision, heavy rain, take a risk. Learn common ones.']
],'“A society that values learning will certainly ___ great heights”: after “will”, the base form “reach” is needed.',[
 ['After a modal such as “will”, the verb takes the ___ form.',['base','past','-ing','third-person'],0,'e.g. will reach.'],
 ['“Set a good ___”.',['example','examination','excuse','exercise'],0,'A common collocation.']]),

LE('Approved reading text','Approved reading text',[
 ['What to expect','About 10 questions in the 60-question paper are drawn from the novel or text JAMB prescribes for your year. Confirm the title on JAMB’s official syllabus page; it can change.'],
 ['How to prepare','Read the whole text early. Write a summary of each chapter; list the main characters and their relationships; note the setting, themes (e.g. honesty, ambition, tradition and change), the narrator’s point of view and important quotations and events.'],
 ['Question types','Characters and their actions, events and their order, themes and lessons, setting, style (figures of speech) and the writer’s attitude.']
],'For each chapter write: what happens, who is involved, what it teaches. Review these notes weekly.',[
 ['The best way to prepare for the reading text is to ___.',['read the whole text and note characters, plot and themes','read only the summary','skip the text','memorise grammar rules only'],0,'Questions test understanding of the whole text.'],
 ['The setting of a story is ___.',['the time and place of the events','the main character','the moral','the title'],0,'It tells when and where.']]),

LE('Synonyms','Synonyms',[
 ['Choose by meaning in context','A synonym is a word with nearly the same meaning. Read the sentence, guess the meaning, then match the option that fits. Words have shades of meaning, so pick the closest.'],
 ['Word roots and affixes','Roots help: bene- (good), mal- (bad), anti- (against), loqu- (speak), path- (feeling), -phobia (fear). Eloquent (speaking well) = fluent; benevolent = kind.'],
 ['Common JAMB-type words','candid = frank; frugal = thrifty; adamant = unyielding; copious = abundant; obstinate = stubborn; ambiguous = unclear; commence = begin; indigent = poor; reluctant = unwilling.']
],'Tenacious = persistent; the opposite is giving up easily.',[
 ['The word nearest in meaning to “frugal” is ___.',['thrifty','wealthy','generous','lazy'],0,'A frugal person spends carefully.'],
 ['“Commence” means ___.',['begin','end','continue','delay'],0,'It is a formal word for begin.']]),

LE('Antonyms','Antonyms',[
 ['Opposites','An antonym is a word of opposite meaning. Watch for prefixes (un-, in-, dis-, im-) that make opposites, but not every opposite uses a prefix (generous / stingy).'],
 ['Method','Decide the word’s meaning, think of its opposite, then check the options. Do not choose a synonym by mistake when the question asks for an opposite.'],
 ['Examples','benevolent / malevolent; transparent / opaque; augment / diminish; taciturn / talkative; ephemeral / everlasting; concise / verbose; zenith / nadir.']
],'Diligent (hardworking) has the opposite lazy (idle).',[
 ['The opposite of “transparent” is ___.',['opaque','clear','thin','visible'],0,'Opaque does not let light through.'],
 ['The opposite of “augment” is ___.',['diminish','increase','add','expand'],0,'To augment is to increase.']]),

LE('Sentence interpretation','Sentence interpretation',[
 ['Understand the exact meaning','Interpretation questions ask what a sentence means or implies. Rewrite it in your own words and compare. Pay attention to negatives, “only”, “hardly”, “unless”, “no sooner … than” and conditionals.'],
 ['Common patterns','“Hardly had she sat down when the bell rang” = the bell rang almost at once. “Unless you work, you will fail” = if you do not work, you will fail. “Had I known, I would have come” = I did not know. “Too weak to lift” = cannot lift.'],
 ['Negatives','“Not … but …” contrasts; “not so much A as B” means more B than A; double negatives (“could not but laugh”) mean “had to”.']
],'“Only a fool would reject such an offer” means any sensible person would accept it.',[
 ['“Unless you hurry, you will be late” means ___.',['if you do not hurry, you will be late','if you hurry, you will be late','you will be late because you hurried','you will hurry if you are late'],0,'Unless = if not.'],
 ['“Had I known, I would have helped” means ___.',['I did not know, so I did not help','I knew and helped','I will help','I helped because I knew'],0,'It describes an unreal past.']]),

LE('Clause and sentence patterns','Clause and sentence patterns',[
 ['Sentence types','Simple: one clause. Compound: clauses of equal rank joined by and, but, or, so. Complex: a main clause with one or more subordinate clauses (because, when, who, that, if). Compound-complex: both.'],
 ['Clauses','Main (independent) clauses stand alone. Subordinate clauses depend on the main clause: noun clauses (He said that he was tired), adjectival or relative clauses (the man who called), and adverbial clauses (time, reason, condition, concession, purpose, result, place).'],
 ['Sentence patterns','S–V (Birds sing), S–V–O (She wrote a letter), S–V–C (He is a doctor), S–V–O–O (He gave me a book), S–V–A (He lives in Lagos).']
],'“Although it was late, we continued” is a complex sentence with an adverbial clause of concession.',[
 ['“When the rain stopped, the sun came out” is a ___ sentence.',['complex','simple','compound','compound-complex'],0,'One main and one subordinate clause.'],
 ['“That he was tired” in “He said that he was tired” is a ___ clause.',['noun','adjectival','adverbial','main'],0,'It is the object of “said”.']]),

LE('Word classes and their functions','Word classes and their functions',[
 ['The eight classes','Noun (names), pronoun (replaces a noun), verb (action or state), adjective (describes a noun), adverb (describes a verb, adjective or adverb), preposition (shows relationship: on, in, to), conjunction (joins: and, but, because) and interjection (Wow!).'],
 ['Function decides class','The same word can change class: hard (adjective: a hard task; adverb: he works hard); test (noun or verb); but (conjunction or preposition meaning “except”). Always ask what the word is doing in the sentence.'],
 ['Other terms','Determiners (the, a, my, some), auxiliary verbs (is, have, will, can) and participles. An adjective used with “the” can act as a noun: the rich, the poor.']
],'“Everyone came but Ola”: “but” means “except” and takes a noun, so it is a preposition.',[
 ['In “She sings beautifully”, “beautifully” is an ___.',['adverb','adjective','noun','verb'],0,'It describes the verb.'],
 ['In “The rich should help the poor”, “rich” functions as a ___.',['noun','verb','adverb','conjunction'],0,'An adjective used as a noun.']]),

LE('Mood, tense, aspect and number','Mood, tense, aspect and number',[
 ['Tenses','Simple present (habits and facts), present continuous (now), present perfect (since/for, unfinished or recent), simple past (finished time: yesterday), past continuous, past perfect (before another past event), future (will), future perfect (by next year). “Since” and “for” take the present perfect: I have lived here since 2015.'],
 ['Mood','Indicative states facts; imperative commands; subjunctive expresses wishes, suggestions and unreal conditions: If I were you; I suggest that he go; I wish I had more money.'],
 ['Conditionals and number','First: If it rains, we will stay. Second: If I had money, I would buy it. Third: If he had studied, he would have passed. Singular and plural: nouns like furniture, information and news are uncountable (singular verbs).']
],'“By the time we arrived, the film had started” uses the past perfect for the earlier event.',[
 ['She ___ in Lagos since 2015.',['has lived','lived','lives','is living'],0,'Since needs the present perfect.'],
 ['If I ___ you, I would apologise.',['were','am','was','be'],0,'Unreal present condition uses “were”.']]),

LE('Concord (agreement)','Concord (agreement)',[
 ['Basic rule','A verb agrees in number with its subject, not with the nearest noun: The box of apples is heavy.'],
 ['Special cases','Either/or and neither/nor: the verb agrees with the nearer subject. “As well as”, “with” and “together with” do not change the subject: The teacher, with his pupils, has gone. Uncountable and singular-looking nouns (news, mathematics, measles, furniture) take singular verbs; police, people and cattle take plural verbs. “The number of” is singular; “a number of” is plural. Each, every, everyone and neither take singular verbs.'],
 ['Fractions and relative pronouns','Two-thirds of the land is flooded; two-thirds of the students are absent. In “One of the boys who were late”, “who” refers to “boys”, so the verb is plural.']
],'Neither the principal nor the teachers were aware: the verb agrees with the nearer subject “teachers”.',[
 ['The news ___ shocking.',['was','were','are','have been'],0,'News is singular.'],
 ['A number of students ___ absent.',['are','is','was','has been'],0,'“A number of” is plural.']]),

LE('Degree and question tags','Degree and question tags',[
 ['Degrees of comparison','Positive (tall), comparative (taller; more beautiful) and superlative (tallest; most beautiful). Use the comparative for two and the superlative for three or more: Of the two sisters, Ada is the taller. Irregular: good, better, best; bad, worse, worst; little, less, least; many, more, most. Use fewer with countable nouns and less with uncountable.'],
 ['Question tags','A positive statement takes a negative tag and a negative statement a positive tag: She is a teacher, isn’t she? He doesn’t smoke, does he? Use the same auxiliary (or do/does/did). Special cases: I am … aren’t I?; Let’s … shall we?; commands … will you?; nobody, never, hardly and seldom make the statement negative, so the tag is positive.'],
 ['Pronouns in tags','Everyone, nobody and somebody take “they” in the tag; there takes “there”.']
],'Nobody called, did they? (nobody is negative, so the tag is positive, with “they”).',[
 ['Let’s go home, ___?',['shall we','will we','don’t we','can’t we'],0,'The tag for “Let’s” is “shall we?”.'],
 ['Of all the girls, Bisi dances ___.',['best','better','good','well'],0,'Superlative of well.']]),

LE('Mechanics: spelling and punctuation','Mechanics: spelling and punctuation',[
 ['Spelling','Learn frequently misspelt words: accommodation, necessary, embarrass, occurrence, separate, definitely, privilege, conscience, recommend, maintenance, receive, believe. Rules: “i before e except after c”; double the final consonant before -ing/-ed in short stressed syllables (stop → stopping); drop the silent e before -ing (make → making).'],
 ['Apostrophes','Its = of it; it’s = it is. Singular possessive: the boy’s book; plural: the boys’ books; irregular plural: children’s.'],
 ['Other punctuation','Commas separate list items and non-defining clauses (My brother, who lives in Ibadan, is a doctor). Quotation marks enclose speech: “Come here,” said the teacher. Capitals begin sentences, names, titles with names, days, months and places. A semicolon joins closely related clauses; a colon introduces a list.']
],'The correct spelling is “accommodation” (double c, double m).',[
 ['Choose the correctly spelt word.',['necessary','neccessary','necesary','neccesary'],0,'One c, two s’s.'],
 ['“___ clear that the dog has lost ___ collar.”',['It’s … its','Its … it’s','It’s … it’s','Its … its'],0,'It is; possessive.']]),

LE('Ordinary, figurative and idiomatic usage','Ordinary, figurative and idiomatic usage',[
 ['Ordinary and figurative','Ordinary (literal) use means exactly what the words say. Figurative use goes beyond the words: simile (as brave as a lion), metaphor (Time is a thief), personification (the wind whispered), hyperbole (a thousand times), irony, euphemism (passed away), oxymoron (deafening silence), litotes (not bad), alliteration, onomatopoeia, antithesis, metonymy and apostrophe.'],
 ['Idioms','Idioms are fixed expressions whose meaning is not the sum of the words: to bite the bullet (endure bravely), a blessing in disguise, to spill the beans (reveal a secret), to burn the midnight oil (work late), to cut corners, to smell a rat, once in a blue moon, a white elephant, to add insult to injury, to jump the gun.'],
 ['Tips','JAMB tests formal idioms in Standard British English. Learn them in sentences, not in isolation.']
],'“She bit off more than she could chew” means she attempted more than she could manage.',[
 ['“To burn the midnight oil” means to ___.',['work late at night','waste fuel','sleep early','start a fire'],0,'An idiom for working late.'],
 ['“The wind whispered” is an example of ___.',['personification','simile','irony','litotes'],0,'The wind is given a human action.']]),

LE('Vowels (monophthongs, diphthongs, triphthongs)','Vowels (monophthongs, diphthongs, triphthongs)',[
 ['Monophthongs','Pure vowels: /iː/ seat, /ɪ/ sit, /e/ bed, /æ/ cat, /ɑː/ car, /ɒ/ hot, /ɔː/ saw, /ʊ/ put, /uː/ moon, /ʌ/ cut, /ɜː/ bird, /ə/ about. Spelling misleads: field and receive share /iː/; cough has /ɒ/; blood has /ʌ/; women has /ɪ/; said has /e/.'],
 ['Diphthongs','Two-part glides: /eɪ/ day, /aɪ/ high, /ɔɪ/ boy, /aʊ/ now, /əʊ/ go, /ɪə/ here, /eə/ air, /ʊə/ tour.'],
 ['Triphthongs','Three-part glides: /aɪə/ fire, /aʊə/ hour, /eɪə/ player, /ɔɪə/ loyal, /əʊə/ lower.']
],'“Bird”, “fern”, “word” and “earn” all contain /ɜː/ despite different spellings.',[
 ['Which word has the same vowel sound as “seat”?',['field','sit','set','sat'],0,'Both have /iː/.'],
 ['Which word contains a diphthong?',['boy','bit','bed','pool'],0,'/ɔɪ/.']]),

LE('Consonants and consonant clusters','Consonants and consonant clusters',[
 ['Classification','Consonants are described by voicing (voiced or voiceless), place (lips, teeth, ridge, palate) and manner (stop, fricative, affricate, nasal). Pairs: /p b/, /t d/, /k g/, /f v/, /s z/, /θ ð/, /ʃ ʒ/, /tʃ dʒ/.'],
 ['Spelling versus sound','Same letters, different sounds: think /θ/, this /ð/. Ship, sugar, chef begin with /ʃ/; church and cheese with /tʃ/; judge and giant with /dʒ/; knife and gnat begin with /n/ (silent k and g); laugh, rough and cough end in /f/; sing and tongue end in /ŋ/.'],
 ['Clusters','Two or three consonants together without a vowel: street /str/, spring /spr/, texts /ksts/, strengths /ŋkθs/.']
],'“Photo” and “fish” both begin with /f/ although “ph” is written.',[
 ['Which word ends with the same sound as “laugh”?',['rough','though','bough','thorough'],0,'Both end in /f/.'],
 ['Which word begins with the same consonant sound as “church”?',['cheese','chef','choir','character'],0,'Both begin with /tʃ/.']]),

LE('Rhymes and homophones','Rhymes and homophones',[
 ['Rhymes','Words rhyme when their final vowel and following consonants sound the same: weigh–day–obey; light–height–write; through–blue–shoe. Spelling can mislead: though does not rhyme with tough or through.'],
 ['Homophones','Words that sound the same but differ in spelling and meaning: right/write, their/there, piece/peace, flour/flower, bare/bear, knight/night, principal/principle, council/counsel.'],
 ['Near-homophones','Not homophones: advice/advise, loose/lose, desert/dessert, quite/quiet, bomb/tomb.']
],'“Cord” and “cod” are not homophones, but “board” and “bored” are.',[
 ['Which pair are homophones?',['right / write','bomb / tomb','heart / hurt','cord / cod'],0,'They sound the same.'],
 ['Which word rhymes with “weigh”?',['obey','eight','we','weight'],0,'Both end in /eɪ/.']]),

LE('Word stress','Word stress',[
 ['What it is','In words of more than one syllable, one syllable is stressed (louder, longer, higher). Stress can change meaning: the noun REcord and the verb reCORD.'],
 ['Patterns','Two-syllable nouns and adjectives are often stressed on the first syllable (DOCtor, GARden); verbs on the second (deCIDE, toGEther). Suffixes -tion, -sion, -ic, -ical, -ity pull the stress to the syllable before them: eduCAtion, ecoNOmic, aBILity. Words ending in -eer, -ee, -ese take the stress on that syllable: volunTEER, engiNEER.'],
 ['Examples','phoTOgraphy but PHOtograph; poLItical but POlitics; uniVERsity; oppurTUnity; reSPONsiBILity.']
],'In “photography” the stress falls on the second syllable.',[
 ['Which word has its main stress on the third syllable?',['volunteer','photograph','category','doctor'],0,'volunTEER.'],
 ['Where is the main stress in “decide”?',['second syllable','first syllable','third syllable','none'],0,'deCIDE.']]),

LE('Emphatic stress','Emphatic stress',[
 ['What it is','In connected speech, the speaker stresses a word to show it is important or contrasts with another idea. The stressed word is marked in capitals in questions.'],
 ['Reading the meaning','“TUNDE broke the window” means it was Tunde and not someone else. “Tunde BROKE the window” means he did not just touch it. “Tunde broke the WINDOW” means it was the window and not something else.'],
 ['In exams','Ask what alternative the stressed word is being contrasted with.']
],'“I want the BLUE pen, not the red one” stresses the colour.',[
 ['In “She bought a BLACK dress”, the stress emphasises ___.',['the colour of the dress','the price','the shop','the size'],0,'Black is contrasted with another colour.'],
 ['Emphatic stress is used to ___.',['highlight important or contrasting information','make words longer','change spelling','show the tense'],0,'It draws attention to the word.']])
];
