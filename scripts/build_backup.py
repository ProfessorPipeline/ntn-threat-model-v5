"""Build the portable, read-only S1 viewer. No individual ratings are embedded."""
import argparse
import base64
import json
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from ntn.domain import MODEL
from ntn.repository import DEFAULT_DB, Repository, now
from ntn.server import CSV_FIELDS


def diagram_uri(filename):
    png = (ROOT / "docs" / "architecture" / filename).read_bytes()
    return "data:image/png;base64," + base64.b64encode(png).decode("ascii")


def main():
    parser = argparse.ArgumentParser()
    source = parser.add_mutually_exclusive_group()
    source.add_argument("--db", type=Path, default=DEFAULT_DB)
    source.add_argument("--seed", action="store_true", help="Build from fresh proposals without touching a working database")
    parser.add_argument("--output", type=Path, default=ROOT / "web/backup.html")
    args = parser.parse_args()
    with tempfile.TemporaryDirectory() as temp:
        repo = Repository(Path(temp) / "seed.sqlite3" if args.seed else args.db)
        data = {"threats": repo.threats(), "references": repo.references(), "csv_fields": CSV_FIELDS,
                "validation": repo.validation(), "model": MODEL, "cells": repo.coverage()["cells"]}
        payload = json.dumps(data, ensure_ascii=False).replace("<", "\\u003c")
    html = '''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>S1 NTN · Offline backup</title>
<style>
@font-face{font-family:Plex;src:url(OFFLINE_SANS) format('woff2');font-style:normal;font-weight:400;font-display:swap}
:root{color-scheme:dark;--canvas:#0D0E10;--rail:#121417;--panel:#16181C;--hover:#1B1E23;--rule:#262A31;--rule-2:#363B44;--edge:#69747E;--text:#E6E8EB;--text-2:#9BA1A8;--meta:#87919B;--amber:#D99038;--amber-tint:rgba(217,144,56,.10);--green:#4F9D7A;--red-text:#E7897F;--mono:Consolas,ui-monospace,monospace}
*{box-sizing:border-box}
body{margin:0;background:var(--canvas);color:var(--text);font:15px/1.6 Plex,"Segoe UI",system-ui,sans-serif;font-variant-numeric:tabular-nums}
header{background:var(--rail);border-bottom:1px solid var(--rule-2);padding:24px max(16px,calc((100vw - 1064px)/2))}
header p{margin:0;color:var(--text-2)}
main{max-width:1100px;margin:auto;padding:16px 16px 40px;overflow-wrap:anywhere}
h1{font-size:26px;letter-spacing:-.02em;margin:4px 0}
h2{font-size:20px;letter-spacing:-.02em;margin:0 0 12px}
h3{font-size:16px}p{margin:8px 0 12px}
header small,th{font-size:11px;text-transform:uppercase;letter-spacing:.08em}
.notice{background:var(--amber-tint);border-left:2px solid var(--amber);padding:8px 12px;color:var(--text);font-size:13px}
section{margin:24px 0 0;padding:16px 0 0;border-top:1px solid var(--rule-2)}
article{border-top:1px solid var(--rule-2);padding:4px 12px;background:var(--panel)}
img{display:block;width:100%;height:auto;background:#14161A}
select,button{font:inherit;color:var(--text);min-height:44px;background:var(--panel);border:1px solid var(--edge);border-radius:2px;padding:8px;margin:4px 0;max-width:100%}
button,summary{cursor:pointer}button:hover,select:hover,summary:hover{background:var(--hover)}
label{display:block;font-size:12px;color:var(--text-2);min-width:0}
.filters{display:flex;align-items:end;flex-wrap:wrap;gap:8px 16px}
summary{font-size:16px;font-weight:600;padding:8px 4px;line-height:1.55;min-height:44px}
:focus-visible{outline:2px solid var(--amber);outline-offset:2px}
small,.muted{color:var(--meta)}
.table-scroll{overflow:auto}td:first-child,.record-id,.badge{font-family:var(--mono)}
.record-id{color:var(--amber)}
.badge{font-size:13px;border:1px solid var(--edge);border-radius:2px;padding:4px 8px;display:inline-block;margin:4px 0}
.badge.high,.badge.critical{color:var(--red-text)}.badge.medium{color:var(--amber)}
.evidence{background:var(--rail);border-left:2px solid var(--rule-2);padding:8px 12px;font-size:14px;margin-top:8px}
a{color:var(--amber)}table{border-collapse:collapse;width:100%}td,th{text-align:left;border-bottom:1px solid var(--rule-2);padding:8px;vertical-align:top}
th{color:var(--meta)}td{font-size:13px}
@media print{
:root{color-scheme:light;--canvas:white;--rail:white;--panel:white;--hover:white;--text:black;--text-2:#333;--meta:#444;--amber:#704400;--red-text:#812a22;--rule-2:#999}
header,main{max-width:none;padding:0}.notice{background:white}button,.filters{display:none}
img,tr{break-inside:avoid}h2,summary{break-after:avoid}
.table-scroll{overflow:visible}th,td{font-size:9pt;padding:4px}
}
</style>
<header><small>READ-ONLY SEMINAR BACKUP / S1</small><h1>NTN threat model</h1><p>Portable catalogue and architecture. No Python or Docker required.</p></header><main>
<div class="notice">Read-only snapshot · TIMESTAMP · Check the dashboard for the latest counts.</div>
<section><h2>Validation progress</h2><p id="progress"></p></section>
<section><h2>Transparent LEO NTN access</h2>
<img src="SERVICE_DIAGRAM" alt="A rural device connects through the satellite, gateway and ground base station to the 5G Core. A separate workstation manages the gateway and base station.">
<details><summary>Security view · Flows, trust boundaries and assets</summary>
<img src="SECURITY_DIAGRAM" alt="F1, F2 and F4 cross TB1, TB2 and TB3 respectively. F3 stays within ground access. Both F5 links from C6 to C3 and C4 cross TB4.">
</details></section>
<section><h2>Ranking method</h2><p>End-to-end feasibility × impact. Low 1–3 · Medium 4–7 · High 8–11 · Critical 12–16.</p><p id="boundary"></p><p>Use the highest supported consequence across confidentiality, integrity, availability, users and recovery. Evidence confidence is separate.</p>
<details><summary>Four-level criteria</summary><div id="criteria"></div></details></section>
<section><h2>Threat catalogue</h2><div class="filters"><label>Component<br><select id="component"><option value="">All components</option></select></label><label>STRIDE<br><select id="stride"><option value="">All categories</option></select></label><button id="export">Export selected CSV</button></div><p id="count" class="muted"></p><div id="records"></div></section>
<section><details><summary>STRIDE coverage</summary><p>The model documents each cell separately from human decisions. Identity, accountability and privilege checks belong to endpoints.</p>
<div class="table-scroll" role="region" aria-label="STRIDE coverage worksheet" tabindex="0"><table><thead><tr><th>Element</th><th>Category</th><th>S1 baseline</th><th>Reason</th><th>Human decision</th></tr></thead><tbody id="cells"></tbody></table></div></details></section>
<section><h2>Sources</h2><p>Check the original passages before relying on them. Standards describe controls and architecture.</p><div id="sources"></div></section></main>
<script>const data=PAYLOAD;
const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const v=data.validation;
document.getElementById('progress').textContent=`STRIDE coverage ${v.completed}/${v.cells} human decisions (${v.documented} documented) · Threat review ${v.reviewed}/${v.total} · Source verification ${v.checked}/${v.cited} cited entries · Independent scoring ${v.pairs}/${v.total} pairs (${v.submissions} submissions) · Assets and boundaries ${v.scope_completed}/${v.scope}`;
document.getElementById('boundary').textContent=data.model.feasibility_rule;
document.getElementById('criteria').innerHTML=['feasibility','impact'].map(key=>data.model[key].map(item=>`<p><b>${key==='impact'?'I':'F'}${item.level} · ${e(item.label)}</b> ${e(item.criteria)}</p>`).join('')).join('');
document.getElementById('cells').innerHTML=data.cells.map(c=>`<tr><td>${e(c.entity)}</td><td>${e(c.stride)}</td><td>${e(c.assessment.outcome)} ${c.assessment.threat_ids.map(e).join(', ')}</td><td>${e(c.assessment.reason)}</td><td>${e(c.status)} ${c.threat_ids.map(e).join(', ')} ${e(c.reason)}</td></tr>`).join('');
const selected=()=>data.threats.filter(t=>(!component.value||t.components.includes(component.value))&&(!stride.value||t.stride===stride.value));
const component=document.getElementById('component'),stride=document.getElementById('stride');
for(const id of ['C1','C2','C3','C4','C5','C6'])component.add(new Option(id,id));
for(const s of ['Spoofing','Tampering','Repudiation','Information Disclosure','Denial of Service','Elevation of Privilege'])stride.add(new Option(s,s));
function render(){const items=selected();document.getElementById('count').textContent=items.length+' records shown';document.getElementById('records').innerHTML=items.map(t=>`<article><details ${t.id==='T-02'?'open':''}><summary><span class="record-id">${e(t.id)}</span> · ${e(t.title)}</summary><div class="badge ${e(t.band.toLowerCase())}">${t.score===null?'Unscored':e(t.score)+' · '+e(t.band)+' · F'+t.feasibility+' × I'+t.impact}</div><p>${e(t.description)}</p><p><b>Actor:</b> ${e(t.actor)}<br><b>Conditions:</b> ${e(t.conditions)}<br><b>Controls:</b> ${e(t.controls)}</p><p><b>F reason:</b> ${e(t.feasibility_reason)}<br><b>I reason:</b> ${e(t.impact_reason)}</p><p>${Object.entries(t.impact_dimensions).map(([k,v])=>e(k)+' · '+e(v)).join(' / ')}</p><p>${e(t.consequence)} ${e(t.limitations)}</p><p>${e(t.maritime_mapping)}</p><p><b>Mappings:</b> ${e([...t.components,...t.assets,...t.flows,...t.boundaries].join(' · '))}</p><p><b>Confidence:</b> ${e(t.confidence)} · ${e(t.confidence_reason)}</p>${t.evidence.map(s=>`<div class="evidence"><b>${e(s.basis)} · ${e(s.supports)} · ${e(s.reference_id||'No source')} · ${s.checked?'Source checked · '+e(s.checked_by):(s.locator?'Check pending':'Assumption')}</b><br>${e(s.note)}${s.locator?'<br>Locator: '+e(s.locator):''}</div>`).join('')}<h3>Candidate mitigations</h3>${t.mitigations.map(m=>`<p>${e(m.text)}<br><small>${e(m.reference_id||'Assumption')} · ${e(m.note)}</small></p>`).join('')}<p><small>${e(t.review_status)} · ${e(t.origin)}</small></p></details></article>`).join('');}
component.onchange=stride.onchange=render;render();
document.getElementById('sources').innerHTML=data.references.map(r=>`<p><b>${e(r.id)}</b> · ${e(r.citation)}<br>${e(r.note)}${r.doi?'<br>DOI: '+e(r.doi):''}</p>`).join('');
// Print the complete current view, then restore the screen’s disclosure states.
let printClosed;
addEventListener('beforeprint',()=>{if(printClosed)return;printClosed=[...document.querySelectorAll('details:not([open])')];printClosed.forEach(d=>d.open=true);});
addEventListener('afterprint',()=>{printClosed?.forEach(d=>d.open=false);printClosed=null;});
document.getElementById('export').onclick=()=>{const keys=data.csv_fields;const cell=x=>{let raw=typeof x==='object'&&x!==null?JSON.stringify(x):String(x??'');if(/^\\s*[=+@-]/.test(raw))raw="'"+raw;return '"'+raw.replace(/"/g,'""')+'"';};const rows=[keys,...selected().map(t=>keys.map(k=>t[k]))];const blob=new Blob(['\\ufeff'+rows.map(r=>r.map(cell).join(',')).join('\\r\\n')],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='s1-offline-threats.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
</script></html>'''
    html = html.replace("SERVICE_DIAGRAM", diagram_uri("S1-service-overview.png"))
    html = html.replace("SECURITY_DIAGRAM", diagram_uri("S1-security-view.png"))
    html = html.replace("TIMESTAMP", now()).replace("PAYLOAD", payload)
    font_dir = ROOT / "web" / "fonts"
    font = font_dir / "ibm-plex-sans-latin.woff2"
    license_file = font_dir / "ibm-plex-sans-OFL.txt"
    if font.is_file() and license_file.is_file():
        html = html.replace("OFFLINE_SANS", "data:font/woff2;base64," + base64.b64encode(font.read_bytes()).decode("ascii"))
        license_text = "\n".join(line.rstrip() for line in license_file.read_text(encoding="utf-8").splitlines())
        html = html.replace("</html>", "<!--\n" + license_text.replace("--", "- -") + "\n--></html>")
    else:
        html = "\n".join(line for line in html.splitlines() if not line.startswith("@font-face"))
    args.output.write_text(html, encoding="utf-8")
    print(f"Read-only snapshot written: {args.output}")


if __name__ == "__main__":
    main()
