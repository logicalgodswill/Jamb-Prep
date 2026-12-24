"""P28/P29. Historical solar spectrum and optical calculations."""
import math
import re
from recompute import value

def assess(i,q):
    desk={128:(71,'gamma rays'),284:(61,'convex'),286:(11,'red, green and blue'),287:(72,'infrared'),
          3115:(61,'convex (converging)'),3116:(61,'concave (diverging)'),
          3117:(21,'real, inverted and diminished'),3118:(11,'converging; inside its focal length'),
          3161:(71,'gamma rays'),3162:(71,'radio waves'),3163:(72,'infrared'),3164:(72,'ultraviolet'),
          3166:(21,'violet'),3167:(31,'reflects red light and absorbs the others'),
          3169:(72,'microwaves'),3170:(72,'X-rays'),3171:(72,'ultraviolet'),3172:(71,'a vacuum'),
          3173:(71,'radio, infrared, visible light, X-rays'),3174:(71,'red'),3175:(21,'refraction and internal reflection'),
          6123:(61,'concave'),6129:(21,'retina'),6130:(21,'real and inverted'),6131:(61,'hypermetropia'),
          6135:(71,'gamma rays'),6136:(71,'Red'),6137:(21,'red'),6138:(21,'depends on wavelength'),
          6140:(22,'a parallel beam'),6141:(61,'green'),6142:(72,'Geiger–Müller counter'),
          6143:(72,'infrared'),6145:(72,'a photoelectric cell')}
    topic=28 if q['topic']=='Optical instruments' or i==6139 else 29
    if i in desk:
        sk,answer=desk[i]
        method='desk'
    else:
        method='calculated'
        t=q['q']
        n=list(map(float,re.findall(r'\d+(?:\.\d+)?',t)))
        x=n[0]
        unit=''
        if topic==29:
            sk=71
            unit='m' if 'frequency' in t.split('Hz')[0] and ('Find the wavelength' in t or i==6144) else 'Hz'
            raw=re.search(r'[\d.]+ × 10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+',t)[0]
            target=3e8/value(raw,'')
        elif i==6134:sk,target,unit=51,100/n[1]-100/x,'D'
        elif i in (6125,6132):sk,target,unit=11,x*n[1]/abs(x-n[1]),'cm'
        elif i in (6126,6133):sk,target,unit=11,2*x,'cm'
        elif i==6127:sk,target=41,round(x/n[1]*n[3]/n[2],1)
        elif 'telescope' in t:sk,target=41,x/n[1]
        elif 'contact' in t:sk,target,unit=31,sum(n),'D'
        elif i==6124:sk,target,unit=31,1/x,'m'
        elif 'Find its focal length' in t:sk,target,unit=31,100/x,'cm'
        else:
            assert 'focal length' in t
            sk,target,unit=31,100/x,'D'
        def matches(o):
            v=value(o,unit)
            return v is not None and math.isclose(v,target)
        answer,=filter(matches,q['o'])
    return [f'P{topic}-O{sk//10:02}.{sk%10}',method,answer]
