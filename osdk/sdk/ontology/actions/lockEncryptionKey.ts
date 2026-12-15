import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace lockEncryptionKey {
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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    passphraseHash: {
      displayName: 'PassphraseHash';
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
    wrappedKey: {
      displayName: 'WrappedKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Clears the non-extractable key from memory, making sealed assessments unreadable until re-derived.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked: ActionParam.PrimitiveType<'boolean'>;

    readonly passphraseHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wrappedKey: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Clears the non-extractable key from memory, making sealed assessments unreadable until re-derived.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: lockEncryptionKey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<lockEncryptionKey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Clears the non-extractable key from memory, making sealed assessments unreadable until re-derived.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isLocked
 * @param {ActionParam.PrimitiveType<"string">} passphraseHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wrappedKey
 */
export interface lockEncryptionKey extends ActionDefinition<lockEncryptionKey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'lockEncryptionKey';
    description: 'Clears the non-extractable key from memory, making sealed assessments unreadable until re-derived.';
    displayName: 'Lock Encryption Key';
    modifiedEntities: {
      EncryptionKeyBundle: {
        created: true;
        modified: false;
      };
    };
    parameters: lockEncryptionKey.ParamsDefinition;
    rid: 'ri.action.lock-encryption-key';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'lock-encryption-key';

    signatures: lockEncryptionKey.Signatures;
  };
  apiName: 'lockEncryptionKey';
  type: 'action';
  unsanitizedApiName: 'lock-encryption-key';
  osdkMetadata: typeof $osdkMetadata;
}

export const lockEncryptionKey: lockEncryptionKey = {
  apiName: 'lockEncryptionKey',
  type: 'action',
  unsanitizedApiName: 'lock-encryption-key',
  osdkMetadata: $osdkMetadata,
};
