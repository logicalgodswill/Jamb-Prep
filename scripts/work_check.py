"""Check mechanical transfers with SI quantities."""
import math
import re

fixed={107:('P07-O06.3','1500 W'),244:('P07-O03.1','100 J'),245:('P08-O02.1','wind'),
       5982:('P07-O06.2','18 J'),5983:('P08-O02.1','wind'),5984:('P07-O06.1','60 J'),
       5985:('P07-O06.4','75%'),5986:('P07-O05.1','20 J')}

def assess(i,q):
    if i in fixed:
        skill,key=fixed[i]
        return [skill,'desk',key]
    t=q['q']
    a,b,*rest=map(float,re.findall(r'[0-9]+(?:[.][0-9]+)?',t))
    if 'work done' in t:k,x,u=61,a*b,' J'
    elif 'kinetic' in t:k,x,u=62,a*b*b/2,' J'
    elif 'potential' in t:k,x,u=62,a*b*rest[0],' J'
    elif 'machine does' in t:k,x,u=63,a/b,' W'
    elif 'crane' in t:k,x,u=63,a*b*rest[1]/rest[0],' W'
    elif 'efficiency' in t:k,x,u=64,100*b/a,'%'
    elif 'freely' in t:k,x,u=31,math.sqrt(2*a*b),' m/s'
    else:
        assert 'motor' in t
        k,x,u=63,b/a,' s'
    key=f'{x:g}{u}'
    assert q['o'].count(key)==1 and q['o'][q['a']]==key,(i,key,q)
    return [f'P07-O0{k//10}.{k%10}','calculated',key]
