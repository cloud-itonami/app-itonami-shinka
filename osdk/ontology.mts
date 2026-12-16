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

export const objHistoricalEvent = defineObject({
  apiName: "HistoricalEvent",
  displayName: "Historical Event",
  pluralDisplayName: "Historical Events",
  description: "A cataloged historical event entry with temporal and descriptive metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTitle: str(),
    eventDate: ts(),
    eventDescription: str(),
    catalogSource: str(),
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

export const objJouchoAssessment = defineObject({
  apiName: "JouchoAssessment",
  displayName: "Emotional Assessment",
  pluralDisplayName: "Emotional Assessments",
  description: "A sealed record capturing an actor's emotional state (joucho) at a given point, encrypted with AES-GCM-256.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jouchoLevel: str(),
    jouchoScore: dbl(),
    assessmentTimestamp: ts(),
    isSealed: bool(),
    recipientDid: str(),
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

export const objActorProfile = defineObject({
  apiName: "ActorProfile",
  displayName: "Actor Profile",
  pluralDisplayName: "Actor Profiles",
  description: "Registered profile of an actor who authors or is subject to joucho assessments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDisplayName: str(),
    actorDid: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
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

export const objEncryptionKeyBundle = defineObject({
  apiName: "EncryptionKeyBundle",
  displayName: "Encryption Key Bundle",
  pluralDisplayName: "Encryption Key Bundles",
  description: "A sealed bundle containing the wrapped encryption key derived from a passphrase via PBKDF2-SHA256.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wrappedKeyMaterial: str(),
    saltDigest: str(),
    derivationIterations: int(),
    isLocked: bool(),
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

export const objCoverageMetric = defineObject({
  apiName: "CoverageMetric",
  displayName: "Coverage Metric",
  pluralDisplayName: "Coverage Metrics",
  description: "Aggregate metric tracking the count and completeness of records within the catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalEventCount: int(),
    totalAssessmentCount: int(),
    sealedRatio: dbl(),
    snapshotTimestamp: ts(),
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

export const linkActorAuthoredAssessment = defineLink({
  apiName: "actorAuthoredAssessment",
  one: {
    object: objActorProfile,
    metadata: {
      apiName: "authoredAssessments",
      displayName: "authoredAssessments",
      pluralDisplayName: "authoredAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJouchoAssessment,
    metadata: {
      apiName: "authoringActor",
      displayName: "authoringActor",
      pluralDisplayName: "authoringActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentForEvent = defineLink({
  apiName: "assessmentForEvent",
  one: {
    object: objJouchoAssessment,
    metadata: {
      apiName: "relatedEvents",
      displayName: "relatedEvents",
      pluralDisplayName: "relatedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHistoricalEvent,
    metadata: {
      apiName: "subjectEvent",
      displayName: "subjectEvent",
      pluralDisplayName: "subjectEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKeyBundleProtectsAssessment = defineLink({
  apiName: "keyBundleProtectsAssessment",
  one: {
    object: objEncryptionKeyBundle,
    metadata: {
      apiName: "protectedAssessments",
      displayName: "protectedAssessments",
      pluralDisplayName: "protectedAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJouchoAssessment,
    metadata: {
      apiName: "protectingBundle",
      displayName: "protectingBundle",
      pluralDisplayName: "protectingBundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorSubjectOfAssessment = defineLink({
  apiName: "actorSubjectOfAssessment",
  one: {
    object: objActorProfile,
    metadata: {
      apiName: "subjectAssessments",
      displayName: "subjectAssessments",
      pluralDisplayName: "subjectAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJouchoAssessment,
    metadata: {
      apiName: "subjectActor",
      displayName: "subjectActor",
      pluralDisplayName: "subjectActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageSnapshotOfEvents = defineLink({
  apiName: "coverageSnapshotOfEvents",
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
      apiName: "snapshotMetric",
      displayName: "snapshotMetric",
      pluralDisplayName: "snapshotMetric",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "shinkaHistoricalCatalogToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "shinkaHistoricalCatalogGovernedRecords",
      displayName: "shinkaHistoricalCatalogGovernedRecords",
      pluralDisplayName: "shinkaHistoricalCatalogGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHistoricalEvent,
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
  apiName: "shinkaHistoricalCatalogToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "shinkaHistoricalCatalogDomainItems",
      displayName: "shinkaHistoricalCatalogDomainItems",
      pluralDisplayName: "shinkaHistoricalCatalogDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHistoricalEvent,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterActorProfile = defineCreateObjectAction({
  objectType: objActorProfile,
  apiName: "register-actor-profile",
  displayName: "Register Actor Profile",
  description: "Registers a new actor profile with display name and DID for use in joucho assessments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDisplayName: reqStr(),
    actorDid: reqStr(),
    registrationTimestamp: reqTs(),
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
  displayName: "Record Joucho Assessment",
  description: "Creates a sealed joucho assessment record encrypted with AES-GCM-256, binding author and recipient DIDs as AAD.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jouchoLevel: reqStr(),
    jouchoScore: reqDbl(),
    assessmentTimestamp: reqTs(),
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
  description: "Derives a non-extractable encryption key from a passphrase using PBKDF2-SHA256 with 600000 iterations and a random salt, then wraps it into a key bundle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wrappedKeyMaterial: reqStr(),
    saltDigest: reqStr(),
    derivationIterations: reqInt(),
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
  description: "Marks the encryption key bundle as locked, clearing the in-memory non-extractable key. The key cannot be recovered without the original passphrase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wrappedKeyMaterial: reqStr(),
    saltDigest: reqStr(),
    derivationIterations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSeedHistoricalEvent = defineCreateObjectAction({
  objectType: objHistoricalEvent,
  apiName: "seed-historical-event",
  displayName: "Seed Historical Event",
  description: "Registers a new historical event entry into the catalog with title, date, and description.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTitle: reqStr(),
    eventDate: reqTs(),
    eventDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureCoverageSnapshot = defineCreateObjectAction({
  objectType: objCoverageMetric,
  apiName: "capture-coverage-snapshot",
  displayName: "Capture Coverage Snapshot",
  description: "Records an aggregate snapshot of event and assessment counts including the sealed ratio.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalEventCount: reqInt(),
    totalAssessmentCount: reqInt(),
    sealedRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
