"""M13. Euclid I definitions 15–18, propositions 9,10,26,47 and coordinate checks."""
import re,math
from fractions import Fraction as F
def assess_locus(i,q):
    t=q['q']
    n=list(map(int,re.findall('[0-9]+',t)))
    if 'circumference' in t:
        target=F(44*n[0],7)
        s,key=5,f'{target} cm'
    elif 'goat' in t:
        target=F(22*n[0]**2,7)
        s,key=6,f'{target} m²'
    elif 'Points within' in t:
        assert n[0]>n[1]>0
        s,key=7,'a ring (annulus) between two concentric circles'
    elif 'from a fixed point O' in t:
        s,key=4,f'a circle of radius {n[0]} cm centred at O'
    elif 'infinite straight line is' in t:
        s,key=1,f'two parallel lines, {n[0]} cm on each side of the line'
    elif 'equidistant from A and B' in t or i==85:
        s,key=2,'the perpendicular bisector of AB'
    elif i in (1072,1079,1104):
        s,key=3,'the bisectors of the angles between them'
    else:
        s,key={
        219:(3,'the pair of angle bisectors'),
        5828:(2,'the perpendicular bisector of the line joining them'),
        5829:(3,'their angle bisectors'),
        5830:(7,'the closed circular region of radius 5 cm centred at O'),
        5831:(1,'two parallel lines, each 3 cm from the given line'),
        5832:(2,'perpendicular bisector of AB'),
        6448:(8,f'{2*math.isqrt(5**2-4**2)} m'),
        6449:(9,'7 cm'),6450:(1,'y = −1'),6451:(10,'x = 3'),
        6452:(3,'(−4, 4)'),6453:(7,'A ring including only its outer boundary')
        }[i]
    assert q['o'].count(key)==1 and q['o'][q['a']]==key,(i,key)
    return f'M13-O01.{s}',key
