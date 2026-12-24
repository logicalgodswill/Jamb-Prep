"""Charge balance for school oxidation numbers with explicit peroxide exception."""
# (sum of known contributions, number of target atoms, net charge)
charges=[
    (1-4*2,1,0),(2-7*2,2,0),(2-4*2,1,0),(3,1,0),
    (1-3*2,1,0),(-2*2,1,0),(-3*2,2,0),(-2*2,1,0),
    (1-2,1,0),(2,2,0),(1-3*2,1,0),(-2*2,1,0),
    (2-3*2,2,0),(1-4*2,1,0),(4,1,1),(-4*2,1,-2)]
names=['iron(II) chloride','iron(III) chloride','copper(II) oxide','copper(I) oxide',
       'lead(IV) oxide','tin(II) chloride','iron(III) oxide','potassium tetraoxomanganate(VII)',
       'sodium trioxocarbonate(IV)','potassium trioxonitrate(V)','sodium trioxosulphate(IV)',
       'potassium chlorate(V)','sodium dioxonitrate(III)','potassium heptaoxodichromate(VI)']
keys={166:(7,'CuSO₄ (Cu²⁺ ions)'),326:(1,'loss of electrons'),4424:(7,'Cu²⁺'),4425:(7,'Sn²⁺'),
      4426:(1,'loss of electrons'),4427:(1,'gain of electrons or decrease in oxidation number'),
      4428:(9,'a reducing agent such as iron(II) sulphate'),4429:(9,'oxidises iron(II) to iron(III)'),
      4430:(2,'Fe²⁺ → Fe³⁺ + e⁻'),4431:(9,'acidified potassium dichromate(VI)'),
      6342:(1,'gain of electrons'),6343:(2,'oxidised'),6344:(7,'accepts electrons and is reduced'),
      6345:(6,'Cu²⁺'),6347:(7,'donates electrons and is oxidised')}


def assess(i,q):
    method='desk'
    if i in keys:
        k,v=keys[i]
    elif 4410<=i<=4423:
        k,v=8,names[i-4410]
    else:
        k=4
        method='calculated'
        s,n,z=charges[{165:1,6346:2}.get(i,i-4394)]
        assert (z-s)%n==0
        v=f'{(z-s)//n:+d}'.replace('-','−')
    assert q['o'][q['a']]==v,(i,q['o'],v)
    return [f'C10-O{k:02}.1',method,v]
