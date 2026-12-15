export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2143" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-214-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.envengisco2143" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2143" as const;
export const ONTOLOGY_DISPLAY_NAME = "Environmental Engineering Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an autonomous environmental-engineering advisor actor that drafts remediation plans, logs site data, flags regulatory risks, and prepares review sessions for licensed engineer sign-off." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/enveng-isco-2143-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RemediationPlan": "entityId",
  "SiteAssessment": "entityId",
  "RegulatoryRisk": "entityId",
  "ReviewSession": "entityId",
  "AuditLedgerEntry": "entityId",
  "GovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "draft-remediation-plan": {
    "objectType": "RemediationPlan",
    "primaryKey": "entityId"
  },
  "log-site-data": {
    "objectType": "SiteAssessment",
    "primaryKey": "entityId"
  },
  "flag-regulatory-risk": {
    "objectType": "RegulatoryRisk",
    "primaryKey": "entityId"
  },
  "request-review-session": {
    "objectType": "ReviewSession",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
