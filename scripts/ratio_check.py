"""M02 exact financial arithmetic and P16/C03 gas ratios."""
import re
from decimal import Decimal,ROUND_HALF_UP
from fractions import Fraction as F
from math import sqrt


def value(s):
    return F(s.replace('₦','').replace(',','').split()[0].rstrip('%'))


def assess(i,q):
    t=q['q'].removeprefix('Use T ≈ θ + 273 for Celsius temperature θ. ')
    n=list(map(F,re.findall(r'[0-9]+(?:\.[0-9]+)?(?:/[0-9]+)?',t.replace(',',''))))
    method='calculated'
    if q['subject']=='Mathematics':
        key,x=money(i,t,n)
        if isinstance(x,str):method='desk'
        sk='M02-O'+key
    elif i in theory:
        sk,x=theory[i]
        method='desk'
    elif q['subject']=='Physics':
        key,x=gas(i,t,n)
        sk='P16-O'+key
    else:
        sk,x=chem(i,t,n)
    if isinstance(x,str):
        assert q['o'][q['a']]==x,(i,x,q['o'])
    else:
        vals=list(map(value,q['o']))
        assert len(set(vals))==4,(i,vals)
        tolerance=0 if q['subject']=='Mathematics' else .05 if i==6028 else .005001
        matches=[j for j,v in enumerate(vals) if abs(v-x)<=tolerance]
        assert matches==[q['a']],(i,n,x,q['o'])
    return [sk,method,q['o'][q['a']]]


def money(i,t,n):
    fixed={5672:('03.2','4% decrease'),5681:('02.2','4.65≤L<4.75'),
           5694:('03.3','5:2'),5697:('03.3','16⅔ m/s')}
    if i in fixed:return fixed[i]
    if 'ratio' in t and 'Share' in t:
        total,*parts=n
        return '03.3',total*(parts[-1] if i==65 else max(parts))/sum(parts)
    if 'VAT' in t or 'Value added tax' in t:
        if i==5690:return '04.1',n[0]*100/(100+n[1])
        if i==5677:return '04.1',n[0]*(100+n[1])/100
        return '04.1',n[1]*(n[0]+(100 if i==66 else 0))/100
    if i==5691:return '04.2',100*n[2]/n[1]
    if 'significant' in t or i==5682:
        d=Decimal(n[0].numerator)/n[0].denominator
        place=-int(n[1]) if i==5682 else d.adjusted()+1-int(n[1])
        return ('02.2' if i==5682 else '02.1'),F(d.quantize(Decimal(1).scaleb(place),rounding=ROUND_HALF_UP))
    if i==5673:return '01.1',n[0]-n[1]
    if i==5674:return '01.1',n[0]/n[1]
    if i==5675:return '01.2',n[0]/n[1]
    if i==5678:return '01.2',n[0]+n[1]-n[2]
    if i==5679:return '01.2',n[0]*n[1]
    if i==5680:return '01.1',F(36,99)
    if i==5696:return '01.2',n[0]-n[1]
    if i==5684:return '03.2',n[0]*(100-n[1])*(100-n[2])/10000
    if i in (5685,5692):return '03.2',100*(n[1]-n[0])/n[0]
    if i==5687:return '03.3',n[0]*8/5
    if i==5688:return '03.3',6*n[0]/n[1]
    if i==5689:return '03.1',n[0]*(1+n[1]*n[2]/100)
    if i==5693:return '03.2',n[1]*100/(100-n[0])
    if i==5698:return '03.1',100*n[2]/n[0]/n[1]
    if 'interest' in t:
        p,r,y=n
        return '03.1',100*r/p/y if 'rate' in t else p*r*y/100
    if 'profit' in t:return '03.2',n[0]*(100+n[1])/100
    if 'loss' in t:return '03.2',n[0]*100/(100-n[1])
    if 'error' in t:return '03.4',100*abs(n[0]-n[1])/n[1]
    if i==5683:return '03.2',n[0]*(100-n[1])/100
    if 'discount' in t:return '03.2',n[1]*(100-n[0])/100
    if '% of' in t:return '03.2',n[0]*n[1]/100
    assert '+' in t
    return '01.1',sum(n)


theory={
    261:('P16-O01.1','−273 °C'),2510:('P16-O01.1','the pressure is inversely proportional to the volume'),
    3988:('C03-O04.2','hydrogen'),3989:('C03-O03.1','collide with the walls more frequently and with greater force'),
    3990:('C03-O03.1','the random motion of particles'),6283:('C03-O04.1','temperature'),
    6285:('C03-O04.1','volume'),6288:('C03-O04.2','Graham’s law'),
    6439:('C03-O02.1','Heat supplied to the ice changes its state'),
    6440:('C03-O02.1','Vapour bubbles can now persist against the lower external pressure')
}


def gas(i,t,n):
    if i==115:return '02.2',n[0]*(n[3]+273)/(n[1]+273)
    if i==6025:return '02.1',n[0]*n[1]/n[2]
    if i==6027:return '02.1',n[0]*n[1]/n[2]
    if i==6029:return '02.3',n[2]*(n[1]+273)/(n[0]+273)
    if i==6030:return '02.2',(n[1]+273)*n[2]/n[0]-273
    if i==6031:return '02.1',n[0]*n[2]/n[3]
    if 'constant volume' in t:return '02.3',n[1]*n[2]/n[0]
    if 'molar volume' in t:return '02.5',n[0]*n[1]
    if 'P₁' in t:return '02.4',n[0]*n[1]*n[4]/(n[2]*n[3])
    if 'constant pressure' in t:return '02.2',n[0]*(n[2]+273)/(n[1]+273)
    assert 'constant temperature' in t
    return '02.1',n[0]*n[1]/n[2]


def chem(i,t,n):
    if i==147:return 'C03-O06.3',n[0]/F('22.4')
    if i==6284:return 'C03-O06.1',n[0]+273
    if 'porous' in t:return 'C03-O06.2',n[0]*(n[2]/n[1])**2
    if 'times as fast' in t:return 'C03-O06.2',sqrt(n[1]/n[0])
    if 'vapour density' in t:return 'C03-O06.3',2*n[0]
    if 'density' in t:return 'C03-O06.3',n[0]/n[1]
    if 'partial pressure' in t:return 'C03-O06.4',n[0]*n[1]/100
    if 'R =' in t:return 'C03-O06.5',n[0]*n[1]*n[3]/n[2]
    if 'constant temperature' in t:return 'C03-O06.1',n[0]*n[1]/n[2]
    if 'constant pressure' in t:return 'C03-O06.1',n[0]*(n[2]+273)/(n[1]+273)
    p,t1,v,q,t2=n
    return 'C03-O06.1',p*v*t2/(q*t1)
