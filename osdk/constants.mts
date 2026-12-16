export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shinka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shinka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shinkahistoricalcatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShinka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shinka Historical Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for cataloging historical events and recording sealed emotional assessments (joucho) per actor with encryption key governance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "shinkaHistoricalCatalogToRepositoryAnchor",
    "fromObject": "HistoricalEvent",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "shinkaHistoricalCatalogToCanonicalParent",
    "fromObject": "HistoricalEvent",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/shinka-historical-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HistoricalEvent": "entityId",
  "JouchoAssessment": "entityId",
  "ActorProfile": "entityId",
  "EncryptionKeyBundle": "entityId",
  "CoverageMetric": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-actor-profile": {
    "objectType": "ActorProfile",
    "primaryKey": "entityId"
  },
  "record-joucho-assessment": {
    "objectType": "JouchoAssessment",
    "primaryKey": "entityId"
  },
  "derive-encryption-key": {
    "objectType": "EncryptionKeyBundle",
    "primaryKey": "entityId"
  },
  "lock-encryption-key": {
    "objectType": "EncryptionKeyBundle",
    "primaryKey": "entityId"
  },
  "seed-historical-event": {
    "objectType": "HistoricalEvent",
    "primaryKey": "entityId"
  },
  "capture-coverage-snapshot": {
    "objectType": "CoverageMetric",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
