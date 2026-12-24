"""P01/P02. Derive dimensions as vectors of exponents and compare units."""
import math
import re
from recompute import value

def combine(a,b,sign=1):
    return tuple(x+sign*y for x,y in zip(a,b))

M,L,T=(1,0,0),(0,1,0),(0,0,1)
v=combine(L,T,-1)
acc=combine(v,T,-1)
force=combine(M,acc)
energy=combine(force,L)
area=combine(L,L)
volume=combine(area,L)
dimensions={'pressure':combine(force,area,-1),'velocity':v,'acceleration':acc,
    'force':force,'volume':volume,'area':area,'density':combine(M,volume,-1),
    'work (or energy)':energy,'energy (work)':energy,'power':combine(energy,T,-1),
    'frequency':(0,0,-1),'impulse':combine(force,T),'momentum':combine(M,v)}

def assess(i,q):
    t=q['q']
    n=list(map(float,re.findall(r'\d+(?:\.\d+)?',t)))
    if i==236:return ['P01-O09.1','desk','newton']
    if i==5932:return ['P02-O06.1','desk','constant velocity']
    if t.startswith(('The dimensions','The SI unit')):
        physical=t.split(' of ')[1].split(' are')[0].split(' expressed')[0]
        units=t.startswith('The SI')
        labels=['kg','m','s'] if units else 'MLT'
        power=lambda x:'' if x==1 else str(x).translate(str.maketrans('-123','⁻¹²³'))
        key=(' ' if units else '').join(u+power(k) for u,k in zip(labels,dimensions[physical]) if k)
        return ['P01-O11.1' if units else 'P01-O10.1','calculated',key]
    if t.startswith('Convert'):
        unit=t.split()[-1][:-1]
        src=t.split()[2]
        factor={'mm':.1,'km/h':1/3.6,'km':1000,'mg':.001,'ms':.001,'cm':.01,'g':.001}
        sk={'mg':'P01-O04.1','g':'P01-O04.1','ms':'P01-O06.1','km/h':'P01-O09.1'}.get(src,'P01-O01.1')
        target=n[0]*factor[src]
    elif 'standard form' in t:sk,target,unit='P01-O15.1',n[0],''
    elif i==5929:sk,target,unit='P01-O13.1',n[0]-n[1],'cm'
    elif i==5930:sk,target,unit='P01-O09.1',n[0]/n[1],'m/s'
    elif i==5931:sk,target,unit='P02-O03.1',abs(n[0]-n[1]),'m'
    elif i==5933:sk,target,unit='P02-O02.1',n[1]-n[0],'mm'
    elif i==5935:sk,target,unit='P01-O03.1',n[1]-n[0],'cm³'
    else:
        assert 'uncertainty' in t
        sk,target,unit='P01-O14.1',100*n[1]/n[0],'%'
    def matches(o):
        x=value(o,unit)
        return x is not None and math.isclose(x,target)
    key,=filter(matches,q['o'])
    return [sk,'calculated',key]
