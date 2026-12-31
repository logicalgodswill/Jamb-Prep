"""P30. Test charge, field, potential and point-charge force."""
import re
import math
from recompute import value

def assess(i,q):
    desk={288:(12,'opposite to'),3199:(21,'induced charges of the same sign on the leaf and stem'),
          3200:(12,'opposite to'),3201:(61,'sharp points'),6152:(51,'zero')}
    if i in desk:
        sk,answer=desk[i]
        method='desk'
    else:
        method='calculated'
        t=q['q']
        n=list(map(float,re.findall(r'\d+(?:\.\d+)?',t)))
        if i in (6146,6148,6149,6151,6154):
            if i==6146:sk,answer=41,'1/'+str(3**2)
            if i==6148:sk,answer=31,{.25:'one-quarter'}[2*2/4**2]
            if i==6149:sk,answer=31,{1:'the same'}[2*2/2**2]
            if i==6151:sk,answer=31,f'{.009*n[0]*n[1]/n[2]**2:g} N, attractive'
            if i==6154:sk,answer=11,str(round(n[0]/1.6))
        else:
            if i==6147:sk,target,unit=42,n[0]*(n[2]-n[1]),'J'
            elif i==6150:sk,target,unit=31,n[0]/9,'N'
            elif i==6153:sk,target,unit=42,1e-6*n[0]*n[1],'J'
            elif i==6155:sk,target,unit=41,n[0]*1000*n[-1]/100,'V'
            elif i==3213:sk,target,unit=41,abs(n[1]/n[0]),'N/C'
            elif 'point charges of' in t:sk,target,unit=31,.009*n[0]*n[1]/n[2]**2,'N'
            elif 'multiplied by' in t:sk,target,unit=31,n[0]**-2,''
            elif 'parallel plates' in t:sk,target,unit=41,n[0]/n[1],'V/m'
            elif 'work' in t:sk,target,unit=42,n[0]*n[1],'J'
            else:sk,target,unit=41,n[0]/n[1],'N/C'
            def matches(o):
                v=value(o.replace('×10',' × 10'),unit)
                return v is not None and math.isclose(v,target,abs_tol=.005 if unit=='N' else 1e-10)
            answer,=filter(matches,q['o'])
    return [f'P30-O{sk//10:02}.{sk%10}',method,answer]
