import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftRemediationPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftStatus: {
      displayName: 'DraftStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    estimatedCost: {
      displayName: 'EstimatedCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    planTitle: {
      displayName: 'PlanTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pollutantType: {
      displayName: 'PollutantType';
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
  };

  /**
   * Creates a new draft remediation plan based on site assessment data and pollutant analysis.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftStatus: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly planTitle: ActionParam.PrimitiveType<'string'>;

    readonly pollutantType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new draft remediation plan based on site assessment data and pollutant analysis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftRemediationPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftRemediationPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new draft remediation plan based on site assessment data and pollutant analysis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} draftStatus
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedCost]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} planTitle
 * @param {ActionParam.PrimitiveType<"string">} pollutantType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftRemediationPlan extends ActionDefinition<draftRemediationPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftRemediationPlan';
    description: 'Creates a new draft remediation plan based on site assessment data and pollutant analysis.';
    displayName: 'Draft Remediation Plan';
    modifiedEntities: {
      RemediationPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: draftRemediationPlan.ParamsDefinition;
    rid: 'ri.action.draft-remediation-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-remediation-plan';

    signatures: draftRemediationPlan.Signatures;
  };
  apiName: 'draftRemediationPlan';
  type: 'action';
  unsanitizedApiName: 'draft-remediation-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftRemediationPlan: draftRemediationPlan = {
  apiName: 'draftRemediationPlan',
  type: 'action',
  unsanitizedApiName: 'draft-remediation-plan',
  osdkMetadata: $osdkMetadata,
};
