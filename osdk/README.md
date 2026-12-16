<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hakoniwa — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hakoniwa-v1`
- **Display Name**: Hakoniwa Forward-Simulation Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hakoniwaForwardSimulationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hakoniwaForwardSimulationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LatentPersona` (PK: `entityId`) — A fictional synthetic persona used exclusively for forward-simulation; contains no PII and exists solely within the hakoniwa sandbox.
- `SimulationStep` (PK: `entityId`) — A single discrete time-step in the forward-simulation run, capturing state transitions across all active personas.
- `FutureDistribution` (PK: `entityId`) — A probability distribution over possible future states, never a point prediction; embodies the 非終末論 (non-eschatological) principle.
- `ResilienceSignal` (PK: `entityId`) — A preparedness signal derived from future distributions, routed to resilience and mitigation planning rather than persuasion or steering.
- `MitooshiFeed` (PK: `entityId`) — An ingest feed providing proper-scoring loop data from the mitooshi system, supplying ground-truth distributions for hakoniwa to score against.
- `IngestSource` (PK: `entityId`) — A registered data source for the hakoniwa simulation world, including seed scenarios and external observation feeds.
