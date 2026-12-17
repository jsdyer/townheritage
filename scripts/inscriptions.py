"""Rebuild the reviewed UNESCO WHC001 release. Page descriptions and images are excluded."""
from collections import Counter
from datetime import datetime,timezone
from hashlib import sha256
import json
from pathlib import Path
import sys
from urllib.request import urlopen
SOURCE='https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/exports/json?lang=en&timezone=UTC'
OUTPUT=Path(__file__).resolve().parents[1]/'web/world-heritage/sites.json'
def validate(d):
    rows=d['sites']
    if not (d['count']==len(rows)==len({r['id'] for r in rows})==1273 and
            Counter(r['kind'] for r in rows)=={'Cultural':991,'Natural':240,'Mixed':42} and
            sum('Canada' in r['countries'] for r in rows)==22 and
            sum(len(r['countries'])>1 for r in rows)==51 and
            all(r['id'].isdigit() and r['name'].strip() and 1978<=r['year']<=2026 and
                r['countries'] and len(set(r['countries']))==len(r['countries']) for r in rows)):
        raise ValueError('Review UNESCO IDs, places, year range and edition totals')
    if sha256(encode(rows)).hexdigest()!=d['digest']:raise ValueError('Heritage timeline changed')
def encode(rows):
    return json.dumps(rows,ensure_ascii=False,separators=(',',':')).encode()
def make(data):
    rows=sorted([dict(id=r['id_no'],name=r['name_en'],year=int(r['date_inscribed']),
                      countries=r['states_names'],kind=r['category']) for r in data],key=lambda r:(r['year'],r['name']))
    d=dict(source=SOURCE,checked=datetime.now(timezone.utc).date().isoformat(),count=len(rows),
           digest=sha256(encode(rows)).hexdigest(),sites=rows)
    validate(d)
    return d
if __name__=='__main__':
    raw=Path(sys.argv[1]).read_bytes() if len(sys.argv)>1 else urlopen(SOURCE,timeout=120).read()
    d=make(json.loads(raw))
    OUTPUT.write_bytes(encode(d)+b'\n')
