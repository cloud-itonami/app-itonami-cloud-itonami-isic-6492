import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeDisbursement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disbursedAmount: {
      displayName: 'DisbursedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    disbursementStatus: {
      displayName: 'DisbursementStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    disbursementTimestamp: {
      displayName: 'DisbursementTimestamp';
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
    linkedDecisionId: {
      displayName: 'LinkedDecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repaymentSchedule: {
      displayName: 'RepaymentSchedule';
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
   * Creates a disbursement record and marks the associated loan application as disbursed once an underwriting decision is approved.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disbursedAmount: ActionParam.PrimitiveType<'double'>;

    readonly disbursementStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly disbursementTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly linkedDecisionId: ActionParam.PrimitiveType<'string'>;

    readonly repaymentSchedule?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a disbursement record and marks the associated loan application as disbursed once an underwriting decision is approved.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeDisbursement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeDisbursement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a disbursement record and marks the associated loan application as disbursed once an underwriting decision is approved.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} disbursedAmount
 * @param {ActionParam.PrimitiveType<"string">} [disbursementStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} disbursementTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} linkedDecisionId
 * @param {ActionParam.PrimitiveType<"string">} [repaymentSchedule]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeDisbursement extends ActionDefinition<executeDisbursement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeDisbursement';
    description: 'Creates a disbursement record and marks the associated loan application as disbursed once an underwriting decision is approved.';
    displayName: 'Execute Disbursement';
    modifiedEntities: {
      DisbursementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: executeDisbursement.ParamsDefinition;
    rid: 'ri.action.execute-disbursement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-disbursement';

    signatures: executeDisbursement.Signatures;
  };
  apiName: 'executeDisbursement';
  type: 'action';
  unsanitizedApiName: 'execute-disbursement';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeDisbursement: executeDisbursement = {
  apiName: 'executeDisbursement',
  type: 'action',
  unsanitizedApiName: 'execute-disbursement',
  osdkMetadata: $osdkMetadata,
};
