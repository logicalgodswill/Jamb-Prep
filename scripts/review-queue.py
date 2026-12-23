"""Group overlapping screen flags by stable identity and topic. No inferred failures."""
from collections import defaultdict,Counter
import csv
from pathlib import Path
root=Path(__file__).resolve().parents[1]
base=root/'curriculum'
checks={r['ID']:r for r in csv.DictReader((base/'verification.csv').open())}
issues=defaultdict(set)
totals=Counter()
for row in csv.DictReader((root/'QUESTION-INTEGRITY.csv').open()):
    if row['Severity']!='review':continue
    category=row['Category'].split(' x')[0]
    issues[row['ID']].add(category)
    totals[category]+=1
print(totals,len(issues))
with (base/'review-queue.csv').open('w') as out:
    w=csv.writer(out,lineterminator='\n')
    w.writerow(['Subject','Topic','Practice','ID','Flags','Key status','Action'])
    for i in sorted(issues,key=lambda i:(checks[i]['Practice']!='True',-len(issues[i]),checks[i]['Topic'],i)):
        r=checks[i]
        action='Review within topic'
        if r['Topic'] in ('Loci','Number bases and modular arithmetic','Force on a current-carrying conductor') and issues[i]<={'repeated numerical template','similar stem and key'}:
            action='Keep for fluency, limit CBT to one per skill'
        w.writerow([r['Subject'],r['Topic'],r['Practice'],i,' | '.join(sorted(issues[i])),r['Review'],action])
for cat in totals:
    rows=[checks[i] for i in issues if cat in issues[i]]
    print(cat,len(rows),sum(r['Practice']=='True' for r in rows),Counter(r['Topic'] for r in rows).most_common(2))
