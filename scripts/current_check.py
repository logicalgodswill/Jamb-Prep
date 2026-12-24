"""Separate electric charge, power, billing and circuit arithmetic."""
from fractions import Fraction
import math
import re

fixed={132:(11,'5 V'),294:(42,'2 Ω'),295:(21,'2 A'),
       133:(12,'₦1,800'),296:(11,'0.25 A'),297:(11,'10 A'),
       3382:(51,'the material and temperature of the wire'),3438:(51,'live'),
       3439:(41,'each gets the full supply voltage and can work independently')}
for start,skills,keys in [
 (6176,'42 51 21 11 42 41 42 81 51 31 61 11 82 31',
 '2 Ω|doubled|3 A|1 V|2 Ω|2 A|6 A|7 A|8 Ω|4 Ω|1.0 V|1.0 Ω|4.2 A|6 Ω'),
 (6190,'11 51 12 12 12 12 11 11 51 21 21 21',
 '0.25 A|live|0.2 kWh|6 kWh|0.5 kWh|₦240|960 Ω|10 A|a 2.5 kW heater|to reduce current and hence I²R power loss|200 W|It falls from 50 A to 5 A')
]:
    for i,(code,key) in enumerate(zip(skills.split(),keys.split('|'),strict=True)):
        fixed[start+i]=(int(code),key)

def calculate(t):
    a,b,*rest=map(Fraction,re.findall(r'[0-9]+(?:[.][0-9]+)?',t))
    if 'bridge' in t:return 31,a*b/(100-b),'Ω'
    if 'wire' in t:return 51,a/b,''
    if 'identical' in t:return 42,b/a,'Ω'
    if 'parallel' in t:return 42,a*b/(a+b),'Ω'
    if 'series' in t:return 41,a+b+rest[0],'Ω'
    if 'potential difference' in t:return 21,a*b,'V'
    if 'Find the current' in t:return 21,b/a,'A'
    if 'power' in t:return 11,a*b,'W'
    if 'heat produced' in t:return 31,a*a*b*rest[0],'J'
    if 'cost' in t:return 12,a*b*rest[0]*rest[1],'₦'
    assert 'resistance' in t
    return 11,b*b/a,'Ω'

def assess(i,q):
    prefix='P33' if q['topic']=='Current electricity' else 'P34'
    if i in fixed:code,key=fixed[i]
    else:
        code,x,unit=calculate(q['q'])
        matches=[v for v in q['o'] if unit in v and math.isclose(
            float(Fraction(v.replace(unit,'').replace(',','').strip())),float(x),abs_tol=.005)]
        key,=matches
    assert key==q['o'][q['a']],(i,key,q['o'])
    return [f'{prefix}-O{code//10:02}.{code%10}','desk' if i in fixed else 'calculated',key]
