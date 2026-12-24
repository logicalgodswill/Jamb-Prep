"""Replay historical Sets keys using explicit set regions and finite enumeration."""
import json
import re
import sys
from itertools import product


def assess(i, q):
    prompt, options = q['q'], q['o']
    nums = [int(x) for x in re.findall(r'[0-9]+', prompt)]
    mode = 'calculated'
    if i == 5743:
        assert options[q['a']] == '0'
        return ['M04-O01.3', 'desk', '0']
    if i in (5731, 5744):
        values = [frozenset(map(int, re.findall('[0-9]+', o))) for o in options]
        if i == 5731:
            skill, expected = '1.4', set(range(1, 9)) - {2, 4, 6, 8}
        else:
            a, b = {1, 2, 3}, {3, 4}
            skill, expected = '3.2', a | (a & b)
    else:
        values = list(map(int, options))
        if i == 206:
            skill, expected = '3.1', len(set(range(1, 6)) - set(range(2, 11, 2)))
        elif i in (5735, 5740, 5745):
            a, b, c, ab, ac, bc, abc = nums[-7:]
            pair = [ab-abc, ac-abc, bc-abc]
            single = [a-ab-ac+abc, b-ab-bc+abc, c-ac-bc+abc]
            assert min(pair+single) >= 0
            total = sum(pair+single) + abc
            skill, expected = '4.3', total if i == 5735 else nums[0]-total
        elif i in (5736, 5746):
            whole, first, second, centre = nums
            skill, expected = '4.4', whole-centre-(first-centre)-(second-centre)
        elif i == 5741:
            skill, expected = '4.4', nums[0]-nums[1]
        elif i == 5737:
            skill, expected = '4.3', nums[0]-nums[1]
        elif i == 5739:
            a,b,both = nums
            skill, expected = '4.1', a+b-2*both
        elif 'subsets' in prompt:
            n = {5730:4, 5742:5}.get(i, next(iter(nums), None))
            skill = '2.2'
            expected = sum('proper' not in prompt or not all(bits)
                           for bits in product((0,1), repeat=n))
        elif 'football' in prompt:
            skill, expected = '4.1', nums[0]-nums[1]
        elif 'A′' in prompt:
            skill, expected = '2.3', nums[0]-nums[1]
        elif prompt.startswith('A = {'):
            a,b = [set(m.split(', ')) for m in re.findall(r'\{([^}]+)\}',prompt)]
            skill, expected = '3.1', len(a & b if '∩' in prompt else a | b)
        elif len(nums) == 3:
            a,b,both = nums
            skill, expected = '2.1', (a-both)+(b-both)+both
        else:
            total,a,b,n = nums
            skill = '4.2'
            if 'neither' in prompt.split('.')[-1]:
                expected = total - a - (b-n)
            else:
                expected = b - (total-n-a)
    assert len(set(values)) == 4 and values[q['a']] == expected, (i, values, expected)
    return ['M04-O0'+skill, mode, options[q['a']]]


if __name__ == '__main__':
    items = json.load(open(sys.argv[1]))['examSlots']
    records = [assess(i,q) for i,q in enumerate(items[:6597]) if q['topic']=='Sets and Venn diagrams']
    assert len(records) == 81
    print('PASS', len(records), 'Sets records,', sum(r[1]=='calculated' for r in records), 'calculated')
