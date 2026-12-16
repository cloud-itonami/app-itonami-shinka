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
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jouchoLevel: {
      displayName: 'JouchoLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jouchoScore: {
      displayName: 'JouchoScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recipientDid: {
      displayName: 'RecipientDid';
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
   * Creates a sealed joucho assessment record encrypted with AES-GCM-256, binding author and recipient DIDs as AAD.
   */
  export interface Params {
    readonly assessmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jouchoLevel: ActionParam.PrimitiveType<'string'>;

    readonly jouchoScore: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly recipientDid?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a sealed joucho assessment record encrypted with AES-GCM-256, binding author and recipient DIDs as AAD.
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
 * Creates a sealed joucho assessment record encrypted with AES-GCM-256, binding author and recipient DIDs as AAD.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSealed]
 * @param {ActionParam.PrimitiveType<"string">} jouchoLevel
 * @param {ActionParam.PrimitiveType<"double">} jouchoScore
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [recipientDid]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordJouchoAssessment extends ActionDefinition<recordJouchoAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordJouchoAssessment';
    description: 'Creates a sealed joucho assessment record encrypted with AES-GCM-256, binding author and recipient DIDs as AAD.';
    displayName: 'Record Joucho Assessment';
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
