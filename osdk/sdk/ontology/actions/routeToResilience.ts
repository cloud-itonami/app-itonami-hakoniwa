import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace routeToResilience {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceBand: {
      displayName: 'ConfidenceBand';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    preparednessLevel: {
      displayName: 'PreparednessLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    signalLabel: {
      displayName: 'SignalLabel';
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
   * Routes a future distribution to the resilience and preparedness pipeline, producing a resilience signal.
   */
  export interface Params {
    readonly confidenceBand: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly preparednessLevel: ActionParam.PrimitiveType<'integer'>;

    readonly signalLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Routes a future distribution to the resilience and preparedness pipeline, producing a resilience signal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: routeToResilience.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<routeToResilience.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Routes a future distribution to the resilience and preparedness pipeline, producing a resilience signal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceBand
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [emittedAt]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} preparednessLevel
 * @param {ActionParam.PrimitiveType<"string">} signalLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface routeToResilience extends ActionDefinition<routeToResilience.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'routeToResilience';
    description: 'Routes a future distribution to the resilience and preparedness pipeline, producing a resilience signal.';
    displayName: 'Route to Resilience';
    modifiedEntities: {
      ResilienceSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: routeToResilience.ParamsDefinition;
    rid: 'ri.action.route-to-resilience';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'route-to-resilience';

    signatures: routeToResilience.Signatures;
  };
  apiName: 'routeToResilience';
  type: 'action';
  unsanitizedApiName: 'route-to-resilience';
  osdkMetadata: typeof $osdkMetadata;
}

export const routeToResilience: routeToResilience = {
  apiName: 'routeToResilience',
  type: 'action',
  unsanitizedApiName: 'route-to-resilience',
  osdkMetadata: $osdkMetadata,
};
