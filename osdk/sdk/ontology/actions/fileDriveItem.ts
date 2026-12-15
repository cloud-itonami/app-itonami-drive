import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileDriveItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contentRef: {
      displayName: 'ContentRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    depthLevel: {
      displayName: 'DepthLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    itemKeyword: {
      displayName: 'ItemKeyword';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    itemKind: {
      displayName: 'ItemKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
  };

  /**
   * Add a new folder or file node under a parent item, enforcing the eight-item tree limit.
   */
  export interface Params {
    readonly contentRef: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depthLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemKeyword: ActionParam.PrimitiveType<'string'>;

    readonly itemKind: ActionParam.PrimitiveType<'string'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add a new folder or file node under a parent item, enforcing the eight-item tree limit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileDriveItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileDriveItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add a new folder or file node under a parent item, enforcing the eight-item tree limit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contentRef
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [depthLevel]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} itemKeyword
 * @param {ActionParam.PrimitiveType<"string">} itemKind
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileDriveItem extends ActionDefinition<fileDriveItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileDriveItem';
    description: 'Add a new folder or file node under a parent item, enforcing the eight-item tree limit.';
    displayName: 'File Drive Item';
    modifiedEntities: {
      DriveItem: {
        created: true;
        modified: false;
      };
    };
    parameters: fileDriveItem.ParamsDefinition;
    rid: 'ri.action.file-drive-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-drive-item';

    signatures: fileDriveItem.Signatures;
  };
  apiName: 'fileDriveItem';
  type: 'action';
  unsanitizedApiName: 'file-drive-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileDriveItem: fileDriveItem = {
  apiName: 'fileDriveItem',
  type: 'action',
  unsanitizedApiName: 'file-drive-item',
  osdkMetadata: $osdkMetadata,
};
