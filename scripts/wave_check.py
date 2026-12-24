"""P22–24. SI calculations with three significant figures for short periods."""
import math
import re
from recompute import value

def assess(i,q):
    desk={272:(91,'light'),274:(11,'a vacuum'),275:(21,'steel'),276:(21,'frequency'),
          2798:(91,'light'),2799:(81,'sound'),2800:(131,'behaves as a wave'),
          2858:(31,'increases'),2860:(41,'the persistence of sound by repeated reflections'),
          2864:(51,'sonar to measure the depth of the sea'),2865:(31,'hotter'),
          2908:(21,'frequency'),2909:(21,'amplitude'),2910:(21,'the number and strength of its overtones'),
          2911:(41,'odd multiples of the fundamental'),2914:(31,'rotates faster'),
          6068:(121,'light'),6074:(61,'π/2 rad (90°)'),6076:(131,'constructive'),
          6078:(71,'positive x-direction'),6079:(101,'λ/4'),6080:(131,'(n + ½)λ'),
          6089:(21,'frequency'),6091:(21,'four times'),6093:(31,'twice the original')}
    topic={'Waves':22,'Propagation of sound waves':23,'Characteristics of sound waves':24}[q['topic']]
    if i in desk:
        sk,answer=desk[i]
        method='desk'
    else:
        method='calculated'
        t=q['q']
        n=list(map(float,re.findall(r'\d+(?:\.\d+)?',t.replace(',',''))))
        x=n[0]
        if topic==22:
            if i in (6073,6077):
                sk,target,unit=151,round(x*n[2]/(n[2]+(-1 if i==6073 else 1)*n[1])),'Hz'
            elif i==6081:sk,target,unit=101,2*x,'m'
            elif i==6071:sk,target,unit=11,x/n[1],'Hz'
            elif 'period' in t:sk,target,unit=11,1/x,'Hz'
            elif 'beat' in t:sk,target,unit=141,abs(x-n[1]),'Hz'
            elif 'pass a point' in t:sk,target,unit=51,n[1]/x,''
            elif 'Find its wavelength' in t:sk,target,unit=51,x/n[1],'m'
            else:sk,target,unit=51,x*n[1],'m/s'
        elif topic==23:
            sk=61
            if i==6087:sk,target,unit=31,x+n[1]*n[2],'m/s'
            elif i==6084:target,unit=x/n[1],'m/s'
            elif 'Find the speed' in t:target,unit=2*x/n[1],'m/s'
            elif 'How long' in t:target,unit=x/n[1],'s'
            elif 'lightning' in t or 'How far does' in t:target,unit=x*n[1],'m'
            else:sk,target,unit=41,x*n[1]/2,'m away' if i==6085 else 'm'
        else:
            unit='Hz'
            if i==6090:sk,target,unit=21,10*math.log10(x),'dB'
            elif i==6094:sk,target,unit=21,10*math.log10(1e-5/1e-8),'dB'
            elif i==6092:sk,target=61,x*3
            elif 'period' in t:sk,target,unit=21,float(f'{1000/x:.3g}'),'ms'
            elif 'harmonic' in t:sk,target=41,x*n[1]
            elif 'stretched string' in t:sk,target=41,math.sqrt(n[2]/n[1])/(2*x)
            else:
                assert 'pipe' in t
                harmonic=5 if 'second overtone' in t else 3 if 'first overtone' in t else 1
                sk,target=61,harmonic*n[1]/(x*(4 if 'closed' in t else 2))
        def matches(o):
            v=value(o,unit)
            return v is not None and math.isclose(v,target,abs_tol=.005)
        answer,=filter(matches,q['o'])
    return [f'P{topic}-O{sk//10:02}.{sk%10}',method,answer]
