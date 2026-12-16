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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    derivationIterations: {
      displayName: 'DerivationIterations';
      multiplicity: false;
      nullable: false;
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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    saltDigest: {
      displayName: 'SaltDigest';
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
    wrappedKeyMaterial: {
      displayName: 'WrappedKeyMaterial';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Derives a non-extractable encryption key from a passphrase using PBKDF2-SHA256 with 600000 iterations and a random salt, then wraps it into a key bundle.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly derivationIterations: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly saltDigest: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wrappedKeyMaterial: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derives a non-extractable encryption key from a passphrase using PBKDF2-SHA256 with 600000 iterations and a random salt, then wraps it into a key bundle.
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
 * Derives a non-extractable encryption key from a passphrase using PBKDF2-SHA256 with 600000 iterations and a random salt, then wraps it into a key bundle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} derivationIterations
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} saltDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wrappedKeyMaterial
 */
export interface deriveEncryptionKey extends ActionDefinition<deriveEncryptionKey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deriveEncryptionKey';
    description: 'Derives a non-extractable encryption key from a passphrase using PBKDF2-SHA256 with 600000 iterations and a random salt, then wraps it into a key bundle.';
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
