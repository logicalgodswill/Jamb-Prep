"""Independent checks for three syllabus units. Fixed cases also pinned by topic_review."""
import math
import re

# Single-case readings and symbolic reductions. Keep separate from numeric templates.
cases = {
    67:(21,'8'),68:(52,'2(√5 + √2)'),69:(41,'5'),
    102:(81,'20 m'),103:(121,'4 s'),104:(71,'2 m/s²'),
    142:(12,'25 g'),143:(22,'multiple proportions'),144:(42,'22.4 dm³'),
}
for start,skills,answers in [
    (5700,'11 21 51 21 12 21 21 61 62 62 31 31 41 21 52 61 12 31 31 41 41 41 61 52 62 12 11 42 21',
     'x⁴|3|5√3|3|7.25×10⁻⁵|3|log₃81=x|7√3|4|7|−1|1/2|2|10|5(√5−√2)/3|3|1.2×10³|3/2|1/3|−3|4|1|4√2|6+3√3|18√2|2×10⁹|27|2.81|3/2'),
    (5945,'71 181 71 121 81 241 122 131 92 141 201 191 122 211 211 212 212 51 92',
     '24 m|2 m/s|13 m/s|2 s|45 m|resonance|30 m|3 N s west|40 m|20 N s|40 N|π/2 rad/s|36 m|0.314 s|1.26 s|1.0 m/s|At either extreme|Gravitational force|33 m'),
    (6277,'12 41 13 12 12 13','1 mol|2:1|6.02 × 10²³|0.25 mol|16 g|1.505 × 10²³')
]:
    for offset,(code,key) in enumerate(zip(skills.split(),answers.split('|'),strict=True)):
        cases[start+offset]=(int(code),key)

def power(t):
    n=list(map(int,re.findall('[0-9]+',t)))
    if 'x^' in t:
        a,b,c=n[-3:]
        return 11,f'x^{a+b-c}'
    if t.startswith('Solve'):
        b,k,v=n
        return 31,f'x = {round(math.log(v,b))-k}'
    if 'log base' in t:
        return 21,str(round(math.log(n[1],n[0])))
    if 'log' in t:
        b=int(t[t.index('log')+3].translate(str.maketrans('₂₃₅','235')))
        return 41,str(round(math.log(n[0]*n[1]/n[2],b)))
    if 'Rationalise' in t:
        return 52,f'{n[0]//n[1]}√{n[1]}'
    if '√' in t:
        if len(n)>1:return 62,str(n[0]-n[1])
        k=max(j for j in range(1,math.isqrt(n[0])+1) if n[0]%(j*j)==0)
        return 51,f'{k}√{n[0]//(k*k)}'
    b,x,c,y=n
    return 11,str(b**x//c**y)

def motion(t):
    n=list(map(int,re.findall('[0-9]+',t)))
    if "oscillations" in t:return 211,f"{1/n[0]:g} s"
    a,b=n[:2]
    if 'initial velocity' in t:return 71,f'{a+b*n[2]} m/s'
    if 'car starts' in t:return 71,f'{a*n[2]+b*n[2]**2/2:g} m'
    if 'accelerates uniformly' in t:return 71,f'{(n[2]**2-b*b)/(2*a):g} m'
    if 'dropped' in t:return 81,f'{5*a*a} m'
    if 'vertically' in t:return 81,f'{a*a/20:g} m'
    if 'time of flight' in t:return 121,f'{2*a*math.sin(math.radians(b))/10:g} s'
    if 'range' in t:return 121,f'{b*b*math.sin(math.radians(2*a))/10:g} m'
    if 'momentum' in t:return 131,f'{a*b} kg m/s'
    if 'trolley' in t:return 181,f'{a*b/(a+n[2]):g} m/s'
    if 'impulse' in t:return 131,f'{a*b} N s'
    if 'circle' in t:return 201,f'{a*n[2]**2/b:g} N'
    assert 'average speed' in t
    return 61,f'{a/b:g} m/s'

mass={'H':1,'O':16,'Ca':40,'Cu':64,'Mg':24,'Fe':56,'Zn':65,'Ag':108,'Na':23,
      'K':39,'C':12,'N':14,'Cl':35.5,'S':32,'Mn':55,'Al':27}

def total(formula):
    plain=formula.translate(str.maketrans('₀₁₂₃₄₅₆₇₈₉','0123456789'))
    plain=re.sub(r'\((\w+)\)(\d)',lambda m:m[1]*int(m[2]),plain)
    return sum(mass[e]*int(k or 1) for e,k in re.findall(r'([A-Z][a-z]?)(\d*)',plain))

def mole(t):
    n=list(map(float,re.findall('[0-9]+(?:[.][0-9]+)?',t)))
    x=n[0]
    if '→' in t:x=float(re.search(r'([0-9.]+) (?:g|dm³) of',t)[1])
    if 'molecules' in t:
        y=x*6.02
        j=math.floor(math.log10(y))
        return 13,f'{y/10**j:g} × 10²'+'⁰¹²³⁴⁵⁶⁷⁸⁹'[3+j]
    if 'metallic oxide' in t:
        el=t.split('(')[1].split()[0]
        a,b=round(x/mass[el]),round(n[1]/16)
        g=math.gcd(a,b)
        return 14,el+'₀ ₂₃'[a//g].strip()+'O'+'₀ ₂₃'[b//g].strip()
    if 'volume of oxygen' in t:return 42,f'{x/2:g} dm³'
    if '→' in t:
        if 'volume of hydrogen' in t:return 42,f'{x/24*22.4:g} dm³'
        ratio={'Fe₂O₃':112/160,'NaOH':58.5/40,'2H₂':18/2,'CaCO₃':44/100}[t.split()[0]]
        return 41,f'{x*ratio:g} g'
    f=t.split(' (')[0].split()[-1].rstrip('?.')
    m=total(f)
    if 'percentage' in t:return 14,f'{100*mass[t.split(" of ")[1].split()[0]]/m:g}%'
    if 'relative' in t:return 11,f'{m:g}'
    if 'moles' in t:return 12,f'{x/m:g} mol'
    return 12,f'{x*m:g} g'

def assess(i,q):
    prefix,fn={'Physics':('P04',motion),'Mathematics':('M03',power),'Chemistry':('C02',mole)}[q['subject']]
    code,answer=cases[i] if i in cases else fn(q['q'])
    assert q['o'].count(answer)==1 and q['o'][q['a']]==answer,(i,answer,q['o'])
    return [f'{prefix}-O{code//10:02}.{code%10}','desk' if i in cases else 'calculated',answer]
