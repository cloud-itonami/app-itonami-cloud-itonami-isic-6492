import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitLoanApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantName: {
      displayName: 'ApplicantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicationStatus: {
      displayName: 'ApplicationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    requestedAmount: {
      displayName: 'RequestedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    requestedTermMonths: {
      displayName: 'RequestedTermMonths';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Creates a new loan application record from the HTTP edge intake endpoint, setting status to intake and recording the submission timestamp.
   */
  export interface Params {
    readonly applicantName: ActionParam.PrimitiveType<'string'>;

    readonly applicationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requestedAmount: ActionParam.PrimitiveType<'double'>;

    readonly requestedTermMonths: ActionParam.PrimitiveType<'integer'>;

    readonly submissionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new loan application record from the HTTP edge intake endpoint, setting status to intake and recording the submission timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitLoanApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitLoanApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new loan application record from the HTTP edge intake endpoint, setting status to intake and recording the submission timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantName
 * @param {ActionParam.PrimitiveType<"string">} [applicationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} requestedAmount
 * @param {ActionParam.PrimitiveType<"integer">} requestedTermMonths
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitLoanApplication extends ActionDefinition<submitLoanApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitLoanApplication';
    description: 'Creates a new loan application record from the HTTP edge intake endpoint, setting status to intake and recording the submission timestamp.';
    displayName: 'Submit Loan Application';
    modifiedEntities: {
      LoanApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: submitLoanApplication.ParamsDefinition;
    rid: 'ri.action.submit-loan-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-loan-application';

    signatures: submitLoanApplication.Signatures;
  };
  apiName: 'submitLoanApplication';
  type: 'action';
  unsanitizedApiName: 'submit-loan-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitLoanApplication: submitLoanApplication = {
  apiName: 'submitLoanApplication',
  type: 'action',
  unsanitizedApiName: 'submit-loan-application',
  osdkMetadata: $osdkMetadata,
};
