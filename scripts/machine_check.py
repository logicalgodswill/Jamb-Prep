"""P10. Reconstruct force, displacement and work ratios."""
import re
import math
from recompute import value

def assess(i,q):
    t=q['q']
    n=list(map(float,re.findall(r'\d+(?:\.\d+)?',t)))
    unit=''
    if i==109:sk,target,unit=4,100*n[2]/(n[0]*n[1]),'%'
    elif i==5995:sk,target=4,n[0]*n[1]/100
    elif i in (5994,5996):sk,target,unit=4,100*n[0]/n[1],'%'
    elif i==5992:sk,target=2,n[1]/n[0]
    elif 'pulley' in t:sk,target=2,n[0]
    elif 'lever' in t:sk,target=3,n[0]/n[1]
    elif 'inclined plane' in t:sk,target=3,n[0]/n[1]
    elif 'What effort' in t:sk,target,unit=4,100*n[2]/(n[0]*n[1]),'N'
    elif 'efficiency' in t.lower():sk,target,unit=4,100*n[0]/(n[1]*n[2]),'%'
    else:
        assert 'mechanical advantage' in t
        sk,target=1,n[0]/n[1]
    def matches(x):
        v=value(x,unit)
        return v is not None and math.isclose(v,target,abs_tol=.005 if 'inclined plane' in t else 0)
    answer,=filter(matches,q['o'])
    return [f'P10-O02.{sk}','calculated',answer]
