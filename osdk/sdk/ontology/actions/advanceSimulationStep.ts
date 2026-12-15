import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceSimulationStep {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entropyDelta: {
      displayName: 'EntropyDelta';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isTerminal: {
      displayName: 'IsTerminal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    seedValue: {
      displayName: 'SeedValue';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    stepIndex: {
      displayName: 'StepIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Executes one discrete forward-simulation step, transitioning persona states and computing entropy delta.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entropyDelta: ActionParam.PrimitiveType<'double'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTerminal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly seedValue: ActionParam.PrimitiveType<'integer'>;

    readonly stepIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes one discrete forward-simulation step, transitioning persona states and computing entropy delta.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceSimulationStep.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceSimulationStep.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes one discrete forward-simulation step, transitioning persona states and computing entropy delta.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} entropyDelta
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTerminal]
 * @param {ActionParam.PrimitiveType<"integer">} seedValue
 * @param {ActionParam.PrimitiveType<"integer">} stepIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceSimulationStep extends ActionDefinition<advanceSimulationStep.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceSimulationStep';
    description: 'Executes one discrete forward-simulation step, transitioning persona states and computing entropy delta.';
    displayName: 'Advance Simulation Step';
    modifiedEntities: {
      SimulationStep: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceSimulationStep.ParamsDefinition;
    rid: 'ri.action.advance-simulation-step';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-simulation-step';

    signatures: advanceSimulationStep.Signatures;
  };
  apiName: 'advanceSimulationStep';
  type: 'action';
  unsanitizedApiName: 'advance-simulation-step';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceSimulationStep: advanceSimulationStep = {
  apiName: 'advanceSimulationStep',
  type: 'action',
  unsanitizedApiName: 'advance-simulation-step',
  osdkMetadata: $osdkMetadata,
};
