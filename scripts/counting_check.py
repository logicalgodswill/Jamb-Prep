"""Replay the historical M22–23 keys with exact fractions and finite sample spaces."""
from collections import Counter
from fractions import Fraction as F
from itertools import product
from math import comb, factorial, perm, prod
import re


def derive(i, text):
    n = list(map(int, re.findall('[0-9]+', text)))
    if i in (5913,5914):
        return (1, perm(7,2)) if i==5913 else (2, comb(10,3))
    if i in (5918,5919):
        adjacent = 2*factorial((6 if i==5918 else 7)-2)
        return 5, adjacent if i==5918 else factorial(6)-adjacent
    if 'letters' in text:
        word, = re.findall('[A-Z]{3,}', text)
        return 4, factorial(len(word))//prod(factorial(m) for m in Counter(word).values())
    if 'round table' in text or 'circular table' in text:
        count = n[0] if n else 5
        return 3, factorial(count-1)
    if 'books' in text:
        return 1, factorial(n[0])
    if 'committee' in text:
        size,men,women,m,w = n
        assert size==m+w
        return 2, comb(men,m)*comb(women,w)
    if 'prefects' in text or 'digit' in text:
        return (2,comb(n[1],n[0])) if 'prefects' in text else (1,perm(n[1],n[0]))
    if 'shake hands' in text:
        return 2, sum(range(n[0]))
    if re.match(r'Find [0-9]+[PC]',text):
        return (1,perm(*n)) if 'P' in text else (2,comb(*n))
    if i==5923:
        return 1, F(n[1],n[0])
    if i in (5921,5924,5925,5926):
        x,*tail = map(F,re.findall(r'0\.\d+',text))
        if i==5921:
            return 4,x*tail[0]
        if i==5926:
            return 6,1-x
        return 3,x+tail[0]-(tail[1] if len(tail)>1 else 0)
    if 'dice' in text:
        return 2,F(sum(x+y==n[0] for x,y in product(range(1,7),repeat=2)),36)
    if 'die' in text:
        if i==5927:
            return 3,F(len({2,4,6}|{5,6}),6)
        faces={'multiple of 3':[3,6],'even number':[2,4,6],'number less than 3':[1,2],
               'greater than 4':[5,6],'prime number':[2,3,5],'number 6':[6]}
        hits,=[v for k,v in faces.items() if k in text]
        return 2,F(len(hits),6)
    if 'without replacement' in text:
        count = n[0] if 'red' in text.split('both')[-1] else n[1]
        return 5,F(comb(count,2),comb(sum(n),2))
    if 'white or black' in text:
        return 3,F(n[0]+n[1],sum(n))
    if 'coin' in text:
        space=list(product('HT',repeat=n[0]))
        return 6,F(sum('H' in row for row in space),len(space))
    if '52-card pack' in text:
        ranks={'king':4,'ace':4,'picture card':12,'heart':13,'red card':26}
        count,=[v for k,v in ranks.items() if k in text]
        return 2,F(count,52)
    x,y=F(*n[:2]),F(*n[2:])
    if 'mutually exclusive' in text:
        assert x+y<=1
        return 3,x+y
    assert 'independent' in text
    return (4,x*(1-y)+(1-x)*y) if 'exactly one' in text else (4,x*y)


def assess(i,q):
    k,value=derive(i,q['q'])
    options=list(map(F,q['o']))
    assert len(set(options))==4 and options[q['a']]==value,(i,value,options)
    prefix='M23' if q['topic']=='Probability' else 'M22'
    return [f'{prefix}-O01.{k}','calculated',q['o'][q['a']]]
