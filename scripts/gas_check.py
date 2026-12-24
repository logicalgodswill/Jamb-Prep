"""Check C15 theoretical gas-volume ratios under common conditions."""
import re

def assess(i,q):
    from gas_keys import KEYS
    if i in KEYS:
        sk,key=KEYS[i]
        return [sk,'desk',key]
    t=q['q']
    volume=int(re.search(r'(\d+) dm³',t)[1])
    if 'Haber' in t:
        sk,result='C15-O14.1',2*volume
    else:
        assert 'contact' in t
        sk,result='C15-O13.1',volume/2
    answer,=[o for o in q['o'] if o.endswith(' dm³') and float(o.split()[0])==result]
    return [sk,'calculated',answer]
