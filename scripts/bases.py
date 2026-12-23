"""Independent M01 check via Python radix parsing, exact fractions and enumeration."""
import re,math
from fractions import Fraction as F
SUB='₀₁₂₃₄₅₆₇₈₉'
def parse(t):
    if t.startswith('x≡'):return int(t[2])
    if t[-1] not in SUB:return int(t.replace('−','-'))
    base=SUB.index(t[-1])
    a,_,b=t[:-1].partition('.')
    if b.endswith('…'):
        return int(a,base)+F(int(b[0]),base-1)
    return int(a,base)+F(int(b or '0',base),base**len(b))
def assess(i,q):
    text=q['q']
    opts=q['o']
    values=list(map(parse,opts)) if i not in (6446,6447) else opts
    assert len(set(values))==4,(i,values)
    if i in (60,62) or 347<=i<=406:
        operands=list(map(parse,re.findall(r'[0-9]+[₂₃₄₅₆₇₈₉]',text)))
        if len(operands)==2:
            x,y=operands
            skill,v=('1.1',x+y) if '+' in text else ('1.2',x-y)
        elif operands:skill,v='2.1',operands[0]
        elif text.startswith('Express'):skill,v='2.2',int(text.split()[1])
        else:
            x,y,m=map(int,re.findall('[0-9]+',text))
            skill,v=('3.3',x*y%m) if '×' in text else ('3.2',(x-y)%m)
    else:
        skill,v={
        61:('3.3',6*5%7),5655:('2.1',int('1101',2)),5656:('2.2',25),
        5657:('3.1',17%5),5658:('2.1',int('231',4)),5659:('1.2',int('324',5)-int('143',5)),
        5660:('1.3',11*6),5661:('1.4',26//2),5662:('2.4',F(5,8)),5663:('1.4',42//3),
        5664:('3.1',65%9),5665:('3.2',-9%6),5666:('3.3',77%5),
        5667:('3.4',min(x for x in range(1,10) if 3*x%9==6)),
        5668:('3.4',pow(5,-1,7)*3%7),6430:('2.3',17),6431:('2.4',F(107,8)),6432:('2.5',F(17,2)),
        6443:('1.2',9**3-2*9-8),6444:('1.3',5*7),6445:('1.4',(2*49+4)//3),
        6446:('3.5','Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split()[(2+6*10)%7]),
        6447:('3.4',next(o for o in opts if int(o[5])%math.gcd(int(o[0]),int(o[-2]))) if i==6447 else None)
        }[i]
    assert values.index(v)==q['a'],(i,v,values)
    return 'M01-O0'+skill,str(v)
