"""Independent SI/Faraday checks. Theory keys are desk-reviewed separately."""
from decimal import Decimal
import re
from solubility_check import number

fixed={307:(31,'the quantity of charge passed'),308:(11,'sugar solution'),309:(51,'fluorescent tube'),
       167:(21,'0.64 g'),168:(51,'chlorine'),169:(91,'1.10 V'),170:(111,'cathodic (sacrificial) protection')}
for start,skills,answers in [
 (3723,'11 21 51 41 32','sugar solution|cathode|fluorescent tube|excited atoms or ions emit light as they lose energy|chemical equivalents'),
 (6247,'21 51 21 21 21 31 31 21 32 41','cathode|fluorescent tube|cathode|lead|chlorine|1200 C|3.0×10⁻⁴ g/C|anode|2F|excited atoms or ions emitting light'),
 (4435,'51 51 51 31 31 51 51 81 111 71 71 101 21','hydrogen at the cathode and oxygen at the anode|hydrogen at the cathode and chlorine at the anode|sodium at the cathode and chlorine at the anode|copper at the cathode and oxygen at the anode|copper deposited on the cathode and the anode dissolving|lead at the cathode and bromine at the anode|hydrogen at the cathode and oxygen at the anode|their tendency to lose electrons|magnesium corrodes in preference (sacrificial protection)|cathode|anode|cryolite|one mole of electrons'),
 (6348,'41 21 51 51 51 21','anode|600 C|lead|Sodium|chlorine|600 C')
]:
    for j,(code,key) in enumerate(zip(skills.split(),answers.split('|'),strict=True)):
        fixed[start+j]=(int(code),key)

def physics(t,n):
    if 'Find the mass' in t:return 31,number(n[0]*n[1]*n[2])+' g'
    if 'How long' in t:return 31,number(n[2]/(n[0]*n[1]))+' s'
    if 'Find the current' in t:return 31,number(n[1]/(n[0]*n[2]))+' A'
    if 'average current' in t:return 31,number(n[0]/n[1])+' A'
    if 'charge needed' in t:return 31,number(n[0]/n[1])+' C'
    if 'multiplied' in t:return 31,number(n[0]*n[1])+' g'
    assert 'quantity of charge' in t
    return 31,number(n[0]*n[1])+' C'

def chemistry(t,n):
    if 'Given E' in t:
        assert 'Ag²⁺' not in t
        return 91,number(abs(n[0]-n[1]))+' V'
    if 'volume of hydrogen' in t:return 21,number(n[0]*n[1]*Decimal('22.4')/193000)+' dm³'
    if 'How long' in t:
        z=1 if 'Ag⁺' in t else 2
        return 21,number(n[1]*96500*z/n[0])+' s'
    assert 'mass' in t
    element=t.split('mass of ')[1].split()[0]
    m,z={'Mg':(24,2),'Ag':(108,1),'Zn':(65,2),'Al':(27,3),'Cu':(64,2)}[element]
    assert n[2]==m and n[-1]==z
    return 21,number(n[0]*n[1]*m/(96500*z))+' g'

def assess(i,q):
    phys=q['subject']=='Physics'
    prefix='P39' if phys else 'C11'
    t=q['q']
    if i in fixed:code,key=fixed[i]
    else:
        n=list(map(Decimal,re.findall(r'-?[0-9]+(?:[.][0-9]+)?',t.replace('−','-'))))
        code,key=(physics if phys else chemistry)(t,n)
    assert q['o'].count(key)==1 and q['o'][q['a']]==key,(i,key,q['o'])
    return [f'{prefix}-O{code//10:02}.{code%10}','desk' if i in fixed else 'calculated',key]
