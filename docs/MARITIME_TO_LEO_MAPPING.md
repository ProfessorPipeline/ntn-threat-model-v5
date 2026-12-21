# Maritime VSAT and the S1 LEO model

The maritime comparison uses a **transparent (bent-pipe) relay** as a modeling assumption. It forwards the signal between terminal and ground station. The earlier table's claim of onboard regeneration lacked a source locator. Verify the payload type for the particular maritime service before reporting it as an observation. Neither paper is used to establish a universal maritime architecture.

| Feature | Maritime comparison | S1 rural access |
| --- | --- | --- |
| User end | Ship terminal | Rural device (C1) |
| Relay | Transparent by assumption | Transparent LEO relay (C2) in P2, Figure A |
| Path | Maritime VSAT radio path and shore station | Service radio F1 and feeder radio F2 to gateway C3 |
| Radio context | GEO / DVB-S2 in the R3 comparison | NR access with a ground base station C4. No specific receiver, band or cost established. |
| Administration | Operator arrangements must be checked for the particular service | C6 administers C3 and C4 over F5 across TB4 |

## What transfers to T-03

[Pavur et al. (R3)](https://www.cs.ox.ac.uk/files/11922/Pavur%20et%20al%20A%20tale%20of%20sea%20and%20sky.pdf) provide the comparison for **maritime traffic interception using low-cost equipment**.

| Question | S1 interpretation |
| --- | --- |
| Which asset? | A1, specifically the confidentiality of user traffic patterns. |
| Which path? | F1 and F2 cross TB1 and TB2 on the same access path. |
| Which observer? | A passive observer within radio coverage. |
| Which mechanism? | Observation of exposed traffic patterns. |
| What changes? | S1 assumes active ciphering and specialist NR reception. Neither plaintext recovery nor the price or availability of suitable LEO equipment follows from the maritime result. |

## Other records

[Frøseth et al. (R6)](https://conferences.ds.unipi.gr/cybericps2024/assets/papers/3.pdf) is a maritime **threat-modeling study**. Its role here is methodological. T-02 and T-07 ask who can control A4 through F5 at TB4. The write permissions, missing approval and password-only sign-in are project assumptions.

| Records | Independent basis in S1 |
| --- | --- |
| T-01 | Early access identity handling at C1 from P2. The assumed fault and effect on several users need review. |
| T-04 | P2 core capacity scenario on F4. The accepted path and policing limit are assumed. |
| T-05 | P2 local change-history gap at C6. R8 informs possible controls. |
| T-06 | P1 service interruption scenario, pages 5–6. Location and radio equipment are model assumptions. |
| T-08 | A hypothetical authorization error on the ground management plane. |
| T-09 | A hypothetical confidentiality failure on F5. |
| T-10 | A hypothetical integrity failure on N3 within F4. |

The last three cases use requirements or controls to frame design questions. The assumed failures and effects are separate. See [the source audit](SOURCE_AUDIT.md) and [Ranking method](IMPACT_RULES.md).
