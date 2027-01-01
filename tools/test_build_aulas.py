from __future__ import annotations

from datetime import date
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

import build_aulas  # noqa: E402
import check_fontes  # noqa: E402


class BuildAulasTests(unittest.TestCase):
    def test_generated_modules_are_up_to_date(self) -> None:
        self.assertEqual(build_aulas.build(check=True), [])

    def test_sources_box_lists_links_and_dates(self) -> None:
        meta = {"aula": "b01", "reescrita": True, "escrito_em": "2026-12-20",
                "fontes": [{"titulo": "PEP 8", "tipo": "oficial", "url": "https://peps.python.org/pep-0008/",
                            "verificado_em": "2026-12-20"}]}
        box = build_aulas.sources_box(meta)
        self.assertIn('href="https://peps.python.org/pep-0008/"', box)
        self.assertIn("verificada em 20/12/2026", box)
        self.assertEqual(build_aulas.sources_box({"aula": "b02", "fontes": []}), "")

    def test_review_flags_missing_stale_and_unrewritten(self) -> None:
        today = date(2027, 6, 1)
        self.assertEqual(check_fontes.review({"fontes": []}, today), ["sem fontes registradas"])
        meta = {"risco": "ferramenta", "reescrita": True,
                "fontes": [{"titulo": "A", "verificado_em": "2027-01-01"}, {"titulo": "B"}]}
        issues = check_fontes.review(meta, today)
        self.assertTrue(any(i.startswith("vencida") for i in issues))
        self.assertTrue(any(i.startswith("nunca verificada") for i in issues))
        fresh = {"risco": "estavel", "reescrita": True, "fontes": [{"titulo": "C", "verificado_em": "2027-05-01"}]}
        self.assertEqual(check_fontes.review(fresh, today), [])  # negative control


if __name__ == "__main__":
    unittest.main()
