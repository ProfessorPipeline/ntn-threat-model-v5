# Ranking method

The S1 catalogue contains proposals for John and Marius to review. The matrix and priority bands are the team's adaptation. Four levels give reviewers concrete choices without a neutral midpoint. Assess the same actor, service and controls before comparing ratings.

## End-to-end feasibility

Start **before** the actor has obtained credentials, access, equipment or special permissions. Include the effort to acquire them, whether by obtaining a trusted role or gaining access as an outsider. Follow the path through to the stated effect. Use the hardest required step. If several independent barriers together require exceptional resources, explain why. An easy last step cannot raise the rating on its own.

Keep the stated equipment, deployment and control assumptions fixed for this exercise. A failed control is a condition in the model. We do not estimate how frequently that condition occurs. If the path has no defensible basis, leave both F and I blank and explain the gap.

| Rating | Decision rule |
| --- | --- |
| F1 · Very low | Exceptional resources or a rare combination of independently protected access conditions. Explain what makes the combination exceptional. |
| F2 · Low | Specialist equipment or skill, privileged rights, or access to a restricted network or location is required. |
| F3 · Moderate | Ordinary access, commercially available equipment and moderate skill suffice for the entire path. This excludes specialist or privileged access. |
| F4 · High | Everyday tools and minimal skill suffice throughout. Access is open and the action readily repeatable. |

For **T-07**, the actor must obtain a privileged password and reach a restricted administration interface. The missing second factor makes the last step easier. It does not grant either prerequisite. This matches the project plan, pages 5–6, where T02 is the earlier ID for this case. No exceptional isolation or independently enforced additional factor is specified. The proposed rating is F2.

**Evidence confidence** describes how well sources and observations support the specific scenario. All ten proposals retain Low confidence. This label never enters F, the product or its tie-break. A standard can describe a control precisely while an assumed control failure remains uncertain.

## Highest supported consequence level

Rate five dimensions under the same assumptions. “Supported” here means supported by the stated scenario and its consequences. An unobserved assumption must stay visible.

| Dimension | What to consider |
| --- | --- |
| Confidentiality | What data, metadata or secrets become visible? |
| Integrity | Can anyone change protected traffic, logs or configuration without authority? |
| Availability | Which service or administrative function is interrupted, and for how long? |
| Users | Is the effect local or shared by several users? |
| Recovery | What work is needed to restore service or trust in the data? |

Use **Minimal (1)** for no material effect counted in the case or a local effect with quick recovery. **Limited (2)** covers bounded disruption, a local audit gap, limited exposure or routine correction. **Major (3)** covers several affected users, altered shared traffic or exposure of sensitive information. **Severe (4)** requires sustained service loss or compromised ground administration. A Minimal entry does not certify that a broader effect is impossible.

For a scored record, set I to the maximum of the five levels. The editor and API require all five values and reject a different total. If assumptions change, revise the affected dimensions and explain why. Do not average away a serious consequence. For example, T-10 has Minimal confidentiality and availability, Major integrity and user reach, and Limited recovery. The result is I3. T-02 reaches I4 through configuration integrity alone.

## Audit of the ten proposals

No numeric changes from the previous ten-record seed are proposed. All dimension descriptions have been reconsidered. In particular, ground administration compromise does not automatically imply a severe outage, fleet-wide exposure or lengthy recovery. The field values in [the seed](../data/seed.json) are proposals, independent of the two human rating forms.

| ID | Decisive end-to-end barrier | Highest supported consequence | F × I | Priority |
| --- | --- | --- | --- | --- |
| T-01 | Obtain a specialist transmitter, reach the area and understand the access protocol. The early handling fault is assumed. | Several users have trouble connecting. Session keys remain protected. | 2 × 3 | 6 Medium |
| T-02 | Obtain privileged configuration rights. The approval gap alone gives no access. | Unauthorized control of ground configuration compromises integrity even with backups. | 2 × 4 | 8 High |
| T-03 | Reach the footprint and obtain specialist NR reception capability. Equipment cost in a different system cannot decide F. | Only traffic patterns are exposed with ciphering active. | 2 × 2 | 4 Medium |
| T-04 | Gain access to an accepted core route under the assumed capacity limitation. | Several users temporarily lose service. | 2 × 3 | 6 Medium |
| T-05 | Obtain privileged access to the local logs during a period with no separate copy. | A local audit gap delays verification and reconciliation. | 2 × 2 | 4 Medium |
| T-06 | Obtain specialist radio equipment and access to the relevant location. | Temporary loss of shared radio access affects several users. | 2 × 3 | 6 Medium |
| T-07 | Obtain a privileged password and reach the restricted interface. | The identity grants unauthorized control over ground configuration. | 2 × 4 | 8 High |
| T-08 | Obtain a limited account and reach the restricted network. A permission error is assumed. | A protected write outside the assigned role compromises configuration integrity. | 2 × 4 | 8 High |
| T-09 | Reach restricted management transport under a channel confidentiality failure. | Sensitive configuration or credentials are exposed. A later takeover is excluded. | 2 × 3 | 6 Medium |
| T-10 | Obtain control over restricted ground transport under a failure of integrity protection. | Several users receive altered traffic. No sustained outage is assumed. | 2 × 3 | 6 Medium |

### What the ties tell us

With F2 throughout, impact alone separates this sample. Scores 4 (two records) and 6 (five) are **Medium**. Score 8 (three) is **High**. There are three scores and two occupied bands. The bands are Low 1–3, Medium 4–7, High 8–11 and Critical 12–16. Sort by descending score, descending impact and ascending ID. Unscored records come last.

The sample emphasizes restricted management paths and specialist radio access. It cannot show how well the rubric separates easy and exceptional paths. For example, revisit T-03 if ordinary equipment and moderate skill can recover the modeled metadata on the actual signal. Reconsider T-01's reach if only one device is affected. These are sensitivity questions, not extra scores. Test the rubric in the independent exercise before drawing conclusions about agreement.

Do not sum related scenarios. T-07 and T-08 could produce the T-02 consequence. T-09 could precede T-07. Each describes a different decision about controls.
