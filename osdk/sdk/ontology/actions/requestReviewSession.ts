import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace requestReviewSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agenda: {
      displayName: 'Agenda';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    attendeeCount: {
      displayName: 'AttendeeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sessionTitle: {
      displayName: 'SessionTitle';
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
   * Proposes scheduling a review session for engineer or regulator sign-off on artifacts.
   */
  export interface Params {
    readonly agenda?: ActionParam.PrimitiveType<'string'> | null;

    readonly attendeeCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sessionTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Proposes scheduling a review session for engineer or regulator sign-off on artifacts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: requestReviewSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<requestReviewSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Proposes scheduling a review session for engineer or regulator sign-off on artifacts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [agenda]
 * @param {ActionParam.PrimitiveType<"integer">} attendeeCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"string">} sessionTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface requestReviewSession extends ActionDefinition<requestReviewSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestReviewSession';
    description: 'Proposes scheduling a review session for engineer or regulator sign-off on artifacts.';
    displayName: 'Request Review Session';
    modifiedEntities: {
      ReviewSession: {
        created: true;
        modified: false;
      };
    };
    parameters: requestReviewSession.ParamsDefinition;
    rid: 'ri.action.request-review-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'request-review-session';

    signatures: requestReviewSession.Signatures;
  };
  apiName: 'requestReviewSession';
  type: 'action';
  unsanitizedApiName: 'request-review-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const requestReviewSession: requestReviewSession = {
  apiName: 'requestReviewSession',
  type: 'action',
  unsanitizedApiName: 'request-review-session',
  osdkMetadata: $osdkMetadata,
};
