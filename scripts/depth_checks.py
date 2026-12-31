"""Phase 4 candidate substitution tests, indexed by append-only exam slot.

These use inputs from the fingerprinted stems, never the supplied key. Tests
are local mathematical evidence, not moderation or a measure of difficulty.
"""
from decimal import Decimal, ROUND_HALF_UP
from math import sin, cos, isclose as eq, sqrt, hypot, tan, radians

FIRST=7072
TESTS=[
    # Mechanics. Substitute a candidate into the measured constraints.
    lambda r: eq(10**2*r/100,6**2*.25),
    lambda f: eq(f*40/50,12**2),
    lambda v: eq(15*v,90+60+15*12),
    lambda r: eq(10*4-r*4,2*(9-3)),
    lambda n: eq(n+25*.6,6*10),
    lambda v: abs(9*v-35)<.05*9,
    lambda a: eq(15+a*(7-2),0),
    lambda h: eq(2*10*h,(10*6/2)**2),
    lambda f: eq((20-f)/2,f/3),
    lambda m: eq(m*3,(m+2)*1.8),
    lambda k: eq(sqrt((50-k)/50),.6),
    # Instruments and thermal measurements.
    lambda rho: eq(51+6/rho,75),
    lambda t: eq(1.2+6*t/2,6.6),
    lambda t: eq(20*t-.03,1.57),
    lambda w: eq(2+w*(17-2)/6,12),
    lambda rho: eq(12-(12-7)*rho/1000,8),
    lambda t: eq((72-t)/(25-10),(t-54)/(40-25)),
    lambda flux: eq(.30*flux+18,90),
    lambda k: eq(12/(.02/.4),9/(.03/k)),
    # Electricity and magnetism.
    lambda b: eq(.012+b*.05*3,.042),
    lambda f: eq(f*2/6,3*.5),
    lambda f: eq(f/(4*.5),sqrt(500**2-300**2)),
    lambda v: v<55 and eq(hypot(30,55-v),50),
    # Charge, electron, mass and mole balances.
    lambda n: eq(8*(13-10)+n*(8-10),0),
    lambda e: eq(5+e/2,8),
    lambda x: eq(24*(80-x)+25*20+26*x,2450),
    lambda n: eq(n,(14-7)+(4-2)),
    lambda x: eq(50*(1-x/100)*12/20,24),
    lambda x: eq(x*8/14,96/42),
    lambda n: eq(180.2+n*44/1000,182.4),
    lambda v: eq((50-v)*2,20*4),
    lambda m: eq(m/(56*.75),min(.5*2,1.2*2/3)),
    # 14 protons by oxygen and hydrogen balance. Match net charges.
    lambda s: eq(-2+2*(s-14)+14,6+3*(s-14)),
    lambda n: eq(n/.30,2+2*3),
    lambda t: eq(-72+.18*t,0),
    lambda r: eq((44-38)*r+8,26),
    lambda e: eq(55-e,-35),
    lambda h: eq(round(100*(2*28-h)/(2*28),1),85.7),
    # Statistics and applied mathematics.
    lambda x: eq((6+2*(24-x)+3*x)/30,2.2),
    lambda n: eq(20+10*(20-n)/16,25),
    lambda m: eq((m-30)*(20-16),(40-m)*(20-8)),
    lambda m: eq(32+(m-15)*(52-32)/10,40),
    lambda p: abs(.9*p-(24+60)/2)<.045,
    lambda p: eq(1.25*(100-p),100),
    lambda n: eq((2*n*n-n)-(2*(n-1)**2-(n-1)),41),
    lambda s: eq(s+12*(1-18/12)**3,12),
    # For sum s the first row gives x=11-s and y=2s-11.
    lambda s: eq(11-s+3*(2*s-11),13),
    lambda y: eq(y,max(60*x-3*x*x-100 for x in range(9))),
    lambda b: b>2 and eq(b*b-4*b+8,13),
    lambda h: abs(h-80/(1/tan(radians(30))-1/tan(radians(60))))<.5,
]

def verify_depth(slot,q):
    test=TESTS[slot-FIRST]
    values=[float(o.replace('−','-')) for o in q['o']]
    assert len(set(values))==4 and [j for j,x in enumerate(values) if test(x)]==[q['a']],slot
    return q['o'][q['a']]

# Circuits, experiments, thermochemistry and set membership. Reverse each
# proposed result through the constraints or enumerate the feasible cases.
TESTS.extend([
    lambda p: eq(sqrt(6*p)*(1+2*(1/3+1/6)),12),
    lambda ratio: eq(4*ratio,3),
    lambda e: eq((e-1.20)*75,1.5*18),
    lambda i: eq(.02*i/6,1.8/90),
    lambda u: eq((1.45-u)/.3,(u-1.15)/.3),
    lambda q: eq(q/120+2*.75,2.4+.6),
    lambda i: eq(240*i,3*60-60),
    lambda r: eq(r/(r+.5),.8),
    lambda x: x>11 and eq(hypot(8,11-x),10),
    lambda e: eq(e/12,3*2-1*4),
    lambda l: eq(l*1.5,9*30),
    lambda l: l>12 and eq(1/(l-12)+1/12,1/3),
    lambda pct: eq(2.20/(1+pct/100)*965*63.5/(2*96500),.635),
    lambda a: eq((a-16)-18,-2),
    lambda e: eq(e+5,10-1) and e<5,
    lambda v: eq(5.5-v,4-.8),
    lambda z: eq(z+4-1,92),
    lambda k: eq(k,float((Decimal(69300)/7200).quantize(Decimal(".01"),rounding=ROUND_HALF_UP))),
    lambda e: eq(e*10,.08*930),
    lambda v: eq(sqrt(v/100),3),
    lambda v: eq(v*2e-26*5e-10,5e-35),
    lambda h: eq(950-(h-8*(990-950))/10,930),
    lambda h: eq((60-2*h)*1.2,60),
    lambda f: eq(f+.06+(.30-.06)*.5,.30),
    lambda v: eq(v*2*4/4,2**3),
    lambda e: eq(e*1000/.002,80e6/2),
    lambda d: eq(26-d,hypot(12-6,8)),
    lambda length: eq(length*1.5,hypot(45,60)),
    lambda t: eq((273+t)/300,(273+27)/240),
    lambda l: eq(.12*l*1000/60,160-40),
    lambda pct: eq(pct,round(100*((1+2e-5*50)**2-1),2)),
    lambda alpha: eq(500*(1+alpha*1e-4*40)-8,502),
    lambda loss: eq((loss+40*10*12)/15,500),
    lambda p: eq(p*1000/.7,1000*.5*10*12),
    lambda s: eq(2*12*s/200,3.6),
    lambda b: eq(sin(radians(b))*sqrt(18),-3) and eq(cos(radians(b))*sqrt(18),-3),
    lambda g: eq((48-g)/60,30/100) and 15<=.25*60,
    lambda n: eq(1.6/(16*n),.2/4),
    lambda c: eq(.020*c,.024*.1),
    lambda mass: eq(mass/40,2*4.8/24),
    lambda e: eq(e,max(a-b for a in (.80,.34,-.76) for b in (.80,.34,-.76))),
    lambda m: eq(2*m/44,168/84),
    lambda m: eq(m/74,250*.8/100),
    lambda x: eq(x-1-2,0),
    lambda v: eq(v/(24*.25)+1,3),
    lambda n: eq(n+1,25),
    lambda e: eq(4800+e*1000/8.3,7200),
    lambda n: eq(n,len(set(range(4,20,4))&set(range(6,20,6)))),
    lambda n: eq(n,sum(x%3!=0 and x%5!=0 for x in range(1,31))),
    lambda n: eq(n,len(set(range(18))&(set(range(18))|set(range(13,24))))),
    lambda n: eq(n+54+18,120),
    lambda k: k>0 and eq(k**2,4*9*16),
    lambda p: eq(p,800*(1-((20-30)/20)**2)),
    lambda n: eq(n,len([y for y in range(8) if 2<=y<7-2])),
    lambda s: eq(s,sum(range(-3,3))),
    lambda x: eq(x+36,180-x),
    lambda x: eq(x*2,180-68),
])

# For a six-carbon tree of diameter three bonds, every vertex outside
# the central edge is a terminal neighbour. Count unordered branch splits.
def four_chain_hexanes():
    return sum(1 for left in range(1,4) for right in range(left,4)
               if left+right+2==6)

TESTS.extend([
    lambda d: 0<d<=12 and eq(sqrt(6**2-(d/2)**2)+sqrt(8**2-(d/2)**2),10),
    lambda length: eq(hypot(length/2,5),13),
    lambda y: eq(abs(12+4*y-5),abs(12+4*y-35)),
    lambda n: int(str(int(n)),5)==int('231',4)+int('12',4),
    lambda n: eq(sum(5/9**k for k in range(1,16))*n,5),
    lambda t: t==next(i for i in range(6,60,18) if i%12==0),
    lambda r: eq(r,len(range(10,35))),
    lambda n: eq(n,sum(i*i<=50 for i in range(-50,51))),
    lambda n: eq(n,sum(isinstance(x,frozenset) and x.issubset({1,2,frozenset({1,2})})
                      for x in (1,2,frozenset({1,2})))),
    lambda k: eq(3*2+k,2**2+5),
    lambda x: eq(25-x*x,49-(8-x)**2),
    lambda d: eq(d/(2*14*(22/7)),270/360),
    lambda area: eq(area*4/3+7**2*22/7,14**2*22/7),
    lambda n: eq(n,format(45,'06b').count('0')),
    lambda n: eq(n+17+24,70),
    lambda m: eq(m-2*(14-8),(8+14)/2),
    lambda s: eq((s*s+4**2)*5,100),
    lambda term: eq(12*(term/12)**3,-96),
    lambda a: eq((a+1)**2-(a-1)**2,28),
    lambda k: k==next(i for i in range(1,181) if sqrt(180*i).is_integer()),
    lambda cost: eq(cost,(960+1140)/5),
    lambda c: eq(c*3+180,780),
    lambda t: eq(120*(70-t),80*(t-20)),
    lambda gauge: eq(gauge+85,180+100),
    lambda t: eq(12*2**((t-20)/10),96),
    lambda rate: eq(.9-30*.5*rate,.3),
    lambda t: eq(t*1.5,24),
    lambda x: eq(.6*(1+x/100)/270,1/300),
    lambda m: eq((.1+m)*8.30*300/2,249),
    lambda f: eq((90*0+60*2+f*4)/(90+60+f),1),
    lambda i: eq(i*i*60,(240*sqrt(2))**2/(2*60)),
    lambda h: eq(.3*h/3,.4*2),
    lambda n: n==four_chain_hexanes(),
])

# Air pretreatment, thermal data, power strokes, tube losses, tare,
# real-image geometry and the dissolved oxygen budget.
TESTS.extend([
    lambda v: eq(v+10000*(.02+.0004),10000),
    lambda energy: eq(40+energy/30,160),
    lambda strokes: eq(2*strokes*60/15,2400),
    lambda heat: eq(heat/.99,50000*.002*3),
    lambda net: eq(net+2*45,(72+45)+(54+45)),
    lambda f: eq(f*(4+1)**2,100*4),
    lambda grams: eq(grams*1000+4*5000,6*5000),
])
