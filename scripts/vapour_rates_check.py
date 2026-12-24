"""Use exact ratios for vapour pressures and fixed-endpoint reaction models."""
import re
from fractions import Fraction as F


def assess(i,q):
    t=q['q']
    if i in concepts:
        skill,v=concepts[i]
        assert q['o'][q['a']]==v
        return [skill,'desk',v]
    n=list(map(F,re.findall(r'[0-9]+(?:\.[0-9]+)?',t)))
    if q['topic']=='Vapours':
        x,y=n
        if '%' in t:
            skill,v='P19-O06.2',x*y/100
        else:
            skill,v='P19-O06.1',100*x/y
    elif 'concentration' in t:
        x,y=n
        skill,v='C13-O08.1',x/y
    elif 'takes' in t:
        time,start,step,end=n
        skill,v='C13-O08.2',time/2**int((end-start)/step)
    else:
        step,rate,start,end=n
        skill,v='C13-O02.2',rate*2**int((end-start)/step)
    opts=[F(o.split()[0].rstrip('%')) for o in q['o']]
    assert len(set(opts))==4 and abs(opts[q['a']]-v)<=F(1,200), (i,opts,v)
    return [skill,'calculated',q['o'][q['a']]]


concepts={}
for skill,items in {
    'P19-O01.1':{2671:'its temperature only',6050:'independent of the volume of liquid present'},
    'P19-O02.1':{2672:'the external pressure'},
    'P19-O03.1':{6055:'saturated vapour pressure'},
    'P19-O04.1':{118:'the actual vapour pressure to the saturated vapour pressure at the same temperature',266:'saturated with water vapour',2669:'air becomes saturated with water vapour',6053:'100%'},
    'P19-O04.2':{2673:'air is cooled below its dew point'},
    'P19-O05.1':{267:'hygrometer',2670:'wet-and-dry bulb hygrometer',6048:'hygrometer',6054:'drier'},
    'C13-O01.1':{172:'using larger lumps of marble',4563:'the effect of concentration and temperature on the rate'},
    'C13-O02.1':{330:'a larger fraction of collisions has enough energy to react',4555:'increases the fraction of molecules with energy equal to or greater than the activation energy',6363:'have a greater fraction with energy at least the activation energy'},
    'C13-O03.1':{4557:'increases the frequency of effective collisions',4559:'brings the molecules closer together so collisions are more frequent'},
    'C13-O04.1':{4558:'increases the surface area available for collision',6362:'marble powder',6364:'greater exposed surface area',6422:'a greater exposed surface area'},
    'C13-O05.1':{329:'lowering the activation energy',4556:'provides an alternative path with lower activation energy',4561:'is chemically unchanged at the end of the reaction',4562:'decomposition of hydrogen peroxide',6361:'lowering activation energy',6365:'lowering activation energy'},
    'C13-O09.1':{6360:'collide more frequently and with greater energy'},
    'C13-O10.1':{4560:'the minimum energy needed for a collision to result in a reaction',4564:'light can supply the activation energy for some reactions'}
}.items():
    concepts.update({i:(skill,v) for i,v in items.items()})
