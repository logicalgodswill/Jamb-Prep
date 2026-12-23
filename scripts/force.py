"""P36 calculations use SI units. Conceptual checks use the motor and meter principles."""
import math,re
def force_review(pos,q):
    t=q['q']
    opts=q['o']
    if t.startswith('A wire ') and 'at right angles' in t:
        L,I,B=map(float,re.findall(r'\d+(?:\.\d+)?',t))
        skill,expect='1.2',B*I*L
    elif t.startswith('A galvanometer of resistance'):
        R,I,V=map(float,re.findall(r'\d+(?:\.\d+)?',t))
        skill,expect='7.2',(V-I*R)/I
    else:
        skill,expect={
          134:('1.2',.5*4*.3),301:('1.1','force (motion)'),302:('2.1','attract each other'),
          3542:('1.1','the force (motion)'),3543:('2.1','attract each other'),
          3544:('4.1','a split-ring commutator'),3545:('8.1','increasing the number of turns of the coil'),
          6213:('1.1','the force (motion)'),6214:('7.1','parallel'),6215:('1.2',.5*5*.2),
          6216:('1.2',.5*4*.2),6217:('1.1',"Fleming's left-hand rule"),6218:('1.2',.4*3*.5),
          6219:('1.3',.2*5*.4/2),6220:('7.2',10/.001-100),6221:('2.2',2e-7*5*4/.1),
          6222:('1.3',.3*2*.5/2),6454:('1.1','Downwards'),
          6455:('2.1','Repulsion halves in magnitude relative to the original attraction'),
          6456:('3.1',2e-6*500*.4/2),6457:('3.2','Zero'),6458:('1.4',(.18-.06)/2/.2),
          6459:('4.1','The current no longer reverses to maintain the turning sense'),
          6460:('5.1','Use a soft iron core with low remanence'),6461:('5.2','Contact resistance falls'),
          6462:('6.1','Moving iron'),6463:('7.1',.005*20/.1),6464:('8.1','2/3')
        }[pos]
    if isinstance(expect,str):
        assert opts.index(expect)==q['a']
        status='author checked' if pos>=6454 else 'physics desk review'
    else:
        unit='Ω' if skill.startswith('7') else 'N/m' if pos==6221 else 'T' if pos==6458 else 'N'
        assert all(o.endswith(' '+unit) for o in opts)
        values=[float(o.split()[0].replace(',','').replace('×10⁻⁵','e-5').replace('×10⁻⁶','e-6')) for o in opts]
        assert [j for j,x in enumerate(values) if math.isclose(x,expect)]==[q['a']],(pos,values,expect)
        status='calculated' if pos<6454 else 'author checked'
    return 'P36-O0'+skill,status
