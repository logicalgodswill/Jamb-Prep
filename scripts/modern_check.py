"""P40. Distinguish tiny energies by relative error, without absolute tolerance."""
import math
import re
from recompute import value

def assess(i,q):
    desk={310:(131,'gamma rays'),3783:(131,'gamma rays'),3784:(131,'a helium nucleus'),
          3785:(101,'+1'),3786:(51,'hf = φ + ½mv²'),3787:(81,'fast electrons strike a metal target'),
          6258:(131,'electromagnetic waves'),6261:(51,'photon energy increases')}
    if i in desk:
        sk,answer=desk[i]
        method='desk'
    else:
        method='calculated'
        t=q['q']
        n=list(map(float,re.findall(r'\d+(?:\.\d+)?',t)))
        unit=''
        sk=141
        if i==6260:sk,target,unit=161,6e14*6.6e-34,'J'
        elif i==6259:target,unit=n[1]*2**(-n[2]/n[0]),'g'
        elif i==6257:target=2**(-n[0])
        elif t.startswith('Light of frequency'):
            f,w,h=[value(x,'') for x in re.findall(r'[\d.]+ × 10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+',t)]
            sk,target,unit=51,f*h-w,'J'
            assert target>0
        elif 'fraction' in t:target=2**(-n[1]/n[0])
        else:target,unit=n[0]*2**(-n[2]/n[1]),'g'
        def matches(x):
            v=value(x.replace('×10',' × 10'),unit)
            return v is not None and math.isclose(v,target)
        answer,=filter(matches,q['o'])
    return [f'P40-O{sk//10:02}.{sk%10}',method,answer]
