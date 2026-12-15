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
  description: "Common governed interface for cloud-itonami/app-itonami-shinka under ADR-2608130100 and ADR-0093.",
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

export const objHistoricalEvent = defineObject({
  apiName: "HistoricalEvent",
  displayName: "Historical Event",
  pluralDisplayName: "Historical Events",
  description: "A cataloged historical event entry registered via seedEvent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTitle: str(),
    eventDate: str(),
    eventDescription: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJouchoAssessment = defineObject({
  apiName: "JouchoAssessment",
  displayName: "Emotional Assessment (Joucho)",
  pluralDisplayName: "Emotional Assessment (Joucho)s",
  description: "A sealed, AES-GCM-256 encrypted emotional evaluation record tied to a historical event and its author.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorDid: str(),
    recipientDid: str(),
    encryptedPayload: str(),
    encryptionSalt: str(),
    recordedAt: ts(),
    isSealed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorProfile = defineObject({
  apiName: "ActorProfile",
  displayName: "Actor Profile",
  pluralDisplayName: "Actor Profiles",
  description: "An entity (person or organization) associated with historical events and joucho assessments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorDid: str(),
    actorRole: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEncryptionKeyBundle = defineObject({
  apiName: "EncryptionKeyBundle",
  displayName: "Encryption Key Bundle",
  pluralDisplayName: "Encryption Key Bundles",
  description: "The ephemeral, non-extractable key material derived from a passphrase for AES-GCM-256 encryption.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wrappedKey: str(),
    passphraseHash: str(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageMetric = defineObject({
  apiName: "CoverageMetric",
  displayName: "Coverage Metric",
  pluralDisplayName: "Coverage Metrics",
  description: "Aggregate count of records (events and assessments) stored locally on the device.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCount: int(),
    assessmentCount: int(),
    snapshotAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEventHasAssessment = defineLink({
  apiName: "eventHasAssessment",
  one: {
    object: objHistoricalEvent,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJouchoAssessment,
    metadata: {
      apiName: "event",
      displayName: "event",
      pluralDisplayName: "event",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorParticipatedInEvent = defineLink({
  apiName: "actorParticipatedInEvent",
  one: {
    object: objActorProfile,
    metadata: {
      apiName: "events",
      displayName: "events",
      pluralDisplayName: "events",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHistoricalEvent,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentAuthorDid = defineLink({
  apiName: "assessmentAuthorDid",
  one: {
    object: objJouchoAssessment,
    metadata: {
      apiName: "authoredAssessments",
      displayName: "authoredAssessments",
      pluralDisplayName: "authoredAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorProfile,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentProtectedBy = defineLink({
  apiName: "assessmentProtectedBy",
  one: {
    object: objJouchoAssessment,
    metadata: {
      apiName: "protectedAssessments",
      displayName: "protectedAssessments",
      pluralDisplayName: "protectedAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEncryptionKeyBundle,
    metadata: {
      apiName: "keyBundle",
      displayName: "keyBundle",
      pluralDisplayName: "keyBundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageCoversEvents = defineLink({
  apiName: "coverageCoversEvents",
  one: {
    object: objCoverageMetric,
    metadata: {
      apiName: "coveredEvents",
      displayName: "coveredEvents",
      pluralDisplayName: "coveredEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHistoricalEvent,
    metadata: {
      apiName: "coverage",
      displayName: "coverage",
      pluralDisplayName: "coverage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSeedHistoricalEvent = defineCreateObjectAction({
  objectType: objHistoricalEvent,
  apiName: "seed-historical-event",
  displayName: "Register Historical Event",
  description: "Registers a new historical event entry into the local catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTitle: reqStr(),
    eventDate: reqStr(),
    eventDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordJouchoAssessment = defineCreateObjectAction({
  objectType: objJouchoAssessment,
  apiName: "record-joucho-assessment",
  displayName: "Record Emotional Assessment",
  description: "Records a sealed, AES-GCM-256 encrypted emotional assessment tied to an event and author.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorDid: reqStr(),
    recipientDid: reqStr(),
    encryptedPayload: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeriveEncryptionKey = defineCreateObjectAction({
  objectType: objEncryptionKeyBundle,
  apiName: "derive-encryption-key",
  displayName: "Derive Encryption Key",
  description: "Derives a PBKDF2-SHA256 key from a passphrase and wraps the encryption key for sealed storage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wrappedKey: reqStr(),
    passphraseHash: reqStr(),
    isLocked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLockEncryptionKey = defineCreateObjectAction({
  objectType: objEncryptionKeyBundle,
  apiName: "lock-encryption-key",
  displayName: "Lock Encryption Key",
  description: "Clears the non-extractable key from memory, making sealed assessments unreadable until re-derived.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wrappedKey: reqStr(),
    passphraseHash: reqStr(),
    isLocked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActorProfile = defineCreateObjectAction({
  objectType: objActorProfile,
  apiName: "register-actor-profile",
  displayName: "Register Actor Profile",
  description: "Registers a new actor (person or organization) into the local catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorDid: reqStr(),
    actorRole: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
