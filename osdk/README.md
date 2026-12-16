<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-drive — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-drive-v1`
- **Display Name**: Drive Bounded Tree Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `driveBoundedTreeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `driveBoundedTreeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `DriveWorkspace` (PK: `entityId`) — A top-level workspace that owns a single-rooted bounded tree of drive items. Each workspace enforces the eight-folder depth limit and acts as the root container for all child items
- `DriveItem` (PK: `entityId`) — A node in the bounded drive tree, representing either a folder or a file. Items are identified by keyword and must have exactly one parent (except the root).
- `DriveStore` (PK: `entityId`) — The backing persistence layer for a drive workspace, supporting either filesystem or in-memory storage backends as defined in the CLJC oracle.
- `DriveValidationRule` (PK: `entityId`) — A declarative rule governing the bounded-tree conformance graph, such as rejecting missing parents, file-as-parent, self-links, or over-limit trees.
- `DriveConformanceTest` (PK: `entityId`) — A test case that exercises the bounded-tree conformance graph against a set of validation rules, verifying that both Web and typed Wasm produce identical results.
