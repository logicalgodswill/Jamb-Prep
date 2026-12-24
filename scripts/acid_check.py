"""C09 dilute aqueous calculations at 25 °C. Preserve exact decimal ratios."""
import re
from decimal import Decimal
from solubility_check import number

fixed={161:(31,'3'),162:(91,'3'),163:(121,'0.125 M'),164:(141,'acidic'),
       6337:(91,'3'),6338:(51,'sodium chloride'),6339:(121,'1:2'),6340:(91,'3'),6341:(141,'Ammonium chloride')}
for i,(code,key) in enumerate(zip([41]*6+[61,61,71,81,51,21],
        'red|blue|red|yellow|colourless|pink|alum|an acid salt|hydrochloric acid|HCl is almost completely ionised|precipitation|naturally occurring organic acids'.split('|'),strict=True)):
    fixed[4341+i]=(code,key)

def solve(t):
    n=list(map(Decimal,re.findall(r'[0-9]+(?:[.][0-9]+)?',t)))
    if 'pH' in t:
        if 'pOH' in t:return 92,str(14-int(n[0]))
        if '10⁻' in t:
            exponent=int(t.split('10⁻')[1][0].translate(str.maketrans('¹²³⁴⁵⁶','123456')))
        else:
            c=n[0]*(2 if 'H₂SO₄' in t else 1)
            exponent=-c.log10()
            assert exponent==int(exponent)
        if 'NaOH' in t or 'KOH' in t:return 92,str(14-exponent)
        return 91,str(exponent)
    if 'volume of' in t:
        c,v,b=n[:3]
        return 121,number(v*b/(2*c))+' cm³'
    if 'Express' in t:return 122,number(n[0]*n[1])+' g/dm³'
    assert 'neutralises' in t or 'diluted' in t
    v,c,w=n
    return 122 if 'diluted' in t else 121,number(v*c/w)+' mol/dm³'

def assess(i,q):
    code,key=fixed[i] if i in fixed else solve(q['q'])
    assert q['o'].count(key)==1 and q['o'][q['a']]==key,(i,key,q['o'])
    return [f'C09-O{code//10:02}.{code%10}','desk' if i in fixed else 'calculated',key]
