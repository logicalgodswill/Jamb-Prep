"""Solve historical inequalities via signed tests including every boundary."""
import re
from fractions import Fraction as F
from operator import lt,gt,le,ge
from applications_check import quadratic

ops={'<':lt,'>':gt,'≤':le,'≥':ge}


def parts(text):
    return re.split('([<>≤≥])',text.replace(' ','').replace('−','-'))


def holds(expression,x):
    for alternative in expression.split('or'):
        t=parts(alternative.removesuffix(' only'))
        values=[x if v=='x' else F(v) for v in t[::2]]
        if all(ops[op](p,r) for op,p,r in zip(t[1::2],values,values[1:])):
            return True
    return False


def assess(i,q):
    t=q['q'].replace('−','-').rstrip('.')
    opts=q['o']
    mode='calculated'
    if i==5780:
        k,v='02.1','A solid line y=2x−1'
        mode='desk'
    elif 5781<=i<=5783:
        k='02.2'
        def valid(x,y):
            if i==5781:
                return 2*x-1==y==-x+5
            if i==5782:
                return 2*x-1<=y<-x+5
            return y==-x+5
        v,=[o for o in opts if valid(*map(int,re.findall('-?[0-9]+',o.replace('−','-'))))]
    elif 'integers satisfy' in t:
        k='01.2'
        expr=t.split('satisfy ')[1].rstrip('?')
        low,_,_,_,high=parts(expr)
        v=str(sum(holds(expr,x) for x in range(int(low),int(high)+1)))
    elif 'integer x' in t:
        k='01.2'
        expr=re.split('satisfying |which ',t)[1].rstrip('?')
        a,b,c=map(int,re.findall('-?[0-9]+',expr.replace(' ','')))
        op=ops[parts(expr)[1]]
        candidates=[x for x in range(-100,101) if op(a*x+b,c)]
        v=str((max if 'largest' in t else min)(candidates)).replace('-','−')
    else:
        expression=t.split('which ')[-1].removeprefix('Find the solution of ').removeprefix('Solve ').replace('3(2x-1)','6x-3')
        left,op,right=parts(expression)
        c,b,a=quadratic(left)
        c-=int(right)
        k='01.3' if a else '01.1'
        # A polynomial and all candidate interval predicates are constant in sign
        # between successive roots and option boundaries. Include the endpoints.
        if a:
            disc=b*b-4*a*c
            r=int(disc**0.5)
            assert r*r==disc
            roots={F(-b+r,2*a),F(-b-r,2*a)}
        else:
            roots={F(-c,b)}
        for s in opts:
            roots.update(map(F,re.findall(r'-?\d+(?:/\d+)?',s.replace('−','-'))))
        p=sorted(roots)
        tests=p+[p[0]-1,p[-1]+1]+[(x+y)/2 for x,y in zip(p,p[1:])]
        target=[ops[op](a*x*x+b*x+c,0) for x in tests]
        outcomes=[[holds(s,x) for x in tests] for s in opts]
        assert outcomes.count(target)==1,(i,outcomes)
        v=opts[outcomes.index(target)]
    assert opts[q['a']]==v,(i,v,opts)
    return ['M07-O'+k,mode,v]
