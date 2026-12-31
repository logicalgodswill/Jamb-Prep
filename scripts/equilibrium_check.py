"""Equilibrium recomputation with physical bounds on both lever arms."""
from decimal import Decimal
import re

fixed={106:(71,'95 cm'),242:(31,'three'),243:(52,'5 N m'),
       1971:(101,'stable'),1972:(11,'zero'),1981:(101,'neutral'),
       1986:(101,'unstable'),1991:(101,'stable'),2019:(101,'unstable')}
for i,(code,key) in enumerate(zip([51,101,91,11,11,21,31,52,21,21,101],[
        '10 N m','unstable','5 N','25 N','zero','90°','between the other two forces',
        '3.0 N m','90°','a closed polygon','lowering its centre of gravity and widening its base'],strict=True)):
    fixed[5971+i]=(code,key)

def assess(i,q):
    if i in fixed:code,key=fixed[i]
    else:
        t=q['q']
        n=list(map(Decimal,re.findall('[0-9]+(?:[.][0-9]+)?',t)))
        if 'uniform' in t:
            arm,w,a,b=n
            assert 0<a<=arm and 0<b<=arm
            code,x,u=71,w*a/b,' N'
        elif 'lever' in t:
            w,a,f=n
            code,x,u=41,w*a/f,' cm'
        else:
            f,d=n
            code,x,u=52 if 'couple' in t else 51,f*d,' N m'
        key=format(x.normalize(),'f')+u
    assert q['o'].count(key)==1 and q['o'][q['a']]==key,(i,key,q)
    return [f'P06-O{code//10:02}.{code%10}','desk' if i in fixed else 'calculated',key]
