import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueUnderwritingDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualInterestRate: {
      displayName: 'AnnualInterestRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    approvedAmount: {
      displayName: 'ApprovedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    approvedTermMonths: {
      displayName: 'ApprovedTermMonths';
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
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
      multiplicity: false;
      nullable: true;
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
    linkedApplicationId: {
      displayName: 'LinkedApplicationId';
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
   * Records the governor's underwriting decision including approved amount, term, interest rate, and outcome for a screened application.
   */
  export interface Params {
    readonly annualInterestRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly approvedAmount: ActionParam.PrimitiveType<'double'>;

    readonly approvedTermMonths: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome?: ActionParam.PrimitiveType<'string'> | null;

    readonly decisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly linkedApplicationId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the governor's underwriting decision including approved amount, term, interest rate, and outcome for a screened application.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueUnderwritingDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueUnderwritingDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the governor's underwriting decision including approved amount, term, interest rate, and outcome for a screened application.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualInterestRate]
 * @param {ActionParam.PrimitiveType<"double">} approvedAmount
 * @param {ActionParam.PrimitiveType<"integer">} approvedTermMonths
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionOutcome]
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} linkedApplicationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueUnderwritingDecision extends ActionDefinition<issueUnderwritingDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueUnderwritingDecision';
    description: "Records the governor's underwriting decision including approved amount, term, interest rate, and outcome for a screened application.";
    displayName: 'Issue Underwriting Decision';
    modifiedEntities: {
      UnderwritingDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: issueUnderwritingDecision.ParamsDefinition;
    rid: 'ri.action.issue-underwriting-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-underwriting-decision';

    signatures: issueUnderwritingDecision.Signatures;
  };
  apiName: 'issueUnderwritingDecision';
  type: 'action';
  unsanitizedApiName: 'issue-underwriting-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueUnderwritingDecision: issueUnderwritingDecision = {
  apiName: 'issueUnderwritingDecision',
  type: 'action',
  unsanitizedApiName: 'issue-underwriting-decision',
  osdkMetadata: $osdkMetadata,
};
