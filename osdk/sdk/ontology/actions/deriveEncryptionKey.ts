import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deriveEncryptionKey {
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
   * Derives a PBKDF2-SHA256 key from a passphrase and wraps the encryption key for sealed storage.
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
     * Derives a PBKDF2-SHA256 key from a passphrase and wraps the encryption key for sealed storage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deriveEncryptionKey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deriveEncryptionKey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derives a PBKDF2-SHA256 key from a passphrase and wraps the encryption key for sealed storage.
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
export interface deriveEncryptionKey extends ActionDefinition<deriveEncryptionKey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deriveEncryptionKey';
    description: 'Derives a PBKDF2-SHA256 key from a passphrase and wraps the encryption key for sealed storage.';
    displayName: 'Derive Encryption Key';
    modifiedEntities: {
      EncryptionKeyBundle: {
        created: true;
        modified: false;
      };
    };
    parameters: deriveEncryptionKey.ParamsDefinition;
    rid: 'ri.action.derive-encryption-key';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'derive-encryption-key';

    signatures: deriveEncryptionKey.Signatures;
  };
  apiName: 'deriveEncryptionKey';
  type: 'action';
  unsanitizedApiName: 'derive-encryption-key';
  osdkMetadata: typeof $osdkMetadata;
}

export const deriveEncryptionKey: deriveEncryptionKey = {
  apiName: 'deriveEncryptionKey',
  type: 'action',
  unsanitizedApiName: 'derive-encryption-key',
  osdkMetadata: $osdkMetadata,
};
