"""P41 BJT current balance, active gain and collector load."""
import math
import re
from recompute import value

def assess(i,q):
    desk={139:(31,'holes'),311:(41,'one direction'),312:(52,'amplification'),
          3841:(31,'holes'),3842:(31,'electrons'),3843:(41,'forward-biased'),
          3844:(51,'rectification'),3845:(52,'an amplifier or a switch'),
          3846:(21,'an n-type semiconductor'),3847:(21,'intrinsic'),3848:(11,'much larger than'),
          3853:(51,'converts both halves of the a.c. cycle into d.c. pulses'),
          3854:(51,'one half of each cycle'),3855:(41,'widens'),6262:(31,'holes'),
          6263:(52,'amplification'),6264:(41,'forward biased'),6265:(42,'forward biased'),
          6266:(42,'reverse biased'),6267:(43,'the photovoltaic effect in a semiconductor junction'),
          6268:(43,'regulate charging and help prevent overcharging or excessive discharge'),
          6269:(43,'increases'),6270:(43,'semiconductor device')}
    if i in desk:
        sk,answer=desk[i]
        method='desk'
    else:
        method='calculated'
        stem=q['q']
        a,b=map(float,re.findall(r'\d+(?:\.\d+)?',stem))
        sk=52
        if 'emitter current' in stem:sk,target,unit=42,a+b/1000,'mA'
        elif 'kΩ' in stem:target,unit=a*b,'V'
        elif 'Find its current gain' in stem:target,unit=a*1000/b,''
        elif 'Find the base current' in stem:target,unit=b*1000/a,'μA'
        else:
            assert 'Find the collector current' in stem
            target,unit=a*b/1000,'mA'
        answer,=[o for o in q['o'] if value(o,unit) is not None and math.isclose(value(o,unit),target)]
    return [f'P41-O{sk//10:02}.{sk%10}',method,answer]
