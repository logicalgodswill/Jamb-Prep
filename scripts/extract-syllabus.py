"""Extract the supplied editions with PyMuPDF. Coordinates refer to physical PDF pages."""
import csv,fitz,hashlib,re,sys
from pathlib import Path
from collections import Counter
root=Path(__file__).resolve().parents[1]/'curriculum'
files=list(Path(sys.argv[1]).rglob('*.pdf'))
def write(name,fields,rows):
    with open(root/name,'w',encoding='utf-8',newline='') as out:
        w=csv.writer(out,lineterminator='\n');w.writerow(fields);w.writerows(rows)
sources=[];content=[];objectives=[];general=[];layout=[]
for code,subject,key,divider,last,first_y,groups in [
    ('M','Mathematics','e38b5e51',289,5,93,23),
    ('P','Physics','65b8f641',342,18,410,41),
    ('C','Chemistry','25c24aa1',307,12,293,18),
    ('E','English','d103d53b',275,2,345,3)]:
    path,=[p for p in files if key in p.name]
    doc=fitz.open(path)
    sources.append([code,subject,path.name,len(doc),doc.metadata['creationDate'],hashlib.sha256(path.read_bytes()).hexdigest()])
    for j,page in enumerate(doc,1):
        layout.append('## '+subject+' · PDF '+str(j)+'\n\n    '+'\n    '.join(x.rstrip() for x in page.get_text(sort=True).strip().splitlines()))
    intro=doc[0].get_text(sort=True)
    intro=intro.split('DETAILED')[0].split('This syllabus')[0].split('The syllabus consists')[0]
    for k,match in enumerate(re.finditer(r'\((?:[1-4]|i{1,3}|iv)\)\s*(.+?)(?=\s*\((?:[1-4]|i{1,3}|iv)\)|\s*$)',intro.strip(),re.S),1):
        general.append([f'{code}-G{k}',subject,1,' '.join(match[1].split()).removesuffix(' 2.')])
    left=[];right=[]
    for j,p in enumerate(doc,1):
        if j>last or (j==1 and code=='M'):continue
        for col,dest in enumerate((left,right)):
            rows=[]
            for x,y,_,_,t,*_ in sorted(p.get_text('words'),key=lambda w:w[1]):
                if (x>=divider)!=col or y<(first_y if j==1 else 79) or y>=727:continue
                if not rows or y-rows[-1][0]>5:rows.append((y,[]))
                rows[-1][1].append((x,t))
            for y,parts in rows:
                line=' '.join(t for x,t in sorted(parts))
                if line not in ['OBJECTIVES','TOPICS/CONTENTS/NOTES']:dest.append((j,round(y),line))
    group=0;seq=0
    for page,y,line in left:
        if (re.match(r'^\d+\.',line) or line.startswith(('4 Gravitational field','I. Differentiation','(h) Measurement,','(b) Energy and society','(k) Chemistry and Industry')) or
            (code=='E' and re.match(r'[ABC]\.',line))):
            group+=1;seq=0
        if group==0 or line.startswith('SECTION ') or line in ('NUMERATION','TRIGONOMETRY'):
            continue
        if seq==0 or re.match(r'^\(?[a-zivx]+[.)](?: |$)|^NOTE:',line):seq+=1
        label=f'{code}{group:02}-C{seq:02}'
        if content and content[-1][0]==label:
            content[-1][3]=page;content[-1][-1]+=' '+line
        else:content.append([label,subject,page,page,line])
    assert group==groups,(code,group)
    group=0
    for page,y,line in right:
        if 'Candidates' in line:
            group+=1;seq=0;continue
        marker=re.match(r'^(\(?[ivxl]+[.)]|iii|iv)(?:\s+|$)',line)
        if marker or not seq:
            seq+=1;label=f'{code}{group:02}-O{seq:02}'
            objectives.append([label,subject,page,page,marker[1] if marker else '',line[marker.end():] if marker else line])
        else:
            objectives[-1][3]=page;objectives[-1][-1]+=' '+line
    assert group==groups
    if code=='E':
        for i,line in enumerate(doc[2].get_text(sort=True).splitlines()):
            if line.strip() and not line.strip().isdigit():content.append([f'E-Blueprint-{i:02}',subject,3,3,' '.join(line.split())])
write('sources.csv',['Code','Subject','Source','Pages','Created','SHA256'],sources)
write('general.csv',['ID','Subject','Page','General objective'],general)
write('requirements.csv',['ID','Subject','First page','Last page','Content'],content)
write('objectives.csv',['ID','Subject','First page','Last page','Printed marker','Objective'],objectives)
(root/'source-layout.txt').write_text('\n\n'.join(layout).replace('    \n','\n')+'\n')
for rows in (general,content,objectives):print(Counter(x[1] for x in rows))
