# Blind case descriptions

Use the same case revision for both raters. Apply Ranking method without consulting the other person. Record any prior exposure to the catalogue scores as a limitation.

## T-01 — Spoofed pre-authentication access signalling

- **Case** · A device accepts a false access signal before a protected session starts. Nearby users may have trouble connecting.
- **Actor** · External actor with suitable transmitting equipment and protocol knowledge.
- **Conditions** · Local radio access, specialist equipment and an assumed fault in how the device handles early signalling.
- **Controls** · Authentication and signalling integrity protect established sessions.
- **Consequence** · Repeated connection failures for several nearby users. Their keys remain private.
- **Mappings** · C1 · C2 · A2 · A3 · F1 · TB1

F ____   I ____

Reason for F ____

Reason for I ____

## T-02 — NTN gateway tampering

- **Case** · An insider or attacker with write-capable ground administration access changes gateway or gNB configuration through F5. The altered configuration affects the ground transport service.
- **Actor** · Insider or external actor seeking configuration access.
- **Conditions** · The actor must gain write access. Independent approval is absent or fails.
- **Controls** · Accounts require authentication. A backup can restore the configuration.
- **Consequence** · Unauthorized changes put ground configuration under the actor’s control.
- **Mappings** · C3 · C4 · A4 · F3 · F5 · TB4

F ____   I ____

Reason for F ____

Reason for I ____

## T-03 — Satellite relay eavesdropping

- **Case** · A passive receiver in the footprint observes radio traffic. The record concerns metadata rather than decryption of ciphertext.
- **Actor** · Passive receiver in the satellite footprint.
- **Conditions** · Radio access and specialist receiving capability for the selected signal. No decryption key is assumed available.
- **Controls** · User-plane ciphering is assumed active.
- **Consequence** · Limited metadata exposure. Ciphertext is not assumed to be decrypted.
- **Mappings** · C1 · C2 · C3 · A1 · F1 · F2 · TB1 · TB2

F ____   I ____

Reason for F ____

Reason for I ____

## T-04 — 5G Core interface DoS

- **Case** · Admitted traffic could overload the shared connection to the core.
- **Actor** · Attacker with a path towards the core interfaces.
- **Conditions** · The actor must gain an accepted route to the core. Capacity limits or traffic controls are assumed insufficient.
- **Controls** · Peer protection and partial traffic policing are assumed. The candidate asks what happens when admitted traffic exceeds the selected service capacity.
- **Consequence** · Disruption affecting several users of the shared service.
- **Mappings** · C4 · C5 · A3 · F4 · TB3

F ____   I ____

Reason for F ____

Reason for I ____

## T-05 — Administration repudiation

- **Case** · A privileged operator denies changes or removes selected local administration records. The modeled consequence is a limited audit gap that temporarily disrupts change verification.
- **Actor** · A privileged operator or an outsider seeking equivalent access.
- **Conditions** · The actor needs permission to alter local change records at C6. No protected copy covers the affected period.
- **Controls** · Only local administration logs are assumed.
- **Consequence** · Temporary disruption of administrative investigation and change verification. Service loss and disclosure of sensitive configuration are not established by log loss alone.
- **Mappings** · C3 · C4 · C6 · A5 · F5 · TB4

F ____   I ____

Reason for F ____

Reason for I ____

## T-06 — Jamming of the service radio link

- **Case** · Interference on the service radio link may disrupt the selected shared access service.
- **Actor** · Attacker with access to the relevant radio environment.
- **Conditions** · The actor must reach the local radio environment and obtain specialist equipment.
- **Controls** · Protocol authentication and payload ciphering are assumed. No validated anti-jam waveform or diverse access path is assumed.
- **Consequence** · The plan assumes disruption for several users sharing the affected service.
- **Mappings** · C1 · C2 · A3 · F1 · TB1

F ____   I ____

Reason for F ____

Reason for I ____

## T-07 — Use of stolen administration credentials

- **Case** · An outsider obtains a privileged password and uses the account to change ground configuration.
- **Actor** · An outsider seeking access to ground administration.
- **Conditions** · The actor must obtain the password for a write-capable account and separately reach the restricted administration interface.
- **Controls** · Password checks and network restrictions apply. This case assumes no independent second factor.
- **Consequence** · The actor can change protected ground configuration. Service interruption is possible.
- **Mappings** · C3 · C4 · C6 · A3 · A4 · A5 · F5 · TB4

F ____   I ____

Reason for F ____

Reason for I ____

## T-08 — Elevation from limited to full management privileges

- **Case** · A valid limited management identity performs a configuration action outside its assigned permissions because an authorization check is missing or incorrect.
- **Actor** · An actor seeking limited management access.
- **Conditions** · The actor must obtain a limited account and reach F5. A permission check for one protected action is assumed to fail.
- **Controls** · Account authentication and named roles exist. Per-action authorization is assumed defective for the selected action.
- **Consequence** · The actor gains the ability to change protected ground administration configuration.
- **Mappings** · C3 · C4 · C6 · A4 · A5 · F5 · TB4

F ____   I ____

Reason for F ____

Reason for I ____

## T-09 — Disclosure of unprotected administration traffic

- **Case** · An on-path observer reads sensitive credentials or configuration when the F5 management channel lacks effective confidentiality.
- **Actor** · An observer seeking access to the management network.
- **Conditions** · Access to the management path plus an absent or failed protected channel. Properly functioning protected transport would prevent the stated content exposure.
- **Controls** · Account checks work, but the management channel fails to keep its contents private.
- **Consequence** · Sensitive configuration or management credentials are disclosed. Subsequent takeover is not counted as an already achieved consequence.
- **Mappings** · C3 · C4 · C6 · A4 · F5 · TB4

F ____   I ____

Reason for F ____

Reason for I ____

## T-10 — Tampering with N3 user-plane transport

- **Case** · An actor on the core-facing transport modifies admitted user-plane traffic when integrity protection on the selected N3 path is absent or ineffective.
- **Actor** · An actor seeking control of the ground path to the core.
- **Conditions** · An on-path position and failed transport-integrity enforcement. With effective protected N3 transport the proposed modification would be rejected.
- **Controls** · The endpoints recognize each other. This case assumes transport integrity checks fail.
- **Consequence** · Traffic integrity is lost for several users assumed to share the selected S1 core-facing path. Full core internals remain outside the model.
- **Mappings** · C4 · C5 · A1 · F4 · TB3

F ____   I ____

Reason for F ____

Reason for I ____
