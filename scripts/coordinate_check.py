"""Reconstruct line parameters from inputs and test all four options."""
import math
import re
from fractions import Fraction

fixed={86:(44,'x − 2y + 3 = 0'),220:(11,'(2, 2)'),221:(21,'5'),
       5833:(12,'2'),5834:(21,'10'),5835:(32,'−3/2'),5836:(42,'y=−2x+7'),
       5837:(11,'(2,3)'),5838:(42,'y=3x−7'),5839:(13,'(3,4)'),
       5840:(14,'6 square units'),5841:(14,'The area of the triangle they form is zero'),5842:(13,'(4,3)')}

def line(t):
    if "x" not in t:return 0,int(t.split("=")[-1])
    m,c=t.split('=')[-1].strip('?. ').replace(' ','').replace('−','-').split('x')
    return int(m+'1' if m in ('','-') else m),int(c or 0)

def solve(t,options):
    n=list(map(int,re.findall('-?[0-9]+',t.replace('−','-'))))
    if 'parallel' in t:
        m,c=line(t)
        return 31,[line(o)[0]==m and line(o)[1]!=c for o in options]
    if 'intercept' in t:
        m,c=line(t)
        return 43,[Fraction(o)==Fraction(-c,m) for o in options]
    if 'perpendicular' in t:
        slope=Fraction(t.split('gradient ')[1].split('.')[0].replace('−','-'))
        return 32,[Fraction(o)*slope==-1 for o in options]
    x,y=n[:2]
    if 'with gradient' in t:
        return 42,[line(o)==(n[2],y-n[2]*x) for o in options]
    u,v=n[2:]
    if 'midpoint' in t:
        return 11,[tuple(2*float(k) for k in o.strip('()').split(','))==(x+u,y+v) for o in options]
    if 'distance' in t:
        return 21,[float(o)==math.hypot(u-x,v-y) for o in options]
    if 'gradient' in t:
        return 12,[Fraction(o)*(u-x)==v-y for o in options]
    assert 'equation' in t
    return 41,[m*x+c==y and m*u+c==v for m,c in map(line,options)]

def assess(i,q):
    if i in fixed:
        code,key=fixed[i]
    else:
        code,valid=solve(q['q'],[o.replace('−','-') for o in q['o']])
        assert sum(valid)==1 and valid[q['a']],(i,q)
        key=q['o'][valid.index(True)]
    return [f'M14-O{code//10:02}.{code%10}','desk' if i in fixed else 'calculated',key]
