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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2143 under ADR-2608130100 and ADR-0093.",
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

export const objRemediationPlan = defineObject({
  apiName: "RemediationPlan",
  displayName: "Remediation Plan",
  pluralDisplayName: "Remediation Plans",
  description: "A draft remediation or pollution-control plan produced by the actor for licensed engineer review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planTitle: str(),
    draftStatus: str(),
    pollutantType: str(),
    estimatedCost: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteAssessment = defineObject({
  apiName: "SiteAssessment",
  displayName: "Site Assessment",
  pluralDisplayName: "Site Assessments",
  description: "A logged environmental site assessment record containing measurement data and observations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    assessmentDate: ts(),
    contaminationLevel: dbl(),
    isContaminated: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryRisk = defineObject({
  apiName: "RegulatoryRisk",
  displayName: "Regulatory Risk",
  pluralDisplayName: "Regulatory Risks",
  description: "A flagged regulatory compliance risk identified by the actor, always escalated to a human engineer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riskDescription: str(),
    severityScore: int(),
    regulationCode: str(),
    isEscalated: bool(),
    flaggedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReviewSession = defineObject({
  apiName: "ReviewSession",
  displayName: "Review Session",
  pluralDisplayName: "Review Sessions",
  description: "A proposed scheduling session for engineer or regulator review of artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionTitle: str(),
    scheduledDate: ts(),
    attendeeCount: int(),
    isConfirmed: bool(),
    agenda: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record in the actor's immutable audit trail capturing state transitions and decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    payloadHash: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the independent Governor to constrain actor behavior and scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    constraintType: str(),
    isActive: bool(),
    priority: int(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlanCoversSite = defineLink({
  apiName: "planCoversSite",
  one: {
    object: objRemediationPlan,
    metadata: {
      apiName: "siteAssessments",
      displayName: "siteAssessments",
      pluralDisplayName: "siteAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteAssessment,
    metadata: {
      apiName: "coveredPlans",
      displayName: "coveredPlans",
      pluralDisplayName: "coveredPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRiskRelatedToPlan = defineLink({
  apiName: "riskRelatedToPlan",
  one: {
    object: objRegulatoryRisk,
    metadata: {
      apiName: "relatedPlans",
      displayName: "relatedPlans",
      pluralDisplayName: "relatedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemediationPlan,
    metadata: {
      apiName: "risks",
      displayName: "risks",
      pluralDisplayName: "risks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionReviewsPlan = defineLink({
  apiName: "sessionReviewsPlan",
  one: {
    object: objReviewSession,
    metadata: {
      apiName: "reviewedPlans",
      displayName: "reviewedPlans",
      pluralDisplayName: "reviewedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemediationPlan,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsAction = defineLink({
  apiName: "ledgerRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedPlans",
      displayName: "recordedPlans",
      pluralDisplayName: "recordedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemediationPlan,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyConstrainsRisk = defineLink({
  apiName: "policyConstrainsRisk",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "constrainedRisks",
      displayName: "constrainedRisks",
      pluralDisplayName: "constrainedRisks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRisk,
    metadata: {
      apiName: "policies",
      displayName: "policies",
      pluralDisplayName: "policies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDraftRemediationPlan = defineCreateObjectAction({
  objectType: objRemediationPlan,
  apiName: "draft-remediation-plan",
  displayName: "Draft Remediation Plan",
  description: "Creates a new draft remediation plan based on site assessment data and pollutant analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTitle: reqStr(),
    draftStatus: reqStr(),
    pollutantType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSiteData = defineCreateObjectAction({
  objectType: objSiteAssessment,
  apiName: "log-site-data",
  displayName: "Log Site Data",
  description: "Records new environmental measurement data and observations for a site assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    assessmentDate: reqTs(),
    contaminationLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRegulatoryRisk = defineCreateObjectAction({
  objectType: objRegulatoryRisk,
  apiName: "flag-regulatory-risk",
  displayName: "Flag Regulatory Risk",
  description: "Identifies and records a regulatory compliance risk, automatically escalating to a licensed engineer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riskDescription: reqStr(),
    severityScore: reqInt(),
    regulationCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestReviewSession = defineCreateObjectAction({
  objectType: objReviewSession,
  apiName: "request-review-session",
  displayName: "Request Review Session",
  description: "Proposes scheduling a review session for engineer or regulator sign-off on artifacts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionTitle: reqStr(),
    scheduledDate: reqTs(),
    attendeeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger recording a state transition or decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enables or disables a Governor policy rule constraining actor behavior.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    constraintType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
