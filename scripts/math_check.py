"""Independent statistics checks on an export containing examSlots, preserving 0617f27 positions."""
import json, re, sys
from statistics import mean, median, pvariance, pstdev, multimode
from fractions import Fraction
topics = ['Representation of data', 'Measures of location', 'Measures of dispersion']

def assess(i, q):
    t, o, a = (q['q'], q['o'], q['a'])
    j = topics.index(q['topic'])
    v = list(map(int, re.findall('[0-9]+', t)))
    exp = None
    if j == 0:
        if i == 93:
            k, x = ('2.2', 72 / 360 * 100)
        elif i == 228:
            k, x = ('2.1', 30 / 80)
        elif i == 229:
            k, x = ('2.2', 45 / 120 * 360)
        elif i == 5880:
            k, x = ('2.2', 30 * 360 / 90)
        elif i == 5881:
            k, x = ('2.2', 9 / sum(v[:3]) * 360)
        elif i == 5882:
            k, x = ('2.3', 30 / (20 - 10))
        elif i == 5884:
            k, x = ('2.2', 72 / 360 * 250)
        elif i == 5885:
            k, x = ('2.3', 18 / 6)
        elif i == 5886:
            k, x = ('2.4', '20–40')
        elif i == 5887:
            k, x = ('1.1', 5 * 8 - sum(v[:4]))
        elif t.startswith('In a pie chart,'):
            k, x = ('2.2', v[0] * v[1] / 360)
        elif 'pie chart' in t:
            k, x = ('2.2', 360 * v[1] / v[0])
        elif 'bar chart' in t:
            k, x = ('2.1', v[next((idx for idx, key in enumerate('first second third fourth'.split()) if key in t))] / sum(v))
        elif 'histogram' in t:
            k, x = ('2.3', v[1] / v[0])
        elif 'mid-point' in t:
            k, x = ('1.3', mean(v))
        else:
            k, x = ('1.2', sum(v[:3]))
    elif j == 1:
        if i >= 5892:
            k, x = {5892: ('1.6', 10 + 50 / 9), 5893: ('1.7', 'frequency density'), 5894: ('1.5', (5 * 2 + 3 * 15 + 5 * 25) / 10), 5895: ('2.2', 80 * 0.75), 5896: ('2.2', 27 - 12), 5897: ('1.7', 10 + 10 * 6 / 10), 5898: ('2.1', 10 + 50 / 9)}[i]
        elif 'frequencies' in t:
            k, x = ('1.4', sum((a * b for a, b in zip(v, v[4:]))) / sum(v[4:]))
        elif 'mean of 4 numbers' in t:
            k, x = ('1.1', v[0] * v[1] - sum(v[2:]))
        elif 'mean' in t:
            k, x = ('1.1', mean(v))
        elif 'edian' in t:
            k, x = ('1.2', median(v))
        else:
            k = '1.3'
            x, = multimode(v)
    elif i == 5901:
        k, x = ('1.5', 'multiplied by 3')
    elif i == 5906:
        k, x = ('1.9', 'population variance')
    elif i in (5904, 5907, 5908, 5909):
        m = len(v) // 2
        vals = [z for z, n in zip(v, v[m:]) for _ in range(n)]
        k, x = {5904: ('1.8', pvariance(vals)), 5907: ('1.8', pvariance(vals)), 5908: ('1.7', mean((abs(z - mean(vals)) for z in vals))), 5909: ('1.9', pstdev(vals))}[i]
    elif 'added' in t:
        k, x = ('1.5', v[-1])
    elif 'multiplied' in t:
        k, x = ('1.5', v[0] * v[1])
    elif 'ange of' in t:
        k, x = ('1.1', max(v) - min(v))
    elif 'mean deviation' in t:
        k, x = ('1.2', mean((abs(z - mean(v)) for z in v)))
    elif 'standard deviation' in t:
        k, x = ('1.4', pstdev(v))
    else:
        k, x = ('1.3', pvariance(v))

    def val(s):
        if '√' in s:
            coeff, n = s.split('√')
            return float(coeff or 1) * float(n) ** 0.5
        return float(Fraction(s.rstrip('°%')))
    matches = [idx for idx, y in enumerate(o) if (x == y if isinstance(x, str) else abs(val(y) - x) < 0.005)]
    assert matches == [a], (i, t, o, a, matches, x)
    skill = f'M{19 + j}-O0' + k
    if i == 5887:
        skill = 'M20-O01.1'
    if i == 5893:
        skill = 'M19-O02.3'
    return [skill, 'desk' if isinstance(x, str) else 'calculated', o[a]]
if __name__ == '__main__':
    slots = json.load(open(sys.argv[1]))['examSlots']
    results = [assess(i, q) for i, q in enumerate(slots[:6474]) if q['topic'] in topics]
    assert len(results) == 219
    print('PASS', len(results), 'statistics records,', sum((t[1] == 'calculated' for t in results)), 'computed keys')
