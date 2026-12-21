"""Cross-check live HTTP outputs against independent seed projections."""
import csv
import io
import json
from pathlib import Path
import tempfile
import threading
import unittest
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from ntn.server import make_server


class SeedContractTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.server = make_server(Path(temp.name) / "audit.sqlite3", "127.0.0.1", 0)
        self.addCleanup(self.server.server_close)
        worker = threading.Thread(target=self.server.serve_forever)
        worker.start()
        self.addCleanup(worker.join)
        self.addCleanup(self.server.shutdown)
        self.base = f"http://127.0.0.1:{self.server.server_port}"
        self.seed = json.loads((Path(__file__).resolve().parents[1] /
                                "data/seed.json").read_text(encoding="utf-8"))

    def read(self, path, body=None, method=None):
        headers = {"Content-Type": "application/json", "X-NTN-Local": "1",
                   "Origin": self.base} if body is not None else {}
        payload = json.dumps(body).encode() if body is not None else None
        with urlopen(Request(self.base + path, payload, headers, method=method), timeout=5) as response:
            return response.read()

    def get_json(self, path, body=None, method=None):
        return json.loads(self.read(path, body, method))

    def test_seed_evidence_uses_are_not_register_entries(self):
        uses = [e for t in self.seed["threats"] for e in t["evidence"]
                if e["reference_id"] and e["basis"] != "Assumption"]
        before = self.get_json("/api/validation")
        register = self.get_json("/api/references")
        self.assertEqual(len(register), len(self.seed["references"]))
        self.assertEqual(before["cited"], len(uses))
        self.assertEqual(before["checked"], 0)
        t = self.get_json("/api/threats/T-02")
        source = next(e for e in t["evidence"] if e["reference_id"] == "R1")
        t["evidence"].append(dict(source, note='Synthetic café, "quoted"'))
        self.get_json("/api/threats/T-02", t, "PUT")
        self.assertEqual(self.get_json("/api/validation"), dict(before, cited=len(uses) + 1))
        self.assertEqual(self.get_json("/api/references"), register)
        exported = self.get_json("/api/catalogue.json")
        self.assertEqual(next(r for r in exported["threats"] if r["id"] == "T-02")["evidence"][-1],
                         t["evidence"][-1])
        csv_body = self.read("/api/threats.csv?component=C3&stride=Tampering")
        [row] = list(csv.DictReader(io.StringIO(csv_body.decode("utf-8-sig"))))
        self.assertEqual(row["id"], "T-02")
        self.assertEqual(json.loads(row["evidence"])[-1], t["evidence"][-1])

    def test_seed_filter_projections_and_dashboard_independence(self):
        drafts = self.seed["threats"]
        bands = lambda t: next(b for max_score, b in
                               [(3, "Low"), (7, "Medium"), (11, "High"), (16, "Critical")]
                               if t["feasibility"] * t["impact"] <= max_score)
        filters = {
            "component": ("C3", lambda t: "C3" in t["components"]),
            "stride": ("Tampering", lambda t: t["stride"] == "Tampering"),
            "band": ("High", lambda t: bands(t) == "High"),
            "confidence": ("Low", lambda t: t["confidence"] == "Low"),
            "review_status": ("Draft", lambda t: t["review_status"] == "Draft"),
            "q": ("t-02", lambda t: "t-02" in json.dumps(t, ensure_ascii=False).casefold()),
        }
        baseline = self.get_json("/api/validation")
        for key, (value, predicate) in filters.items():
            with self.subTest(filter=key):
                query = "?" + urlencode({key: value})
                expected = sorted(t["id"] for t in drafts if predicate(t))
                result = self.get_json("/api/threats" + query)
                self.assertEqual(result["count"], len(expected))
                self.assertEqual(sorted(t["id"] for t in result["items"]), expected)
                rows = csv.DictReader(io.StringIO(self.read("/api/threats.csv" + query).decode("utf-8-sig")))
                self.assertEqual(sorted(row["id"] for row in rows), expected)
        self.assertEqual(self.get_json("/api/threats?confidence=High")["items"], [])
        self.assertEqual(self.get_json("/api/validation"), baseline)

    def test_rank_impact_and_id_ties_then_unscored(self):
        template = self.get_json("/api/threats/T-02")
        for tid, f, i, confidence in [("T-91", 4, 2, "High"), ("T-92", 2, 4, "High"),
                                       ("T-90", 2, 4, "Low"), ("T-89", None, None, "High")]:
            dims = dict.fromkeys(template["impact_dimensions"], "Minimal")
            if i:
                dims["integrity"] = "Severe" if i == 4 else "Limited"
            self.get_json("/api/threats", dict(template, id=tid, feasibility=f, impact=i,
                                              impact_dimensions=dims, confidence=confidence), "POST")
        items = self.get_json("/api/threats")["items"]
        self.assertEqual([x["id"] for x in items if x["id"] in {"T-89", "T-90", "T-91", "T-92"}],
                         ["T-90", "T-92", "T-91", "T-89"])
        self.assertEqual(items[-1]["band"], "Unscored")
