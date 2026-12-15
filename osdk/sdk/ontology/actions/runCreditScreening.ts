import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runCreditScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creditScore: {
      displayName: 'CreditScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    linkedApplicationId: {
      displayName: 'LinkedApplicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    oracleVerdict: {
      displayName: 'OracleVerdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskTier: {
      displayName: 'RiskTier';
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
   * Triggers the gate kernel and Kotoba oracle to produce a creditworthiness assessment for a submitted loan application.
   */
  export interface Params {
    readonly assessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditScore: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly linkedApplicationId: ActionParam.PrimitiveType<'string'>;

    readonly oracleVerdict?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskTier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the gate kernel and Kotoba oracle to produce a creditworthiness assessment for a submitted loan application.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runCreditScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runCreditScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the gate kernel and Kotoba oracle to produce a creditworthiness assessment for a submitted loan application.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} creditScore
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} linkedApplicationId
 * @param {ActionParam.PrimitiveType<"string">} [oracleVerdict]
 * @param {ActionParam.PrimitiveType<"string">} riskTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runCreditScreening extends ActionDefinition<runCreditScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runCreditScreening';
    description: 'Triggers the gate kernel and Kotoba oracle to produce a creditworthiness assessment for a submitted loan application.';
    displayName: 'Run Credit Screening';
    modifiedEntities: {
      CreditAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: runCreditScreening.ParamsDefinition;
    rid: 'ri.action.run-credit-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-credit-screening';

    signatures: runCreditScreening.Signatures;
  };
  apiName: 'runCreditScreening';
  type: 'action';
  unsanitizedApiName: 'run-credit-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const runCreditScreening: runCreditScreening = {
  apiName: 'runCreditScreening',
  type: 'action',
  unsanitizedApiName: 'run-credit-screening',
  osdkMetadata: $osdkMetadata,
};
