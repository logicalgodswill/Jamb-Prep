"""Recalculate cell quantities using the external load and source resistance."""
import math
import re
from recompute import value

def assess(i,q):
    desk={131:(21,'lead-acid accumulator'),292:(11,'impurities in the zinc plate'),
          293:(12,'a depolariser such as manganese(IV) oxide'),3318:(11,'impurities in the zinc plate'),
          3319:(12,'a depolariser such as manganese(IV) oxide'),3320:(21,'lead-acid accumulator'),
          3321:(21,'dilute sulphuric acid'),6167:(12,'a depolariser'),6169:(41,'the sum of their e.m.f.s'),
          6172:(43,'less than its e.m.f. because of the internal voltage drop'),
          6173:(42,'equal to the e.m.f. of one cell'),
          6175:(43,'increasing the effective area of the electrodes immersed in the electrolyte')}
    if i in desk:
        sk,answer=desk[i]
        method='desk'
    else:
        method='calculated'
        stem=q['q']
        numbers=list(map(float,re.findall(r'\d+(?:\.\d+)?',stem)))
        if i==6168:sk,target,unit=42,numbers[0]/4,'Ω'
        elif i==6170:sk,target,unit=41,3*numbers[0],'V'
        elif i==6174:
            emf,v,current=numbers
            sk,target,unit=43,(emf-v)/current,'Ω'
        elif 'identical cells' in stem:
            if 'parallel' in stem:sk,target,unit=42,numbers[2]/numbers[0],'Ω'
            else:sk,target,unit=41,math.prod(numbers),'V'
        else:
            emf,r,load=numbers
            current=emf/(r+load)
            if 'terminal voltage' in stem:sk,target,unit=43,emf-current*r,'V'
            else:sk,target,unit=43,current,'A'
        answer,=[x for x in q['o'] if value(x,unit) is not None and math.isclose(value(x,unit),target)]
    return [f'P32-O{sk//10:02}.{sk%10}',method,answer]
