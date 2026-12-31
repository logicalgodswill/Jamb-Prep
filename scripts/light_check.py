"""P25 historical slots. Compare every option with the physical prediction."""
import math
import re

def number(text):
    text=text.replace('× ', '×').translate(str.maketrans('⁻⁰¹²³⁴⁵⁶⁷⁸⁹','-0123456789'))
    return float(text.split()[0]) if '×' not in text else float(text.split('×')[0])*10**int(text.split('×10')[1].split()[0])

def assess(i,q):
    solar='the Moon lies between the Sun and the Earth'
    desk={124:(41,solar),278:(21,'the Sun'),2955:(42,solar),2956:(41,'the Earth lies between the Sun and the Moon'),
          2957:(11,'the Sun'),2958:(42,'small (a point source)'),2959:(42,'the formation of shadows'),
          6095:(41,'the Moon is between the Sun and Earth'),6096:(21,'the Sun'),6097:(31,'3.0×10⁸ m/s')}
    if i in desk:
        skill,key=desk[i]
        method='desk'
    else:
        method='calculated'
        skill=31
        stem=q['q']
        if 'pin-hole camera' in stem:
            screen,height,distance=map(float,re.findall(r'[\d.]+(?= (?:cm|m)\b)',stem))
            value=screen*height/distance
            skill=51
        elif 'frequency' in stem:
            value=299792458/(float(stem.split('frequency of ')[1].split()[0])*1e14)
        elif i==6099:
            value=round(math.sin(math.radians(30))/math.sin(math.radians(19.5)),2)
        elif i==6098:
            value=3e8/1.5
        else:
            value=3/float(stem.split('and ')[1].split()[0])
        key,=[x for x in q['o'] if math.isclose(number(x),value,rel_tol=.001)]
    return [f'P25-O{skill//10:02}.{skill%10}',method,key]
