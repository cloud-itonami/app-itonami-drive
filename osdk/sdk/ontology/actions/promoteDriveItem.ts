import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteDriveItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contentHash: {
      displayName: 'ContentHash';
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
    isOrphan: {
      displayName: 'IsOrphan';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Promotes a drive item to a higher depth level within the bounded tree, validating that the promotion does not exceed the eight-folder limit or create cycles.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depthLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOrphan?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemKeyword: ActionParam.PrimitiveType<'string'>;

    readonly itemKind: ActionParam.PrimitiveType<'string'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a drive item to a higher depth level within the bounded tree, validating that the promotion does not exceed the eight-folder limit or create cycles.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteDriveItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteDriveItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a drive item to a higher depth level within the bounded tree, validating that the promotion does not exceed the eight-folder limit or create cycles.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [depthLevel]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOrphan]
 * @param {ActionParam.PrimitiveType<"string">} itemKeyword
 * @param {ActionParam.PrimitiveType<"string">} itemKind
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteDriveItem extends ActionDefinition<promoteDriveItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteDriveItem';
    description: 'Promotes a drive item to a higher depth level within the bounded tree, validating that the promotion does not exceed the eight-folder limit or create cycles.';
    displayName: 'Promote Drive Item';
    modifiedEntities: {
      DriveItem: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteDriveItem.ParamsDefinition;
    rid: 'ri.action.promote-drive-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-drive-item';

    signatures: promoteDriveItem.Signatures;
  };
  apiName: 'promoteDriveItem';
  type: 'action';
  unsanitizedApiName: 'promote-drive-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteDriveItem: promoteDriveItem = {
  apiName: 'promoteDriveItem',
  type: 'action',
  unsanitizedApiName: 'promote-drive-item',
  osdkMetadata: $osdkMetadata,
};
