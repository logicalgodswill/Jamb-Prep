"""Sample actual reviewed papers from a local browser. Difficulty is editorial only."""
import csv,json,os,threading,hashlib,statistics,re
from collections import Counter,defaultdict
from regression import ROOT,Handler,ThreadingHTTPServer,partial,sync_playwright,which

base=ROOT/'curriculum'
def rows(name):
    with (base/name).open() as f:return list(csv.DictReader(f))

with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT))) as server:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or which('chromium'))
        page=browser.new_page()
        page.goto('http://127.0.0.1:%s/'%server.server_port)
        slots,pool,papers=page.evaluate("""() => {
          const random=Math.random;
          let seed=404;
          try {
            Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
            return [examSlots,[...reviewedSlots],Array.from({length:1000},()=>sampleTestIds(true))];
          } finally { Math.random=random; }
        }""")
        browser.close()
    server.shutdown()

print('Baseline identity digest',hashlib.sha256(json.dumps([[q['id'],q['choices'],q['a']] for q in slots[:7072]],separators=(',',':')).encode()).hexdigest())
levels={r['ID']:r['Difficulty estimate'] or 'unknown' for r in rows('topic-review.csv')}
skills=defaultdict(set)
for row in rows('reviewed-skills.csv'):
    for key in row['Reviewed pool IDs'].split():skills[key].add(row['Skill'])
counts=Counter()
result={}
for subject,quota in [('English',60),('Mathematics',40),('Physics',40),('Chemistry',40)]:
    eligible={i for i in pool if slots[i]['subject']==subject}
    previous=set()
    overlaps=[]
    breadth=[]
    patterns=[]
    for paper in papers:
        selected=set(paper)&eligible
        assert len(selected)==quota
        if previous:overlaps.append(len(previous&selected))
        previous=selected
        counts.update(selected)
        breadth.append(len(set().union(*(skills[slots[i]['id']] for i in selected))))
        patterns.append(quota-len({re.sub(r'\d+(?:[.,]\d+)*','#',slots[i]['q'].casefold()) for i in selected}))
    print(subject,[(i,counts[i],slots[i]["topic"]) for i in sorted(eligible,key=counts.__getitem__,reverse=True)[:4]])
    draws=Counter()
    for i in eligible:draws[levels.get(slots[i]['id'],'unknown')]+=counts[i]
    represented=set().union(*(skills[slots[i]['id']] for i in eligible if counts[i]))
    result[subject]=dict(eligible=len(eligible),sampled=sum(counts[i]>0 for i in eligible),
        distinct_skills=len(represented),mean_linked_skills=round(statistics.mean(breadth),2),
        consecutive_mean_repeat=round(statistics.mean(overlaps),2),consecutive_max_repeat=max(overlaps),
        mean_extra_same_masked_stem=round(statistics.mean(patterns),2),
        most_frequent_item_draws=max(counts[i] for i in eligible),difficulty_draws=dict(draws))
print(json.dumps(result,indent=2,sort_keys=True))
with (base/'cbt-depth.json').open('w') as f:
    json.dump(dict(seed=404,papers=len(papers),subjects=result),f,indent=2,sort_keys=True)
    f.write('\n')
