"""Recompute school geometry with degree angles and the specified value of pi."""
import math
import re
from fractions import Fraction

fixed={81:(32,'102°'),82:(23,'15'),216:(23,'55°'),83:(21,'88/7 cm'),84:(32,'550 cm²'),217:(32,'1,540 cm³')}
for i,(code,key) in enumerate(zip('23 31 32 22 22 41 42 22 11 21 32 22 33 34 41 42 41'.split(),
        '120°|40°|108°|All four sides are equal|Bisect each other|Greater than half the segment length|75°|The non-parallel sides and the diagonals|616 cm²|22 cm|1,540 cm³|38.5 cm²|48 cm³|87π cm²|1,600π km|(1600π/3) km|The equator'.split('|'),strict=True)):
    fixed[5811+i]=(int(code),key)

def plane(t,n):
    a=n[0]
    if 'sum of the interior' in t:return 23,180*(a-2)
    if 'each interior' in t:return 23,180-360/a
    if 'regular polygon' in t:return 23,360/a
    if 'diagonals' in t:return 23,a*(a-3)/2
    if 'Two angles' in t:return 21,180-sum(n)
    if 'centre' in t:return 31,a/2
    if 'cyclic' in t:return 32,180-a
    if 'straight line' in t:return 11,180/(1+sum(n))
    if 'isosceles' in t:return 21,180-2*a
    assert 'exterior angle' in t
    return 21,sum(n)

def measure(t,n):
    r=n[0]
    pi=Fraction(22,7)
    if 'area of a circle' in t:return 11,pi*r*r
    if 'arc' in t:return 21,pi*r*n[1]/180
    if 'sector' in t:return 22,pi*r*r*n[1]/360
    if 'cylinder' in t:return 32,pi*r*r*n[1]
    if 'curved' in t:return 32,pi*r*math.hypot(r,n[1])
    if 'cone' in t:return 32,r*r*n[1]/3
    if 'sphere' in t:return 32,4*r**3/3
    if 'trapezium' in t:return 11,(r+n[1])*n[2]/2
    if 'cuboid' in t:return 31,2*(r*n[1]+r*n[2]+n[1]*n[2])
    assert 'triangle' in t
    return 11,r*n[1]/2

def assess(i,q):
    t=q['q']
    euclid=q['topic'].startswith('Euclidean')
    prefix='M11' if euclid else 'M12'
    if i in fixed:code,key=fixed[i]
    else:
        code,x=(plane if euclid else measure)(t,list(map(int,re.findall('[0-9]+',t))))
        matches=[o for o in q['o'] if math.isclose(float(re.match('[0-9.]+',o)[0]),float(x),abs_tol=0.005)]
        key,=matches
    assert key==q['o'][q['a']],(i,key,q)
    return [f'{prefix}-O{code//10:02}.{code%10}','desk' if i in fixed else 'calculated',key]
