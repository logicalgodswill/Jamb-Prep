"""P26–27. Real-positive convention. Compare signs, units and rounding."""
import math
import re
from recompute import value

def assess(i,q):
    t=q['q']
    n=list(map(float,re.findall(r'\d+(?:\.\d+)?',t)))
    convex='virtual, erect and diminished'
    equal='real, inverted and the same size'
    desk={281:(21,convex),3019:(21,convex),3020:(21,'beyond the focal length'),
          6101:(21,convex),6105:(21,equal),6108:(21,'principal focus'),
          3077:(41,'a denser to a less dense medium'),3078:(51,'optical fibres'),
          3079:(61,'upward bending through air of decreasing refractive index near the hot road'),
          6114:(11,'frequency'),6118:(71,equal),6121:(51,'total internal reflection')}
    reflection=q['topic']=='Reflection of light'
    if i in desk:
        sk,answer=desk[i]
        method='desk'
    elif i==6109:
        u,f=n
        v=f*u/(u-f)
        assert v>u>0
        sk,method,answer=21,'calculated','real, inverted and magnified'
    elif i==6115:
        answer,=[o for o in q['o'] if value(o,'°')>n[0]]
        sk,method=41,'calculated'
    else:
        x=n[0]
        unit=''
        method='calculated'
        if reflection:
            if i==6102:sk,target,unit=21,x,'cm behind the mirror'
            elif i==6103:sk,target,unit=21,2*x,'m'
            elif 'inclined' in t:sk,target=21,360/x-1
            elif 'rotated' in t or 'incidence' in t:sk,target,unit=11,2*x,'°'
            elif 'radius of curvature' in t:sk,target,unit=31,x/2,'cm'
            elif 'magnification' in t:sk,target=41,x/n[1]
            else:
                f=-n[1] if 'convex' in t else n[1]
                v=f*x/(x-f)
                sk,target,unit=31,abs(v),'cm behind the mirror' if v<0 else 'cm in front of the mirror' if i==6106 else 'cm'
        elif 'critical angle' in t:
            ratio=n[1]/x if i==6119 else 1/x
            sk,target,unit=41,round(math.degrees(math.asin(ratio)),1),'°'
        elif i==6116:sk,target,unit=31,x*math.sin(math.radians(n[1]-n[2]))/math.cos(math.radians(n[2])),'cm'
        elif i==6117:sk,target=91,math.sin(math.radians((x+n[1])/2))/math.sin(math.radians(x/2))
        elif 'depth' in t:sk,target,unit=31,x/n[1],'m'
        elif 'speed of light' in t:sk,target,unit=11,3e8/x,'m/s'
        elif 'converging' in t:sk,target,unit=71,x*n[1]/(x-n[1]),'cm on the other side' if i==6120 else 'cm'
        else:
            assert 'incidence' in t
            sk,target=21,math.sin(math.radians(x))/math.sin(math.radians(n[1]))
        def matches(o):
            v={'√3':math.sqrt(3),'√2':math.sqrt(2),'1/√2':1/math.sqrt(2),'1/√3':1/math.sqrt(3)}.get(o,value(o,unit))
            return v is not None and math.isclose(v,target,abs_tol=.00500001)
        answer,=filter(matches,q['o'])
    return [f'P{26 if reflection else 27}-O{sk//10:02}.{sk%10}',method,answer]
