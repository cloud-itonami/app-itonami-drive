export const REPO_FULL_NAME = "cloud-itonami/app-itonami-drive" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-drive-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.driveboundedtree" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDrive" as const;
export const ONTOLOGY_DISPLAY_NAME = "Drive Bounded Tree Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology modelling a single-rooted, keyword-identified tree of drive workspaces, items, validation rules, and conformance tests, enforcing the bounded-tree invariants defined in the" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "driveBoundedTreeToRepositoryAnchor",
    "fromObject": "DriveWorkspace",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "driveBoundedTreeToCanonicalParent",
    "fromObject": "DriveWorkspace",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/drive-bounded-tree-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DriveWorkspace": "entityId",
  "DriveItem": "entityId",
  "DriveStore": "entityId",
  "DriveValidationRule": "entityId",
  "DriveConformanceTest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-drive-workspace": {
    "objectType": "DriveWorkspace",
    "primaryKey": "entityId"
  },
  "file-drive-item": {
    "objectType": "DriveItem",
    "primaryKey": "entityId"
  },
  "promote-drive-item": {
    "objectType": "DriveItem",
    "primaryKey": "entityId"
  },
  "run-conformance-test": {
    "objectType": "DriveConformanceTest",
    "primaryKey": "entityId"
  },
  "toggle-validation-rule": {
    "objectType": "DriveValidationRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
