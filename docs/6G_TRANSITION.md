# 6G transition

S1 models a rural 5G NTN connection through a transparent LEO relay. The ground base station and the two administration paths come from the supplied progress update, Figure A. R1 covers 5G security requirements, R2 is an architecture study and R12 concerns satellite-access user equipment. None specifies the future system considered here.

The questions below are project hypotheses. R7 provides tactical 6G background. The project does not assume that any particular release will require onboard intelligence, autonomous reconfiguration, inter-satellite routing or automated security decisions. See [Sources](SOURCE_AUDIT.md) for the limits of those references.

## Revisit existing records

A **persistent** concern has a similar asset and mechanism. A **transformed** concern needs a different path, control or actor assumption. Each proposed architecture needs its own assessment.

| ID | Outlook | What would need checking? |
| --- | --- | --- |
| T-01 | Transformed | If signal acceptance moves into orbit, which node makes the identity decision? |
| T-02 | Persistent | Which ground roles can approve configuration changes? |
| T-03 | Persistent | Which traffic patterns remain visible on each radio link? |
| T-04 | Transformed | Would distributed core processing move the capacity constraint to an edge site? |
| T-05 | Persistent | Could operators still attribute configuration changes? |
| T-06 | Transformed | Would adaptive radio protection alter the duration of a service interruption? |
| T-07 | Persistent | How would the operator protect privileged accounts? |
| T-08 | Transformed | Would automated controllers receive additional rights or separate approval rules? |
| T-09 | Persistent | What management data needs transport protection? |
| T-10 | Transformed | Where would integrity checks end on a multi-hop path? |

## New relative to S1

1. **Edge models.** Assess input quality and the consequences of an incorrect decision.
2. **Autonomous configuration.** Define who can approve, reverse and audit automatic changes.
3. **Inter-satellite links.** Add each new flow and decide where trust changes.
4. **Onboard processing.** Identify the data and keys actually available to each payload function. Do not assume it can read all user data.
5. **Security policy models.** Document authority over model updates and the recovery plan if a policy is wrong.

These five questions are outside the ten S1 records. They have no assigned scores. [Extensibility & Other NTN Applications](EXTENSIBILITY.md) describes the work needed for a separate catalogue.
