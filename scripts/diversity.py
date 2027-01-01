"""Rebuild assessment diversity triage from reviewed links. No automatic academic credit."""
import csv
import re
from collections import Counter
from pathlib import Path

base = Path(__file__).resolve().parents[1] / 'curriculum'


def rows(name):
    with (base / (name + '.csv')).open(encoding='utf-8', newline='') as source:
        yield from csv.DictReader(source)


def ratings():
    # Earlier topic-specific ledgers predate the consolidated topic review.
    estimates = {}
    for name in ('M01-evidence', 'M13-evidence', 'P36-evidence', 'editorial-ratings', 'topic-review'):
        for row in rows(name):
            if row['Difficulty estimate']:
                estimates[row['ID']] = row['Difficulty estimate']
    return estimates


def mask(stem):
    return re.sub(r'\d+(?:[.,]\d+)*', '#', stem.casefold())


def tokens(stem):
    return set(re.findall(r'\w+|#', mask(stem)))


def report():
    bank = {r['ID']: r for r in rows('verification')}
    level = ratings()
    depth = {r['Skill']: r for r in rows('assessment-depth')}
    for r in rows('reviewed-skills'):
        ids = r['Reviewed pool IDs'].split()
        assert len(set(ids)) == len(ids) == int(r['Reviewed pool'])
        stems = [bank[i]['Stem'] for i in ids]
        keys = Counter(bank[i]['Key'].casefold().strip() for i in ids)
        levels = Counter(level.get(i, 'unknown') for i in ids)
        largest = max(Counter(map(mask, stems)).values())
        words = list(map(tokens, stems))
        near = set()
        example = ''
        for j, a in enumerate(words):
            for k in range(j):
                b = words[k]
                if a and 5 * len(a & b) >= 4 * len(a | b):
                    near.update([j, k])
                    if not example:
                        example = ids[k] + ' ' + ids[j]
        uniform = len(keys) == 1
        flags = []
        if largest > 1 and 2 * largest >= len(ids):
            flags.append('dominant prompt')
        if 2 * len(near) >= len(ids):
            flags.append('similar vocabulary')
        if uniform:
            flags.append('same answer text')
        if levels['application'] == 0:
            flags.append('no labelled application')
        if levels['unknown']:
            flags.append('missing ratings')
        assert sum(levels.values()) == sum(levels[x] for x in ('foundation','procedure','application','unknown'))
        yield [r['Skill'], r['Description'], len(ids), depth[r['Skill']]['Number-masked stems'],
               largest, len(keys), len(near), example, levels['foundation'], levels['procedure'],
               levels['application'], levels['unknown'], ' / '.join(flags)]


if __name__ == '__main__':
    data = sorted(report())
    assert len(data) == len({row[0] for row in data}) == 974
    with (base / 'diversity.csv').open('w', encoding='utf-8', newline='') as out:
        writer = csv.writer(out, lineterminator='\n')
        writer.writerow(['Skill','Description','Questions','Masked stems','Largest prompt group',
                         'Distinct answer texts','IDs in similar pairs','Example pair','Foundation',
                         'Procedure','Application','Unrated','Review cues'])
        writer.writerows(data)
    print(Counter(flag for row in data for flag in row[-1].split(' / ') if flag))
