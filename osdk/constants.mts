export const REPO_FULL_NAME = "cloud-itonami/app-itonami-drive" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-drive-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamidrive" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDrive" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Drive" as const;
export const ONTOLOGY_SUMMARY = "Bounded single-rooted tree ontology for keyword-identified folders and files with content-addressed references and persistent store semantics." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-drive-osdk/1" as const;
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
  "toggle-validation-rule": {
    "objectType": "DriveValidationRule",
    "primaryKey": "entityId"
  },
  "run-conformance-test": {
    "objectType": "DriveConformanceTest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
