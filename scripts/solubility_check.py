"""Use decimal school rounding once, after the unrounded mole calculation."""
from decimal import Decimal, ROUND_HALF_UP
import re

fixed={158:(31,'90 g'),159:(81,'milk'),323:(11,'saturated'),
       6325:(32,'0.40 mol dm⁻³'),6326:(71,'Tyndall effect'),6327:(81,'emulsion colloid'),
       6328:(32,'40'),6329:(11,'contains the maximum dissolved solute in equilibrium with undissolved solute'),
       6330:(71,'Colloids scatter a beam of light')}
for i,(code,answer) in enumerate(zip('81 81 61 81 81 81 81 61 81 51 11 41 71'.split(),
        'a colloid|a suspension|a true solution|a colloid|a suspension|a colloid|a suspension|a true solution|a colloid|an organic solvent such as dry-cleaning fluid|supersaturated|increases|colloids'.split('|'),strict=True)):
    fixed[4260+i]=(int(code),answer)

def number(x):
    return format(x.normalize(),'f')

def calculate(t):
    n=list(map(Decimal,re.findall('[0-9]+(?:[.][0-9]+)?',t)))
    if 'crystallises' in t:
        hot,_,_,cold,_,_,water=n[:7]
        loss=(hot-cold)*water/100
        return 21,number(loss)+' g',f'Assume no evaporation and anhydrous crystals. The solubility falls by {hot} − {cold} = {hot-cold} g per 100 g water. Scale by {water}/100 to obtain {number(loss)} g.'
    if 'saturates' in t:
        temp,s,_,water=n
        return 31,number(s*water/100)+' g',f'At {temp} °C each 100 g of solvent holds {s} g. Scale by the mass of water, not solution. {s} × {water}/100 = {number(s*water/100)} g.'
    if 'saturated solution contains' in t:
        grams,m=n
        return 32,number(grams/m)+' mol/dm³',f'Divide the mass dissolved in one dm³ of saturated solution by molar mass. {grams} ÷ {m} = {number(grams/m)} mol, giving {number(grams/m)} mol/dm³.'
    assert 'contained in' in t
    volume,c,m=n
    v=volume/1000
    amount=v*c
    exact=amount*m
    rounded=exact.quantize(Decimal('0.01'),rounding=ROUND_HALF_UP)
    key=number(rounded)+' g'
    feedback=f'Convert {volume} cm³ to {number(v)} dm³. Amount = {c} × {number(v)} = {number(amount)} mol. Mass = {number(amount)} × {m} = {number(exact)} g.'
    if rounded!=exact:feedback+=f' Round only now to obtain {key}.'
    return 32,key,feedback

def assess(i,q):
    if i in fixed:code,key=fixed[i]
    else:
        code,key,feedback=calculate(q['q'])
        assert feedback==q['e'],i
    assert q['o'].count(key)==1 and q['o'][q['a']]==key,(i,q,key)
    return [f'C07-O{code//10:02}.{code%10}','desk' if i in fixed else 'calculated',key]
