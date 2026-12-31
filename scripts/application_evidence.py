"""Independent solutions for previously provisional applications.

Inputs come from the frozen stems. No keyed option or supplied explanation
enters a prediction. Compare all four alternatives, including units.
"""
from fractions import Fraction
from statistics import mean, pvariance, pstdev
from itertools import permutations
from math import comb, hypot, degrees, atan2, pi, log2, cos, sin, radians, sqrt, isclose
import re

def sign(x):
    return (x>0)-(x<0)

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
    # Chemistry. Use reaction extents, conserved masses and measured differences.
    6503: ('cm³',25-min(36/2,25)),
    6551: ('g',65-25),
    6552: ('',(5-1)/(9-1)),
    6553: ('crystals',(max(0,45-15),max(0,30-40))),
    6556: ('mol',2*min(15/3,8)),
    6560: ('g',180/180*(180-2*44)),
    6592: (', ',(17,37-17,17-(-1))),
    6594: ('%',100*(11-10.8)/(11-10)),
    6596: (' and ',(sum(2*l+1 for l in (0,1)),2*(1+3))),
    6619: ('hours',9/log2((260-20)/(50-20))),
    6651: ('mol',3*.20),
    6689: ('kJ/mol',130-45),
    6690: ('kJ/mol',round(-(-6000)*8.31/1000,1)),
    6691: ('',(1/16)/(1/40)),
    # Fe oxidation balances Mn(VII) reduction. Four water molecules require eight H+.
    6708: (' and ',(7-2,2*4)),
    6709: ('',3*2),
    6724: ('',48/16),
    6727: ('mmHg',755-23),
    6784: ('',2/(1/12)),
    6787: ('g',(128-4)+4),
    6788: (' to ',(1,3,2)),
    6789: ('g',21*(8-4)/(12-6)),
    6790: ('dm³',3*2),
    6791: ('remainder',(2-min(2,3/3),3-3*min(2,3/3))),
    6803: (' and ',(10-40,130-10)),
    6836: ('g',40*50/100-18),
    6838: ('g',300*50/(100+50)),
    6839: ('solid',28-22),
    6875: ('mol/dm³',.150*20/(2*25)),
    6920: ('',2*.10),
    6989: ('g',50*(40+16)/(40+12+3*16)),
    # Thermal physics, motion and forces
    6580: ('N upwards',.80-.25),
    6581: ('ratio',2**3/2),
    6609: ('m/s',sqrt(5**2-3**2)),
    6643: ('g',3*16/(2*1)),
    6645: ('cm³',round(300*(77+273.15)/(27+273.15))),
    6663: ('K/m',(30-90)/.2),
    6664: ('W/m²',120/(.25*4)),
    6665: ('W/(m K)',200/(10/.04)),
    6684: ('mmHg',752-728),
    6685: ('%',{2:82,5:66,8:52}[30-25]),
    6699: ('°C',100*(52+8)/(112+8)),
    6701: ('K',round((68-32)/1.8+273.15)),
    6702: ('m²',2*2*1.5e-5*40),
    6703: ('K⁻¹',7e-4+3e-5),
    6721: ('°C',round(0-273.15)),
    6766: ('m/s east',-12-18),
    6773: ('gradients',(8/2,-6/2)),
    6779: ('rad/s²',2*pi*(5-2)/3),
    6864: ('components',(50*cos(radians(30)),50*sin(radians(30)))),
    # Electrical and magnetic systems
    6890: ('S/m',2/(.08*.50e-6)),
    6897: ('A',min(x for x in (5,8,10,13) if 1840/230<x<=12)),
    6901: ('V',sqrt(12**2+(13-8)**2)),
    6902: ('Hz',400/sqrt(4)),
    6903: ('W',-60*2),
    6932: ('cm',6*2/3),
    6939: ('μT',50*cos(radians(60))),
    6941: ('°',(4-7)%360),
    6949: ('V',abs(2*1.5-1.5)),
    6950: ('A',3/(2+2/2)),
    6951: ('%',100*(.4*1.2)/(.4*1.5)),
    6957: ('V',80*.30/.60),
    6963: ('H',12/4),
    6964: ('H',1+1/(1/3+1/6)),
    6970: ('pulses per second',50*(2-1)),
    # Modern physics
    6973: (' and ',(23-11,11-10)),
    6974: ('eV is emitted',-1.5-(-5.5)),
    6976: ('V',5.1-2.8),
    6981: ('h',.693/.231),
    6982: ('MeV',round((4.032-4.002)*931,1)),
    6985: ('nm',6.6e-34/3.3e-24*1e9),
    6986: ('',5.3e-35/2e-10),
    # Measurement, machines, waves and optical instruments
    7019: ('',250/100**2),
    7020: ('cm',18.65-1.30),
    7021: ('mm²',(18+12/2)*5**2),
    7022: ('g',36.80-12.35),
    7023: ('s',(18-2)/10),
    7026: ('cm²',float(format(2.5*3.27,'.2g'))),
    7028: ('°',270+35),
    7032: ('%',100*180*5/(40*30)),
    7033: ('',2*(22/7)*140/2),
    7034: ('J',60*5-200*1.2),
    7038: ('rad/m west',2*pi/.50),
    7039: ('m/s',20*pi/(5*pi)),
    7043: ('cm',6-4),
    7044: ('Hz',256-2),  # positive frequency increment reduces the difference
    7051: ('',.06/.02),
    7053: ('°',2*12),
    7055: ('mirror',1/(1/12-1/6)),
    7056: ('',1.32/1),  # sin(i) per unit sin(r)
    7057: ('',6/4),
    7059: ('cm',sqrt(8*18)),
    7060: ('cm and upright',-3*60/30),
    7063: ('cm',100/(6-2)),
    7064: ('cm',100/(9+1)),
    7065: ('far point',100/(-2.5)),
    # Compound answers. Compare both components so correct magnitudes with
    # incorrect directions, charges or species cannot pass.
    6502: ('phase masses',(.30-400*170/340000,400*170/340000,0)),
    6576: ('static',(min(12,30),min(20,30))),
    6587: ('group',(10+(16-2-8),3)),
    6595: ('words',min(7-4,6-(7-4))),  # Hund occupancy in the p subshell
    6606: ('polar',(hypot(11-3,6),round(degrees(atan2(6,11-3)),1))),
    6608: ('coordinates',(-3*2,4*2)),
    6611: ('words',8-6),
    6612: ('complex',(-4-6*(-1),6)),  # positive pair count denotes acceptance
    6616: ('particle',(27+4-30,13+2-15)),
    6770: ('lap',(400/80,0/80)),
    6865: ('equilibrant',(hypot(6,8),-6,-8)),
    6878: ('meter',1.10-.54/(.00108*500)),
    6900: ('phasor',(sign(40),sign(30-60))),
    6905: ('hydrocarbon',(70/(12+2),2*70/(12+2))),
    6971: ('collector',-2000*.0005),
    7029: ('coordinates',(5-2,-2-1)),
}

CROSS_CHECKS = {
    # Independent cross-checks of the second-pass ledger. Keep desk evidence
    # as the primary classification so these records are never counted twice.
    6448: ('m',2*sqrt(5**2-4**2)),
    6470: ('cm³',(200-10)*.21),
    6479: ('',25-8-5),
    6480: ('',20*4/(5*8+10*6+20*4)),
    6481: ('%',100*(60/50-1)),
    6482: ('°',360*60/((60+30)*360/120-30)),
    6484: ('',40+(60*.8-36)*(60-40)/(56-36)),
    6485: ('',26-12),
    6486: ('kg',mean([3]*3+[6]*5)),
    6487: ('',20-5),
    6488: ('',mean(abs(x-3) for x in (1,3,3,5))),
    6489: ('',pvariance([1,3,3,5])),
    6490: ('',pstdev([1,3,3,5])),
    6491: ('',(-3*4)**2),
    6527: ('km',4+(2300-1100)*(9-4)/(1850-1100)),
    6528: ('',4+6*(10-4)/(6-2)),
    6530: ('%',100*(1-sqrt(.64))),
    6532: ('roots',(-sqrt(54/6),sqrt(54/6))),
    6533: ('',next(n for n in range(1,19) if sum(18+3*i for i in range(n))==315)),
    6534: ('NGN',50000*(1-.8**3)),
    6536: ('m',12+2*sum(12*.5**k for k in range(1,60))),
    6568: (' and ',(2*(2*1+2)+3,2*1+(2*2+3))),
    6572: ('',2*(-1)-4),
    6604: ('',20+18+16-2*3*6+3*2),
    6637: ('°C',max(t*t-6*t+14 for t in (0,3,4))),
    6639: ('m²',max(x*(48-2*x) for x in range(25))),
    6640: ('cm²/min',2*15*.2),
    6655: ('',sum(x!=0 and z%2==0 for x,y,z in permutations(range(4),3))),
    6656: ('',5*comb(4,2)),
    6657: ('',sum(order[1]=='B' for order in permutations('BCD'))),
    6658: ('',sum('MM' in ''.join(order) for order in set(permutations('MAMA')))),
    6659: ('',(18+12)/(80+20)),
    6660: ('',1-(24+18-9)/40),
    6662: ('',sum(x!=y for x,y in permutations('RRRGG',2))/20),
    6675: ('',1/(2*sqrt(9))),
    6678: ('',1/2+2*2/2),
    6679: ('',cos(0)-cos(pi)),
    6681: ('',7-(2*2**2-2)),
    6697: ('',(1750-500)//80),
    6713: ('',(Fraction(2,3)-Fraction(1,4))/Fraction(5,8)),
    6714: ('',float(format(.004056,'.2g'))),
    6715: ('NGN',18000*(2+.2*7)/12),
    6716: ('%',12*5/8),
    6717: ('NGN',25200-25200/1.05),
    6763: ('',next(t for t in range(10) if 3**t>50)),
    6792: ('',2*sqrt(49)),
    6793: ('units',(20+80)/2),
    6810: ('km',hypot(6,8)*.25),
    6811: ('',4*3/2),
    6812: ('',sin(radians(-210))+cos(radians(-300))),
    6816: ('m',30*(sqrt(3)-1/sqrt(3))),
    6817: ('°',degrees(atan2(-4,-4))%360),
    6842: ('°',180-(3*(12+16)/(5-3)+12)),
    6843: ('°',2*(180-10+5)/5+10),
    6844: ('cm',4*9/3),
    6845: ('°',(76+44)/2),
    6846: ('°',(180-2*(90-52))/2),
    6847: ('°',60/2**2),
    6853: ('cm',2*sqrt(13**2-5**2)),
    6855: ('cm²',10*(3+4+hypot(3,4))+3*4),
    6856: ('cm',20*12*5/30),
    6857: ('cm²',8**2+4*8*hypot(4,3)/2),
    6858: ('ratio words',2*3*(3+6)/(4*3**2)),
    6859: ('cm³',pi*3**2*4/3+2*pi*3**3/3),
    6860: ('km',6300*radians(360-170-160)),
}

def magnitude(option, unit):
    if unit=='NGN':
        assert option.startswith('₦')
        return int(option[1:].replace(',',''))
    if unit=='ratio words':
        a,b=option.split(' to ')
        return int(a)/int(b)
    if unit=='roots':
        return tuple(int(n) for n in option.replace('−','-').removesuffix(' only').split(' and '))
    if unit=='phase masses':
        masses=[float(x) for x in re.findall(r'([.0-9]+) kg',option)]
        ice,water=masses if len(masses)==2 else (0,masses[0])
        return (ice,water,int('above' in option))
    if unit=='static':
        forces=list(map(int,re.findall(r'\d+',option))) or [0]
        return forces[0],forces[-1]
    if unit=='group':
        return tuple(map(int,re.findall(r'\d+',option)))
    if unit=='coordinates':
        return tuple(map(int,option[1:-3].replace('−','-').split(', ')))
    if unit=='words':
        return ('Zero','One','Two','Three','Four').index(option)
    if unit=='polar':
        angle=float(option.split(' at ')[1].split('°')[0]) if ' at ' in option else (90 if option.endswith('north') else 0)
        return float(option.split()[0]),angle
    if unit=='complex':
        oxidation={'II':2,'III':3,'IV':4}[option.split(')')[0][3:]]
        pairs=6 if 'six' in option else 4
        return oxidation,pairs if 'accepts' in option else -pairs
    if unit=='particle':
        return {'Gamma photon':(0,0),'Neutron':(1,0),'Proton':(1,1),'Alpha particle':(4,2)}[option]
    if unit=='lap':
        parts=option.split(' and ')
        values=[5 if '5 m/s' in part else 0 for part in parts]
        return values[0],values[-1]
    if unit=='equilibrant':
        length=int(option.split()[0])
        if 'components' in option:
            _,west,south=map(int,re.findall(r'\d+',option))
            return length,-west,-south
        angle=radians({'northeast':45,'southwest':225,'south':270}[option.split()[-1]])
        return length,length*cos(angle),length*sin(angle)
    if unit=='meter':
        if option=='No error': return 0
        return float(option.split()[1])*(1 if option.endswith('high') else -1)
    if unit=='phasor':
        return {'Along the current':(1,0),'Right and down':(1,-1),
                'Right and up':(1,1),'Straight up':(0,1)}[option]
    if unit=='hydrocarbon':
        return tuple(map(int,option[1:].translate(str.maketrans('₀₁₂₃₄₅₆₇₈₉','0123456789')).split('H')))
    if unit=='collector':
        return int(option.split()[2])*(-1 if option.startswith('Falls') else 1)
    if unit=='ratio':
        a,b=option.split(':')
        return int(a)/int(b)
    if unit in ('components','gradients'):
        return tuple(magnitude(v,u) for v,u in zip(option.split(' and '),
                     ('N','N') if unit=='components' else ('m/s','m/s²'),strict=True))
    if unit in ('mirror','far point'):
        if option=='At infinity': return float('inf')
        size,length,location=option.split(' ',2)
        front=location=='in front'
        return float(size)*{'cm':1,'m':100}[length]*(1 if front==(unit=='mirror') else -1)
    if unit=='pulses per second' and option=='No pulses at all': return 0
    opposite={'N upwards':'N downwards','m/s east':'m/s west','rad/m west':'rad/m east',
              'eV is emitted':'eV is absorbed','cm and upright':'cm and inverted'}
    if unit in opposite and option.endswith(' '+opposite[unit]):
        return -magnitude(option,opposite[unit])
    if unit=="hours" and option=="1 hour": return 1
    if unit in (' and ', ', ', ' to '):
        return tuple(int(n.replace('zero','0')) for n in option.replace('−','-').split(unit))
    if unit in ('crystals','remainder'):
        species=('P','Q') if unit=='crystals' else ('N₂','H₂')
        amounts={k:v for v,k in re.findall(r'(\d+) (?:mol|g) (P|Q|N₂|H₂)',option)}
        assert amounts or option=='Nothing'
        return tuple(int(amounts.get(k,0)) for k in species)
    if unit=='solid':
        amount,_,change=option.split(' ',2)
        return int(amount)*{'separates.':1,'more dissolves.':-1,'remains dissolved.':0}[change]
    suffix=' '+unit if unit and unit not in ('%','°','°C') else unit
    assert option.endswith(suffix), (option,unit)
    number=option.removesuffix(suffix).replace('−','-')
    number=number.replace('×',' × ').replace('  ',' ')
    if number.endswith('π'): return float(number[:-1] or 1)*pi
    if '√' in number:
        coefficient,root=number.split('√')
        return float(coefficient or 1)*sqrt(float(root))
    if ' × 10' in number:
        coefficient,power=number.split(' × 10')
        return float(coefficient)*10**int(power.translate(str.maketrans('⁻⁰¹²³⁴⁵⁶⁷⁸⁹','-0123456789')))
    return float(Fraction(number))

def equivalent(x,y):
    if isinstance(x,tuple): return len(x)==len(y) and all(isclose(a,b) for a,b in zip(x,y))
    return isclose(x,y)

def verify(slot, q):
    if slot==6435:
        # Isotopes must have equal Z and different neutron counts, whatever the charge.
        alternatives=[tuple(map(int,re.findall(r'\d+',o))) for o in q['o']]
        assert len(set(alternatives))==4
        matches=[j for j,(z,n,_) in enumerate(alternatives) if z==12 and n!=12]
    else:
        unit,prediction=(CROSS_CHECKS if slot in CROSS_CHECKS else SOLUTIONS)[slot]
        values=[magnitude(o,unit) for o in q['o']]
        assert all(not equivalent(x,y) for j,x in enumerate(values) for y in values[:j]),slot
        matches=[j for j,x in enumerate(values) if equivalent(x,prediction)]
    assert matches==[q['a']],(slot,matches)
    return q['o'][matches[0]]


def check_mutations(slot, q):
    """A permutation must pass. Wrong keys and duplicate distractors must fail."""
    correct=q['a']
    others=[i for i in range(4) if i!=correct]
    assert verify(slot,dict(q,o=q['o'][::-1],a=3-correct))==q['o'][correct]
    duplicate=q['o'].copy()
    duplicate[others[0]]=duplicate[others[1]]
    for mutant in [dict(q,a=i) for i in others]+[dict(q,o=duplicate)]:
        try:
            verify(slot,mutant)
        except AssertionError:
            continue
        raise AssertionError(('accepted corrupt alternative',slot))
