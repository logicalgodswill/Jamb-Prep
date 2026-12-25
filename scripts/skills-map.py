"""Map detailed objectives to assessable skills, excluding repeated gravitation rows."""
import csv,json
from pathlib import Path
base=Path(__file__).resolve().parents[1]/'curriculum'
source={r['ID']:r for r in csv.DictReader((base/'objectives.csv').open())}
content={r['ID']:r for r in csv.DictReader((base/'requirements.csv').open())}
groups={
'P40-O12':'03:identify isotopes from proton and neutron counts',
'C15-O27':'21:distinguish uses of coke and synthesis gas',
'C05-O01':'03:evidence for a mixture|02:identify dry volume proportions',
'C05-O02':'02:remove condensable impurities|03:separate fractions by volatility',
'C05-O03':'02:humidity and wet basis|02:biological and pollution sources',
'C05-O04':'02:industrial oxygen and nitrogen|03:noble gases and their properties',
'P36-O01':'01:left hand direction and reversal|01:normal field force|01:inclined wire force|01:infer flux density from slope',
'P36-O02':'02:parallel current diagrams and reversal|02:force per length',
'P36-O03':'03:transverse velocity and charge force|03:parallel entry',
'P36-O04':'04:torque and commutation',
'P36-O05':'05:soft iron relay|06:carbon microphone (content only, outside parent assessment)',
'P36-O06':'07:compare moving iron and moving coil',
'P36-O07':'08:parallel shunt|08:series multiplier',
'P36-O08':'09:current sensitivity and spring constant',
'M13-O01':'01:fixed distance from a line|01:equal distance from two points|01:bisect intersecting lines|01:circle from fixed distance|01:path length|01:accessible area|01:boundary inequalities|01:intersect two loci|01:construct a bisector|01:midway parallel',
'M01-O01':'02:add with carries|02:subtract across a zero|02:multiply with carries|02:divide and check the quotient',
'M01-O02':'03:expand place values|03:convert decimal integers|03:convert across two nondecimal bases|03:convert terminating fractions|03:recognise a recurring fraction',
'M01-O03':'04:sum residues|04:reduce a negative difference|04:multiply residues|04:solve linear congruences|04:interpret a periodic event',
'E01-O01':'02:locate descriptive focus|03:sequence narrative events|04:extract an expository thesis|05:identify a persuasive claim|08:separate main point from supporting detail|08:locate a topic sentence|12+13+14:synthesise ideas into a summary',
'E01-O02':'09:infer word meaning from context|10:deduce an unstated conclusion|10:resolve a reference|06+10:restore logical cloze connections',
'E01-O03':'09:identify word function|09:identify phrase function|09:identify clause function|09:interpret a figure of speech|09:interpret an idiom',
'E01-O04':'05:infer intention|08:recognise mood|08:infer attitude|08:separate opinion from evidence',
'E02-O01':'08:ordinary usage|08:figurative usage|08+09:formal idioms',
'E02-O02':'02:contextual synonyms|03:contextual antonyms',
'E02-O03':'07:recognise correct spelling|07:correct misspellings',
'E02-O04':'04:clause structure|04:sentence patterns|05:word classes and functions|06:mood|06:tense|06:aspect|06:number|06:agreement|06:degrees of comparison|06:question tags|07:punctuation',
'E02-O05':'04:preserve meaning in paraphrase|08:interpret implied sentence meaning',
'E03-O01':'02+03:monophthongs|02+03:diphthongs|02+03:triphthongs',
'E03-O02':'04:contrast consonants|04:recognise consonant clusters',
'E03-O03':'05:identify rhyme|05:distinguish homophones|06:monosyllabic stress|06:polysyllabic stress|07+08:contrastive emphasis in connected speech'}
batch=json.loads((base/'batch-skills.json').read_text())
groups.update({k:'|'.join(v) for k,v in batch.items()})
with (base/'subskills.csv').open('w') as out:
    w=csv.writer(out,lineterminator='\n')
    w.writerow(['ID','Parent','Objective page','Requirement IDs','Content pages','Skill','State'])
    for parent,units in groups.items():
        for n,unit in enumerate(units.split('|'),1):
            refs,name=unit.split(':')
            ids=[parent[:3]+'-C'+i for i in refs.split('+')]
            pages=sorted({content[i]['First page'] for i in ids})
            w.writerow([f'{parent}.{n}',parent,source[parent]['First page'],' '.join(ids),' '.join(pages),name,'local rubric met' if parent in batch or parent in ('P40-O12','C15-O27') or parent.startswith(('M01','M13','P36','E02-O03','C05')) or parent=='E02-O04' else 'review pending'])
