"""Meaningful end-to-end checks using only Python's standard library.

All data written by these tests lives in a temporary database.
No fabricated ratings enter the delivered research database.
"""
import base64
import copy
import csv
import io
import json
import sqlite3
import subprocess
import sys
import tempfile
import threading
import unittest
from contextlib import closing
from datetime import date
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from ntn.domain import COMPONENTS, DIMENSIONS, FEASIBILITY, FLOWS, LEVELS, STRIDE, Conflict, Invalid
from ntn.repository import Repository
from ntn.server import csv_bytes, make_server


class ProjectTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.path = Path(self.temp.name) / "test.sqlite3"
        self.repo = Repository(self.path)

    def tearDown(self):
        self.temp.cleanup()

    def rating(self, tid="T-02", rater="John", f=2, i=4, revision=1):
        return {"threat_id": tid, "revision": revision, "rater": rater,
                "feasibility": f, "impact": i,
                "feasibility_reason": "TEST ONLY: privileged access is required.",
                "impact_reason": "TEST ONLY: ground administration is affected."}

    def test_seed_has_ten_records_and_new_fields(self):
        threats = self.repo.threats()
        self.assertEqual(len(threats), 10)
        self.assertEqual([t["id"] for t in threats],
                         ["T-02", "T-07", "T-08", "T-01", "T-04", "T-06",
                          "T-09", "T-10", "T-03", "T-05"])
        for t in threats:
            self.assertIn("impact_rule", t)
            self.assertIsInstance(t["impact_dimensions"], dict)
            self.assertIsInstance(t["maritime_mapping"], str)
            for e in t["evidence"]:
                self.assertIn("supports", e)
            for m in t["mitigations"]:
                self.assertIn("supports", m)
        refs = self.repo.references()
        self.assertEqual(len(refs), 17)
        # Every evidence entry and every mitigation entry has a known supports value.
        for t in threats:
            for e in t["evidence"] + t["mitigations"]:
                self.assertIn(e["supports"], ["Threat", "Score", "Mitigation", "Method"])

    def test_feasibility_criteria_do_not_mention_evidence(self):
        # The supervisor's feedback: feasibility is about access, equipment and skill.
        # Evidence confidence is a separate dimension.
        for level in FEASIBILITY:
            self.assertNotIn("evidence", level["criteria"].lower())
            self.assertNotIn("supported by", level["criteria"].lower())
        self.assertNotIn("valid credentials", FEASIBILITY[2]["criteria"].lower())
        record = self.repo.threat("T-07")
        self.assertIn("obtain", record["feasibility_reason"])
        self.assertIn("restricted", record["feasibility_reason"])
        changed = self.repo.save_threat({**record, "confidence": "High"})
        self.assertEqual(changed["score"], record["score"])

    def test_end_to_end_proposals_and_integrity(self):
        for t in self.repo.threats():
            self.assertEqual(t["review_status"], "Draft")
            self.assertFalse(t["reviewer"] or t["review_date"])
            self.assertEqual(set(t["impact_dimensions"]), set(DIMENSIONS))
            self.assertEqual(t["impact"], max(LEVELS.index(v) + 1 for v in t["impact_dimensions"].values()))
            self.assertTrue(t["feasibility_reason"] and t["impact_reason"])
            for entry in t["evidence"]:
                self.assertFalse(entry["checked"] or entry["checked_by"] or entry["checked_date"])
                if entry["reference_id"] in {"R1", "R2", "R8", "R12"}:
                    self.assertEqual(entry["supports"], "Mitigation")
                    self.assertEqual(entry["basis"], "Context")
        t = self.repo.threat("T-10")
        self.assertEqual(t["impact_dimensions"]["integrity"], "Major")
        for edit in [{"impact": 2}, {"impact": 4}, {"impact_dimensions": {}}, {"scenario": "S2"}]:
            with self.assertRaises(Invalid):
                self.repo.save_threat({**t, **edit})
        t["evidence"][0]["supports"] = "Threat"
        with self.assertRaises(Invalid):
            self.repo.save_threat(t)

    def test_worksheet_assessment_is_separate_from_human_results(self):
        sheet = self.repo.coverage()
        self.assertEqual((sheet["documented"], sheet["completed"]), (66, 0))
        cells = {(c["entity"], c["stride"]): c for c in sheet["cells"]}
        self.assertEqual(set(cells), {(e["id"], s) for e in COMPONENTS + FLOWS for s in STRIDE})
        for (entity, stride), c in cells.items():
            self.assertEqual(c["status"], "Pending")
            self.assertFalse(c["reviewer"] or c["review_date"])
            a = c["assessment"]
            self.assertTrue(a["reason"].strip())
            self.assertTrue(set(a["threat_ids"]) <= set(c["candidates"]))
            na = entity.startswith("F") and stride in ("Spoofing", "Repudiation", "Elevation of Privilege")
            self.assertEqual(a["outcome"] == "N/A", na)
            if na:
                self.assertFalse(c["candidates"] or a["threat_ids"])
            else:
                self.assertEqual(a["outcome"], "Linked" if a["threat_ids"] else "No separate threat")
        cell = cells["F5", "Spoofing"]
        decision = {**cell, "status": "N/A", "reason": "TEST ONLY: endpoint identity check",
                    "reviewer": "TEST ONLY", "review_date": date.today().isoformat()}
        for edit in [{"status": "Linked", "threat_ids": ["T-07"]}, {"reason": ""}, {"reviewer": ""},
                     {"entity": "C6"}, {"stride": "Tampering"}]:
            with self.assertRaises(Invalid):
                self.repo.save_coverage({**decision, **edit})
        self.repo.save_coverage(decision)
        self.assertEqual(Repository(self.path).validation()["completed"], 1)

    def test_dashboard_tracks_only_real_checks_and_current_ratings(self):
        v = self.repo.validation()
        self.assertEqual((v["reviewed"], v["checked"], v["pairs"], v["submissions"]), (0, 0, 0, 0))
        self.assertEqual(v["cited"], sum(bool(e["reference_id"]) for t in self.repo.threats() for e in t["evidence"]))
        self.repo.submit_rating(self.rating())
        self.assertEqual(self.repo.validation()["submissions"], 1)
        self.repo.submit_rating(self.rating(rater="Marius"))
        self.assertEqual(self.repo.validation()["pairs"], 1)
        t = self.repo.threat("T-02")
        t["evidence"][0].update(checked=True, checked_by="TEST ONLY", checked_date=date.today().isoformat())
        self.repo.save_threat({**t, "review_status": "Reviewed", "reviewer": "TEST ONLY",
                               "review_date": date.today().isoformat()})
        v = self.repo.validation()
        self.assertEqual((v["reviewed"], v["checked"], v["pairs"], v["submissions"]), (1, 1, 0, 0))
        self.assertEqual(len(self.repo.evaluation_export()["initial_ratings"]), 2)

    def test_source_scope_and_standards(self):
        t = self.repo.threat("T-01")
        for ref in ("R1", "R2", "R8", "R12", "R6", "R3"):
            with self.subTest(ref=ref), self.assertRaises(Invalid):
                entry = {**t["evidence"][0], "reference_id": ref, "supports": "Threat", "basis": "Direct"}
                self.repo.save_threat({**t, "evidence": [entry]})
        self.assertEqual([x["id"] for x in self.repo.threats()
                          if any(e["reference_id"] == "R3" for e in x["evidence"])], ["T-03"])
        self.assertIn("threat-modeling study", next(r["note"] for r in self.repo.references() if r["id"] == "R6"))

    def test_offline_snapshot_contains_counts_without_individual_ratings(self):
        self.repo.submit_rating(self.rating())
        output = Path(self.temp.name) / "offline.html"
        script = Path(__file__).resolve().parents[1] / "scripts/build_backup.py"
        subprocess.run([sys.executable, str(script), "--db", str(self.path), "--output", str(output)],
                       check=True, capture_output=True)
        html = output.read_text(encoding="utf-8")
        for name in ("S1-service-overview.png", "S1-security-view.png"):
            png = (script.parents[1] / "docs" / "architecture" / name).read_bytes()
            self.assertIn("data:image/png;base64," + base64.b64encode(png).decode("ascii"), html)
        snapshot, _ = json.JSONDecoder().raw_decode(html.split("<script>const data=", 1)[1])
        self.assertEqual(snapshot["validation"], self.repo.validation())
        self.assertEqual(snapshot["validation"]["submissions"], 1)
        self.assertEqual(len(snapshot["cells"]), 66)
        self.assertNotIn(self.rating()["feasibility_reason"], html)

    def test_filter_intersection_and_csv_values(self):
        query = {"component": "C3", "stride": "Tampering"}
        records = self.repo.threats(query)
        self.assertEqual([t["id"] for t in records], ["T-02"])
        rows = list(csv.DictReader(io.StringIO(csv_bytes(records).decode("utf-8-sig"))))
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["score"], "8")
        self.assertEqual(json.loads(rows[0]["flows"]), ["F3", "F5"])
        self.assertEqual(json.loads(rows[0]["impact_dimensions"]), records[0]["impact_dimensions"])
        self.assertEqual(rows[0]["description"], records[0]["description"])
        self.assertEqual(self.repo.threats({"component": "C1", "stride": "Repudiation"}), [])
        with self.assertRaises(Invalid):
            self.repo.threats({"component": "C99"})

    def test_all_matrix_bands_via_persisted_records(self):
        # Test externally specified expectations for every matrix coordinate.
        expected = [["Low", "Low", "Low", "Medium"],
                    ["Low", "Medium", "Medium", "High"],
                    ["Low", "Medium", "High", "Critical"],
                    ["Medium", "High", "Critical", "Critical"]]
        for f in range(1, 5):
            for i in range(1, 5):
                t = self.repo.threat("T-02")
                t.update(feasibility=f, impact=i, impact_dimensions=dict.fromkeys(DIMENSIONS, LEVELS[i-1]))
                saved = self.repo.save_threat(t)
                self.assertEqual(saved["score"], f * i)
                self.assertEqual(saved["band"], expected[f-1][i-1])

    def test_validate_ratings_mappings_sources_and_review(self):
        t = self.repo.threat("T-02")
        bad_cases = [{"feasibility": True}, {"impact": 5}, {"components": ["C99"]},
                     {"feasibility": None}, {"confidence": "Certain"},
                     {"review_status": "Reviewed", "reviewer": "", "review_date": ""}]
        for changes in bad_cases:
            with self.subTest(changes=changes), self.assertRaises(Invalid):
                self.repo.save_threat({**t, **changes})
        invalid = copy.deepcopy(t)
        invalid["evidence"][0].update(checked=True, reference_id="R1", locator="", checked_by="John", checked_date=date.today().isoformat())
        with self.assertRaises(Invalid):
            self.repo.save_threat(invalid)
        invalid["evidence"][0].update(checked=False, reference_id="R99")
        with self.assertRaises(Invalid):
            self.repo.save_threat(invalid)
        # The supports field is required and must be one of the known values.
        bad = copy.deepcopy(t)
        bad["evidence"][0]["supports"] = "NotAValue"
        with self.assertRaises(Invalid):
            self.repo.save_threat(bad)
        bad2 = copy.deepcopy(t)
        del bad2["evidence"][0]["supports"]
        with self.assertRaises(Invalid):
            self.repo.save_threat(bad2)
        bad3 = copy.deepcopy(t)
        del bad3["mitigations"][0]["supports"]
        with self.assertRaises(Invalid):
            self.repo.save_threat(bad3)
        # Reject unknown dimensions and invalid levels.
        bad4 = copy.deepcopy(t)
        bad4["impact_dimensions"] = {"confidentiality": "Limited", "weird": "Limited"}
        with self.assertRaises(Invalid):
            self.repo.save_threat(bad4)
        bad5 = copy.deepcopy(t)
        bad5["impact_dimensions"] = {"confidentiality": "NotALevel"}
        with self.assertRaises(Invalid):
            self.repo.save_threat(bad5)
        bad6 = copy.deepcopy(t)
        bad6["impact_rule"] = "NotARule"
        with self.assertRaises(Invalid):
            self.repo.save_threat(bad6)

    def test_persistence_and_edit_conflict(self):
        t = self.repo.threat("T-02")
        t["title"] = "TEST ONLY: changed title"
        changed = self.repo.save_threat(t)
        self.assertEqual(changed["revision"], 2)
        self.assertEqual(Repository(self.path).threat("T-02")["title"], t["title"])
        with self.assertRaises(Conflict):
            self.repo.save_threat(t)
        with self.assertRaises(Conflict):
            self.repo.save_threat(t, new=True)

    def test_blind_locked_initial_ratings_and_revision_history(self):
        self.repo.submit_rating(self.rating())
        marius = self.repo.consistency("Marius")
        row = next(r for r in marius["records"] if r["id"] == "T-02")
        self.assertEqual(row["ratings"], [])
        with self.assertRaises(Conflict):
            self.repo.submit_rating(self.rating(f=3))
        self.repo.submit_rating(self.rating(rater="Marius", f=3))
        result = self.repo.consistency("John")
        self.assertEqual(result["pairs"], 1)
        self.assertEqual(result["feasibility_percent"], 0)
        self.assertEqual(result["impact_percent"], 100)
        self.repo.save_consensus({"threat_id": "T-02", "revision": 1, "outcome": "Agreed",
                                  "feasibility": 2, "impact": 4, "reason": "TEST ONLY: applied privileged access criterion.",
                                  "criterion": "F2 privileged access", "recorded_by": "TEST ONLY: both students"})
        t = self.repo.threat("T-02")
        self.repo.save_threat({**t, "title": t["title"] + " TEST"})
        self.assertEqual(self.repo.consistency("John")["pairs"], 0)
        exported = self.repo.evaluation_export()
        self.assertEqual(len(exported["initial_ratings"]), 2)
        self.assertEqual(len(exported["consensus"]), 1)

    def test_agreement_denominator_and_escalation(self):
        for tid in ["T-01", "T-02"]:
            self.repo.submit_rating(self.rating(tid, "John", 2, 3))
            self.repo.submit_rating(self.rating(tid, "Marius", 2, 3 if tid == "T-01" else 4))
        self.repo.submit_rating(self.rating("T-03", "John", 2, 2))
        result = self.repo.consistency("Marius")
        self.assertEqual(result["pairs"], 2)
        self.assertEqual(result["feasibility_percent"], 100)
        self.assertEqual(result["impact_percent"], 50)
        self.repo.save_consensus({"threat_id": "T-02", "revision": 1, "outcome": "Escalated",
                                  "reason": "TEST ONLY: disagreement needs supervisor feedback.",
                                  "criterion": "I3 scope versus I4 ground administration", "recorded_by": "TEST ONLY"})
        self.assertEqual(self.repo.consistency("John")["escalated"], 1)
        self.assertEqual(self.repo.threat("T-02")["score"], 8)

    def test_coverage_requires_matching_mapping_and_human_outcome(self):
        cells = self.repo.coverage()["cells"]
        self.assertEqual(len(cells), 66)
        c = next(c for c in cells if c["entity"] == "C3" and c["stride"] == "Tampering")
        self.assertEqual(c["status"], "Pending")
        self.assertEqual(c["candidates"], ["T-02"])
        data = {**c, "status": "Linked", "threat_ids": ["T-02"], "reason": "TEST ONLY: reviewed matching candidate.", "reviewer": "TEST ONLY", "review_date": date.today().isoformat()}
        self.repo.save_coverage(data)
        self.assertEqual(self.repo.coverage()["completed"], 1)
        with self.assertRaises(Conflict):
            self.repo.save_coverage(data)
        other = next(c for c in cells if c["entity"] == "C1" and c["stride"] == "Tampering")
        with self.assertRaises(Invalid):
            self.repo.save_coverage({**data, **other, "status": "Linked", "threat_ids": ["T-02"]})
        self.repo.save_threat(self.repo.threat("T-02"))
        self.assertEqual(self.repo.coverage()["completed"], 0)

    def test_new_candidate_invalidates_prior_no_threat_outcome(self):
        cell = next(c for c in self.repo.coverage()["cells"] if c["entity"] == "C3" and c["stride"] == "Tampering")
        self.repo.save_coverage({**cell, "status": "No applicable threat", "reason": "TEST ONLY: provisional review.", "reviewer": "TEST ONLY", "review_date": date.today().isoformat()})
        new = self.repo.threat("T-02")
        new.update(id="T-11", title="TEST ONLY: additional matching candidate")
        self.repo.save_threat(new, new=True)
        self.assertEqual(self.repo.coverage()["completed"], 0)

    def test_backup_is_valid_sqlite_and_formula_csv_is_safe(self):
        blob = self.repo.snapshot()
        backup = Path(self.temp.name) / "backup.sqlite3"
        backup.write_bytes(blob)
        with closing(sqlite3.connect(backup)) as db:
            self.assertEqual(db.execute("PRAGMA integrity_check").fetchone()[0], "ok")
            self.assertEqual(db.execute("SELECT COUNT(*) FROM threats").fetchone()[0], 10)
        t = self.repo.threat("T-02")
        t["title"] = '=HYPERLINK("https://example.invalid")'
        csv_text = csv_bytes([t]).decode("utf-8-sig")
        row = next(csv.DictReader(io.StringIO(csv_text)))
        self.assertTrue(row["title"].startswith("'="))


class HTTPTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory()
        cls.server = make_server(Path(cls.temp.name) / "http.sqlite3", port=0)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.base = "http://127.0.0.1:" + str(cls.server.server_port)

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join()
        cls.temp.cleanup()

    def request(self, path, body=None, headers=None):
        req = Request(self.base + path, data=json.dumps(body).encode() if body is not None else None,
                      headers=headers or {})
        try:
            with urlopen(req, timeout=5) as response:
                return response.status, response.headers, response.read()
        except HTTPError as error:
            return error.code, error.headers, error.read()

    def test_browser_assets_api_and_filtered_export(self):
        validation = json.loads(self.request("/api/validation")[2])
        self.assertEqual(validation["documented"], 66)
        self.assertNotIn("ratings", validation)
        for path in ["/", "/app.js", "/style.css", "/backup.html", "/api/model", "/api/health", "/api/references", "/api/openapi.json"]:
            with self.subTest(path=path):
                self.assertEqual(self.request(path)[0], 200)
        for name in ("S1-service-overview.png", "S1-security-view.png", "S1-transparent-LEO-NTN.drawio"):
            with self.subTest(name=name):
                status, headers, body = self.request("/architecture/" + name)
                self.assertEqual(status, 200)
                self.assertEqual(body, (Path(__file__).resolve().parents[1] / "docs" / "architecture" / name).read_bytes())
                if name.endswith(".png"):
                    self.assertEqual(headers.get_content_type(), "image/png")
        self.assertEqual(self.request("/architecture/S1-overview-source.xml")[0], 404)
        result = json.loads(self.request("/api/threats?component=C3&stride=Tampering")[2])
        self.assertEqual([x["id"] for x in result["items"]], ["T-02"])
        text = self.request("/api/threats.csv?component=C3&stride=Tampering")[2].decode("utf-8-sig")
        self.assertEqual([x["id"] for x in csv.DictReader(io.StringIO(text))], ["T-02"])

    def test_invalid_requests_and_local_write_boundary(self):
        self.assertEqual(self.request("/api/threats?component=C99")[0], 400)
        self.assertEqual(self.request("/api/threats?component=C1&component=C2")[0], 400)
        self.assertEqual(self.request("/api/consistency")[0], 400)
        self.assertEqual(self.request("/api/threats/T-99")[0], 404)
        self.assertEqual(self.request("/../run.py")[0], 404)
        self.assertEqual(self.request("/api/threats", headers={"Host": "untrusted.invalid"})[0], 400)
        self.assertEqual(self.request("/api/ratings", body={})[0], 400)
        self.assertEqual(self.request("/api/ratings", body={}, headers={"Content-Type": "application/json", "X-NTN-Local": "1", "Origin": "https://untrusted.invalid"})[0], 400)

    def test_write_read_persistence_and_backup_routes(self):
        rating = {"threat_id": "T-01", "revision": 1, "rater": "John", "feasibility": 2, "impact": 3,
                  "feasibility_reason": "TEST ONLY: specialist equipment.", "impact_reason": "TEST ONLY: shared service."}
        headers = {"Content-Type": "application/json", "X-NTN-Local": "1"}
        self.assertEqual(self.request("/api/ratings", rating, headers)[0], 201)
        self.assertEqual(self.request("/api/ratings", rating, headers)[0], 409)
        data = json.loads(self.request("/api/consistency?rater=Marius")[2])
        self.assertEqual(next(r for r in data["records"] if r["id"] == "T-01")["ratings"], [])
        self.assertTrue(self.request("/api/database.sqlite3")[2].startswith(b"SQLite format 3"))


if __name__ == "__main__":
    unittest.main(verbosity=2)
