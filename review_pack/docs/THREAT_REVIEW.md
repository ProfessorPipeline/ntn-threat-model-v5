# Ten draft threat records for joint review

These AI-assisted proposals have no student sign-off. Use [the blind packet](BLIND_CASES.md) for independent scoring. See [Ranking method](../../docs/IMPACT_RULES.md) for the full rubric and [Sources](../../docs/SOURCE_AUDIT.md) for manual checks.

## T-01 — Spoofed pre-authentication access signalling

Spoofing · F2 × I3 = 6 Medium · Low confidence · Draft

- **Case** · A device accepts a false access signal before a protected session starts. Nearby users may have trouble connecting.
- **Actor** · External actor with suitable transmitting equipment and protocol knowledge.
- **Conditions** · Local radio access, specialist equipment and an assumed fault in how the device handles early signalling.
- **Controls** · Authentication and signalling integrity protect established sessions.
- **Consequence** · Repeated connection failures for several nearby users. Their keys remain private.
- **Mappings** · C1 · C2 · A2 · A3 · F1 · TB1

- **Feasibility** · Reaching the local radio environment, acquiring a specialist transmitter and understanding the access protocol are all necessary. The model assumes an early handling fault.
- **Impact** · Several nearby users cannot connect, which drives I3. The false signal and interruption are temporary. Established sessions and keys remain protected.
- **Dimensions** · confidentiality Minimal, integrity Limited, availability Limited, users Major, recovery Limited
- **Evidence confidence** · The early handling fault and number of affected users have not been measured.

### Sources and assumptions

- R1 · v18.5.0 clause 5.1.2; printed p.30 / PDF p.31; clause 5.3.3; printed p.33 / PDF p.34 · Authentication and signalling-protection context. The source does not establish the hypothesized pre-authentication exploit.
- Assumption · The early handling fault and shared disruption are S1 assumptions.

### Proposed controls

- R1 · Apply primary authentication and the required signalling integrity checks. Review handling of unprotected access messages. Clauses 5.1.2 and 5.3.3. The standard supports authentication and integrity controls. It does not say that every access request is digitally signed. Exact pre-authentication mitigation remains implementation-dependent.

## T-02 — NTN gateway tampering

Tampering · F2 × I4 = 8 High · Low confidence · Draft

- **Case** · An insider or attacker with write-capable ground administration access changes gateway or gNB configuration through F5. The altered configuration affects the ground transport service.
- **Actor** · Insider or external actor seeking configuration access.
- **Conditions** · The actor must gain write access. Independent approval is absent or fails.
- **Controls** · Accounts require authentication. A backup can restore the configuration.
- **Consequence** · Unauthorized changes put ground configuration under the actor’s control.
- **Mappings** · C3 · C4 · A4 · F3 · F5 · TB4

- **Feasibility** · Obtaining privileged write access on the management network is the main barrier, even for an insider. The model assumes no independent approval.
- **Impact** · An unauthorized write compromises ground configuration integrity, which sets I4. Backups allow rollback. No data disclosure or shared outage is assumed.
- **Dimensions** · confidentiality Minimal, integrity Severe, availability Minimal, users Minimal, recovery Limited
- **Evidence confidence** · The gateway approval process and rollback arrangements are assumptions.

### Sources and assumptions

- R1 · v18.5.0 clause 5.3.4; printed p.34 / PDF p.35 · Direct requirement context for authenticated and authorized gNB configuration. Applying an equivalent control to the modeled gateway is a project design choice.
- R8 · Release 5.2.0 control IDs CM-3 and CM-5 plus SI-7 · General support for change governance and integrity monitoring. These controls do not prove that this gateway is vulnerable.
- Assumption · The actual gateway management software and its approval workflow are not known. Authorized configuration integrity can fail under the stated scenario.

R6 is a maritime threat-modeling study. In S1 we ask who can change A4 over F5 at TB4. Privileged access and missing approval are our assumptions.

### Proposed controls

- R8 · Require approved changes and restrict configuration writes. Compare critical configuration against an authorized baseline and retain change records. CM-3, CM-5 and SI-7 guide change approval, access restrictions and integrity checks. The gateway implementation needs review.
- R1 · Authenticate and authorize gNB management changes and protect the O&M channel. Clause 5.3.4; printed p.34 / PDF p.35. The normative requirement applies to C4. Extension to C3 is a stated S1 control proposal.

## T-03 — Satellite relay eavesdropping

Information Disclosure · F2 × I2 = 4 Medium · Low confidence · Draft

- **Case** · A passive receiver in the footprint observes radio traffic. The record concerns metadata rather than decryption of ciphertext.
- **Actor** · Passive receiver in the satellite footprint.
- **Conditions** · Radio access and specialist receiving capability for the selected signal. No decryption key is assumed available.
- **Controls** · User-plane ciphering is assumed active.
- **Consequence** · Limited metadata exposure. Ciphertext is not assumed to be decrypted.
- **Mappings** · C1 · C2 · C3 · A1 · F1 · F2 · TB1 · TB2

- **Feasibility** · The observer must reach the footprint and obtain specialist reception capability for the selected NR signal. No privileged account or decryption is required.
- **Impact** · Only traffic patterns are exposed, so confidentiality sets I2. No content recovery, altered traffic or interruption is assumed.
- **Dimensions** · confidentiality Limited, integrity Minimal, availability Minimal, users Minimal, recovery Minimal
- **Evidence confidence** · The metadata visible on this signal and the receiver needed to read it remain unknown.

### Sources and assumptions

- R1 · v18.5.0 clause 5.3.2; printed p.33 / PDF p.34 · The standard describes UE-to-gNB ciphering. Activation is policy-dependent. This record explicitly assumes ciphering is active.
- R3 · Sections III.B and IV.A; author PDF pp.3–4 · Maritime VSAT traffic interception using low-cost equipment motivates the comparison only.
- Assumption · Which metadata the selected NR receiver can recover is not established. The proposed impact is limited to observable patterns.

Pavur et al. (R3) document maritime VSAT traffic interception using low-cost equipment. A passive observer in radio coverage raises a similar confidentiality question for A1 on F1 and F2 across TB1 and TB2. S1 uses a transparent LEO relay and assumes active ciphering. Receiver cost and readable content do not carry over.

### Proposed controls

- R1 · Keep applicable access ciphering enabled and use end-to-end protection for sensitive application data. Review metadata exposure separately. Clause 5.3.2 covers access ciphering. End-to-end protection is an additional recommendation. Traffic patterns may still be visible.

## T-04 — 5G Core interface DoS

Denial of Service · F2 × I3 = 6 Medium · Low confidence · Draft

- **Case** · Admitted traffic could overload the shared connection to the core.
- **Actor** · Attacker with a path towards the core interfaces.
- **Conditions** · The actor must gain an accepted route to the core. Capacity limits or traffic controls are assumed insufficient.
- **Controls** · Peer protection and partial traffic policing are assumed. The candidate asks what happens when admitted traffic exceeds the selected service capacity.
- **Consequence** · Disruption affecting several users of the shared service.
- **Mappings** · C4 · C5 · A3 · F4 · TB3

- **Feasibility** · The actor must gain access to an accepted core-facing route. The model also assumes that traffic controls do not protect the shared capacity.
- **Impact** · Temporary service loss affects several users, so availability and user reach set I3. The service recovers without lasting data changes.
- **Dimensions** · confidentiality Minimal, integrity Minimal, availability Major, users Major, recovery Limited
- **Evidence confidence** · No capacity, policing or recovery measurements are available.

### Sources and assumptions

- R1 · v18.5.0 clauses 9.2 and 9.3; printed p.156 / PDF p.157 · Defines the selected N2 and N3 protection context. It does not establish a flood path or capacity threshold.
- R8 · Release 5.2.0 control IDs SC-5 and SI-4 · General support for traffic-related DoS controls and monitoring.
- Assumption · The accepted traffic path and saturation condition are scenario hypotheses. No traffic-volume test was run.

### Proposed controls

- R8 · Apply ingress traffic policing and monitor abnormal load at the relevant ground and core-facing interfaces. SC-5; SI-4. Choose actual thresholds from the deployment. Protecting radio capacity and protecting core transport capacity are different tasks.

## T-05 — Administration repudiation

Repudiation · F2 × I2 = 4 Medium · Low confidence · Draft

- **Case** · A privileged operator denies changes or removes selected local administration records. The modeled consequence is a limited audit gap that temporarily disrupts change verification.
- **Actor** · A privileged operator or an outsider seeking equivalent access.
- **Conditions** · The actor needs permission to alter local change records at C6. No protected copy covers the affected period.
- **Controls** · Only local administration logs are assumed.
- **Consequence** · Temporary disruption of administrative investigation and change verification. Service loss and disclosure of sensitive configuration are not established by log loss alone.
- **Mappings** · C3 · C4 · C6 · A5 · F5 · TB4

- **Feasibility** · Obtaining rights to change the local audit history is a privileged step. The scenario also requires that no independent copy covers that period.
- **Impact** · A gap in log integrity temporarily delays verification. The local loss and reconciliation effort set I2. No subscriber disruption or disclosure follows.
- **Dimensions** · confidentiality Minimal, integrity Limited, availability Limited, users Minimal, recovery Limited
- **Evidence confidence** · Log permissions, retention and the effort to reconstruct the change are assumptions.

### Sources and assumptions

- R8 · Release 5.2.0 control IDs AU-9; AU-9(2); AU-9(3); AU-10; AU-12 · Supports protecting action evidence and placing protected records outside the affected component. It does not quantify the S1 consequence.
- Assumption · Only the selected local change-history interval is affected. Temporary administrative disruption is the consequence used for I2. Reassess if broader irreversible loss is part of the agreed scenario.

### Proposed controls

- R8 · Keep protected remote audit copies with integrity protection and limit who can alter logging. Record attributable administrative actions. AU-9; AU-9(2); AU-9(3); AU-10; AU-12. An append-only implementation or signed records may realize these aims. Neither was implemented or tested in the selected NTN system.

## T-06 — Jamming of the service radio link

Denial of Service · F2 × I3 = 6 Medium · Low confidence · Draft

- **Case** · Interference on the service radio link may disrupt the selected shared access service.
- **Actor** · Attacker with access to the relevant radio environment.
- **Conditions** · The actor must reach the local radio environment and obtain specialist equipment.
- **Controls** · Protocol authentication and payload ciphering are assumed. No validated anti-jam waveform or diverse access path is assumed.
- **Consequence** · The plan assumes disruption for several users sharing the affected service.
- **Mappings** · C1 · C2 · A3 · F1 · TB1

- **Feasibility** · The actor must reach the relevant location and obtain specialist radio equipment. Ordinary access to the service alone is insufficient.
- **Impact** · Several users temporarily lose radio access, so availability and user reach set I3. No lasting outage, disclosure or alteration is assumed.
- **Dimensions** · confidentiality Minimal, integrity Minimal, availability Major, users Major, recovery Limited
- **Evidence confidence** · The affected area and service recovery have not been measured.

### Sources and assumptions

- R8 · Release 5.2.0 controls SC-40 and SC-40(1) · Identifies hostile wireless signal interference as a control concern. It does not quantify feasibility for this LEO radio profile.
- P1 · Project plan pp.5–6 · P1 supplies the original scenario and local-access assumptions.
- Assumption · Interference reaches nearby users of the modeled shared service. No operator-wide satellite outage is assumed.

### Proposed controls

- R8 · Assess compatible interference protection and monitoring plus an alternate service path. Confirm any radio countermeasure against the actual NR profile. SC-40; SC-40(1). The cited enhancement discusses anti-jam waveform protection. Ordinary user-payload encryption alone is not an anti-jamming result. Profile compatibility remains unverified.

## T-07 — Use of stolen administration credentials

Spoofing · F2 × I4 = 8 High · Low confidence · Draft

- **Case** · An outsider obtains a privileged password and uses the account to change ground configuration.
- **Actor** · An outsider seeking access to ground administration.
- **Conditions** · The actor must obtain the password for a write-capable account and separately reach the restricted administration interface.
- **Controls** · Password checks and network restrictions apply. This case assumes no independent second factor.
- **Consequence** · The actor can change protected ground configuration. Service interruption is possible.
- **Mappings** · C3 · C4 · C6 · A3 · A4 · A5 · F5 · TB4

- **Feasibility** · The actor must obtain a privileged password and reach the restricted management network. Neither is free. The absence of a second factor only affects the final sign-in.
- **Impact** · Exposure of a privileged secret is major. The resulting unauthorized control of configuration integrity sets I4. Recovery includes replacing the secret and checking changes. An outage is possible but excluded from this score.
- **Dimensions** · confidentiality Major, integrity Severe, availability Minimal, users Minimal, recovery Limited
- **Evidence confidence** · Account privileges, management network access and the absence of a second factor need confirmation.

### Sources and assumptions

- R1 · v18.5.0 clause 5.3.4; printed p.34 / PDF p.35 · Management authentication and authorization context for the gNB.
- R8 · Release 5.2.0 control IDs IA-2(1); IA-5; AC-6 · Supports stronger privileged authentication and credential handling. It does not prove credential theft has occurred.
- Assumption · A write-capable account is compromised and the actor can reach F5. No second factor prevents replay in this scenario.

R6 provides a maritime threat-modeling method. The A4 identity, restricted F5 path and password-only sign-in at TB4 are S1 assumptions.

### Proposed controls

- R8 · Use independent MFA for privileged accounts and revoke compromised authenticators. Limit each management identity to necessary permissions. IA-2(1); IA-5; AC-6. Candidate design control only. No mitigation was deployed or tested in S1.

## T-08 — Elevation from limited to full management privileges

Elevation of Privilege · F2 × I4 = 8 High · Low confidence · Draft

- **Case** · A valid limited management identity performs a configuration action outside its assigned permissions because an authorization check is missing or incorrect.
- **Actor** · An actor seeking limited management access.
- **Conditions** · The actor must obtain a limited account and reach F5. A permission check for one protected action is assumed to fail.
- **Controls** · Account authentication and named roles exist. Per-action authorization is assumed defective for the selected action.
- **Consequence** · The actor gains the ability to change protected ground administration configuration.
- **Mappings** · C3 · C4 · C6 · A4 · A5 · F5 · TB4

- **Feasibility** · The actor must obtain a limited management identity and reach the restricted network. The model assumes an authorization error for a protected action.
- **Impact** · The actor gains unauthorized control over ground configuration. Integrity sets I4 even if the change can be reversed. No separate disclosure or outage is assumed.
- **Dimensions** · confidentiality Minimal, integrity Severe, availability Minimal, users Minimal, recovery Limited
- **Evidence confidence** · No implementation or permissions test establishes the assumed authorization error.

### Sources and assumptions

- R1 · v18.5.0 clause 5.3.4; printed p.34 / PDF p.35 · Configuration actions need authorization. A compliant check would block the proposed escalation.
- R8 · Release 5.2.0 controls AC-3 and AC-6 · Supports the separation between identifying an account and restricting its permissions.
- Assumption · A specific per-action authorization defect is postulated. Its existence has not been demonstrated.

### Proposed controls

- R8 · Enforce authorization for every management action and restrict each role to its required capabilities. Test denied operations as well as allowed ones. AC-3; AC-6. Candidate design control only. No mitigation was deployed or tested in S1.

## T-09 — Disclosure of unprotected administration traffic

Information Disclosure · F2 × I3 = 6 Medium · Low confidence · Draft

- **Case** · An on-path observer reads sensitive credentials or configuration when the F5 management channel lacks effective confidentiality.
- **Actor** · An observer seeking access to the management network.
- **Conditions** · Access to the management path plus an absent or failed protected channel. Properly functioning protected transport would prevent the stated content exposure.
- **Controls** · Account checks work, but the management channel fails to keep its contents private.
- **Consequence** · Sensitive configuration or management credentials are disclosed. Subsequent takeover is not counted as an already achieved consequence.
- **Mappings** · C3 · C4 · C6 · A4 · F5 · TB4

- **Feasibility** · The observer must reach a restricted management path. The model assumes channel protection fails. Reading exposed content alone would be easier.
- **Impact** · Disclosure of sensitive configuration or credentials sets confidentiality to I3. Recovery may require replacing a secret. No change of permissions, service loss or takeover is counted.
- **Dimensions** · confidentiality Major, integrity Minimal, availability Minimal, users Minimal, recovery Limited
- **Evidence confidence** · Channel settings, the observer’s access and the content exposed need confirmation.

### Sources and assumptions

- R1 · v18.5.0 clause 5.3.4; printed p.34 / PDF p.35 · Protected gNB O&M communications are required. This is a failed-control scenario rather than a claim about a compliant deployment.
- R8 · Release 5.2.0 control SC-8 · Supports protection of data while it crosses a channel.
- Assumption · F5 carries sensitive management content and its protection fails. No such failure was observed.

### Proposed controls

- R1 · Protect the management channel with authenticated transport encryption and validate its peer identity and policy. Reject unprotected fallback. Clause 5.3.4; printed p.34 / PDF p.35. The clause gives the gNB protection requirement. The equivalent gateway policy is an S1 proposal.

## T-10 — Tampering with N3 user-plane transport

Tampering · F2 × I3 = 6 Medium · Low confidence · Draft

- **Case** · An actor on the core-facing transport modifies admitted user-plane traffic when integrity protection on the selected N3 path is absent or ineffective.
- **Actor** · An actor seeking control of the ground path to the core.
- **Conditions** · An on-path position and failed transport-integrity enforcement. With effective protected N3 transport the proposed modification would be rejected.
- **Controls** · The endpoints recognize each other. This case assumes transport integrity checks fail.
- **Consequence** · Traffic integrity is lost for several users assumed to share the selected S1 core-facing path. Full core internals remain outside the model.
- **Mappings** · C4 · C5 · A1 · F4 · TB3

- **Feasibility** · The actor must obtain a position with control over restricted core transport. The model also assumes that integrity protection fails.
- **Impact** · Modified user traffic affects several users, so integrity and user reach set I3. The model allows local correction and assumes no disclosure or sustained outage.
- **Dimensions** · confidentiality Minimal, integrity Major, availability Minimal, users Major, recovery Limited
- **Evidence confidence** · The transport policy, integrity failure and number of affected users remain assumptions.

### Sources and assumptions

- R1 · v18.5.0 clauses 9.1.2 and 9.3; printed pp.155–156 / PDF pp.156–157 · Documents N3 transport protection and the implementation profile. The source does not claim the selected deployment has failed protection.
- Assumption · The attacker has the stated position and protected transport does not enforce integrity. Several users share the affected path. These are control-failure and shared-service assumptions.

### Proposed controls

- R1 · Apply the selected N3 protection policy and verify integrity and replay rejection. Use the required IPsec/IKE profile where cryptographic transport protection is selected. Clauses 9.1.2 and 9.3 cover N3 protection. Check the operator policy and physical safeguards before assessing the link.
