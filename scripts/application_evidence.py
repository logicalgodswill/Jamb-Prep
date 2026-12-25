"""Independent solutions for previously provisional Physics applications.

Inputs come from the frozen stems. No keyed option or supplied explanation
enters a prediction. Compare all four alternatives, including units.
"""
from fractions import Fraction
from math import cos, sin, radians, sqrt, isclose
import re

# Slot -> unit and predicted physical quantity. A blank unit means a ratio.
SOLUTIONS = {
    6433: ('m/s', (9-3)/(5-0)),
    6434: ('m/s', -(3*2)/(4*0.5)),
    6456: ('N', 2e-6*500*.4*sin(radians(30))),
    6458: ('T', (.18-.06)/(.2*(3-1))),
    6463: ('Ω', 20/(105/5-1)),
    6464: ('', 2/3),
    # Thermal energy balance and rates of cooling
    6493: ('J kg⁻¹ K⁻¹', 480*(30-20)/(.20*(90-30))),
    6494: ('J kg⁻¹ K⁻¹', (950-150)/.40),
    6495: ('K/min', .60*(30-25)/(40-25)),
    6496: ('°C', 22+.7*250*4*60/(.5*4200)),
    6539: ('kPa', (100000+1000*10*.12)/1000),
    6540: ('m', (100800-98400)/12),
    6541: ('kPa', 10*(800*.5+1000*.30)/1000),
    6543: ('kg/m³', .054/((55-35)*1e-6)),
    6544: ('', (65-25)/(75-25)),
    6546: ('m³', 100*1025/1000),
    6577: ('', .6/.8),
    6584: ('N', (5.2-.4)*3/(3.4-.4)),
    6585: ('J', 12*(.5-.4)/2),
    6586: ('J/m³', 80e6*.002/2),
    6607: ('N', 5.5*4),
    6704: ('K⁻¹', 5/(250*40)),
    6720: ('mol', 100000*.0249/(8.30*300)),
    6775: ('N s', 8*(2/2+1+3/2)),
    6778: ('m/s²', 2*3/5),
    6781: ('', 1-(1/2)**2),
    6801: ('km/s', sqrt(2*2*1e6)/1000),
    6822: ('J', 2*10*5-76),
    6824: ('J', 8*3-4*2),
    6825: ('J', 40*6*cos(radians(60))),
    6861: ('N', 40*sin(radians(150))/sin(radians(90))),
    6863: ('N', 30/(2*sin(radians(30)))),
    6866: ('N', 280-(80*2+200)/4),
    6879: ('g', (10.8/108)*(64/2)),
    6888: ('Ω', 3/.25),
    6889: ('A', 12/(4+1/(1/6+1/3))*6/(6+3)),
    6891: ('A', 35*.010/.50),
    6892: ('Ω', 4*(80-64)/64),
    6894: ('A', (12-3)/(4+2)),
    6895: ('', (1/5)**2),
}

def magnitude(option, unit):
    suffix=' '+unit if unit else ''
    assert option.endswith(suffix), (option,unit)
    number=option.removesuffix(suffix).replace('−','-')
    if '√' in number:
        coefficient,root=number.split('√')
        return float(coefficient)*sqrt(float(root))
    if ' × 10' in number:
        coefficient,power=number.split(' × 10')
        return float(coefficient)*10**int(power.translate(str.maketrans('⁻⁰¹²³⁴⁵⁶⁷⁸⁹','-0123456789')))
    return float(Fraction(number))

def verify(slot, q):
    if slot==6435:
        # Isotopes must have equal Z and different neutron counts, whatever the charge.
        alternatives=[tuple(map(int,re.findall(r'\d+',o))) for o in q['o']]
        assert len(set(alternatives))==4
        matches=[j for j,(z,n,_) in enumerate(alternatives) if z==12 and n!=12]
    else:
        unit,prediction=SOLUTIONS[slot]
        values=[magnitude(o,unit) for o in q['o']]
        assert all(not isclose(x,y) for j,x in enumerate(values) for y in values[:j]),slot
        matches=[j for j,x in enumerate(values) if isclose(x,prediction)]
    assert matches==[q['a']],(slot,matches)
    return q['o'][matches[0]]
