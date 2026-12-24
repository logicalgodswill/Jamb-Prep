"""Independent answer checks for wave three. Exact rational arithmetic."""
import re,json,sys
from fractions import Fraction as F

def assess(i,q):
    t=q['q']
    numbers=list(map(F,re.findall('[0-9]+(?:[.][0-9]+)?',t)))
    fixed={
        108:('P09-O02.1',F(20,50)),110:('P11-O04.1',F(10,4)*100*F(6,100)**2/2),
        246:('P09-O04.1','lubrication'),247:('P09-O02.1',F(15,30)),250:('P11-O02.2','stress divided by strain'),
        251:('P11-O02.2',200*10**9),2089:('P09-O04.1','lubrication'),2094:('P09-O03.1','roughening the surfaces'),
        2210:('P11-O01.1','the limit of proportionality is not exceeded'),
        5987:('P09-O02.1',F(20,50)),5988:('P09-O04.1','lubrication'),5989:('P09-O02.1',20),5990:('P09-O02.1',30),5991:('P09-O02.1',F(15,50)),
        5997:('P11-O02.1',500),5998:('P11-O02.1',10),5999:('P11-O02.2',4*10**10),6000:('P11-O02.1',14)}
    if i in fixed:s,v=fixed[i]
    elif 'rests on a rough' in t:s,v='P09-O02.1',numbers[0]*numbers[1]*numbers[2]
    elif 'just moves' in t:s,v='P09-O02.1',numbers[0]/numbers[1]/numbers[2]
    elif t.startswith('The normal reaction'):s,v='P09-O02.1',numbers[0]*numbers[1]
    elif 'inclined plane' in t:s,v='P09-O02.2',numbers[0]
    elif 'spring extends' in t:s,v='P11-O02.1',numbers[1]*100/numbers[0]
    elif 'spring of constant' in t:
        k,e=numbers
        if 'energy' in t:s,v='P11-O04.1',k*(e/100)**2/2
        else:s,v='P11-O02.1',k*e/100
    else:raise ValueError(t)
    opts=q['o']
    if isinstance(v,str):assert opts[q['a']]==v
    else:
        def val(o):
            a=o.replace(',','').replace(' ','').translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹','0123456789'))
            a=re.sub('(Pa|N/m|N|J)$','',a)
            if '×10' in a:
                x,y=a.split('×10')
                return F(x)*10**int(y)
            return F(a)
        values=list(map(val,opts))
        assert len(set(values))==4 and values[q['a']]==v,(i,values,v)
    return [s,'desk' if isinstance(v,str) else 'calculated',opts[q['a']]]
if __name__=='__main__':
    out=[assess(i,q) for i,q in enumerate(json.load(open(sys.argv[1]))['examSlots'][:6561]) if q['topic'] in ('Friction','Elasticity')]
    print(len(out),sum(s[1]=='calculated' for s in out))
