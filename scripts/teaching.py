"""Conservative teaching inventory. Retrieval evidence cannot confer teaching credit."""
from collections import Counter
import re,hashlib

def audit(lessons,read,write,words):
    parents={r['Objective']:r['Evidence parent'] for r in read('reviewed-objectives.csv')}
    coverage={r['ID']:r for r in read('coverage.csv') if r['ID'] in parents}
    reviewed={
        'P13-O02.1':('Spring balance experiment and apparent loss of weight','Compare forces before calculating'),
        'P13-O02.2':('Weight of displaced liquid','Archimedes’ principle'),
        'P13-O03.1':('Floating','Fraction submerged and ship displacement'),
        'P13-O03.2':('Fraction submerged and ship displacement',),
        'P13-O03.3':('Read a hydrometer',),
        'C05-O01.1':('Use evidence to identify a mixture',),
        'C05-O01.2':('Use evidence to identify a mixture',),
        'C05-O02.1':('Why the cold section can block',),
        'C05-O02.2':('Separate and use the fractions','Why the cold section can block'),
        'C05-O03.1':('Use evidence to identify a mixture',),
        'C05-O04.1':('Choosing an industrial gas',),
        'C05-O04.2':('Choosing an industrial gas','Separate and use the fractions'),
        'M01-O01.2':('Subtract across a zero',),
        'M01-O01.3':('Multiply with carries',),
        'M01-O01.4':('Divide and check the quotient',),
        'M01-O02.1':('Place value in base b',),
        'M01-O02.2':('Base ten to base b',),
        'M01-O02.3':('Convert across two nondecimal bases',),
        'M01-O02.4':('Fractional base conversion',),
        'M01-O02.5':('Recognise a recurring fraction',),
        'M01-O03.1':('Sum residues and reduce a negative difference',),
        'M01-O03.2':('Sum residues and reduce a negative difference',),
        'M01-O03.3':('Multiply residues','Modular arithmetic'),
        'P13-O01.1':('Density and relative density','Relative density (specific gravity)','Units and conversion','Try a measurement'),
        'P13-O01.2':('Measure with a balance and cylinder','Density and relative density','Units and conversion'),
        'P13-O01.3':('Measure with a balance and cylinder','Try a measurement'),
    }
    checks={r["Skill"]:r for r in read("teaching-evidence.csv")}
    assert set(checks)<=set(r["ID"] for r in read("subskills.csv")) and not set(checks).intersection(reviewed)
    rows=[]
    totals=Counter()
    passed=Counter()
    for skill in read('subskills.csv'):
        key,parent=skill['ID'],skill['Parent']
        obj=coverage[parent]
        subject=obj['Subject']
        terms=words(skill['Skill'])
        hits=[]
        for topic in obj['Lesson scope'].split(' | '):
            lesson=lessons[subject,topic]
            for heading,body in lesson['body']:
                plain=re.sub('<[^>]*>',' ',body)
                overlap=terms & words(plain+' '+heading)
                if overlap:
                    hits.append((len(overlap),len(plain.split()),topic,heading))
        hits.sort(reverse=True)
        status='no lexical match'
        if hits:
            status='inspect short candidate' if hits[0][1]<25 else 'inspect explanation'
        evidence=''
        if key in reviewed:
            lesson=obj['Lesson scope']
            sections=dict(lessons[subject,lesson]['body'])
            assert all(h in sections for h in reviewed[key])
            evidence=' | '.join(reviewed[key])
            status='locally checked'
            passed[parent]+=1
        if key in checks:
            record=checks[key]
            topic,heading=record["Topic"],record["Heading"]
            body,=[p for h,p in lessons[subject,topic]["body"] if h==heading]
            assert hashlib.sha256(body.encode()).hexdigest()==record["SHA256"],key
            evidence=topic+" / "+heading
            status="locally checked"
            passed[parent]+=1
        totals[parent]+=1
        rows.append([subject,parent,skill['Objective page'],key,skill['Skill'],status,evidence,
                     ' | '.join(f'{t} / {h} ({n} words)' for _,n,t,h in hits[:3])])
    assert len(rows)==974 and len(coverage)==594 and set(totals)==set(parents.values())
    write('teaching-skills.csv','Subject|Objective|Page|Skill|Description|Teaching status|Checked sections|Candidate sections',rows)
    write('teaching-objectives.csv','Subject|Objective|Evidence parent|Page|Description|Checked skills|Skills|Status',
          [[r['Subject'],k,parents[k],r['From'],r['Objective'],passed[parents[k]],totals[parents[k]],
            'locally checked' if passed[parents[k]]==totals[parents[k]] else 'pending'] for k,r in coverage.items()])
    print('Teaching triage',Counter(r[5] for r in rows))
