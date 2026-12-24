"""Check the original M06/M08 items with exact arithmetic and direct sequence generation."""
import json,re,sys
from fractions import Fraction as F
from math import isqrt

topics=['Variation','Progression (A.P. and G.P.)']
def number(s):
    return F(s.replace('−','-').replace('₦','').replace(',','').replace('%','').replace(' decrease',''))

def assess(i,q):
    stem=q['q']
    a=list(map(int,re.findall('-?[0-9]+',stem.replace('−','-'))))
    fixed={
        74:('M06-O01.4',12*F(3,2)**2*F(3,6)),76:('M08-O01.4',12/F(2)**2),
        77:('M08-O03.1',8/(1-F(4,8))),208:('M06-O01.3',6*F(4,8)),
        209:('M06-O01.1',3000*F(20,12)),212:('M08-O02.1',sum(range(3,43,4))),
        5767:('M06-O01.3',4*F(6,3)),5768:('M06-O01.2',6*F(3,2)),
        5769:('M06-O02.1',110**2//100-100),5770:('M06-O01.4',12*F(10,4)*F(2,5)),
        5771:('M06-O01.2',16*F(3,2)**3),5772:('M06-O01.4',12*F(3,2)**2*F(2,3)),
        5773:('M06-O01.5',7+(16-7)*F(9-1,4-1)),5774:('M06-O02.2',100-90**2//100),
        5784:('M08-O01.1',list(range(2,32,3))[-1]),5785:('M08-O03.1',9/(1-F(1,3))),
        5786:('M08-O01.4',F(24,8)),5787:('M08-O01.5',3*(10**2-9**2)+2),
        5788:('M08-O02.2',sum(3*2**j for j in range(5))),5789:('M08-O02.2',sum([5]*4)),
        5790:('M08-O02.1',sum(range(4,40,3))),5791:('M08-O02.1',sum(range(8,-4,-2)))}
    if i in fixed:
        skill,want=fixed[i]
    elif q['topic']==topics[0]:
        if 'jointly' in stem:
            y,x,z,u,v=a
            skill,want='M06-O01.4',y*F(u*v,x*z)
        elif 'partly' in stem:
            y,x,z,u,v=a
            skill,want='M06-O01.5',y+(z-y)*F(v*v-x*x,u*u-x*x)
        elif '%' in stem:
            skill,want='M06-O02.1',F((100+a[0])**2,100)-100
        else:
            y,x,u=a
            if '√' in stem:
                skill,want='M06-O01.2',y*F(isqrt(u),isqrt(x))
            elif 'square' in stem:
                skill,want='M06-O01.2',y*F(u,x)**2
            elif 'inversely' in stem:
                skill,want='M06-O01.3',y*F(x,u)
            else:
                skill,want='M06-O01.1',y*F(u,x)
    elif 'common' in stem:
        p,x,m,z=a
        if 'A.P.' in stem:
            skill,want='M08-O01.2',F(z-x,m-p)
        else:
            assert m-p==1 or ('positive' in stem and m-p==2)
            want=isqrt(z//x) if m-p==2 else F(z,x)
            assert want**(m-p)*x==z
            skill='M08-O01.4'
    elif 'infinity' in stem:
        x,y,z=a
        assert x*z==y*y and abs(y)<abs(x)
        skill,want='M08-O03.1',F(x*x,x-y)
    else:
        n,x,y,z=a
        seq=[F(x)]
        gp='G.P.' in stem
        for _ in range(n-1):
            seq.append(seq[-1]*F(y,x) if gp else seq[-1]+(y-x))
        assert seq[2]==z
        if 'sum' in stem:
            skill,want=('M08-O02.2' if gp else 'M08-O02.1'),sum(seq)
        else:
            skill,want=('M08-O01.3' if gp else 'M08-O01.1'),seq[-1]
    values=list(map(number,q['o']))
    assert len(set(values))==4 and values.index(want)==q['a'],(i,want,values)
    return [skill,'calculated',q['o'][q['a']]]

if __name__=='__main__':
    slots=json.load(open(sys.argv[1]))['examSlots']
    checked=[assess(i,q) for i,q in enumerate(slots[:6474]) if q['topic'] in topics]
    assert len(checked)==142
    print('PASS arithmetic, 142 historical M06 and M08 keys and unique options')
