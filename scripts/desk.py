"""Explicit reviewed answers. Snapshots invalidate judgments if any distractor changes."""
from pathlib import Path
import csv,json
def review(pool,digest,base):
    checked={}
    for topic,name in [('Mechanics: spelling and punctuation','E02'),('Air','C05')]:
        file=base/(name+'-desk.csv')
        if not file.exists():continue
        expected={i for i,q in pool.items() if q['topic']==topic}
        with file.open() as f:
            for r in csv.DictReader(f):
                i=r['ID']
                expected.remove(i)
                q=pool[i]
                assert digest(q)==r['Fingerprint'] and q['o'][q['a']]==r['Key'],i
                checked[i]=(r['Skill'],r['Review'])
        assert not expected,expected
    return checked
