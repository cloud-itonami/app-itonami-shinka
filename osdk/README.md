<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shinka — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shinka-v1`
- **Display Name**: Shinka Historical Catalog
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shinkaHistoricalCatalogToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shinkaHistoricalCatalogToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `HistoricalEvent` (PK: `entityId`) — A cataloged historical event entry with temporal and descriptive metadata.
- `JouchoAssessment` (PK: `entityId`) — A sealed record capturing an actor's emotional state (joucho) at a given point, encrypted with AES-GCM-256.
- `ActorProfile` (PK: `entityId`) — Registered profile of an actor who authors or is subject to joucho assessments.
- `EncryptionKeyBundle` (PK: `entityId`) — A sealed bundle containing the wrapped encryption key derived from a passphrase via PBKDF2-SHA256.
- `CoverageMetric` (PK: `entityId`) — Aggregate metric tracking the count and completeness of records within the catalog.
