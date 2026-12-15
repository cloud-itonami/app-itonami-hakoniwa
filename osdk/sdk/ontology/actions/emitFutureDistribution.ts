import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitFutureDistribution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    distributionLabel: {
      displayName: 'DistributionLabel';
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
    entropyValue: {
      displayName: 'EntropyValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRoutedToResilience: {
      displayName: 'IsRoutedToResilience';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    peakProbability: {
      displayName: 'PeakProbability';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Generates a distribution over possible futures from the current simulation state; never asserts a point prediction.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly distributionLabel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entropyValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRoutedToResilience?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly peakProbability: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a distribution over possible futures from the current simulation state; never asserts a point prediction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitFutureDistribution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitFutureDistribution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a distribution over possible futures from the current simulation state; never asserts a point prediction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} distributionLabel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} entropyValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRoutedToResilience]
 * @param {ActionParam.PrimitiveType<"double">} peakProbability
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitFutureDistribution extends ActionDefinition<emitFutureDistribution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitFutureDistribution';
    description: 'Generates a distribution over possible futures from the current simulation state; never asserts a point prediction.';
    displayName: 'Emit Future Distribution';
    modifiedEntities: {
      FutureDistribution: {
        created: true;
        modified: false;
      };
    };
    parameters: emitFutureDistribution.ParamsDefinition;
    rid: 'ri.action.emit-future-distribution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-future-distribution';

    signatures: emitFutureDistribution.Signatures;
  };
  apiName: 'emitFutureDistribution';
  type: 'action';
  unsanitizedApiName: 'emit-future-distribution';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitFutureDistribution: emitFutureDistribution = {
  apiName: 'emitFutureDistribution',
  type: 'action',
  unsanitizedApiName: 'emit-future-distribution',
  osdkMetadata: $osdkMetadata,
};
