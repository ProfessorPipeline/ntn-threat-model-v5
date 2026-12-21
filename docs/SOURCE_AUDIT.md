# Sources

This is a technical audit of the supplied citations, not a record of student verification. The local evidence comprises the three project PDFs, the email thread, the [earlier source notes](../review_pack/docs/SOURCE_CHECKS.md), and [control metadata](../review_pack/data/source-check-metadata.json). The original external standards and papers are not bundled. Links below identify the documents to reopen. Check each passage against the version being submitted.

**Dashboard denominator.** The ten revised drafts contain 17 uses of cited evidence (R1, R3, R8 and P1). Each use can be checked separately. Unreferenced assumptions, mitigation suggestions and background references have no separate vote. The register also has 17 entries (13 external and four project sources). These are different counts that happen to match. A record review, a source check and an independent score are three separate actions.

## Audit and manual checks

| ID | Use retained | What to check before submission |
| --- | --- | --- |
| [R1](https://www.etsi.org/deliver/etsi_ts/133500_133599/133501/18.05.00_60/ts_133501v180500p.pdf) | TS 33.501 v18.5.0, security requirements only. The clause headings match the earlier notes. | Check 5.1.2 (printed 30), 5.3.2 and 5.3.3 (33), 5.3.4 (34), 9.1.2 (155), 9.2 and 9.3 (156). PDF viewer numbers include the cover. Separate ciphering support from activation, the gNB requirement from the proposed gateway policy, and N3 implementation requirements from deployment choices. These clauses give no capacity threshold or proof of a fault. |
| [R2](https://portal.etsi.org/webapp/workprogram/Report_WorkItem.asp?WKI_ID=68417) | TR 38.821 v16.2.0, architecture background. The work item identifies the report. | No full-text locator in the local notes. Find the transparent-relay section in the correct edition. Use P2 Figure A for the S1 topology. Withdraw the earlier blanket claim that sections were checked. |
| [R3](https://www.cs.ox.ac.uk/files/11922/Pavur%20et%20al%20A%20tale%20of%20sea%20and%20sky.pdf) | Pavur et al., low-cost maritime VSAT traffic interception only, T-03. | The supplied III.B and IV.A point to architecture and equipment/recording. Reconcile author PDF pp. 3–4 with the publisher copy. The old section descriptions confused architecture with equipment cost. Check the actual maritime payload separately. No S1 equipment or cost inference. |
| R4 | Shostack, general threat modeling. | No book page is established. Check edition and pages before attributing an element rule or ranking system. No platform-specific control is attributed to the book. |
| [R5](https://doi.org/10.1016/j.cose.2024.104156) | Ansong et al., satellite risk assessment background. | P2 lists the DOI. E1 distinguishes the matrices. Find the original table before describing its size, scale or thresholds. The earlier precise matrix comparison was removed. |
| [R6](https://doi.org/10.1007/978-3-031-82349-7_26) | Frøseth et al., maritime threat-modeling study. | Compare the [conference copy](https://conferences.ds.unipi.gr/cybericps2024/assets/papers/3.pdf) with the published chapter. The supplied 403–424 range covers the chapter, not a specific passage. The study informs the method only. T-02 and T-07 are S1 assumptions. |
| [R7](https://cris.vtt.fi/ws/portalfiles/portal/106665346/j.future.2024.107500.pdf) | Suomalainen et al., structured judgment and tactical 6G background. | The earlier notes identify §3.1 (article 5–6, PDF 6–7) for Delphi. Check pagination. The former attribution of four future features to §§5 and 6.1 was too broad. Section 6.1 concerns applicability of analysis methods. Treat the future features as hypotheses. |
| [R8](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) | NIST SP 800-53 Rev. 5, candidate controls only. | Compare the release 5.2.0 OSCAL file with the stored fingerprint. A catalog modification timestamp is not a publication date. Check each control and enhancement listed below for applicability. |
| [R9](https://attack.mitre.org/versions/v18/) | MITRE ATT&CK v18 archive, optional terminology. | No local technique-to-record mapping. The old v18.1 dates and satellite-specific claims for T1486, T1489, T1490, T1598, T1611, T1621 and T1622 were removed. Verify IDs and version independently before reusing them. |
| [R10](https://www.enisa.europa.eu/publications/enisa-space-threat-landscape-2025) | ENISA Space Threat Landscape 2025, lifecycle context. | The landing page identifies the report. Confirm the PDF imprint, earlier DOI field, taxonomy and control counts before reuse. No ranking is attributed to it. |
| [R11](https://www.enisa.europa.eu/publications/low-earth-orbit-leo-satcom-cybersecurity-assessment) | ENISA LEO SATCOM Cybersecurity Assessment, sector context. | Check the PDF imprint, earlier DOI and ISBN, and the previous chapter 4 attribution. No specific incident, ranking or S1 result is inferred. |
| [R12](https://www.etsi.org/deliver/etsi_ts/138100_138199/13810105/17.16.00_60/ts_13810105v171600p.pdf) | TS 38.101-5 v17.16.0, satellite-access UE radio requirements only. | The cover identifies the version. Confirm the applicable band and table for any selected UE. No table in the repository establishes a particular receiver, feeder profile or feasibility score. |
| [R13](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool) | Microsoft Threat Modeling Tool, general method background. | Confirm any exact release or template before citing it. No saved tool run supports the earlier cross-check assertion. The 66-cell worksheet is the team's implementation. |

### Control IDs to check against R8

| Draft | Control IDs in the local register | Proposed use |
| --- | --- | --- |
| T-02 | CM-3, CM-5, SI-7 | Change approval, write restrictions and integrity monitoring |
| T-04 | SC-5, SI-4 | Availability and load monitoring |
| T-05 | AU-9, AU-9(2), AU-9(3), AU-10, AU-12 | Protected audit records and attribution |
| T-06 | SC-40, SC-40(1) | Wireless interference protection |
| T-07 | IA-2(1), IA-5, AC-6 | Privileged authentication and credential handling |
| T-08 | AC-3, AC-6 | Authorization and least privilege |
| T-09 | SC-8 | Transport protection |

### Project provenance

P1 pp. 5–6 supply the earlier radio, credential and observation cases. P2 pp. 1–2 supply T-01 through T-05, the scoring exercise, bibliography and Figure A. P3 and E1 concern project organization and requirements. E1 does not establish a date for every later feedback item. Earlier review names and dates belong to the previous catalogue. Enter a check only after confirming the passage, claim, checker and actual date for the revised case.
