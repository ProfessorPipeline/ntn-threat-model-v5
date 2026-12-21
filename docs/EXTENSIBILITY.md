# Extensibility & Other NTN Applications

S1 remains the default and only runnable scenario. The following designs show how to reuse the method. They are illustrative, with no imported threats, ratings or completed reviews.

## Where the S1 assumptions live

- `data/seed.json` provides the references, threats and 66 baseline assessments. Each threat points to components, assets, flows and boundaries by ID.
- `ntn/domain.py` defines the architecture, validates those IDs, and restricts writes to S1.
- `ntn/schema.sql` constrains the scenario to S1. Threat IDs are global and coverage is keyed by element and STRIDE category. `ntn/repository.py` builds one architecture and worksheet per database.
- The [two-page Draw.io diagram](architecture/S1-transparent-LEO-NTN.drawio) and the 6G discussion refer to specific S1 nodes and cases. After editing the diagram, export each page as a PNG in [the same folder](architecture/) using the existing filenames. Rebuild the offline viewers to include the new images.

## Example A · Maritime connectivity

Replace the rural device with a ship terminal, keep a transparent relay as a comparison assumption, and add an onboard router. Draw the router-to-terminal flow and mark the handoff from the ship operator to the connectivity provider. Verify who controls each endpoint, especially if the same organization runs both. Recheck the radio and ground system against [the maritime comparison](MARITIME_TO_LEO_MAPPING.md).

Example fragment for a **future** threat record, outside the current S1 API:

```json
{
  "scenario": "MAR",
  "components": ["router", "terminal"],
  "assets": ["vessel-traffic"],
  "flows": ["ship-uplink"],
  "boundaries": ["ship-operator"],
  "stride": "Information Disclosure"
}
```

Define the matching DFD entries first. Here the flow runs from `router` to `terminal`, crosses `ship-operator`, and carries `vessel-traffic`. Ask what could be exposed on that local link. An observation on a satellite link cannot establish exposure on the ship network.

Keeping all other S1 elements and adding one component and one flow yields seven components and six flows, hence 78 worksheet positions. For each flow evaluate alteration, disclosure and interruption. Give a reason in each of the 18 N/A positions assigning identity, accountability and privilege to endpoints. Review assets and boundaries separately.

## Example B · Emergency backhaul

Model a field clinic, portable terminal and operations centre. Identify the local access point and the link to the portable terminal. Separate responder identities from the provider's administration domain. Record patient information and service availability as distinct assets. For a disruption, establish fallback access, affected sites and recovery time before rating impact. Rebuild the worksheet from the actual number of nodes and flows.

## Implementation steps for a new scenario

1. Define a scenario-specific data-flow diagram, control assumptions, ID registry and source register. Validate every reference and flow endpoint.
2. Use isolated databases or add a scenario key to architecture, threat, mapping, evidence, coverage, scope, rating, consensus and audit relationships. Migrate existing entries explicitly to S1.
3. Load the selected model before validating records. Generate each worksheet from its own elements. Keep filters, URLs, diagrams, score explanations, and offline exports scoped to that model.
4. Reassess end-to-end access and all five impact dimensions. Start human checks and independent scoring empty.
5. Test identical local IDs in both scenarios and verify that edits, histories, counts and exports never cross scenarios.
