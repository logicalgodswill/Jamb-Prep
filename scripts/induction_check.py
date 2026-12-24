"""P37 induction, power and energy. Require one matching quantity with units."""
import math
import re
from recompute import value

def assess(i,q):
    desk={303:(31,'energy'),304:(51,'more turns on the secondary coil than on the primary'),
          3605:(31,'energy'),3606:(51,'more turns on the secondary coil than on the primary'),
          3607:(141,'laminating the core'),6223:(31,'energy'),6224:(11,'opposes the change producing it'),
          6233:(91,'mutual induction')}
    if i in desk:
        sk,answer=desk[i]
        method='desk'
    else:
        method='calculated'
        t=q['q']
        n=list(map(float,re.findall(r'\d+(?:\.\d+)?',t)))
        unit='V'
        if i in (6227,6231):sk,target=91,n[0]*abs(n[1]-n[2])/n[3]
        elif i==6229:sk,target,unit=61,n[2]*n[0]/n[1],'A'
        elif i==6230:sk,target,unit=61,n[0]*n[1]/100,'W'
        elif 'steps' in t:sk,target,unit=61,n[1]*n[2]/n[0],'A'
        elif 'turns' in t and 'primary' in t:sk,target=61,n[2]*n[1]/n[0]
        elif 'moves at' in t:sk,target=21,math.prod(n)
        elif 'flux change' in t:sk,target=11,n[0]*n[1]/n[2]
        else:
            assert 'inductor' in t
            sk,target,unit=121,.5*n[0]*n[1]**2,'J'
        def matches(x):
            v=value(x,unit)
            return v is not None and math.isclose(v,target)
        answer,=filter(matches,q['o'])
    return [f'P37-O{sk//10:02}.{sk%10}',method,answer]
