"""P31. Use microfarads and microcoulombs, converting energy to joules."""
import math
import re
from recompute import value

def assess(i,q):
    desk={3262:(42,'increases'),3263:(11,'smoothing the output of a rectifier'),
          6162:(42,'four times its original value'),6164:(21,'remains constant')}
    if i in desk:
        sk,answer=desk[i]
        method='desk'
    else:
        method='calculated'
        stem=q['q']
        n=list(map(float,re.findall(r'\d+(?:\.\d+)?',stem)))
        unit='μF'
        if 'multiplied' in stem:
            k=int(n[0])
            sk=41
            answer=f'{k} times' if 'area' in stem else f'1/{k} of its value'
            assert q['o'].count(answer)==1
            return ['P31-O04.1',method,answer]
        if i==3269:sk,target=51,1/(1/n[0]-1/n[1])
        elif i==3294:sk,target=52,n[0]-n[1]
        elif i==3300:sk,target=31,n[0]/n[1]
        elif i==6156:sk,target=52,n[0]+1/(1/n[1]+1/n[2])
        elif i==6157:sk,target,unit=61,.5*n[0]*1e-6*(n[1]**2-n[2]**2),'J'
        elif i==6160:sk,target=41,n[0]*n[1]/n[2]
        elif i==6165:sk,target,unit=52,(n[0]+n[1])*n[2],'μC'
        elif i in (6158,6166):sk,target=31,n[0]/n[1]
        elif 'series' in stem:sk,target=51,1/sum(1/c for c in n)
        elif 'parallel' in stem:sk,target=52,sum(n)
        elif 'energy' in stem:sk,target,unit=61,.5*n[0]*1e-6*n[1]**2,'J'
        else:sk,target,unit=31,math.prod(n),'μC'
        def matches(x):
            v=value(x.replace('×10',' × 10') if ' × 10' not in x else x,unit)
            return v is not None and math.isclose(v,target)
        answer,=filter(matches,q['o'])
    return [f'P31-O{sk//10:02}.{sk%10}',method,answer]
