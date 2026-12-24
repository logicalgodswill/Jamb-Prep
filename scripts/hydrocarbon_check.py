"""Reconstruct acyclic parent chains, homologues and combustion ratios."""
import re

prefixes='meth eth prop but pent hex hept oct non dec'.split()
subs=str.maketrans('0123456789','₀₁₂₃₄₅₆₇₈₉')
fixed={178:(21,'2-methylbutane'),179:(101,'ethene'),335:(11,'CₙH₂ₙ'),
       4743:(71,'5'),4762:(71,'9'),4767:(71,'2'),4772:(71,'3')}
for start,codes,keys in [
    (4747,[131]*5+[101,141,141,111,191,81],
     'mainly propane and butane|fuel for spark-ignition car engines|fuel for jet engines and lamps|fuel for many compression-ignition engines|road surfacing|decolourisation of bromine water|its resistance to knocking|large hydrocarbons|calcium carbide|a ring of six carbon atoms with delocalised electrons|but-2-ene'),
    (6384,[11,91,21,11,41,101],'CₙH₂ₙ₊₂|ethene|propane|C₃H₆|Propan-1-ol|Bromine water')
]:
    for j,(code,key) in enumerate(zip(codes,keys.split('|'),strict=True)):
        fixed[start+j]=(code,key)

def solve(t):
    if 'molecular formula' in t:
        name=t.split(' of ')[1].split()[0]
        n=prefixes.index(name[:-3])+1
        h=2*n+{'ane':2,'ene':0,'yne':-2}[name[-3:]]
        return 11,('C'+(str(n) if n>1 else '')+'H'+str(h)).translate(subs)
    if 'IUPAC' in t:
        left,right=t.split(' of ')[1].split('(CH₃)')
        a,b=left.count('C'),right.count('C')+1
        return 21,f'{min(a,b)}-methyl{prefixes[a+b-2]}ane'
    if 'contains' in t:
        c,h=map(float,re.findall(r'([0-9.]+)%',t))
        ratio=12*h/c
        assert abs(ratio-round(ratio))<.03
        return 51,'CH'+(str(round(ratio)).translate(subs) if ratio>1.5 else '')
    v=int(re.search(r'([0-9]+) cm³',t)[1])
    assert 'methane' in t or 'propane' in t
    return 102,f'{v*(2 if "methane" in t else 3)} cm³'

def assess(i,q):
    code,key=fixed[i] if i in fixed else solve(q['q'])
    assert q['o'].count(key)==1 and q['o'][q['a']]==key,(i,key,q['o'])
    return [f'C17-O{code//10:02}.{code%10}','desk' if i in fixed else 'calculated',key]
