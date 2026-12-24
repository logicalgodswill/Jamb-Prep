"""Independent numerical checks on the original P03 and C04 records."""
import math
import re


def assess(i, q):
    text = q['q']
    n = list(map(int, re.findall(r'\d+', text)))
    method = 'calculated'
    answer = None
    if q['subject'] == 'Physics':
        if i in (238, 5936):
            skill, answer = 'P03-O02.1', 'velocity'
        elif 'quantity' in text:
            name = text.split()[0]
            assert name in ('Work', 'Energy', 'Velocity', 'Displacement', 'Momentum', 'Acceleration')
            skill = 'P03-O02.1'
            answer = 'scalar' if name in ('Energy', 'Work') else 'vector'
        elif i == 5944:
            skill, target = 'P03-O03.3', math.degrees(math.atan2(n[1], n[0]))
        elif i == 5941:
            skill, answer = 'P03-O03.1', f'{n[0]-n[1]} N east'
        elif 'component' in text:
            vertical = 'vertical' in text
            skill = 'P03-O05.2' if vertical else 'P03-O05.1'
            target = n[0]*(math.sin if vertical else math.cos)(math.radians(n[1]))
        elif 'cars' in text or 'trains' in text:
            skill = 'P03-O04.1'
            target = abs(n[0] - (n[1] if 'cars' in text else -n[1]))
        elif 'boat' in text:
            skill, target = 'P03-O04.2', math.hypot(*n)
        elif 'opposite' in text:
            skill, target = 'P03-O03.1', abs(n[0]-n[1])
        elif i == 5939:
            theta = math.radians(n[2])
            skill, target = 'P03-O03.3', math.hypot(n[0]+n[1]*math.cos(theta), n[1]*math.sin(theta))
        else:
            assert 'right angles' in text or i == 5938, text
            skill, target = 'P03-O03.2', math.hypot(*n)
        if answer is None:
            def evaluate(o):
                v = o.split()[0].rstrip('°')
                return float(v[:-2])*math.sqrt(3) if v.endswith('√3') else float(v)
            values = list(map(evaluate, q['o']))
            assert len(set(values)) == 4
            answer, = [o for o in q['o'] if abs(evaluate(o)-target) < .051]
        elif i != 5941:
            method = 'desk'
    elif i == 153:
        skill, answer = 'C04-O21.1', f'{n[1]-2} and {n[0]-4}'
    elif i in (6307,6310):
        skill = 'C04-O20.1'
        answer = '1/'+str(2**(3 if i==6307 else n[1]//n[0]))
    elif 'half-life' in text:
        x,y,z = n
        if 'decays to' in text:
            skill = 'C04-O20.2'
            periods = 0
            while x > y:
                x /= 2
                periods += 1
            assert x == y and z % periods == 0
            answer = f'{z//periods} hours'
        else:
            skill = 'C04-O20.1'
            assert z % x == 0
            for _ in range(z//x):
                y /= 2
            answer = f'{y:g} g'
    elif 'mass number' in text and 'emits' in text:
        mass,charge,alpha,*beta = n
        skill = 'C04-O21.1'
        answer = f'{mass-4*alpha} and {charge-2*alpha+sum(beta)}'
    else:
        skill, answer = CONCEPT[i]
        method = 'desk'
    assert len(set(q['o'])) == 4 and q['o'][q['a']] == answer, (i, answer, q)
    return [skill, method, answer]


# Expected chemical concepts. Structural assertions guard against later key drift.
CONCEPT = {}
for code, entries in {
    '13.1':{4139:'ionic',4140:'polar covalent',4141:'covalent',4142:'metallic',4144:'ionic',4145:'metallic',4146:'covalent (double bond)',4147:'ionic',4157:'attraction between positive ions and a sea of delocalised electrons',4159:'sodium hydroxide',6295:'oppositely charged ions',6296:'sharing electron pairs',6299:'NaCl',6300:'non-polar covalent'},
    '13.2':{151:'coordinate (dative) covalent bond',4143:'both bonding electrons come from nitrogen',4160:'one atom supplies both electrons of the shared pair',6420:'NH₄⁺'},
    '13.3':{4156:'relatively high boiling point of water',4158:'weak attractive forces between molecules'},
    '15.1':{4155:'sodium chloride',4161:'each carbon atom is covalently bonded to four others in a giant lattice'},
    '16.1':{317:'carbon(IV) oxide',4151:'linear',4152:'linear',4153:'linear'},
    '16.2':{152:'pyramidal',4148:'tetrahedral',4149:'pyramidal',4150:'non-linear (V-shaped)',4154:'tetrahedral',6297:'tetrahedral',6298:'Tetrahedral'},
    '17.1':{4170:'changes in the nucleus',4168:'not'},
    '19.1':{318:'gamma rays',4165:'gamma rays',4166:'helium nuclei',4167:'beta particles',6308:'helium-4'},
    '21.1':{6309:'increases by 1',6311:'Alpha',6312:'increases by one'},
    '22.1':{4169:'sterilising medical equipment',4171:'the decay of a radioactive isotope with a known half-life'}
}.items():
    CONCEPT.update({i:('C04-O'+code,v) for i,v in entries.items()})
