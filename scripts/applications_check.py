"""Evaluate M17 using polynomial coefficients and P20 ratios from the stem."""
import math
import re


def quadratic(expression):
    terms = expression.replace(' ', '').replace('−', '-').replace('²', '^2')
    parts = re.findall(r'[+-]?[^+-]+', terms)
    assert ''.join(parts) == terms
    c = [0, 0, 0]
    for term in parts:
        k = 2 if term.endswith('x^2') else int(term.endswith('x'))
        raw = term.split('x')[0]
        c[k] += int(raw+'1' if raw in ('', '-', '+') else raw)
    return c


def assess(i, q):
    text = q['q']
    n = list(map(int, re.findall('[0-9]+', text)))
    if q['subject']=='Physics':
        if 'per unit area' in text:
            value = f'increases (about {n[1]} times)'
            skill = 'P20-O04.2'
        elif 'multiplied by' in text:
            value = f'{(math.sqrt(n[0]) if "speed" in text else n[0]):g}'
            skill = 'P20-O04.1'
        else:
            skill, value = concepts[i]
            assert q['o'][q['a']] == value
            return [skill, 'desk', value]
    else:
        k = 'M17-O01.'
        if i == 224:
            t = n[-1]
            skill, value = k+'1', 3*t*t-12*t+9
        elif 'velocity' in text:
            a,b,t = n
            skill, value = k+'1', 2*a*t+b
        elif 'acceleration' in text:
            a,t = n
            skill, value = k+'1', 6*a*t
        elif 'dA/dr' in text:
            skill, value = k+'2', f'{2*n[0]}π'
        elif i==5869:
            skill, value = k+'2', f'{2*n[0]*n[1]}π cm²/s'
        elif 'rectangle' in text.lower():
            side = n[0]/4
            skill = k+'5'
            value = f'{side:g} cm by {side:g} cm' if i==5868 else f'{side**2:g} m²'
        elif 'numbers add' in text:
            skill, value = k+'5', (n[0]/2)**2
        elif i==5867:
            x=next(t for t in range(-2,3) if 3*t*t-3==0 and 6*t>0)
            skill, value = k+'4', f'({x},{x**3-3*x})'
        else:
            c,b,a = quadratic(text.split('=')[1].split('.')[0])
            x = -b/(2*a)
            if i==5866:
                skill, value = k+'4', 'maximum' if a<0 else 'minimum'
            elif 'turning point' in text:
                skill, value = k+'3', x
            else:
                assert (a>0 and 'minimum' in text) or (a<0 and 'maximum' in text)
                skill, value = k+'4', (a*x+b)*x+c
        value = str(value).replace('-', '−').removesuffix('.0')
    opts = [v.replace('-', '−') for v in q['o']]
    assert len(set(opts))==4 and opts[q['a']]==value, (i, value, opts)
    return [skill,'calculated',q['o'][q['a']]]


concepts={}
for skill,entries in {
    '02.1':{268:'the random motion of molecules',2714:'the random motion of molecules',2721:'matter is made of moving particles',6056:'random molecular motion'},
    '02.2':{2717:'diffusion'},
    '02.3':{2715:'cohesive forces between the molecules of a liquid',2716:'adhesion between water and glass is greater than cohesion in water',2719:'adhesion and surface tension',2720:'cohesion is greater than adhesion'},
    '03.1':{2723:'molecules attract each other strongly'},
    '04.1':{269:'average kinetic energy',6058:'absolute temperature',6059:'1:1',6060:'is the same for all ideal gases'},
    '04.2':{119:'collisions of its molecules with the walls of the container',2713:'collisions of molecules with the walls of the container',2722:'collide with the walls and change momentum',6057:'molecular collisions with the walls'},
    '04.4':{2718:'gas',2725:'surface; at any temperature',2726:'a definite shape'}
}.items():
    concepts.update({i:('P20-O'+skill,v) for i,v in entries.items()})
