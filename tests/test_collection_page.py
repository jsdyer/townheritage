import unittest
from pathlib import Path

class CollectionTest(unittest.TestCase):
    def test_sources_and_entry(self):
        root = Path(__file__).resolve().parents[1] / 'web'
        self.assertIn('./galway/', (root/'index.html').read_text())
        self.assertIn('/galway/', (root/'sitemap.xml').read_text())
        page = (root/'galway/index.html').read_text()
        self.assertEqual(page.count('<article'), 10)
        self.assertEqual(page.count('Copy attribution'), 10)
        self.assertIn('reproduction', page)
