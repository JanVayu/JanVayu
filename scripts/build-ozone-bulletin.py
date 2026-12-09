#!/usr/bin/env python3
"""Where CPCB's daily bulletin names ozone, 2026: data/ozone-bulletin-2026.json.

Why this exists. A Hindu Data Point of 9 December 2026 reported CAMS maps showing
most of India in the poor to extremely poor ozone bands, and CSE's June 2026
analysis counted 8-hour ozone exceedances in 25 cities. Neither says what
India's own daily index shows. This reads the bulletin record the repository
already holds (data/raw/cpcb-bulletins-2026.csv.gz) and counts the days on which
CPCB names ozone as a prominent pollutant.

What it counts, and what it refuses to.

* A city-day is a row of the CSV with a numeric AQI. The prominent_pollutant
  field holds one pollutant or several joined by "|". The bulletin does not say
  whether the order carries meaning (both "PM10|O3" and "O3|PM10" occur), so
  "named" means present anywhere in the field, and "alone" means the field is
  exactly "O3".
* An AQI is the highest sub-index, so a day on which ozone alone is named and
  the AQI is 101 or more has an ozone 8-hour value above 100 ug/m3 (CPCB's
  Moderate band for ozone starts at 101). That inference is made only for "alone".
* A day on which another pollutant scores higher hides the ozone value. The
  bulletin cannot show an ozone exceedance behind a higher PM10 sub-index, and
  this does not try to.
* No average AQI. Days are counted, never averaged.

    python3 scripts/build-ozone-bulletin.py            # write
    python3 scripts/build-ozone-bulletin.py --check    # offline, for CI
"""
import csv, gzip, json, sys, os
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "data/raw/cpcb-bulletins-2026.csv.gz")
OUT = os.path.join(ROOT, "data/ozone-bulletin-2026.json")
# Cities CSE named in its March to May 2026 analysis, with CSE's published
# 8-hour exceedance days (cseindia.org, 30 June 2026), where it gave one.
CSE = {"Delhi": 71, "Bhopal": 60, "Bengaluru": 55, "Patna": 24, "Muzaffarpur": 21}
OTHER = ["Mumbai", "Chandigarh", "Lucknow", "Jaipur", "Ahmedabad", "Chennai", "Kolkata", "Hyderabad"]
WIN = ("2026-03-01", "2026-05-10")  # CSE's window: 71 days
# The post quotes counts to this date. The bulletin file grows every day, so the
# script stops here and the CI check stays valid after the next refresh.
CUTOFF = "2026-12-07"


def load():
    with gzip.open(SRC, "rt") as f:
        return [r for r in csv.DictReader(f) if r["aqi"].isdigit() and r["date"] <= CUTOFF]


def ps(r):
    return r["prominent_pollutant"].split("|") if r["prominent_pollutant"] else []


def build():
    rows = load()
    alone = [r for r in rows if ps(r) == ["O3"]]
    named = [r for r in rows if "O3" in ps(r)]
    months = []
    mt = Counter(r["date"][:7] for r in rows)
    ma = Counter(r["date"][:7] for r in alone)
    mn = Counter(r["date"][:7] for r in named)
    for m in sorted(mt):
        months.append({"month": m, "city_days": mt[m], "ozone_alone": ma[m], "ozone_named": mn[m]})
    cities = []
    for c in list(CSE) + OTHER:
        cr = [r for r in rows if r["city"] == c]
        w = [r for r in cr if WIN[0] <= r["date"] <= WIN[1]]
        a = [r for r in w if ps(r) == ["O3"]]
        n = [r for r in w if "O3" in ps(r)]
        cities.append({
            "city": c,
            "stations_max": max((int(r["stations_total"]) for r in cr), default=0),
            "window_days": len(w),
            "window_ozone_named": len(n),
            "window_ozone_alone": len(a),
            "window_alone_aqi_101_plus": sum(int(r["aqi"]) >= 101 for r in a),
            "cse_exceedance_days": CSE.get(c),
            "year_ozone_alone": sum(ps(r) == ["O3"] for r in cr),
        })
    return {
        "_meta": {
            "source": "CPCB daily AQI bulletins, parsed into data/raw/cpcb-bulletins-2026.csv.gz",
            "first_date": min(r["date"] for r in rows),
            "last_date": max(r["date"] for r in rows),
            "window": list(WIN),
            "rule": "named = ozone anywhere in the prominent-pollutant field; alone = the field is exactly O3. Days are counted, never averaged.",
            "cse": "CSE, Ozone pollution spreading across Indian cities, 30 June 2026 (cseindia.org)",
        },
        "totals": {
            "city_days": len(rows),
            "ozone_alone": len(alone),
            "ozone_named": len(named),
            "alone_aqi_101_plus": sum(int(r["aqi"]) >= 101 for r in alone),
            "alone_aqi_201_plus": sum(int(r["aqi"]) >= 201 for r in alone),
            "cities_reporting": len({r["city"] for r in rows}),
            "cities_with_ozone_alone": len({r["city"] for r in alone}),
        },
        "months": months,
        "cities": cities,
    }


def main():
    d = build()
    text = json.dumps(d, indent=1, ensure_ascii=False) + "\n"
    if "--check" in sys.argv:
        cur = open(OUT, encoding="utf-8").read() if os.path.exists(OUT) else ""
        if cur != text:
            print("data/ozone-bulletin-2026.json is stale: run scripts/build-ozone-bulletin.py")
            sys.exit(1)
        print("ozone bulletin data current")
        return
    open(OUT, "w", encoding="utf-8").write(text)
    print("wrote", OUT, d["totals"])


main()
