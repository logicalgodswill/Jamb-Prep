"""Exact coefficient comparisons for M16/M18 and explicit trigonometric rules."""
import re
from fractions import Fraction as F
from math import comb


def norm(t):
    return t.replace(' ','').replace('−','-').translate(str.maketrans(dict(zip('²³⁴⁵⁶',['^2','^3','^4','^5','^6']))))


def poly(s):
    s=norm(s).removeprefix('y=').removesuffix('+C').removesuffix('+c')
    m=re.fullmatch(r'(\d*)\((\d*)x([+-]\d+)\)(?:\^(\d+))?',s)
    c=[F(0)]*9
    if m:
        k,a,b,n=[int(x or 1) for x in m.groups()]
        for j in range(n+1):
            c[j]=k*comb(n,j)*a**j*b**(n-j)
    else:
        terms=re.findall('[+-]?[^+-]+',s)
        assert ''.join(terms)==s,s
        for v in terms:
            if 'x' in v:
                p,degree=v.split('x')
                c[int(degree.removeprefix('^') or 1)]+=F(p+'1' if p in ('','-','+') else p)
            else:
                c[0]+=F(v)
    return tuple(c)


def diff(c):
    return tuple(k*c[k] for k in range(1,len(c)))+(0,)


def at(c,x):
    return sum(v*x**k for k,v in enumerate(c))


def assess(i,q):
    t=q['q']
    d=q['topic']=='Differentiation'
    options=list(map(norm,q['o']))
    nums=list(map(int,re.findall(r'[0-9]+',t)))
    method='calculated'
    if i in (5861,5862,5863,5876,5877,5878,5879):
        key,ans={5861:('02.4','3cos(3x)-2sinx'),5862:('02.4','2sec^2(2x)'),
                 5863:('01.2','1/2'),5876:('01.2','4tanx-3sinx+C'),
                 5877:('01.3','1'),5878:('01.2','-cotx+C'),5879:('01.2','secx-2cotx+C')}[i]
        method='desk'
    elif 'sin' in t or 'cos' in t:
        trig='sin' if 'sin' in t else 'cos'
        neg=(trig=='cos')==d
        ans=('-' if neg else '')+(str(nums[0]) if nums else '')+('cos' if trig=='sin' else 'sin')+'x'+('' if d else '+c')
        key='02.4' if d else '01.2'
    elif 'limit' in t:
        square,root,x=nums
        assert square==root*root and x==root
        key,ans='01.1',str(x+root)
    elif d:
        c=poly(t.split('=')[1].split(' with')[0].split(' at')[0].rstrip('.'))
        deriv=diff(c)
        if 'gradient' in t:
            x=nums[-2] if 'point' in t else nums[-1]
            if 'point' in t:
                assert at(c,x)==nums[-1]
            key,ans='02.2',str(at(deriv,x))
        elif 'tangent' in t:
            x=nums[-1]
            slope=at(deriv,x)
            key,ans='02.3',(at(c,x)-x*slope,slope)+(0,)*7
            options=list(map(poly,options))
        else:
            key,ans='02.1',deriv
            options=list(map(poly,options))
    elif 'passes through' in t:
        slope,x,y=nums
        options=list(map(poly,options))
        key='01.4'
        ans=(y-F(slope,2)*x*x,0,F(slope,2))+(0,)*6
    else:
        area='area under' in t
        if i in (5871,5874):
            c,x,y=(poly('2x+1'),0,2) if i==5871 else (poly('3x²'),0,1)
        else:
            raw=re.split(r'∫|integral of|y =',t)[-1].split('dx')[0].split('from')[0].strip().strip('()')
            c=poly(raw)
            if 'from' in t:
                x,y=nums[-2:]
        if 'from' in t or i in (5871,5874):
            primitive=(0,)+tuple(F(v,j+1) for j,v in enumerate(c))
            assert not area or (x>=0 and all(v>=0 for v in c))
            key,ans='02.1' if area else '01.3',str(at(primitive,y)-at(primitive,x))
        else:
            key,ans='01.1',c
            options=[diff(poly(o)) for o in options]
    assert options[q['a']]==ans and len(set(options))==4,(i,ans,options)
    return [('M16-O' if d else 'M18-O')+key,method,q['o'][q['a']]]
