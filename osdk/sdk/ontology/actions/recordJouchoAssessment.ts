import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordJouchoAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorDid: {
      displayName: 'AuthorDid';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    encryptedPayload: {
      displayName: 'EncryptedPayload';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    encryptionSalt: {
      displayName: 'EncryptionSalt';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recipientDid: {
      displayName: 'RecipientDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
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
   * Records a sealed, AES-GCM-256 encrypted emotional assessment tied to an event and author.
   */
  export interface Params {
    readonly authorDid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly encryptedPayload: ActionParam.PrimitiveType<'string'>;

    readonly encryptionSalt?: ActionParam.PrimitiveType<'string'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recipientDid: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a sealed, AES-GCM-256 encrypted emotional assessment tied to an event and author.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordJouchoAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordJouchoAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a sealed, AES-GCM-256 encrypted emotional assessment tied to an event and author.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorDid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} encryptedPayload
 * @param {ActionParam.PrimitiveType<"string">} [encryptionSalt]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSealed]
 * @param {ActionParam.PrimitiveType<"string">} recipientDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordJouchoAssessment extends ActionDefinition<recordJouchoAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordJouchoAssessment';
    description: 'Records a sealed, AES-GCM-256 encrypted emotional assessment tied to an event and author.';
    displayName: 'Record Emotional Assessment';
    modifiedEntities: {
      JouchoAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: recordJouchoAssessment.ParamsDefinition;
    rid: 'ri.action.record-joucho-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-joucho-assessment';

    signatures: recordJouchoAssessment.Signatures;
  };
  apiName: 'recordJouchoAssessment';
  type: 'action';
  unsanitizedApiName: 'record-joucho-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordJouchoAssessment: recordJouchoAssessment = {
  apiName: 'recordJouchoAssessment',
  type: 'action',
  unsanitizedApiName: 'record-joucho-assessment',
  osdkMetadata: $osdkMetadata,
};
