import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDriveWorkspace = defineObject({
  apiName: "DriveWorkspace",
  displayName: "Drive Workspace",
  pluralDisplayName: "Drive Workspaces",
  description: "A top-level workspace that owns a single-rooted bounded tree of drive items. Each workspace enforces the eight-folder depth limit and acts as the root container for all child items",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workspaceName: str(),
    rootKeyword: str(),
    maxDepth: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriveItem = defineObject({
  apiName: "DriveItem",
  displayName: "Drive Item",
  pluralDisplayName: "Drive Items",
  description: "A node in the bounded drive tree, representing either a folder or a file. Items are identified by keyword and must have exactly one parent (except the root).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemKeyword: str(),
    itemKind: str(),
    contentHash: str(),
    depthLevel: int(),
    isOrphan: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriveStore = defineObject({
  apiName: "DriveStore",
  displayName: "Drive Store",
  pluralDisplayName: "Drive Stores",
  description: "The backing persistence layer for a drive workspace, supporting either filesystem or in-memory storage backends as defined in the CLJC oracle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storeBackend: str(),
    isPersistent: bool(),
    totalItemCount: int(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriveValidationRule = defineObject({
  apiName: "DriveValidationRule",
  displayName: "Drive Validation Rule",
  pluralDisplayName: "Drive Validation Rules",
  description: "A declarative rule governing the bounded-tree conformance graph, such as rejecting missing parents, file-as-parent, self-links, or over-limit trees.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleCategory: str(),
    isEnabled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriveConformanceTest = defineObject({
  apiName: "DriveConformanceTest",
  displayName: "Drive Conformance Test",
  pluralDisplayName: "Drive Conformance Tests",
  description: "A test case that exercises the bounded-tree conformance graph against a set of validation rules, verifying that both Web and typed Wasm produce identical results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testName: str(),
    expectedOutcome: str(),
    isCrossRuntime: bool(),
    lastRunAt: ts(),
    passRate: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkspaceContainsItem = defineLink({
  apiName: "workspaceContainsItem",
  one: {
    object: objDriveWorkspace,
    metadata: {
      apiName: "childItems",
      displayName: "childItems",
      pluralDisplayName: "childItems",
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

export const linkWorkspaceBackedByStore = defineLink({
  apiName: "workspaceBackedByStore",
  one: {
    object: objDriveWorkspace,
    metadata: {
      apiName: "backingStores",
      displayName: "backingStores",
      pluralDisplayName: "backingStores",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriveStore,
    metadata: {
      apiName: "supportedWorkspace",
      displayName: "supportedWorkspace",
      pluralDisplayName: "supportedWorkspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidationRuleAppliesToWorkspace = defineLink({
  apiName: "validationRuleAppliesToWorkspace",
  one: {
    object: objDriveValidationRule,
    metadata: {
      apiName: "governedWorkspaces",
      displayName: "governedWorkspaces",
      pluralDisplayName: "governedWorkspaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriveWorkspace,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConformanceTestExercisesRule = defineLink({
  apiName: "conformanceTestExercisesRule",
  one: {
    object: objDriveConformanceTest,
    metadata: {
      apiName: "exercisedRules",
      displayName: "exercisedRules",
      pluralDisplayName: "exercisedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriveValidationRule,
    metadata: {
      apiName: "exercisingTest",
      displayName: "exercisingTest",
      pluralDisplayName: "exercisingTest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "driveBoundedTreeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "driveBoundedTreeGovernedRecords",
      displayName: "driveBoundedTreeGovernedRecords",
      pluralDisplayName: "driveBoundedTreeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriveWorkspace,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "driveBoundedTreeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "driveBoundedTreeDomainItems",
      displayName: "driveBoundedTreeDomainItems",
      pluralDisplayName: "driveBoundedTreeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriveWorkspace,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateDriveWorkspace = defineCreateObjectAction({
  objectType: objDriveWorkspace,
  apiName: "create-drive-workspace",
  displayName: "Create Drive Workspace",
  description: "Provisions a new drive workspace with a root keyword, depth limit, and egress posture, initializing the bounded-tree conformance graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workspaceName: reqStr(),
    rootKeyword: reqStr(),
    maxDepth: reqInt(),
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
  description: "Creates or updates a drive item within a workspace tree, enforcing content-addressed reference deduplication and parent-link validity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemKeyword: reqStr(),
    itemKind: reqStr(),
    contentHash: reqStr(),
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
  description: "Promotes a drive item to a higher depth level within the bounded tree, validating that the promotion does not exceed the eight-folder limit or create cycles.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemKeyword: reqStr(),
    itemKind: reqStr(),
    contentHash: reqStr(),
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
  description: "Executes a conformance test against the current validation rule set, verifying identical behavior across Web and typed Wasm runtimes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testName: reqStr(),
    expectedOutcome: reqStr(),
    isCrossRuntime: reqBool(),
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
  description: "Enables or disables a validation rule in the conformance graph, updating the validation digest to reflect the new rule set.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    ruleCategory: reqStr(),
    isEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
