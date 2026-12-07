import unittest
from pathlib import Path

class CollectionTest(unittest.TestCase):
    def test_sources_and_entry(self):
        root = Path(__file__).resolve().parents[1] / 'web'
        galway = (root/'galway').exists()
        slug = 'galway' if galway else 'smithsonian'
        self.assertIn('./'+slug+'/', (root/'index.html').read_text())
        page = (root/slug/'index.html').read_text()
        self.assertEqual(page.count('<article'), 10)
        self.assertEqual(page.count('Copy attribution' if galway else 'CC0 metadata file'), 10)
        self.assertIn('reproduction' if galway else 'Image rights unspecified', page)
