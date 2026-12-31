"""Rebuild objective evidence and independent checks from the served application."""
import hashlib,csv,json,re,os,collections
from regression import ROOT,Handler,ThreadingHTTPServer,partial,threading,sync_playwright,which
from integrity import independent,polynomial
from recompute import check,RULES,value

base=ROOT/'curriculum'
def read(file):
    with (base/file).open() as f:return list(csv.DictReader(f))
def write(file,header,rows):
    with (base/file).open('w') as f:
        writer=csv.writer(f,lineterminator='\n')
        writer.writerow(header.split('|'))
        writer.writerows(rows)

def topics(key):
    s=key[0]
    if '-G' in key:return []
    g,n=map(int,key[1:].split('-O'))
    if s=='M':return [g]
    if key in ('P29-O04','P29-O05'):return [4]
    if s=='P':return [1 if g<=2 else g-1 if g<8 else g-2]
    if s=='C':
        if g==4:return [4 if n<=9 else 5 if n<=12 else 6 if n<=16 else 7]
        if g==17:return [20 if n<=19 else 21 if n<=25 else 22 if n<=29 else 23]
        return [g if g<4 else g+3 if g<17 else 24]
    return [[[1,2,6],[1,3],[1,4,18],[1,5]],[[18],[9,10],[17],[12,13,14,15,16],[11]],[[19],[20],[21,22,23]]][g-1][n-1]

stop=set('identify determine calculate distinguish explain solve apply problems using simple their relevant different examples types give between interpret relation state relate following demonstrate understand perform basic illustrate explain problems involving various describe deduce concepts these other from with which uses write terms importance classify compare differences correctly account discuss define'.split())
# Explicit curriculum terms for short labels, symbolic notation and anaphora.
hints={
'M04-O03':'sets union intersection complement cardinality','M08-O02':'progression arithmetic geometric finite',
'P02-O02':'instruments errors precision','P17-O03':'heater specific heat',
'P18-O04':'latent fusion vaporization','P19-O06':'humidity vapour',
'P33-O02':'voltage resistance resistor','P40-O12':'isotope neutron',
'C03-O02':'melting boiling vaporization','C05-O04':'oxygen nitrogen argon',
'C06-O07':'efflorescence deliquescence hygroscopic','C09-O01':'acid base alkali indicator',
'C09-O02':'weak strong acid base','C09-O09':'hydroxide hydrogen',
'C12-O03':'entropy disorder','C12-O06':'Gibbs spontaneous',
'C15-O15':'ammonia','C15-O21':'dioxide','C15-O23':'monoxide','C15-O25':'coal',
'C16-O23':'copper sulphate','M-G1':'calculate arithmetic'}
def words(text):
    return set(re.findall(r'\b(?:ph|poh|tin)\b',str(text).lower())) | {w[:5] for w in re.findall('[a-z]{4,}',str(text).lower()) if w not in stop}

with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT))) as server:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or which('chromium'))
        page=browser.new_page()
        page.goto('http://127.0.0.1:%s/'%server.server_port)
        d=page.evaluate('({reviewedGroups,checkedIndices:[...reviewedSlots],courses,expandedCourses,practiceBank,OFFICIAL_SYLLABUS,examSlots})')
        browser.close()
    server.shutdown()
bank={q['id']:q for q in d['practiceBank']}
pool=dict(bank)
direct={}
lessons={}
for s,l in d['expandedCourses'].items():
    for x in [d['courses'][s]]+l:
        t=x.get('topic',x['title'])
        lessons[s,t]=x
        for q in x['questions']:
            pool.setdefault(q['id'],dict(q,topic=t))
            if q.get('objective'):direct[q['id']]=q['objective']
assert len(direct)==49 and direct.keys()<=bank.keys()
manual={d['examSlots'][i]['id'] for i in [*range(15),*range(5221,5236),*range(5486,5526)]}
assert len(manual)==70 and manual<=bank.keys()
templates=json.loads((base/'calculation-rules.json').read_text())
assert set(templates.values())==set(RULES)
# Invalidate review status when any reviewed text, key or distractor changes.
def digest(q):
    fields=[q.get(k) for k in ('q','p','o','a','e')]
    return hashlib.sha256(json.dumps(fields,ensure_ascii=False).encode()).hexdigest()
fingerprints={id:digest(pool[id]) for id in sorted(manual|{i for i in direct if not direct[i].startswith(('P36-','E02-','C05-')) and direct[i] not in ('M01-O01','M01-O03','M13-O01')})}
# Prerequisite drills are lesson-only and do not confer objective coverage.
foundation=json.loads((base/'math-foundations.json').read_text())
science=json.loads((base/'science-foundations.json').read_text())
assert len(science)==29 and not science.keys() & foundation.keys()
foundation.update(science)
assert not foundation.keys() & bank.keys()
assert {i:digest(pool[i]) for i in foundation}==foundation
snapshot=base/'desk-review.json'
assert fingerprints==json.loads(snapshot.read_text()),'Re-review edited questions'
from depth_checks import FIRST as PHASE4_START
from bases import assess
snapshot=json.loads((base/'M01-review.json').read_text())
topic={}
reviews=[]
for pos,q in enumerate(d['examSlots']):
    if pos>=PHASE4_START:continue
    if q['topic']!='Number bases and modular arithmetic':continue
    id=q['id']
    assert digest(q)==snapshot[id]
    skill,answer=assess(pos,q)
    topic[id]=skill
    level='application' if pos>=6430 or pos in (5667,5668) else 'foundation' if skill[-3:] in ('2.1','2.2','3.1') else 'procedure'
    reviews.append([id,skill,answer,'computed','worked steps' if pos>=6443 or skill=='M01-O02.2' else 'reviewed method',
        'unique exact result, plausibility uncalibrated',level,'new' if pos>=6443 else 'existing'])
assert set(topic)==set(snapshot)
assert set(topic.values())=={r['ID'] for r in read('subskills.csv') if r['Parent'].startswith('M01')}
write('M01-evidence.csv','ID|Subskill|Expected value|Key|Explanation|Options|Difficulty estimate|Origin',reviews)
from loci import assess_locus
loci={}
lrows=[]
for pos,q in enumerate(d['examSlots']):
    if pos>=PHASE4_START:continue
    if q['topic']!='Loci':continue
    skill,key=assess_locus(pos,q)
    id=q['id']
    method='author checked' if pos>=6448 else 'computed' if skill in ('M13-O01.5','M13-O01.6') else 'geometry desk review'
    loci[id]=skill
    lrows.append([id,skill,key,method,'reviewed by family','distinct answers','application' if pos>=6448 else 'procedure' if method=='computed' else 'foundation'])
lesson_id='q4rh8et-1raihnh'
lesson_q=pool[lesson_id]
assert lesson_q['o'][lesson_q['a']]=='a circle of radius 4 cm'
loci[lesson_id]='M13-O01.4'
lrows.append([lesson_id,loci[lesson_id],lesson_q['o'][lesson_q['a']],'geometry desk review','compass construction','distinct answers','foundation'])
assert {i:digest(pool[i]) for i in loci}==json.loads((base/'M13-review.json').read_text())
assert set(loci.values())=={r['ID'] for r in read('subskills.csv') if r['Parent'].startswith('M13')}
write('M13-evidence.csv','ID|Subskill|Expected choice|Key|Explanation|Options|Difficulty estimate',lrows)
from force import force_review
force={}
frows=[]
for pos,q in enumerate(d['examSlots']):
    if pos>=PHASE4_START:continue  # Phase 4 has independent candidate constraints.
    if q['topic']!='Force on a current-carrying conductor':continue
    skill,status=force_review(pos,q)
    force[q['id']]=skill,status
    frows.append([q['id'],skill,q['o'][q['a']],status,'reviewed method','distinct choices','application' if pos>=6454 else 'procedure' if status=='calculated' else 'foundation'])
assert {i:digest(pool[i]) for i in force}==json.loads((base/'P36-review.json').read_text())
assert {s for s,_ in force.values()}=={r['ID'] for r in read('subskills.csv') if r['Parent'].startswith('P36')}
write('P36-evidence.csv','ID|Subskill|Key|Review|Explanation|Options|Difficulty estimate',frows)
from desk import review
phase4_ids={q["id"] for q in d["examSlots"][PHASE4_START:]}
desk=review({i:q for i,q in pool.items() if i not in phase4_ids},digest,base)
from topic_review import validate
reviews,accepted,reviewed=validate(d,pool,read,digest)
extended={q['id']:q for q in d['examSlots'] if q.get('extendedReading') or q.get('fieldReading')}
assert len(extended)==25 and extended.keys()<=reviews.keys()
assert all(q['skill'] in {r['ID'] for r in read('subskills.csv')} for q in extended.values())
write('extended-reading.csv','ID|Skill|Source|Passage words|Key|Fingerprint|Review',
      [[i,q['skill'],'E01-C06 p.1',len(q['p'].split()),q['o'][q['a']],digest(q),'English desk review'] for i,q in extended.items()])
ledger=[]
for id,q in pool.items():
    a=q['a']
    status='pending'
    result=check(q,templates)
    detail=''
    if result:
        slot,unit,target,matches=result
        detail=f'rule {slot}, {target:.10g} {unit}'.strip()
        if matches==[a] and all(value(o,unit)!=None for o in q['o']):status='calculated'
        elif matches!=[a]:status='inspect units or rounding'
    want=independent(q)
    if want is not None:
        assert want==(polynomial(q['o'][a]) if isinstance(want,tuple) else q['o'][a])
        status='calculated'
        detail='integrity.py independent arithmetic'
    if id in foundation:
        status=q['subject'].lower()+' desk review'
        detail='Foundation lesson only'
    if id in manual:status='English desk review'
    if id in direct:status='new, author checked'
    if id in loci and id not in direct:
        status='calculated' if loci[id] in ('M13-O01.5','M13-O01.6') else 'geometry desk review'
        detail=loci[id]
    if id in topic:
        status='calculated'
        detail='bases.py '+topic[id]
    if id in force and id not in direct:
        detail,status=force[id]
    if id in desk and id not in direct:
        detail,method=desk[id]
        status={'E desk review':'English desk review','C desk review':'chemistry desk review'}[method]
    if id in reviews:
        rec=reviews[id]
        detail=rec['Skill']
        status={'desk':('English' if q['subject']=='English' else q['subject'].lower())+' desk review','calculated':'calculated','authored':'new, author checked'}[rec['Method']]
    if id in extended:status,detail='English desk review',extended[id]['skill']
    if id in reviewed:assert status not in ('pending','new, author checked') and id in bank,id
    ledger.append([id,q['subject'],q['topic'],id in bank,status,detail,q['q'],q['o'][a]])
assert sum(r[4]=='calculated' for r in ledger)>=1644
assert not any(r[4]=='inspect units or rounding' for r in ledger)
write('verification.csv','ID|Subject|Topic|Practice|Review|Calculation|Stem|Key',ledger)
print(len(pool),collections.Counter(r[4] for r in ledger))
matrix=[]
requirements=read('requirements.csv')
for r in read('objectives.csv')+read('general.csv'):
    key,s=r['ID'],r['Subject']
    obj=r.get('Objective',r.get('General objective'))
    vocab=words(obj+' '+hints.get(key,''))
    if key=='C09-O09':vocab={'ph','poh'}
    names=[t for _,group in d['OFFICIAL_SYLLABUS']['Use of English' if s=='English' else s] for t in group]
    indexes=topics(key)
    scope=[names[i-1] for i in indexes] if indexes else [t for sub,t in lessons if sub==s]
    bodies,examples,images,ids=[],[],[],[]
    for t in scope:
        x=lessons[s,t]
        for h,p in x['body']:
            if words(p+' '+h)&vocab:bodies.append(t+' / '+h)
            if '<svg' in p:images.append(t+' / '+h)
        if words(x['example'])&vocab:examples.append(t)
    for id,q in pool.items():
        if id in extended:
            if extended[id]['skill'].startswith(key+'.'):ids.append(id)
        elif id in direct:
            if key==direct[id]:ids.append(id)
        elif q['subject']==s and q['topic'] in scope and words(q['q'])&vocab:ids.append(id)
    status='partial candidate' if bodies or examples or ids else 'uncovered by scan'
    if key in direct.values():status='partial reviewed'
    if key in ('P40-O12','C15-O27'):
        ids=[i for i,objective in direct.items() if objective==key]
        assert ids
        status='full reviewed'
    if key.startswith('M01-'):
        ids=[i for i,k in topic.items() if k.startswith(key+'.')]
        status='full reviewed'
    if key=='M13-O01':
        ids=list(loci)
        status='full reviewed'
    if key.startswith('P36-'):
        ids=[i for i,(k,_) in force.items() if k.startswith(key+'.') and k!='P36-O05.2']
        status='full reviewed'
    if key in ('E02-O03','E02-O04'):
        exact=[i for i,(skill,_) in desk.items() if skill.startswith(key+'.')]
        ids=list(dict.fromkeys(exact+([i for i,r in reviews.items() if r['Skill'].startswith(key+'.')] if key=='E02-O04' else [])))
        if key=='E02-O04':
            covered={r['Skill'] for r in reviews.values()} | {skill for skill,_ in desk.values()}
            assert {s['ID'] for s in read('subskills.csv') if s['Parent']==key} <= covered
        status='full reviewed'
    if key.startswith('C05-'):
        ids=[i for i,(skill,_) in desk.items() if skill.startswith(key+'.')]
        assert ids
        status='full reviewed'
    # Page 13 repeats gravitation objectives from page 4 inside the colour section.
    # Reuse the original reviewed evidence, without creating duplicate skills.
    parent={'P29-O04':'P05-O01','P29-O05':'P05-O02'}.get(key,key)
    if parent in accepted:
        ids=[i for i,r in reviews.items() if r['Skill'].startswith(parent+'.')]
        assert ids
        status='full reviewed'
    if key.startswith(("M01-","M13-","P36-","C05-")):ids=list(dict.fromkeys(ids+[i for i,r in reviews.items() if r["Skill"].startswith(parent+".")]))
    refs=[x['ID'] for x in requirements if x['ID'][:3]==key[:3]]
    if key in ('P29-O04','P29-O05'):refs=[x['ID'] for x in requirements if x['ID'].startswith('P05-')]
    if indexes:assert refs,key
    matrix.append([key,s,r.get('First page',r.get('Page')),r.get('Last page',r.get('Page')),obj,status,
                   *[' | '.join(v) for v in [refs,scope,bodies,examples,images,ids]]])
assert len(set(r[0] for r in matrix))==len(matrix)==608
write('coverage.csv','ID|Subject|From|To|Objective|Evidence status|Source group requirements|Lesson scope|Body candidates|Example candidates|SVG in scope|Question candidates',matrix)
for s in d['courses']:
    print(s,collections.Counter(r[5] for r in matrix if r[1]==s and '-G' not in r[0]))

# Evidence for selection is stricter than lesson coverage. Count explicit
# links only. Grouped English passages may lack an individual skill label.
skills={r['ID']:r for r in read('subskills.csv')}
parents={r['Parent'] for r in skills.values()}
duplicates={'P29-O04':'P05-O01','P29-O05':'P05-O02'}
assert parents.isdisjoint(duplicates)
assert parents|duplicates.keys()=={r['ID'] for r in read('objectives.csv')}
checked={d['examSlots'][i]['id'] for i in d['checkedIndices']}
statuses={row[0]:row[4] for row in ledger}
assert all(statuses[i] not in ('pending','new, author checked') for i in checked)
linked=collections.defaultdict(set)
# Already reviewed passage questions outside the standalone skill queues.
# The market asks for the dominant descriptive impression. The sleep text
# tests locating its opening sentence separately from extracting its thesis.
# The uniforms argument requires the writer’s claim, not a supporting detail.
for identity,skill in {
    "q1tdqtiq-1js16ae":"E01-O01.1",
    "q1yfbrpr-1ed56qh":"E01-O01.6",
    "qp601tk-1deeh0s":"E01-O01.3",
    "qy6o6bc-1hsc0z6":"E01-O01.4",
}.items():
    assert identity in checked and pool[identity].get("p")
    linked[skill].add(identity)
# Stable IDs for the original library report passage, whose five grouped
# questions precede the explicit skill tags. Mapping does not confer review.
for identity,skill in {
    'q69tgns-1wdmumu':'E01-O01.7',   # synthesise timetable and trial evidence
    'q1quwejb-1hl2517':'E01-O04.1',  # purpose of matching weekdays
    'q8uhv8w-1hff4m':'E01-O03.3',    # time clause
    'qqniz7u-bxivke':'E01-O04.3',    # cautious attitude
    'qjvstk6-7gewfu':'E01-O02.2',    # infer examination confound
}.items():
    linked[skill].add(identity)
for groups in d['reviewedGroups'].values():
    for sk,positions in groups.items():
        linked[sk].update(d['examSlots'][i]['id'] for i in positions)
for mapping in (topic,loci,{i:k for i,(k,_) in force.items()},
                {i:k for i,(k,_) in desk.items()},
                {i:r['Skill'] for i,r in reviews.items()},
                {i:r['skill'] for i,r in extended.items()},
                {i:k+'.1' for i,k in direct.items() if k in ('P40-O12','C15-O27','P02-O06','C15-O25')}):
    for i,sk in mapping.items():
        linked[sk].add(i)
assert set(linked)==set(skills),set(linked)^set(skills)
assert set().union(*linked.values()) >= {i for i,status in statuses.items() if status=="new, author checked"}
breakdown=[]
for sk,skill in skills.items():
    available=linked[sk]&checked
    provisional={i for i in linked[sk] if statuses[i]=='new, author checked'}
    breakdown.append([sk,skill['Parent'],skill['Skill'],len(available),len(provisional),
                      ' '.join(sorted(available)),' '.join(sorted(provisional)),
                      ' '.join(sorted(linked[sk]-available-provisional))])
write('reviewed-skills.csv','Skill|Parent|Description|Reviewed pool|Author only|Reviewed pool IDs|Author only IDs|Other linked IDs',breakdown)
by_parent=collections.defaultdict(list)
for row in breakdown:
    by_parent[row[1]].append(row)
depth=[]
for row in read('objectives.csv'):
    key=row['ID']
    parent=duplicates.get(key,key)
    sub=by_parent[parent]
    count=sum(bool(x[3]) for x in sub)
    state='all' if count==len(sub) else 'some' if count else 'none'
    depth.append([key,row['Subject'],row['First page'],parent,len(sub),count,state,
                  ' '.join(x[0] for x in sub if not x[3])])
write('reviewed-objectives.csv','Objective|Subject|Page|Evidence parent|Mapped skills|Skills in reviewed pool|Reviewed skill representation|Skills without reviewed pool links',depth)
print('Reviewed pool',len(checked),'slots,',sum(bool(x[3]) for x in breakdown),'of',len(skills),'skills')
print('Objective representation',collections.Counter(r[6] for r in depth))
# A group may be eligible only as a whole. No credited skill may disappear
# silently when the selection rules or mapped records change.
assert extended.keys() <= checked
assert len(breakdown)>=974 and all(row[3] for row in breakdown)
assert len(depth)>=594 and all(row[4] and row[6]=='all' for row in depth)

# Triage counts distinct wording after masking numbers. It cannot establish
# conceptual independence, reading difficulty or real candidate performance.
def stem_family(i):
    return re.sub(r'\d+(?:[.,]\d+)*', '#', pool[i]['q'].casefold()).strip()

variety=[]
for row in breakdown:
    ids=row[5].split()
    families={stem_family(i) for i in ids}
    priority='single item' if len(ids)==1 else 'one wording pattern' if len(families)==1 else 'inspect applications'
    variety.append([row[0],row[2],len(ids),len(families),priority])
write('assessment-depth.csv','Skill|Description|Reviewed IDs|Number-masked stems|Review priority',variety)
print('Depth triage',collections.Counter(r[-1] for r in variety))

from teaching import audit as audit_teaching
audit_teaching(lessons,read,write,words)
