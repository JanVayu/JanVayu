#!/usr/bin/env python3
"""Prove scripts/refresh-cpcb-bulletins.py does what its docstring says.

Nothing in CI can reach CPCB, so this runs the real refresh and the real
parser over a fake fetcher that serves synthetic bulletins. It checks the five
things that go wrong quietly:

  1. good days are appended, in date order, and nothing else in the file moves;
  2. a second run adds nothing and leaves the file byte-for-byte unchanged;
  3. a 404 means "not published yet": it is not a failure and later days are not
     invented;
  4. a bulletin that loses a row (serial gap) is not written, and counts as failed;
  5. a network error on one day is a failure for that day only; later days still run;
  6. when neither CPCB host answers at all, the run stops at once and reports every
     remaining day as failed, instead of waiting out the timeouts on each one.

    python3 scripts/check-refresh-cpcb.py
"""
import gzip
import importlib.util
import sys
import tempfile
import urllib.error
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('refresh', ROOT / 'scripts' / 'refresh-cpcb-bulletins.py')
refresh = importlib.util.module_from_spec(spec)
spec.loader.exec_module(refresh)
real = refresh.load_fetcher()

FAILS = []


def check(ok, what):
    print(('ok   ' if ok else 'FAIL ') + what)
    if not ok:
        FAILS.append(what)


GOOD = ('Air Quality Index on Oct 20 , 2026 @ 4 PM\n'
        '1 Agra Satisfactory 63 PM2.5, PM10 6/6\n'
        '2 Delhi Poor 200 PM2.5 30/30\n'
        '3 Aurangabad (Maharashtra) Moderate 120 PM10 3/3\n')
GAP = ('Air Quality Index on Oct 21 , 2026 @ 4 PM\n'
       '1 Agra Satisfactory 63 PM2.5 6/6\n'
       '3 Aurangabad Moderate 120 PM10 3/3\n'
       '4 Delhi Poor 200 PM2.5 30/30\n'
       '5 Kanpur Poor 210 PM2.5 3/3\n'
       '6 Lucknow Poor 220 PM2.5 3/3\n'
       '7 Patna Poor 230 PM2.5 3/3\n'
       '8 Pune Good 20 PM2.5 3/3\n'
       '9 Thane Good 25 PM2.5 3/3\n')


class Fake:
    """Stands in for fetch-cpcb-bulletin.py: real parse, scripted fetch."""
    parse = staticmethod(real.parse)

    def __init__(self, script):
        self.script = script

    def fetch(self, ymd):
        what = self.script.get(ymd, 404)
        if what == 404:
            raise urllib.error.HTTPError('u', 404, 'nf', {}, None)
        if isinstance(what, Exception):
            raise what
        return what.encode()

    @staticmethod
    def text_of(raw):
        return raw.decode()


def seed(path):
    refresh.write_daily(path, [
        {'date': '2026-10-18', 'city': 'Agra', 'aqi_category': 'Good', 'aqi': '40',
         'prominent_pollutant': 'PM2.5', 'stations_participated': '6', 'stations_total': '6'},
        {'date': '2026-10-19', 'city': 'Agra', 'aqi_category': 'Good', 'aqi': '45',
         'prominent_pollutant': 'PM2.5', 'stations_participated': '6', 'stations_total': '6'},
    ])


with tempfile.TemporaryDirectory() as tmp:
    p = Path(tmp) / 'd.csv.gz'
    quiet = lambda *_: None

    # 1 and 2: a good day is appended; a second run changes nothing.
    seed(p)
    added, failed = refresh.refresh(p, today=date(2026, 10, 20), fetcher=Fake({'20261020': GOOD}), log=quiet)
    rows = refresh.read_daily(p)
    check(added == ['2026-10-20'] and not failed, 'a published day is added')
    check([r['date'] for r in rows] == ['2026-10-18', '2026-10-19'] + ['2026-10-20'] * 3, 'rows stay in date order')
    check(rows[0]['aqi'] == '40' and rows[1]['aqi'] == '45', 'earlier rows are untouched')
    check(any(r['city'] == 'Aurangabad (Maharashtra)' and r['prominent_pollutant'] == 'PM10' for r in rows),
          'a city with a bracketed state parses whole')
    before = p.read_bytes()
    added, failed = refresh.refresh(p, today=date(2026, 10, 20), fetcher=Fake({'20261020': GOOD}), log=quiet)
    check(not added and not failed and p.read_bytes() == before, 'a second run adds nothing and writes nothing')

    # 3: a 404 for today is "not published yet".
    seed(p)
    added, failed = refresh.refresh(p, today=date(2026, 10, 21), fetcher=Fake({'20261020': GOOD}), log=quiet)
    check(added == ['2026-10-20'] and not failed, 'a 404 on the newest day is not a failure')

    # 4: a bulletin that loses a row is not written.
    seed(p)
    before = p.read_bytes()
    added, failed = refresh.refresh(p, today=date(2026, 10, 21), fetcher=Fake({'20261020': 404, '20261021': GAP}), log=quiet)
    check(not added and failed == ['2026-10-21'], 'a bulletin with a serial gap is refused')
    check(p.read_bytes() == before, 'and the file is left as it was')

    # 5: one network failure does not stop the later days.
    seed(p)
    added, failed = refresh.refresh(
        p, today=date(2026, 10, 21),
        fetcher=Fake({'20261020': OSError('connection reset'), '20261021': GOOD}), log=quiet)
    check(failed == ['2026-10-20'] and added == ['2026-10-21'], 'a reset on one day fails that day only')

    # 6: an unreachable host stops the run. Every later day is failed, none fetched.
    class Unreach(Exception):
        pass
    Unreach.__name__ = 'HostUnreachable'
    seed(p)
    calls = []

    class Counting(Fake):
        def fetch(self, ymd):
            calls.append(ymd)
            return super().fetch(ymd)
    added, failed = refresh.refresh(
        p, today=date(2026, 10, 23),
        fetcher=Counting({'20261020': Unreach('timed out'), '20261021': GOOD}), log=quiet)
    check(calls == ['20261020'] and not added
          and failed == ['2026-10-20', '2026-10-21', '2026-10-22', '2026-10-23'],
          'an unreachable host stops the run and fails the remaining days')

    # The real fetcher raises the class the refresh loop recognises.
    check(real.HostUnreachable.__name__ == 'HostUnreachable'
          and real.URL.startswith('https://cpcb.gov.in/'),
          'the fetcher tries cpcb.gov.in first and names its unreachable error')

    # dry run writes nothing.
    seed(p)
    before = p.read_bytes()
    added, _ = refresh.refresh(p, today=date(2026, 10, 20), fetcher=Fake({'20261020': GOOD}), dry_run=True, log=quiet)
    check(added == ['2026-10-20'] and p.read_bytes() == before, '--dry-run reports but writes nothing')

# 7. CPCB's relaunched site answers 200 with an HTML page for any address it does
# not serve (7 December 2026). fetch() must refuse that instead of handing it to
# the PDF reader, and must read the backend's 403 as "not published".
import io
import urllib.request

fetchmod = importlib.util.module_from_spec(importlib.util.spec_from_file_location(
    'fetchmod', ROOT / 'scripts' / 'fetch-cpcb-bulletin.py'))
fetchmod.__spec__.loader.exec_module(fetchmod)


class Resp(io.BytesIO):
    def __enter__(self): return self
    def __exit__(self, *a): return False


real_open, real_sleep = urllib.request.urlopen, fetchmod.time.sleep
fetchmod.time.sleep = lambda s: None
try:
    urllib.request.urlopen = lambda req, timeout=0: Resp(b'<!DOCTYPE html><html></html>')
    try:
        fetchmod.fetch('20261201', tries=1)
        check(False, 'an HTML page served with status 200 is refused, not returned as a bulletin')
    except RuntimeError as e:
        check('not a PDF' in str(e), 'an HTML page served with status 200 is refused, not returned as a bulletin')
    urllib.request.urlopen = lambda req, timeout=0: Resp(b'%PDF-1.7 x')
    check(fetchmod.fetch('20261201', tries=1).startswith(b'%PDF'), 'a real PDF is returned')

    def forbidden(req, timeout=0):
        raise urllib.error.HTTPError(req.full_url, 403, 'Forbidden', {}, None)
    urllib.request.urlopen = forbidden
    try:
        fetchmod.fetch('20261207', tries=1)
        check(False, 'a 403 from the backend reads as not published')
    except urllib.error.HTTPError as e:
        check(e.code == 404, 'a 403 from the backend reads as not published (404 to the caller)')
    check('code=ZGFpbHlfYXFpX2J1bGxldGluL0FRSV9CdWxsZXRpbl8yMDI2MTIwNi5wZGY=' in fetchmod._url(fetchmod.URL, '20261206'),
          'the file address is the base64 of daily_aqi_bulletin/AQI_Bulletin_<ymd>.pdf')
finally:
    urllib.request.urlopen, fetchmod.time.sleep = real_open, real_sleep

# The committed file itself must be readable and end where the build expects.
rows = refresh.read_daily(refresh.DAILY)
check(bool(rows) and set(rows[0]) == set(refresh.FIELDS), 'the committed 2026 file has the expected columns')

# No day may repeat the day before it. Until 17 November 2026 the file held 17
# April's bulletin twice, the second time dated 18 April (241 of 241 cities
# identical; Delhi read 263 where CPCB's 18 April PDF says 152). UrbanEmissions'
# independent extraction of the same PDFs is what showed it. Two real
# bulletins a day apart do not agree on every city's AQI and station count.
by_day = {}
for r in rows:
    by_day.setdefault(r['date'], set()).add((r['city'], r['aqi'], r['stations_participated']))
days = sorted(by_day)
repeats = [b for a, b in zip(days, days[1:]) if by_day[a] == by_day[b]]
check(not repeats, 'no day in the committed file repeats the day before' + (f' {repeats}' if repeats else ''))

print()
print('FAIL: %d check(s)' % len(FAILS) if FAILS else 'All checks passed.')
sys.exit(1 if FAILS else 0)
