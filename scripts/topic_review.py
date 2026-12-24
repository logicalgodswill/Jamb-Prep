"""Check the evidence behind topic acceptance and reviewed practice."""
from math_check import assess as stats, topics
from physics_check import assess as thermal

def validate(data, pool, read, digest):
    rows=read('topic-review.csv')
    reviews={r['ID']:r for r in rows}
    assert len(rows)==len(reviews)
    skills={r['ID'] for r in read('subskills.csv')}
    slots=data['examSlots']
    positions={q['id']:i for i,q in enumerate(slots)}
    for i,r in reviews.items():
        q=pool[i]
        assert digest(q)==r['Fingerprint'],i
        assert q['topic']==r['Topic'] and q['subject']==r['Subject']
        assert r['Skill'] in skills and q['o'][q['a']]==r['Expected'],i
        if r['Method']=='authored':continue
        if q['topic'] in topics or q['topic'] in ('Quantity of heat','Change of state'):
            check=stats if q['topic'] in topics else thermal
            assert check(positions[i],q)==[r['Skill'],r['Method'],r['Expected']],i
    accepted={r['Skill'].split('.')[0] for r in rows}
    assert {s for s in skills if s.split('.')[0] in accepted}=={r['Skill'] for r in rows}
    reviewed=set()
    for name,groups in data['reviewedGroups'].items():
        for skill,indices in groups.items():
            assert indices and skill in skills,(name,skill)
            for index in indices:
                q=slots[index]
                assert q['topic']==name and q['id'] not in reviewed
                reviewed.add(q['id'])
                if q['id'] in reviews:
                    r=reviews[q['id']]
                    assert r['Skill']==skill and r['Method']!='authored'
    return reviews,accepted,reviewed
