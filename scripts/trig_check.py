"""Cross-check trig keys against independent numerical values in degrees."""
import math
import re

def value(text):
    text=text.split()[0].rstrip('°').replace('−','-')
    def part(t):
        if '√' not in t:return float(t)
        a,b=t.split('√')
        return float(a+'1' if a in ('','-') else a)*math.sqrt(float(b))
    a,_,b=text.partition('/')
    return part(a)/part(b or '1')

def result(t):
    n=list(map(int,re.findall('[0-9]+',t)))
    if 'exact value' in t:
        fn=next(f for f in ('sin','cos','tan') if f in t)
        return 21,getattr(math,fn)(math.radians(n[0]))
    if 'bearing' in t:return 41,(n[0]+180)%360
    if 'elevation' in t:return 31,n[0]*math.tan(math.radians(n[1]))
    if 'hypotenuse' in t:
        a,b,h,opp=n
        adj=a+b-opp
        return 11,opp/h if 'sin' in t else adj/h if 'cos' in t else opp/adj
    a,b,c=n
    if 'area' in t:return 51,a*b*math.sin(math.radians(c))/2
    if 'cosine rule' in t:return 53,a*a+b*b-2*a*b*math.cos(math.radians(c))
    assert 'ABC' in t
    return 52,a*math.sin(math.radians(c))/math.sin(math.radians(b))

fixed={87:(31,'20√3 m'),88:(41,'037°'),222:(21,'1/2')}
for i,(code,key) in enumerate(zip('21 11 51 51 61 52 53 53 41 61 31 11 12 11 11'.split(),
        '−1/2|5/13|20|35√3/4 cm²|180°|8√2 cm|√57 cm|78°|067°|2 and 120°|20/√3 m|4/5|30° and 150°|3/5|sin²θ+cos²θ=1'.split('|'),strict=True)):
    fixed[5843+i]=(int(code),key)

def assess(i,q):
    if i in fixed:code,key=fixed[i]
    else:
        code,x=result(q['q'])
        values=list(map(value,q['o']))
        assert len(set(round(v,7) for v in values))==4,(i,values)
        index,=[j for j,v in enumerate(values) if math.isclose(v,x,abs_tol=1e-7)]
        key=q['o'][index]
    assert key==q['o'][q['a']],(i,key,q)
    return [f'M15-O{code//10:02}.{code%10}','desk' if i in fixed else 'calculated',key]
