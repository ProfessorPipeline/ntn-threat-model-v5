# Requirements and source decisions

The supplied project plan and charter define scope and responsibilities. The progress update replaces likelihood with attack feasibility and sets a target of 10–15 cases for independent scoring. The email requests a clear explanation of the team's matrix, a local demonstration without an LLM, and a backup. This revision applies the additional supervisor feedback supplied with the repository update.

## Traceability

| Requirement | Implementation | Remaining human work |
| --- | --- | --- |
| Bounded model, P2 Figure A | Architecture shows one rural user, one transparent relay, one gateway, a ground gNB, selected core interfaces and an administration endpoint | Confirm five flows, five assets and four boundaries |
| STRIDE per element | [STRIDE coverage](../review_pack/docs/COVERAGE_PROPOSALS.md) documents 66 model decisions | Review each cell and nine scope items |
| Four levels and explicit reasons | [Ranking method](IMPACT_RULES.md) counts access acquisition and takes the highest supported impact | Review each proposed score and assumption |
| Traceable evidence | [Sources](SOURCE_AUDIT.md) distinguishes controls, method and model assumptions | Verify each locator before signing |
| Portable local workflow | Python standard library, browser, REST API, filtered CSV and read-only viewer | Check startup, export and offline use on both computers |
| Independent scoring | Locked first ratings, separate agreement percentages, discussion outcome and escalation | Complete the exercise with the same case revisions |
| Wider applications | [6G transition](6G_TRANSITION.md) and [Extensibility & Other NTN Applications](EXTENSIBILITY.md) | Check feasibility of any future architecture before scoring |
| Presentation and submission | [Demo guide](DEMO.md), [evaluation](EVALUATION.md) and [contributions](CONTRIBUTIONS.md) | Test with a participant, record actual contributions and prepare the report, slides and recording |

## Record origins

T-01 through T-05 follow the five examples on P2 page 1. T-01 is limited to early connection disruption. T-02 uses general change controls. T-03 covers metadata with ciphering active. T-04 assumes an accepted path and limited capacity. T-05 covers a temporary local audit gap. The historical examples differ from the previous ten-record seed. In particular P2 used F3 for T-03 and I3 for T-05. The previous ten-record seed already used F2 and I2 respectively.

P1 pages 5–6 label the radio disruption and credential cases T01 and T02. These became T-06 and T-07 to avoid collisions. The passive observation case overlaps T-03. T-08 through T-10 explore conditional failures in authorization, management confidentiality and traffic integrity. None claims an observed defect.

The previous ten-record catalogue carried review metadata. This revision changes the claims and dimension rationales, so the new proposals carry no signatures. The original seed is recoverable from Git revision `95c8723`. The review pack stores fingerprints to compare old records without using their text as new proposals.

## Scope of the worksheet

Each of the six components and five flows has six positions. Only Tampering, Information Disclosure and Denial of Service are evaluated on a transport flow. Spoofing, Repudiation and Elevation of Privilege refer to identity, accounting for actions and access rights at endpoints. The model records an individual N/A reason for each of those flow cells. A flow in a threat mapping can indicate the path or the affected service without making it the decision maker. T-07 travels over F5, for example, while C3, C4 and C6 own the identity decisions.

The worksheet documents the supplied model separately from human reviews. A link identifies a related candidate. A reason for no separate threat is bounded by the current assumptions. Neither claim establishes that all possible threats are known. Satellite command systems, core internals, orbital simulation and live attack measurements are excluded.
