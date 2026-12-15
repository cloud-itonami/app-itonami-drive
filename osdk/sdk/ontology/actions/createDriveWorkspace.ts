import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createDriveWorkspace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    storeBackend: {
      displayName: 'StoreBackend';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workspaceLabel: {
      displayName: 'WorkspaceLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Instantiate a new bounded workspace root with a chosen store backend.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly storeBackend: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workspaceLabel: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Instantiate a new bounded workspace root with a chosen store backend.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createDriveWorkspace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createDriveWorkspace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Instantiate a new bounded workspace root with a chosen store backend.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} storeBackend
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workspaceLabel
 */
export interface createDriveWorkspace extends ActionDefinition<createDriveWorkspace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createDriveWorkspace';
    description: 'Instantiate a new bounded workspace root with a chosen store backend.';
    displayName: 'Create Drive Workspace';
    modifiedEntities: {
      DriveWorkspace: {
        created: true;
        modified: false;
      };
    };
    parameters: createDriveWorkspace.ParamsDefinition;
    rid: 'ri.action.create-drive-workspace';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-drive-workspace';

    signatures: createDriveWorkspace.Signatures;
  };
  apiName: 'createDriveWorkspace';
  type: 'action';
  unsanitizedApiName: 'create-drive-workspace';
  osdkMetadata: typeof $osdkMetadata;
}

export const createDriveWorkspace: createDriveWorkspace = {
  apiName: 'createDriveWorkspace',
  type: 'action',
  unsanitizedApiName: 'create-drive-workspace',
  osdkMetadata: $osdkMetadata,
};
