export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shinka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shinka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shinkahistoricalcatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShinka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shinka Historical Event Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for cataloging historical events and recording sealed emotional assessments (joucho) per actor, with local-only encrypted storage and read-cap governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "seed-historical-event": {
    "objectType": "HistoricalEvent",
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
  "register-actor-profile": {
    "objectType": "ActorProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
