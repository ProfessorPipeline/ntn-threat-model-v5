# STRIDE coverage

These are the 66 documented S1 model outcomes. Human decisions start pending. A link identifies a candidate, and “No separate threat” means the current assumptions give no distinct case. It does not rule out a threat. N/A assigns identity, accountability or rights to endpoints.

| Element | Category | Model outcome | Threats | Reason |
| --- | --- | --- | --- | --- |
| C1 | Spoofing | Linked | T-01 | Device setup can accept misleading network identity information before authentication. |
| C1 | Tampering | No separate threat | — | Device firmware and local applications are outside S1. This case assumes integrity checks on established sessions. |
| C1 | Repudiation | No separate threat | — | The device performs no audited administration action. User authorship disputes fall outside the service model. |
| C1 | Information Disclosure | Linked | T-03 | Traffic patterns associated with the rural device may be visible on the service link. |
| C1 | Denial of Service | Linked | T-06 | Interference can prevent the device from using the shared service. |
| C1 | Elevation of Privilege | No separate threat | — | Local application privileges and the device operating system are outside the access model. |
| C2 | Spoofing | No separate threat | — | The transparent relay makes no identity decision. C1 handles the early signal in T-01. |
| C2 | Tampering | No separate threat | — | The relay forwards signals without editing user traffic. Payload control and onboard processing are outside scope. |
| C2 | Repudiation | No separate threat | — | The relay records no user decisions or administration actions in S1. |
| C2 | Information Disclosure | Linked | T-03 | The satellite carries a radio signal whose patterns may be visible on both hops. |
| C2 | Denial of Service | Linked | T-06 | A disruption of the service hop can make the relay path unavailable to nearby users. |
| C2 | Elevation of Privilege | No separate threat | — | The relay has no S1 management roles. Satellite command functions are excluded. |
| C3 | Spoofing | Linked | T-07 | The gateway may accept an outsider as an administrator. |
| C3 | Tampering | Linked | T-02 | An unauthorized management write can change the gateway configuration. |
| C3 | Repudiation | Linked | T-05 | Gaps in the C6 change log can prevent attribution of gateway changes. |
| C3 | Information Disclosure | Linked | T-03, T-09 | Radio metadata reaches the gateway and sensitive management traffic terminates there. |
| C3 | Denial of Service | No separate threat | — | No separate gateway overload is defined. The service radio and core bottlenecks are covered elsewhere. |
| C3 | Elevation of Privilege | Linked | T-08 | A missing permission check could let a limited account change gateway settings. |
| C4 | Spoofing | Linked | T-07 | The ground base station may accept a stolen administration identity. |
| C4 | Tampering | Linked | T-02, T-10 | Ground configuration and traffic on the core-facing path both depend on integrity at the base station. |
| C4 | Repudiation | Linked | T-05 | Lost change records at C6 can leave base station changes unattributed. |
| C4 | Information Disclosure | Linked | T-09 | The base station receives configuration over the management channel. |
| C4 | Denial of Service | Linked | T-04 | The shared core connection can lose capacity for traffic from the base station. |
| C4 | Elevation of Privilege | Linked | T-08 | A limited role may gain permission to change protected base station settings. |
| C5 | Spoofing | No separate threat | — | Core peers are assumed to authenticate each other. No separate peer identity failure is modeled. |
| C5 | Tampering | Linked | T-10 | Altered N3 traffic may reach the core when transport integrity fails. |
| C5 | Repudiation | No separate threat | — | Core billing, audit records and dispute handling are outside the selected interfaces. |
| C5 | Information Disclosure | No separate threat | — | No core-side disclosure is assumed. The selected N3 failure concerns alteration of traffic. |
| C5 | Denial of Service | Linked | T-04 | Admitted traffic can exhaust capacity at the selected core interfaces. |
| C5 | Elevation of Privilege | No separate threat | — | Core administration and internal roles are outside the N2 and N3 interface model. |
| C6 | Spoofing | Linked | T-07 | A stolen privileged identity can be used at the administration endpoint. |
| C6 | Tampering | No separate threat | — | Local audit loss is assessed under repudiation. No independent change to C6 software or settings is assumed. |
| C6 | Repudiation | Linked | T-05 | The local log may be the only way to attribute an administration action. |
| C6 | Information Disclosure | Linked | T-09 | The endpoint sends sensitive management data over F5. |
| C6 | Denial of Service | No separate threat | — | The model includes no separate resource or availability failure at the administration endpoint. |
| C6 | Elevation of Privilege | Linked | T-08 | A limited administrator may gain rights outside the assigned role. |
| F1 | Spoofing | N/A | — | The device checks network identity. The service radio carries the signals. |
| F1 | Tampering | No separate threat | — | No independent payload alteration is assumed. The early identity case belongs to C1 and established sessions assume integrity protection. |
| F1 | Repudiation | N/A | — | The radio hop keeps no action history. Accountability belongs to the endpoints. |
| F1 | Information Disclosure | Linked | T-03 | The service radio may reveal traffic patterns despite ciphering. |
| F1 | Denial of Service | Linked | T-06 | Interference may interrupt service for nearby devices. |
| F1 | Elevation of Privilege | N/A | — | The service radio grants no roles or permissions. Endpoint software makes those decisions. |
| F2 | Spoofing | N/A | — | The feeder hop forwards signals. It does not authenticate a subscriber or network peer. |
| F2 | Tampering | No separate threat | — | The feeder carries the same protected traffic as F1. No separate feeder integrity failure is assumed. |
| F2 | Repudiation | N/A | — | The feeder carries no independent audit history. Endpoints own the records. |
| F2 | Information Disclosure | Linked | T-03 | The relayed signal may reveal traffic patterns on the gateway side. |
| F2 | Denial of Service | No separate threat | — | Only the service hop is assumed to experience interference. No separate feeder outage is specified. |
| F2 | Elevation of Privilege | N/A | — | The feeder link enforces no privileges. Gateway permissions belong to C3. |
| F3 | Spoofing | N/A | — | The gateway and base station establish peer identity within the ground domain. |
| F3 | Tampering | No separate threat | — | T-02 affects ground transport through a configuration change. No alteration of F3 traffic in transit is assumed. |
| F3 | Repudiation | N/A | — | The transport link keeps no record of who approved a change. C6 holds the change history. |
| F3 | Information Disclosure | No separate threat | — | No observer or confidentiality failure is specified inside this ground segment. |
| F3 | Denial of Service | No separate threat | — | The modeled capacity limit is on F4. No separate C3 to C4 bottleneck is assumed. |
| F3 | Elevation of Privilege | N/A | — | The ground endpoints enforce permissions. The connection has no role assignments. |
| F4 | Spoofing | N/A | — | The base station and core validate their peers. N2 and N3 carry the exchanges. |
| F4 | Tampering | Linked | T-10 | The selected N3 integrity failure can allow altered user traffic to reach the core. |
| F4 | Repudiation | N/A | — | The core connection stores no audit history. Any action records belong to its endpoints. |
| F4 | Information Disclosure | No separate threat | — | The N3 scenario assumes a loss of integrity only. No plaintext exposure is specified. |
| F4 | Denial of Service | Linked | T-04 | Admitted traffic can exhaust capacity on the core-facing connection. |
| F4 | Elevation of Privilege | N/A | — | The core and base station enforce their own permissions. The path grants no rights. |
| F5 | Spoofing | N/A | — | Administration identities are checked at C3, C4 and C6. F5 only transports the exchange. |
| F5 | Tampering | Linked | T-02 | The configuration change travels over F5. The issue is the unauthorized write conveyed by the channel, not a change to packets in transit. |
| F5 | Repudiation | N/A | — | C6 stores the change history for C3 and C4. The management channel does not attest who acted. |
| F5 | Information Disclosure | Linked | T-09 | Failed channel protection can expose configuration or credentials in transit. |
| F5 | Denial of Service | No separate threat | — | No loss of the administration channel itself is assumed. A service disruption after a change is a separate effect. |
| F5 | Elevation of Privilege | N/A | — | C3 and C4 enforce the rights of accounts used at C6. The management path grants no privileges. |
