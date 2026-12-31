"""Screen the served bank. A flag is a review request, not an academic verdict."""
from collections import Counter, defaultdict
from fractions import Fraction as F
from pathlib import Path
from itertools import combinations
import csv, math, re, sys
from regression import Handler, ThreadingHTTPServer, partial, ROOT, threading, sync_playwright, os, which

def quantity(text):
    t=text.strip().replace('−','-')
    m=re.fullmatch(r'(-?)(\d+(?:\.\d+)?|)(?:√(\d+))?(?:/(√?)(\d+))?(%)?(?: ([a-zA-Z²³/]+))?',t)
    if not m or not (m[2] or m[3]) or m[5]=='0': return None
    value=F(m[2] or '1')*(-1 if m[1] else 1)
    if m[6]: value/=100
    # Compare signed squares exactly for real rational multiples of square roots.
    square=value**2*int(m[3] or 1)/int(m[5] or 1)**(1 if m[4] else 2)
    return (m[7],-square if value<0 and square else square)

def polynomial(s):
    m=re.fullmatch(r'y\s*=\s*(\d*)x²(?:\s*([+−-])\s*(\d+))?',s.strip())
    if m:return (int(m[1] or 1),int(m[3] or 0)*(1 if m[2]=='+' else -1))

def independent(q):
    s=q['q']
    m=re.fullmatch(r'Convert (\d+)([₂₃₄₅₆₇₈₉]) to a number in base ten\.',s)
    if m:return str(int(m[1],ord(m[2])-ord('₀')))
    m=re.fullmatch(r'(?:Evaluate|Find the value of) (\d+) ([+×−]) (\d+) \(mod (\d+)\)\.',s)
    if m:
        x,y=int(m[1]),int(m[3])
        return str({'+':x+y,'×':x*y,'−':x-y}[m[2]]%int(m[4]))
    m=re.fullmatch(r'Convert (\d+(?:\.\d+)?) (mm to cm|km/h to m/s)\.',s)
    if m:
        n=F(m[1])
        return f'{float(n/10):g} cm' if m[2]=='mm to cm' else f'{float(n*5/18):g} m/s'
    m=re.match(r'2H₂ \+ O₂ → 2H₂O\. What mass of water is obtained from (\d+) g of hydrogen\?',s)
    if m:return str(int(m[1])*9)+' g'
    m=re.match(r'dy/dx = (\d+)x and the curve passes through \((\d+), (\d+)\)\. Find y\.',s)
    if m:
        a,x,y=map(int,m.groups())
        return (a//2,y-a*x*x//2)

def screen(rows):
    issues=defaultdict(list)
    exact,near,templates=defaultdict(list),defaultdict(list),defaultdict(list)
    for i,q in enumerate(rows):
        s,t=q['subject'],q['topic']
        o=q.get('o',[]); a=q.get('a')
        if len(o)!=4 or type(a)!=int or not 0<=a<len(o) or not all(str(x).strip() for x in o):
            issues[i].append(('critical','invalid or missing key/options'))
            continue
        for j,k in combinations(range(4),2):
            x,y=o[j],o[k]
            v,w=quantity(x),quantity(y)
            if x.strip()==y.strip() or (v is not None and v==w) or (polynomial(x) and polynomial(x)==polynomial(y)):
                issues[i].append(('critical' if a in [j,k] else 'high','equivalent choices'))
            elif v and w and v[0]==w[0] and v[1]*w[1]>0 and math.isclose(math.sqrt(abs(v[1])),math.sqrt(abs(w[1])),rel_tol=.0001):
                issues[i].append(('review','near-equivalent choices'))
        want=independent(q)
        if want is not None:
            actual=polynomial(o[a]) if isinstance(want,tuple) else o[a]
            issues[i].append(('verified','independent arithmetic') if want==actual else ('critical','key mismatch'))
        e=q.get('e','').strip()
        if not e:issues[i].append(('high','missing explanation'))
        elif e.startswith(('Refer back to the passage','Work out the exact relationship')):
            issues[i].append(('high','generic explanation'))
        elif len(e.split())<8:issues[i].append(('review','short explanation'))
        group=(s,q['source'],q.get('p') or '')
        exact[group+(' '.join(q['q'].split()),tuple(sorted(x.strip() for x in o)))].append(i)
        words=re.findall(r'\w+',q['q'].lower())
        near[group+(t,tuple(sorted(w for w in words if w not in {'a','the','is','of','an','which','what'})),o[a].lower())].append(i)
        # Gap labels are addresses in a passage, not numerical variations.
        numeric_text=re.sub(r'gap \[\d+\]', 'gap', q['q'],flags=re.I) if t=='Cloze test' else q['q']
        if re.search(r'\d',numeric_text):
            templates[group+(t,re.sub(r'[\d₀-₉.]+','#',q['q']))].append(i)
    for groups,n,severity,label in [(exact,2,'high','exact duplicate'),(near,2,'review','similar stem and key'),(templates,8,'review','repeated numerical template')]:
        for indices in groups.values():
            if len(indices)>=n:
                for i in indices:issues[i].append((severity,label+' x'+str(len(indices))))
    return issues

def report(rows):
    findings=screen(rows)
    # The arithmetic screen covers only a subset. Join current local evidence
    # by identity, stem and answer, preserving every independent warning.
    with (ROOT/'curriculum'/'verification.csv').open(encoding='utf-8') as source:
        ledger={r['ID']:r for r in csv.DictReader(source)}
    lines=[];totals=Counter()
    for i,q in enumerate(rows):
        flags=findings[i]
        if not any(k=='verified' for k,_ in flags):
            evidence=ledger.get(q['id'])
            if (evidence and evidence['Stem']==q['q'] and type(q.get('a')) is int
                    and 0<=q['a']<len(q.get('o',[])) and evidence['Key']==q['o'][q['a']]
                    and evidence['Review'] not in ('pending','new, author checked')):
                flags.append(('local evidence',evidence['Review']))
            else:
                flags.append(('unverified','independent review pending'))
        for severity,category in set(flags):
            totals[severity,category.split(' x')[0]]+=1
            lines.append((q['subject'],q['topic'],severity,category,q['source'],q['id'],q['q']))
    with open(ROOT/'QUESTION-INTEGRITY.csv','w',newline='',encoding='utf-8') as out:
        writer=csv.writer(out,lineterminator='\n')
        writer.writerow(['Subject','Topic','Severity','Category','Source','ID','Stem'])
        writer.writerows(sorted(lines))
    print(len(rows),sorted(totals.items()))
    for row in lines:
        if row[2]=='critical':print(row)
    return any(k=='critical' for k,_ in totals)

if __name__=='__main__':
    assert quantity('1/√2')==quantity('√2/2') and quantity('0.5')==quantity('50%')
    assert polynomial('y = x²')==polynomial('y = 1x² − 0')
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT))) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or which('chromium'))
            p=browser.new_page()
            p.goto('http://127.0.0.1:%d/'%server.server_port)
            rows=p.evaluate("""[...practiceBank.map(q=>({...q,source:'practice'})),
              ...SUBJECTS.flatMap(s=>[courses[s],...expandedCourses[s]].flatMap(l=>
                l.questions.map(q=>({...q,topic:l.topic||l.title,source:'lesson'}))))]""")
            browser.close()
        server.shutdown()
    sys.exit(int(report(rows)))
