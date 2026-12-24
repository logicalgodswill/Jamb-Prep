"""Independent sinusoidal series RLC verification."""
from math import isqrt
from fractions import Fraction
import re

fixed={136:(21,'220 V'),305:(61,'10 Ω'),306:(71,'a minimum (equal to R)'),
       3666:(31,'lags'),3667:(31,'leads')}
for i,(code,key) in enumerate(zip([21,71,21,21,21,62,91,11,61,61,81,31,71],
    '100√2 V|a minimum|70.7 V|141 V|7.07 A|10 Ω|0.8|0.02 s|31.4 Ω|31.8 Ω|50.3 Hz|leads the voltage by 90°|Xᴸ=Xᶜ and the impedance equals R'.split('|'),strict=True)):
    fixed[6234+i]=(code,key)

def solve(t):
    n=list(map(Fraction,re.findall('[0-9]+(?:[.][0-9]+)?',t)))
    a=n[0]
    if 'peak value' in t:return 21,f'{a}√2 '+('A' if 'current' in t else 'V')
    if 'inductance' in t or ' H inductor' in t:return 61,f'{2*a*n[1]}π Ω'
    if 'multiplied' in t:return 61,str(a)
    if 'impedance' in t:return 62,f'{isqrt(int(a*a+n[1]**2))} Ω'
    if 'Find the power factor' in t:return 91,str(a/isqrt(int(a*a+n[1]**2)))
    if 'r.m.s. current' in t:return 41,f'{float(a/n[1]):g} A'
    if 'period' in t:return 11,f'{1/a} Hz'
    if 'angular' in t:return 11,f'{2*a}π rad/s'
    assert 'average power' in t
    return 91,f'{a*n[1]*n[2]} W'

def assess(i,q):
    code,key=fixed[i] if i in fixed else solve(q['q'])
    assert q['o'].count(key)==1 and q['o'][q['a']]==key,(i,q,key)
    return [f'P38-O{code//10:02}.{code%10}','desk' if i in fixed else 'calculated',key]
