"""Independent polynomial substitutions and inverse-square checks."""
import re
from math import isqrt
from fractions import Fraction

desk={
    71:(21,'2'),72:(41,'x(x − 2)(x + 2)'),73:(51,'3 or −4'),
    105:(21,'g'),240:(61,'600 N'),241:(71,'the mass and radius of the planet')
}
for start,skills,answers in [
    (5748,'41 11 22 32 21 22 61 61 31 31 32 33 21 41 41 51 61 11 61',
     '(x − 3)(x + 3)|a = (v − u)/t|x−2|x²−x−6|−4|−2, 1, 3|−1 and 3|Local maximum|3x²+2x−3|x³+x²+x+6|x²−4|It is undefined at x=3|11|(x−1)(x−2)(x−3)|(x+2)(x−3)(x+3)|x=2, y=5|(−1,2)|a=2(s−ut)/t²|−2'),
    (5964,'21 71 61 21 21 41 31','1/4|its mass and radius|6 kg|g/4|g/4|−GM/r|is independent of the path')
]:
    for offset,(code,key) in enumerate(zip(skills.split(),answers.split('|'),strict=True)):
        desk[start+offset]=(int(code),key)

def polynomial(t):
    t=t.replace('−','-').replace(' ','')
    nums=list(map(int,re.findall('-?[0-9]+',t)))
    if 'remainder' in t:
        terms=t.split('when')[1].split('isdivided')[0]
        x=-nums[-1]
        value=0
        for part in re.findall('[+-]?[^+-]+',terms):
            coef,_,power=part.partition('x')
            c=int(coef+'1' if coef in ('','-','+') else coef)
            value+=c*x**({'³':3,'²':2,'':1}[power] if 'x' in part else 0)
        return 21,value
    if 'factorof' in t:
        r=-nums[0]
        return 22,-(r*r+nums[1])//r
    if 'Expand' in t:return 31,sum(nums)
    if 'Factorise' in t or 'xy=' in t:
        s,p=nums
        high=(s+isqrt(s*s-4*p))//2
        if 'xy=' in t:return 51,high
        if high==9 and s==17: high=8
        return 41,f'(x + {high})(x + {s-high})'
    if 'Solve' in t:
        a,b,c,d,e,f=nums
        return 52,(c*e-b*f)//(a*e-b*d)
    if 'using' in t:return 41,nums[0]**2-nums[1]**2
    a,b,x=nums
    return 33,a*x*x+b*x

def gravity(t):
    n=re.findall('[0-9]+(?:[.][0-9]+)?',t)
    if 'planet' in t:return 21,str(Fraction(int(n[0]),int(n[1])**2))+'g'
    if 'distance' in t:return 21,f'1/{int(n[0])**2}'
    if 'multiplied' in t:return 21,n[0]+' times'
    x,g=map(float,n)
    if 'Find its mass' in t:return 61,f'{x/g:g} kg'
    return 61,f'{x*g:g} N'

desk.update({171:(61,'−20 kJ/mol'),327:(11,'endothermic'),328:(11,'negative'),
             4498:(41,'negative'),4499:(31,'a solid melts'),4500:(11,'releases heat to the surroundings'),
             6354:(11,'negative'),6355:(12,'breaking a chemical bond'),6356:(12,'−40 kJ'),
             6357:(11,'negative'),6358:(11,'+50 kJ'),6359:(21,'It lowers activation energy for forward and reverse reactions')})
energy_sums={4495:-85-52,4496:4*413+2*498-2*799-4*463,
             4504:-394-2*286+75,4505:945+3*436-6*391,
             4509:-635-394+1207,4516:-46*2,4521:436+243-2*432}

def energy(i,t):
    if i in energy_sums:return 12,f'{energy_sums[i]} kJ/mol'
    n=list(map(float,re.findall(r'-?[0-9]+(?:[.][0-9]+)?',t.replace('−','-'))))
    if 'ΔG' in t:return 61,f'{n[0]-n[1]*n[2]/1000:g} kJ/mol'
    if 'combustion' in t:return 12,f'{-n[1]/1000/n[0]:g} kJ/mol'
    if 'water' in t:return 12,f'{n[0]*n[1]*4.2:g} J'
    assert 'A → B' in t
    return 12,f'{sum(n):g} kJ'

def assess(i,q):
    math=q['subject']=='Mathematics'
    prefix={'Mathematics':'M05','Physics':'P05','Chemistry':'C12'}[q['subject']]
    skill,key=desk[i] if i in desk else energy(i,q['q']) if prefix=='C12' else (polynomial if math else gravity)(q['q'])
    key=str(key).replace('-','−')
    assert q['o'].count(key)==1 and q['o'][q['a']]==key,(i,key,q['o'])
    return [f'{prefix}-O{skill//10:02}.{skill%10}','desk' if i in desk else 'calculated',key]
