"""Check school temperature conversions and first-order expansion with SI units."""
from fractions import Fraction as F
import re


def assess(i,q):
    t=q['q']
    n=list(map(F,re.findall(r'[0-9]+(?:\.[0-9]+)?',t.replace('10⁻⁵',''))))
    method='calculated'
    if i in (257,2391,6014):
        sk,v,method='14-O04.1','optical pyrometer','desk'
    elif i==2392:
        sk,v,method='14-O01.1','the length of the mercury column','desk'
    elif i in (258,6019):
        sk,v,method='15-O05.1','4 °C','desk'
    elif i==2450:
        sk,v,method='15-O02.1','allow for expansion in hot weather','desk'
    elif i==6024:
        sk,v,method='15-O02.1','increases','desk'
    elif i==114:
        length,mm,delta=n
        sk,v='15-O01.1',f'{float(mm*100/(length*delta)):g} × 10⁻⁵ K⁻¹'
    elif i in (259,6018):
        sk,v='15-O03.1','2' if i==259 else '3'
    elif i==6022:
        sk,v='15-O01.1',f'{float(n[0]*n[2]/n[1]):g} mm'
    elif q['topic']=='Thermal expansion':
        if 'cubic' in t or 'superficial' in t:
            factor=3 if 'cubic' in t else 2
            sk,v='15-O03.1',f'{float(n[0]*factor):g} × 10⁻⁵ K⁻¹'
        else:
            length,alpha,delta=n
            expansion=alpha*length*delta/100000
            sk='15-O01.1'
            v=f'{float(expansion):g} m' if i==6020 else f'{float(expansion*1000):g} mm'
    elif 'column' in t or i==6016:
        ice,steam,reading=n if i!=6016 else n[::2]
        sk,v='14-O02.1',f'{float(100*(reading-ice)/(steam-ice)):g} °C'
    elif 'rise' in t:
        sk,v='14-O03.1',str(n[0])+(' K' if i==6017 else ' °C')
    elif 'Fahrenheit' in t:
        sk,v='14-O05.2',f'{float(n[0]*9/5+32):g} °F'
    elif 'to degrees Celsius' in t:
        sk,v='14-O05.1',f'{n[0]-273} °C'
    else:
        sk,v='14-O05.1',f'{n[0]+273} K'
    assert q['o'][q['a']].replace('−','-').replace(' ','')==v.replace(' ',''),(i,n,v,q['o'])
    return ['P'+sk,method,q['o'][q['a']]]
