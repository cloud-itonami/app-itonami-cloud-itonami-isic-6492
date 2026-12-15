export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6492" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-649-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.creditgrantingisic6492" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6492" as const;
export const ONTOLOGY_DISPLAY_NAME = "Other Credit Granting Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6492 (Other credit granting) covering loan-application intake, creditworthiness screening, underwriting approval, and loan disbursement lifecycle." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/credit-granting-isic-6492-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LoanApplication": "entityId",
  "CreditAssessment": "entityId",
  "UnderwritingDecision": "entityId",
  "DisbursementRecord": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-loan-application": {
    "objectType": "LoanApplication",
    "primaryKey": "entityId"
  },
  "run-credit-screening": {
    "objectType": "CreditAssessment",
    "primaryKey": "entityId"
  },
  "issue-underwriting-decision": {
    "objectType": "UnderwritingDecision",
    "primaryKey": "entityId"
  },
  "execute-disbursement": {
    "objectType": "DisbursementRecord",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
