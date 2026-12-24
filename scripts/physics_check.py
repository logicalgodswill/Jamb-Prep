"""Independent thermal-physics checks. Run on an export containing examSlots.

The slot numbers are those in the frozen baseline 0617f27. For generated stems
the numeric inputs are read from the question, never its solution text.
"""
import json
import re
import sys
from fractions import Fraction as F

# Each entry gives a subskill, the result of an independent derivation, and a unit.
fixed = {
    116: ('P17-O03.1', F('0.5') * 4200 * (60 - 20), 'J'),
    117: ('P18-O04.1', F(200,1000) * 340000, 'J'),
    263: ('P17-O02.1', (100*80 + 100*20)//200, '°C'),
    264: ('P18-O03.1', 'increases', None),
    265: ('P18-O03.2', 'lower', None),
    2631: ('P18-O03.1','the external pressure increases', None),
    2632: ('P18-O03.2','lowers',None),
    2633: ('P18-O02.1','remains constant while heat is absorbed',None),
    2635: ('P18-O02.2','the heat supplied is used as latent heat of vaporisation',None),
    2636: ('P18-O01.2','steam carries extra latent heat which it gives up on condensing',None),
    2637: ('P18-O01.1','a change of state without change of temperature',None),
    6032: ('P17-O03.1', 4200*40//2, 'J'),
    6033: ('P17-O02.1', (80+20)//2, '°C'),
    6034: ('P17-O03.1', 4200*10//2, 'J'),
    6035: ('P17-O02.1', F(300*4200*(25-20),200*(100-25)), 'J kg⁻¹ K⁻¹'),
    6036: ('P17-O03.1', 2*4200*5, 'J'),
    6037: ('P17-O01.2', F(1800*5,30), 'J kg⁻¹ K⁻¹'),
    6038: ('P17-O02.2', 500*4*60, 'J'),
    6039: ('P17-O02.2', round(F(200*5*60*2,4200),1), 'K'),
    6040: ('P17-O02.3', 80-20,'°C'),
    6041: ('P18-O04.1', 340000//5,'J'),
    6042: ('P18-O02.2','stays constant',None),
    6043: ('P18-O04.1', 334000//5,'J'),
    6044: ('P18-O04.1', 336000//2,'J'),
    6045: ('P18-O02.2','remains constant while it changes state',None),
    6046: ('P18-O04.1', 340000//4,'J'),
    6047: ('P18-O04.2', 2260000//10,'J'),
}
def magnitudes(s):
    sci = re.sub(r'×\s*10([⁰¹²³⁴⁵⁶⁷⁸⁹])',lambda m:'e'+str('⁰¹²³⁴⁵⁶⁷⁸⁹'.index(m[1])),s.replace(' ×','×'))
    return [F(t) for t in re.findall(r'[0-9]+(?:\.[0-9]+)?(?:e[0-9])?',sci)]

def derive(i,t):
    if i in fixed:
        return fixed[i]
    n=magnitudes(t)
    if t.startswith('Find the heat capacity'):
        m,c=n
        return 'P17-O01.1',m*c,'J/K'
    if t.startswith('Equal masses'):
        a,b=n
        return 'P17-O02.1',(a+b)/2,'°C'
    if t.startswith('A body of mass'):
        m,c,q=n
        return 'P17-O03.2',q/(m*c),'K'
    if 'W heater' in t:
        p,m,dt,c=n
        return 'P17-O02.2',m*c*dt/p,'s'
    if 'of a metal' in t:
        m,c,dt=n
        return 'P17-O03.1',m*c*dt,'J'
    if t.startswith('How much heat raises'):
        m,dt,c=n
        return 'P17-O03.1',m*c*dt,'J'
    if 'just melts' in t:
        q,_,lf=n
        return 'P18-O04.1',q/lf,'kg'
    if 'into steam' in t:
        m,t0,t1,c,lv=n
        return 'P18-O04.3',m*(lv+c*(t1-t0)),'J'
    if 'into water' in t:
        m,t0,t1,lf,c=n
        return 'P18-O04.3',m*(lf+c*(t1-t0)),'J'
    if 'to melt' in t or 'to vaporise' in t:
        m,_,latent=n
        return ('P18-O04.1' if 'melt' in t else 'P18-O04.2'),m*latent,'J'
    raise ValueError(t)

def assess(i,q):
    skill,want,unit=derive(i,q['q'])
    opts=q['o']
    if unit:
        assert all(o.endswith(unit) for o in opts),i
        values=[magnitudes(o[:-len(unit)].replace(',',''))[0] for o in opts]
    else:
        values=opts
    assert len(set(values))==4 and values[q['a']]==want,(i,values,want)
    return [skill,'calculated' if unit else 'desk',opts[q['a']]]

if __name__=='__main__':
    slots=json.load(open(sys.argv[1]))['examSlots']
    results=[assess(i,q) for i,q in enumerate(slots[:6474]) if q['topic'] in ('Quantity of heat','Change of state')]
    assert len(results)==122
    print('PASS',len(results),'baseline thermal records,',sum(t[1]=='calculated' for t in results),'computed keys')
