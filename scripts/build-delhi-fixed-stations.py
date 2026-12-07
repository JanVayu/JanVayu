#!/usr/bin/env python3
"""Delhi's autumn PM2.5 on a fixed set of stations, 2018 to 2026.

Why this exists. The 7 December 2026 post on Delhi's November said the bulletin
cannot separate a change in the air from a change in the network: the median
number of stations behind the city figure went from 39 in November 2025 to 58
in November 2026. This asks the question the bulletin cannot answer. Take the
stations that reported throughout, in every year, and compare the same
calendar window on those stations alone.

Source. The India Air Quality Database, XKDR Forum (https://airquality.xkdr.org,
CC BY 4.0), which carries CPCB's continuous monitoring record. Daily means per
station, Delhi, parameter PM2.5. JanVayu publishes the derived series and the
station list, not the station-day table.

Method, and what each choice costs.

* The window is 1 October to 8 November, the same 39 calendar days in every
  year from 2018 to 2026. XKDR's Delhi record ends on 8 November 2026 (the
  stations table gives last_seen 2026-11-08), and its September 2026 holds no
  rows, so a full November cannot be compared. This is the start of the season,
  with stubble burning and most Diwali dates, and not the whole of November.
* A station-day counts only with at least 18 hourly values.
* A station is fixed if it has a valid day on at least 80 per cent of the 39
  days (32 days) in every year 2018 to 2026. A looser set, fixed from 2022 to
  2026 only, is reported beside it as a check on how much the rule matters.
* The headline is the mean over the fixed stations of each station's window
  mean, in ug/m3. The city-day series (the mean over fixed stations on each day)
  gives the daily figures and the days above 120 and 250 ug/m3. Those two values
  are CPCB's PM2.5 breakpoints for Very Poor and Severe on a 24-hour mean, so
  they are a guide and not an AQI day, because an AQI day is set by whichever
  pollutant scores worst.
* The 95 per cent intervals come from a moving-block bootstrap over the 39 daily
  values (7-day blocks, 5,000 resamples, a fixed seed), because neighbouring
  days are not independent.
* The window is also split at 31 October. October (31 days) and 1 to 8 November
  (8 days) behave differently and a single window mean can hide that. The 8-day
  part gets no interval, because 8 days is too few for a block bootstrap.
* The same stations are also compared with every station that reported in each
  year, to show how much of the change in the all-station figure is the network.
* No weather adjustment. A different November can differ in wind, mixing height
  and rain, and this does not remove that. A fall on fixed stations is a fall in
  what those stations measured, not proof of a fall in emissions.

    python3 scripts/build-delhi-fixed-stations.py           # fetch if needed, write
    python3 scripts/build-delhi-fixed-stations.py --check   # fail if the file is out of date
    XKDR_API_KEY=...  to use your own key instead of XKDR's public demo key
"""
import argparse
import csv
import datetime as dt
import json
import math
import os
import random
import ssl
import sys
import urllib.request
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'data' / 'delhi-fixed-stations.json'
CACHE = Path(os.environ.get('JV_CACHE', '/tmp/jv-boundaries')) / 'delhi-fixed-stations'

XKDR = 'https://airquality.xkdr.org/v1'
# XKDR's published demo key: public by design (see build-delhi-weekly.py).
DEMO_KEY = 'aqi_demo_wbf92Qx21zX-Wa_Tg8Dx1nXe'
UA = 'Mozilla/5.0 (compatible; JanVayu/1.0; +https://janvayu.in)'

YEARS = list(range(2018, 2027))
WIN_START, WIN_END = (10, 1), (11, 8)        # inclusive, month and day
MIN_HOURS = 18
MIN_SHARE = 0.8
RELAXED_FROM = 2022
VERY_POOR_PM25, SEVERE_PM25 = 120, 250
BLOCK, REPS, SEED = 7, 5000, 20261207


def window(year):
    d, end = dt.date(year, *WIN_START), dt.date(year, *WIN_END)
    out = []
    while d <= end:
        out.append(d)
        d += dt.timedelta(days=1)
    return out


def opener():
    handlers = []
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    if proxy:
        handlers.append(urllib.request.ProxyHandler({'https': proxy, 'http': proxy}))
    ca = os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt'
    if os.path.exists(ca):
        handlers.append(urllib.request.HTTPSHandler(context=ssl.create_default_context(cafile=ca)))
    return urllib.request.build_opener(*handlers)


def get(op, path, key):
    req = urllib.request.Request(XKDR + path, headers={'User-Agent': UA, 'Authorization': f'Bearer {key}'})
    with op.open(req, timeout=180) as r:
        return r.read().decode('utf-8')


def fetch():
    key = os.environ.get('XKDR_API_KEY', DEMO_KEY)
    CACHE.mkdir(parents=True, exist_ok=True)
    op = opener()
    for y in YEARS:
        for m, last in ((10, 31), (11, 30)):
            f = CACHE / f'{y}-{m:02d}.csv'
            if f.exists() and f.stat().st_size > 0:
                continue
            body = get(op, f'/measurements?city=Delhi&parameter=PM2.5&start={y}-{m:02d}-01'
                           f'&end={y}-{m:02d}-{last}&agg=daily&format=csv', key)
            if body.count('\n') >= 10001:
                sys.exit(f'{y}-{m:02d} hit the 10,000-row cap; split the request')
            f.write_text(body, encoding='utf-8')
            print(f'  {y}-{m:02d}: {max(body.count(chr(10)) - 1, 0)} station-days', flush=True)
    f = CACHE / 'stations.json'
    if not f.exists():
        f.write_text(get(op, '/stations?city=Delhi&format=json', key), encoding='utf-8')


def load():
    """{year: {station_id: {date: mean}}}, valid station-days inside the window only."""
    by = {y: defaultdict(dict) for y in YEARS}
    for y in YEARS:
        days = set(window(y))
        for m in (10, 11):
            for r in csv.DictReader(open(CACHE / f'{y}-{m:02d}.csv', encoding='utf-8')):
                d = dt.date.fromisoformat(r['period_start'][:10])
                if d in days and int(r['n']) >= MIN_HOURS:
                    by[y][r['station_id']][d] = float(r['mean'])
    names = {}
    for s in json.loads((CACHE / 'stations.json').read_text(encoding='utf-8'))['data']:
        names[s['station_id']] = s['station_name']
    return by, names


def fixed_set(by, years):
    need = math.ceil(MIN_SHARE * len(window(years[0])))
    ids = set.intersection(*[{s for s, v in by[y].items() if len(v) >= need} for y in years])
    return sorted(ids)


def series(by, y, ids):
    """Daily mean over `ids` for each day of the window that has at least one of them."""
    out = []
    for d in window(y):
        v = [by[y][s][d] for s in ids if d in by[y][s]]
        out.append(math.fsum(v) / len(v) if v else None)
    return out


def station_means(by, y, ids):
    return [math.fsum(by[y][s].values()) / len(by[y][s]) for s in ids if by[y][s]]


def sub_station_means(by, y, ids, days):
    """Each station's mean over `days`, for stations with at least one valid day there."""
    out = []
    for s in ids:
        v = [by[y][s][d] for d in days if d in by[y][s]]
        if v:
            out.append(math.fsum(v) / len(v))
    return out


def block_ci(vals, rng):
    v = [x for x in vals if x is not None]
    n = len(v)
    nblocks = math.ceil(n / BLOCK)
    starts = list(range(0, n - BLOCK + 1))
    means = []
    for _ in range(REPS):
        pick = []
        for _ in range(nblocks):
            s = rng.choice(starts)
            pick.extend(v[s:s + BLOCK])
        pick = pick[:n]
        means.append(math.fsum(pick) / n)
    means.sort()
    return round(means[int(0.025 * REPS)], 1), round(means[int(0.975 * REPS)], 1)


def summarise(by, ids, rng):
    rows = {}
    for y in YEARS:
        daily = series(by, y, ids)
        have = [x for x in daily if x is not None]
        sm = station_means(by, y, ids)
        days = window(y)
        oct_i = [i for i, d in enumerate(days) if d.month == 10]
        nov_i = [i for i, d in enumerate(days) if d.month == 11]
        oct_sm = sub_station_means(by, y, ids, [days[i] for i in oct_i])
        nov_sm = sub_station_means(by, y, ids, [days[i] for i in nov_i])
        nov_daily = [daily[i] for i in nov_i if daily[i] is not None]
        rows[str(y)] = {
            'october': {'mean': round(math.fsum(oct_sm) / len(oct_sm), 1),
                        'ci95': block_ci([daily[i] for i in oct_i], rng)},
            'nov_1_8': {'mean': round(math.fsum(nov_sm) / len(nov_sm), 1),
                        'days': len(nov_daily),
                        'days_over_250': sum(x > SEVERE_PM25 for x in nov_daily),
                        'highest_day': round(max(nov_daily), 1)},
            'mean': round(math.fsum(sm) / len(sm), 1),
            'ci95': block_ci(daily, rng),
            'station_min': round(min(sm), 1), 'station_max': round(max(sm), 1),
            'days': len(have),
            'days_over_120': sum(x > VERY_POOR_PM25 for x in have),
            'days_over_250': sum(x > SEVERE_PM25 for x in have),
            'highest_day': round(max(have), 1),
            'lowest_day': round(min(have), 1),
        }
    return rows


def build():
    by, names = load()
    rng = random.Random(SEED)
    ids = fixed_set(by, YEARS)
    relaxed = fixed_set(by, [y for y in YEARS if y >= RELAXED_FROM])
    allst = {}
    for y in YEARS:
        need = math.ceil(MIN_SHARE * len(window(y)))
        ok = [s for s, v in by[y].items() if len(v) >= need]
        sm = [math.fsum(by[y][s].values()) / len(by[y][s]) for s in ok]
        allst[str(y)] = {'stations': len(ok), 'mean': round(math.fsum(sm) / len(sm), 1)}
    return {
        '_meta': {
            'what': "Delhi's mean PM2.5 (ug/m3) from 1 October to 8 November each year, on a fixed set of CPCB stations that reported throughout, 2018 to 2026.",
            'source': 'India Air Quality Database, XKDR Forum (https://airquality.xkdr.org), CC BY 4.0; CPCB continuous monitoring network. Built by scripts/build-delhi-fixed-stations.py.',
            'window': '1 October to 8 November, 39 days, the same dates in every year. XKDR holds no Delhi data after 8 November 2026.',
            'rules': {'station_day_min_hours': MIN_HOURS, 'fixed_station_min_share_of_days': MIN_SHARE,
                      'fixed_station_min_days': math.ceil(MIN_SHARE * 39), 'relaxed_from_year': RELAXED_FROM,
                      'very_poor_pm25': VERY_POOR_PM25, 'severe_pm25': SEVERE_PM25,
                      'bootstrap': f'moving blocks of {BLOCK} days, {REPS} resamples, seed {SEED}'},
            'not_aqi': 'A daily mean PM2.5 read against 24-hour breakpoints is a guide, not an AQI day.',
            'no_weather_adjustment': 'Wind, mixing height and rain are not removed. A change on fixed stations is a change in what those stations measured.',
        },
        'fixed_stations': [{'id': s, 'name': names.get(s, s)} for s in ids],
        'fixed': summarise(by, ids, rng),
        'relaxed_stations': len(relaxed),
        'relaxed': summarise(by, relaxed, rng),
        'all_stations': allst,
    }


def validate(data):
    """Offline checks on the committed file. Returns a list of problems."""
    errs = []
    n = len(data['fixed_stations'])
    if n < 10:
        errs.append(f'only {n} fixed stations; the comparison needs at least 10')
    if sorted(data['fixed']) != [str(y) for y in YEARS]:
        errs.append('the fixed series does not cover every year 2018 to 2026')
        return errs
    need = data['_meta']['rules']['fixed_station_min_days']
    for y in YEARS:
        r = data['fixed'][str(y)]
        lo, hi = r['ci95']
        if not (r['station_min'] <= r['mean'] <= r['station_max']):
            errs.append(f'{y}: the mean lies outside the stations it averages')
        if not (lo < r['mean'] < hi):
            errs.append(f'{y}: the interval {lo} to {hi} does not contain the mean {r["mean"]}')
        if r['days'] < need:
            errs.append(f'{y}: only {r["days"]} days with data')
        if not (0 <= r['nov_1_8']['days_over_250'] <= r['nov_1_8']['days'] <= 8):
            errs.append(f'{y}: impossible day counts for 1 to 8 November')
        # The window mean is a weighted blend of the two parts, so it lies between them.
        a, b = r['october']['mean'], r['nov_1_8']['mean']
        if not (min(a, b) - 0.2 <= r['mean'] <= max(a, b) + 0.2):
            errs.append(f'{y}: the window mean {r["mean"]} is outside October {a} and 1 to 8 November {b}')
    if data['_meta']['rules']['fixed_station_min_share_of_days'] != MIN_SHARE:
        errs.append('the committed rule for a fixed station differs from the script')
    return errs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--check', action='store_true')
    a = ap.parse_args()
    if a.check:
        # Offline: CI cannot reach XKDR. Validate the committed file, and recompute
        # and compare only when the cache of the pull is present.
        if not OUT.exists():
            sys.exit(f'{OUT.relative_to(ROOT)} is missing; run scripts/build-delhi-fixed-stations.py')
        committed = json.loads(OUT.read_text(encoding='utf-8'))
        errs = validate(committed)
        have_cache = all((CACHE / f'{y}-{m:02d}.csv').exists() for y in YEARS for m in (10, 11)) \
            and (CACHE / 'stations.json').exists()
        if have_cache and not errs:
            text = json.dumps(build(), indent=1, ensure_ascii=False) + '\n'
            if OUT.read_text(encoding='utf-8') != text:
                errs.append('the file differs from a rebuild of the cached XKDR pull')
        if errs:
            sys.exit('FAIL - ' + '; '.join(errs))
        print(f'PASS - {len(committed["fixed_stations"])} fixed stations, {len(YEARS)} years, '
              f'intervals and day counts consistent' + ('; matches the cached pull' if have_cache else ''))
        return
    fetch()
    data = build()
    text = json.dumps(data, indent=1, ensure_ascii=False) + '\n'
    OUT.write_text(text, encoding='utf-8')
    f = data['fixed']
    print(f'{len(data["fixed_stations"])} fixed stations; relaxed set {data["relaxed_stations"]}')
    for y in YEARS:
        r, al = f[str(y)], data['all_stations'][str(y)]
        print(y, 'window', r['mean'], r['ci95'], '| Oct', r['october']['mean'], r['october']['ci95'],
              '| Nov1-8', r['nov_1_8']['mean'], 'over250', r['nov_1_8']['days_over_250'],
              '| all', al['stations'], al['mean'], '| relaxed', data['relaxed'][str(y)]['mean'])


if __name__ == '__main__':
    main()
