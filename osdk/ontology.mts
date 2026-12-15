import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-drive under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDriveWorkspace = defineObject({
  apiName: "DriveWorkspace",
  displayName: "Drive Workspace",
  pluralDisplayName: "Drive Workspaces",
  description: "Top-level workspace root that anchors a bounded tree of at most eight keyword-identified items.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workspaceLabel: str(),
    storeBackend: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriveItem = defineObject({
  apiName: "DriveItem",
  displayName: "Drive Item",
  pluralDisplayName: "Drive Items",
  description: "A single node in the bounded tree, representing either a folder or a file identified by a keyword.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemKeyword: str(),
    itemKind: str(),
    contentRef: str(),
    depthLevel: int(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriveStore = defineObject({
  apiName: "DriveStore",
  displayName: "Drive Store",
  pluralDisplayName: "Drive Stores",
  description: "An IObjectStore implementation instance that persists or holds the byte shape for drive items.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storeType: str(),
    capacityBytes: int(),
    isPersistent: bool(),
    lastWriteAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriveValidationRule = defineObject({
  apiName: "DriveValidationRule",
  displayName: "Drive Validation Rule",
  pluralDisplayName: "Drive Validation Rules",
  description: "A bounded-profile invariant enforced by the Kotoba conformance graph (e.g., no self-links, no cycles, no over-limit trees).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleDescription: str(),
    isEnabled: bool(),
    severityLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriveConformanceTest = defineObject({
  apiName: "DriveConformanceTest",
  displayName: "Drive Conformance Test",
  pluralDisplayName: "Drive Conformance Tests",
  description: "A Kotoba conformance test case that exercises the bounded tree graph against validation rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testName: str(),
    expectedOutcome: str(),
    treeSize: int(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkspaceContainsItem = defineLink({
  apiName: "workspaceContainsItem",
  one: {
    object: objDriveWorkspace,
    metadata: {
      apiName: "rootItems",
      displayName: "rootItems",
      pluralDisplayName: "rootItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriveItem,
    metadata: {
      apiName: "parentWorkspace",
      displayName: "parentWorkspace",
      pluralDisplayName: "parentWorkspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkspaceUsesStore = defineLink({
  apiName: "workspaceUsesStore",
  one: {
    object: objDriveWorkspace,
    metadata: {
      apiName: "linkedStores",
      displayName: "linkedStores",
      pluralDisplayName: "linkedStores",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriveStore,
    metadata: {
      apiName: "backingWorkspace",
      displayName: "backingWorkspace",
      pluralDisplayName: "backingWorkspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoreEnforcesRule = defineLink({
  apiName: "storeEnforcesRule",
  one: {
    object: objDriveStore,
    metadata: {
      apiName: "appliedRules",
      displayName: "appliedRules",
      pluralDisplayName: "appliedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriveValidationRule,
    metadata: {
      apiName: "enforcingStore",
      displayName: "enforcingStore",
      pluralDisplayName: "enforcingStore",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleCoveredByTest = defineLink({
  apiName: "ruleCoveredByTest",
  one: {
    object: objDriveValidationRule,
    metadata: {
      apiName: "coveringTests",
      displayName: "coveringTests",
      pluralDisplayName: "coveringTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriveConformanceTest,
    metadata: {
      apiName: "testedRule",
      displayName: "testedRule",
      pluralDisplayName: "testedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateDriveWorkspace = defineCreateObjectAction({
  objectType: objDriveWorkspace,
  apiName: "create-drive-workspace",
  displayName: "Create Drive Workspace",
  description: "Instantiate a new bounded workspace root with a chosen store backend.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workspaceLabel: reqStr(),
    storeBackend: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileDriveItem = defineCreateObjectAction({
  objectType: objDriveItem,
  apiName: "file-drive-item",
  displayName: "File Drive Item",
  description: "Add a new folder or file node under a parent item, enforcing the eight-item tree limit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemKeyword: reqStr(),
    itemKind: reqStr(),
    contentRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteDriveItem = defineCreateObjectAction({
  objectType: objDriveItem,
  apiName: "promote-drive-item",
  displayName: "Promote Drive Item",
  description: "Change an item's kind or reassign its content reference within the bounded profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemKeyword: reqStr(),
    itemKind: reqStr(),
    contentRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleValidationRule = defineCreateObjectAction({
  objectType: objDriveValidationRule,
  apiName: "toggle-validation-rule",
  displayName: "Toggle Validation Rule",
  description: "Enable or disable a specific bounded-profile invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    ruleDescription: reqStr(),
    isEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunConformanceTest = defineCreateObjectAction({
  objectType: objDriveConformanceTest,
  apiName: "run-conformance-test",
  displayName: "Run Conformance Test",
  description: "Execute a Kotoba conformance test case against the current validation rule set.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testName: reqStr(),
    expectedOutcome: reqStr(),
    treeSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
