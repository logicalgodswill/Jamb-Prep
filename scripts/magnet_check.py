"""P35 compass, materials, wire and flux checks."""
import math
import re

def assess(i,q):
    desk={
        298:(21,'iron'),299:(21,'easily magnetised and demagnetised'),300:(81,'angle of declination'),
        3498:(21,'iron'),3499:(21,'is easily magnetised and demagnetised'),3500:(21,'retains its magnetism'),
        3501:(81,'declination'),3502:(91,'0°'),3503:(32,'heating it strongly or hammering it'),
        3504:(51,'north'),3505:(61,'concentric circles about the wire'),
        6202:(21,'soft iron'),6203:(81,'declination'),6204:(51,'north pole to the south pole'),
        6205:(21,'high retentivity and high coercivity'),6206:(61,'anticlockwise'),
        6209:(61,'attract each other'),6210:(62,'increasing the current through its coil'),
        6211:(61,'They repel each other'),6212:(62,'north')}
    if i in desk:
        sk,answer=desk[i]
        method='desk'
    else:
        sk=63
        method='calculated'
        x,y=map(float,re.findall(r'\d+(?:\.\d+)?',q['q']))
        ratio=q['q'].startswith('A magnetic flux of')
        target=x/y if ratio else x*y
        unit='T' if ratio else 'Wb-turn' if i==6208 else 'Wb'
        answer,=[o for o in q['o'] if o.endswith(' '+unit) and math.isclose(float(o.split()[0]),target)]
    return [f'P35-O{sk//10:02}.{sk%10}',method,answer]
