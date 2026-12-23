"""Cross-check physical pages via Poppler, independent of the PyMuPDF extraction."""
import csv,hashlib,re,subprocess,sys,unicodedata
from pathlib import Path
base=Path(__file__).resolve().parents[1]/'curriculum'
def read(name):
    return list(csv.DictReader((base/(name+'.csv')).open()))
def norm(t):
    return ''.join(c for c in unicodedata.normalize('NFKC',t.lower()) if c.isalnum())
pages={}
for src in read('sources'):
    path,=Path(sys.argv[1]).rglob(src['Source'])
    assert hashlib.sha256(path.read_bytes()).hexdigest()==src['SHA256']
    text=subprocess.check_output(['pdftotext','-layout',str(path),'-']).decode().split('\f')[:-1]
    assert len(text)==int(src['Pages'])
    pages[src['Subject']]=text
checks=[]
for table,col in [('objectives','Objective'),('requirements','Content')]:
    for r in read(table):
        a,b=int(r['First page']),int(r['Last page'])
        txt=norm(' '.join(pages[r['Subject']][a-1:b]))
        missing=[w for w in map(norm,r[col].split()) if w and w not in txt]
        checks.append([r['ID'],a,b,' '.join(missing)])
print(len(checks),[r for r in checks if r[-1]][:15])
with (base/'source-check.csv').open('w') as f:
    w=csv.writer(f,lineterminator='\n')
    w.writerow(['ID','From','To','Unmatched normalized tokens'])
    w.writerows(checks)
joined=[]
for r in read('requirements'):
    if r['Content'][0].islower() and '-Blueprint-' not in r['ID']:
        prev=joined[-1]
        assert prev['ID'][:3]==r['ID'][:3]
        prev['Content']+=' '+r['Content']
        prev['ID']+='+'+r['ID']
        prev['Last page']=r['Last page']
    else:joined.append(r)
with (base/'teaching-requirements.csv').open('w') as f:
    w=csv.DictWriter(f,fieldnames=list(joined[0]),lineterminator='\n')
    w.writeheader()
    w.writerows(joined)
