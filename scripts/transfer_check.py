"""Check steady conduction from the dimensions and replay equilibrium decisions."""
import re
from fractions import Fraction as F


def assess(i,q):
    t=q['q']
    if q['topic']=='Heat transfer':
        if 'conductivity' in t:
            nums=list(map(F,re.findall(r'[0-9]+(?:\.[0-9]+)?', t)))
            if i==6064:
                area,length,k,delta=nums
            else:
                k,area,length,delta=nums
            values=[F(v.removesuffix(' W')) for v in q['o']]
            assert len(set(values))==4 and values[q['a']]==k*delta/length*area,(i,values,nums)
            return ['P21-O02.1','calculated',q['o'][q['a']]]
        if i==6066:
            return ['P21-O02.1','desk','X is twice Y']
        skill,val=physics[i]
        return ['P21-O0'+skill,'desk',val]
    if 4612<=i<=4646:
        group,case=divmod(i-4612,5)
        exo,left,right=[(True,4,2),(False,1,2),(True,3,2),(True,2,2),
                        (False,0,1),(False,1,2),(False,2,2)][group]
        if case<=1:
            goes_right=exo==(case==1)
            k='2.1'
        elif case<=3:
            goes_right=None if left==right else (left>right)==(case==2)
            k='2.2'
        else:
            goes_right=None
            k='1.2'
        val='no effect on the position of equilibrium' if goes_right is None else (
            'the equilibrium shifts to the '+('right' if goes_right else 'left'))
    else:
        k,val=chemistry[i]
    return ['C14-O0'+k,'desk',val]


physics={}
for skill,items in {
    '1.1':{2734:'radiation',2739:'liquids and gases',6061:'radiation',6063:'Radiation'},
    '3.1':{2736:'dull black'},
    '4.1':{271:'copper',2735:'copper',2740:'the colour of the rod',6067:'They are poor thermal conductors'},
    '5.1':{120:'the silvered walls',2737:'radiation',6062:'radiation',6065:'conduction and convection'},
    '6.1':{270:'from land to sea at night',2738:'from land to sea at night'}
}.items():
    physics.update({i:(skill,v) for i,v in items.items()})
chemistry={}
for skill,items in {
    '1.1':{4648:'the forward and reverse reaction rates are equal',6366:'equal',6371:'occur at equal rates'},
    '1.2':{332:'no effect',6368:'does not change equilibrium composition'},
    '2.1':{173:'shift the equilibrium to the right',6367:'towards reactants',6370:'towards reactants'},
    '2.2':{6369:'to the right'},
    '2.3':{331:'shift the equilibrium towards the products',4650:'removing the hydrogen formed'},
    '3.1':{4649:'temperature'},
    '3.2':{4647:'[HI]²/([H₂][I₂])',4651:'[NO₂]²/[N₂O₄]',4652:'[NH₃]²/([N₂][H₂]³)',4653:'[SO₃]²/([SO₂]²[O₂])'}
}.items():
    chemistry.update({i:(skill,v) for i,v in items.items()})
