"""Check the evidence behind topic acceptance and reviewed practice."""
from instrument_check import assess as instruments
from ray_check import assess as rays
from wave_check import assess as acoustic
from machine_check import assess as machines
from measurement_check import assess as measurement
from gas_check import assess as gases
from modern_check import assess as modern
from electronics_check import assess as electronics
from induction_check import assess as induction
from static_check import assess as static_field
from capacitor_check import assess as capacitors
from cell_check import assess as cells
from magnet_check import assess as magnets
from light_check import assess as light
from hydrocarbon_check import assess as hydrocarbons
from ac_check import assess as ac
from current_check import assess as circuits
from electro_check import assess as electrolysis
from acid_check import assess as acids
from equilibrium_check import assess as equilibrium
from plane_solid_check import assess as geometry
from solubility_check import assess as solubility
from work_check import assess as work
from trig_check import assess as trigonometry
from coordinate_check import assess as coordinates
from polynomial_gravity import assess as polynomial_gravity
from powers_motion_mole import assess as three_units
from science_check import assess as science
from applications_check import assess as applications
from counting_check import assess as counting
from transfer_check import assess as transfer
from calculus_check import assess as calculus
from vapour_rates_check import assess as rates
from temperature_check import assess as temperature
from inequality_check import assess as inequalities
from redox_check import assess as redox
from ratio_check import assess as ratios
from sets_check import assess as sets
from math_check import assess as stats, topics
from physics_check import assess as thermal
from variation_check import assess as sequences, topics as algebra
from pressure_check import assess as fluids
from mechanics_check import assess as mechanics
from binary_check import assess as matrices, topics as matrix_topics

calculators={name:method for method,names in (
    (instruments,('Optical instruments','Dispersion of light and electromagnetic spectrum')),
    (rays,('Reflection of light','Refraction of light')),
    (acoustic,('Waves','Propagation of sound waves','Characteristics of sound waves')),
    (machines,('Simple machines',)),
    (measurement,('Measurements and units',)),
    (gases,('Non-metals and their compounds',)),
    (modern,('Elementary modern physics',)),
    (electronics,('Introductory electronics',)),
    (induction,('Electromagnetic induction',)),
    (static_field,('Electrostatics',)),
    (capacitors,('Capacitors',)),
    (cells,('Electric cells',)),
    (magnets,('Magnets and magnetic fields',)),
    (light,('Light energy',)),
    (hydrocarbons,('Organic compounds: nomenclature and hydrocarbons',)),
    (ac,('Simple a.c. circuits',)),
    (circuits,('Current electricity','Electrical energy and power')),
    (electrolysis,('Conduction of electricity through liquids and gases','Electrolysis and electrochemical cells')),
    (acids,('Acids, bases and salts',)),
    (equilibrium,('Equilibrium of forces',)),
    (geometry,('Euclidean geometry and construction','Mensuration')),
    (solubility,('Solubility, solutions and colloids',)),
    (work,('Work, energy and power',)),
    (trigonometry,('Trigonometry',)),
    (coordinates,('Coordinate geometry',)),
    (polynomial_gravity,('Gravitational field','Energy changes','Polynomials, factor/remainder theorems and simultaneous equations')),
    (three_units,('Indices, logarithms and surds','Motion','Chemical combination and the mole')),
    (science,('Scalars and vectors','Chemical bonding and shapes of molecules','Nuclear chemistry')),
    (applications,('Application of differentiation','Structure of matter and kinetic theory')),
    (counting,('Permutation and combination','Probability')),(transfer,('Heat transfer','Chemical equilibria')),
    (calculus,('Differentiation','Integration')),(rates,('Vapours','Rates of chemical reaction')),
    (temperature,('Temperature and its measurement','Thermal expansion')),(inequalities,('Inequalities',)),(redox,('Oxidation and reduction',)),
    (ratios,('Fractions, decimals, approximations and percentages','Gas laws','Kinetic theory of matter and gas laws')),
    (sets,('Sets and Venn diagrams',)),(stats,topics),(thermal,('Quantity of heat','Change of state')),
    (matrices,matrix_topics),(mechanics,('Friction','Elasticity')),
    (sequences,algebra),(fluids,('Pressure','Liquids at rest'))
) for name in names}

def validate(data, pool, read, digest):
    from application_evidence import SOLUTIONS, CROSS_CHECKS, verify, check_mutations
    from depth_checks import FIRST, TESTS, verify_depth
    rows=read('topic-review.csv')
    reviews={r['ID']:r for r in rows}
    assert len(rows)==len(reviews)
    skills={r['ID'] for r in read('subskills.csv')}
    slots=data['examSlots']
    positions={q['id']:i for i,q in enumerate(slots)}
    applied=set()
    passes=read('second-pass.csv')
    second={r['ID']:r for r in passes}
    assert len(second)==len(passes)
    for r in read('direct-desk.csv'):
        k=r['ID']
        assert k in second and k not in reviews
        q=slots[positions[k]]
        reviews[k]=dict(r,Subject=q['subject'],Topic=q['topic'],Method='desk',Expected=q['o'][q['a']])
    assert second.keys()<=reviews.keys()
    assert CROSS_CHECKS.keys().isdisjoint(SOLUTIONS)
    for pos in CROSS_CHECKS:
        q=slots[pos]
        assert q["id"] in second and verify(pos,q)==reviews[q["id"]]["Expected"],pos
        check_mutations(pos,q)
    for r in read('application-links.csv'):
        pos=int(r['Slot'])
        q=slots[pos]
        assert positions[r['ID']]==pos and q['id'] not in reviews
        reviews[q['id']]=dict(r,Subject=q['subject'],Topic=q['topic'],Expected=verify(pos,q),Method='calculated')
    for i,r in reviews.items():
        q=pool[i]
        assert digest(q)==r['Fingerprint'],i
        assert q['topic']==r['Topic'] and q['subject']==r['Subject']
        assert r['Skill'] in skills and q['o'][q['a']]==r['Expected'],i
        pos=positions.get(i)
        if pos is not None and FIRST<=pos<FIRST+len(TESTS):
            assert r['Skill']==q['skill'] and r['Method']=='calculated'
            assert r['Expected']==verify_depth(pos,q)
            assert verify_depth(pos,dict(q,o=q['o'][::-1],a=3-q['a']))==r['Expected']
            continue
        if pos in SOLUTIONS or pos==6435:
            assert r['Method']=='calculated' and r['Expected']==verify(pos,q)
            check_mutations(pos,q)
            applied.add(pos)
            continue
        if i in second:
            entry=second[i]
            assert pos is not None and pos>=6425 and r["Method"]=="desk",i
            assert entry["Skill"]==r["Skill"] and entry["Selection"]=="ABCD"[q["a"]],i
            assert entry["Reasoning"].strip() and len(set(q["o"]))==4,i
            continue
        if r['Method']=='authored':continue
        check=calculators.get(q['topic'])
        if check and i in positions:
            assert check(positions[i],q)==[r['Skill'],r['Method'],r['Expected']],i
    assert applied==set(SOLUTIONS)|{6435}
    assessed={r['Skill'] for r in rows}
    accepted={s.split('.')[0] for s in assessed if all(t in assessed for t in skills if t.split('.')[0]==s.split('.')[0])}
    assert {s for s in skills if s.split('.')[0] in accepted}=={s for s in assessed if s.split('.')[0] in accepted}
    reviewed=set()
    for name,groups in data['reviewedGroups'].items():
        for skill,indices in groups.items():
            assert indices and skill in skills,(name,skill)
            for index in indices:
                q=slots[index]
                assert q['topic']==name and q['id'] not in reviewed
                reviewed.add(q['id'])
                if q['id'] in reviews:
                    r=reviews[q['id']]
                    assert r['Skill']==skill and r['Method']!='authored'
    assert len(slots)>=FIRST+len(TESTS)
    assert all(q["id"] in reviewed and q["id"] in reviews for q in slots[FIRST:FIRST+len(TESTS)])
    assert all(slots[pos]['id'] in reviewed for pos in applied)
    assert second.keys()<=reviewed|{slots[i]["id"] for i in data["checkedIndices"]}
    return reviews,accepted,reviewed
