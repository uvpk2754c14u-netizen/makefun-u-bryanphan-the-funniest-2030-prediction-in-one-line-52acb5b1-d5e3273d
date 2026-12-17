from pathlib import Path
import tempfile
import unittest

import main as entry_main

class TestEntry(unittest.TestCase):
    def test_write_entry_to_temp_dir(self):
        with tempfile.TemporaryDirectory() as tmp:
            out_file = Path(tmp) / 'entry.txt'
            entry_main.write_entry(str(out_file))
            raw = out_file.read_bytes()
            text = raw.decode('utf-8')
            self.assertEqual(text, entry_main.ANSWER)
            self.assertTrue(1 <= len(text) <= 199)
            self.assertNotIn('\n', text)
            self.assertNotIn('\r', text)

if __name__ == '__main__':
    unittest.main()
