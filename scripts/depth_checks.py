"""Phase 4 candidate substitution tests, indexed by append-only exam slot.

These use inputs from the fingerprinted stems, never the supplied key. Tests
are local mathematical evidence, not moderation or a measure of difficulty.
"""
from math import isclose as eq, sqrt, hypot, tan, radians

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
