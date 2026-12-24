"""Pressure and liquids at rest, original slots 0617f27. No generator dependencies."""
import json,sys,re
from fractions import Fraction as F

def value(text,unit):
    if unit:
        assert text.endswith(' '+unit),text
        text=text[:-len(unit)].strip()
    text=text.replace(',','').replace(' ','').translate(str.maketrans('⁻⁰¹²³⁴⁵⁶⁷⁸⁹','-0123456789'))
    if '×10' in text:
        m,n=text.split('×10')
        return F(m)*F(10)**int(n)
    return F(text)

def assess(i,q):
    s=q['q']
    num=list(map(F,re.findall('[0-9]+(?:[.][0-9]+)?',s.replace(',',''))))
    fixed={
        111:('P12-O05.1',5*1000*10,'Pa'),252:('P12-O01.1',100000,'Pa'),
        2272:('P12-O03.1','decreases',None),
        2331:('P13-O02.2','the weight of the fluid displaced',None),
        2332:('P13-O03.2','the weight of water displaced equals the weight of the ship',None),
        6001:('P12-O01.2',500*4,'Pa'),6002:('P12-O03.1','decreases',None),
        6003:('P12-O01.2',100*50,'Pa'),6004:('P12-O06.1',4000*5//200,'N'),
        6005:('P12-O01.2',1000,'N'),6006:('P12-O02.1',13600*10*3//4,'Pa'),
        6007:('P12-O02.2',13600*10*12//100,'Pa'),6008:('P13-O03.1',F(3,5),''),
        6009:('P13-O02.2','the weight of fluid displaced',None),6010:('P13-O02.2',200,'N'),
        6011:('P13-O02.2',10,'N'),6012:('P13-O03.1',600,'kg/m³')}
    if i in fixed:skill,want,unit=fixed[i]
    elif s.startswith('A force of'):skill,want,unit='P12-O01.2',num[0]/num[1],'Pa'
    elif s.startswith('The pressure on'):skill,want,unit='P12-O01.2',num[0]*num[1],'N'
    elif s.startswith('Find the pressure due to a column'):skill,want,unit='P12-O05.1',num[0]*num[1]*num[2],'Pa'
    elif s.startswith('In a hydraulic press'):skill,want,unit='P12-O06.1',num[0]*num[2]/num[1],'N'
    elif s.startswith('The atmospheric pressure is'):skill,want,unit='P12-O07.1',num[0]*num[1]**5+num[2]*num[3]*num[4],'Pa'
    elif s.startswith('A mercury barometer'):skill,want,unit='P12-O02.1',num[0]*10,'mm'
    elif s.startswith('A substance has'):skill,want,unit='P13-O01.1',num[0]/num[1],''
    elif s.startswith('A body weighs'):skill,want,unit='P13-O02.1',num[0]-num[1],'N'
    elif s.startswith('Find the upthrust'):skill,want,unit='P13-O02.2',num[0]*num[1]*num[2]/1000000,'N'
    elif s.startswith('A body of mass'):skill,want,unit='P13-O01.2',num[0]/num[1],'g/cm³'
    elif s.startswith('A block of density'):skill,want,unit='P13-O03.1',num[0]/num[1],''
    else:raise ValueError((i,s))
    values=q['o'] if unit is None else [value(o,unit) for o in q['o']]
    assert len(set(values))==4 and values[q['a']]==want,(i,values,want)
    return [skill,'desk' if unit is None else 'calculated',q['o'][q['a']]]

if __name__=='__main__':
    selected=[assess(i,q) for i,q in enumerate(json.load(open(sys.argv[1]))['examSlots'][:6474]) if q['topic'] in ('Pressure','Liquids at rest')]
    print(len(selected),sum(row[1]=='calculated' for row in selected))
    assert len(selected)==138
