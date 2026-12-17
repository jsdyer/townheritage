from pathlib import Path
import json, unittest, sys
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts'))
from inscriptions import validate

class Inscriptions(unittest.TestCase):
    def setUp(self):
        self.data=json.loads((ROOT/'web/world-heritage/sites.json').read_bytes())
    def test_sites_and_dated_snapshot(self):
        validate(self.data)
        self.assertEqual(sum(r['year']==1978 for r in self.data['sites']),12)
    def test_replacing_an_id_even_with_equal_totals(self):
        rows=self.data['sites']
        rows[1]['id']=rows[0]['id']
        with self.assertRaises(ValueError): validate(self.data)
    def test_preserve_host_names_without_iso_codes(self):
        self.assertTrue(any('Jerusalem' in r['name'] and r['countries'] for r in self.data['sites']))
