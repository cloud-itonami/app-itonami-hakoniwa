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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    preparednessScore: {
      displayName: 'PreparednessScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresEscalation: {
      displayName: 'RequiresEscalation';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    routedAt: {
      displayName: 'RoutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    signalSeverity: {
      displayName: 'SignalSeverity';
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
   * Routes an emitted future distribution to the resilience and preparedness pipeline, generating a signal for mitigation planning.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly preparednessScore: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresEscalation: ActionParam.PrimitiveType<'boolean'>;

    readonly routedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly signalSeverity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Routes an emitted future distribution to the resilience and preparedness pipeline, generating a signal for mitigation planning.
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
 * Routes an emitted future distribution to the resilience and preparedness pipeline, generating a signal for mitigation planning.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} preparednessScore
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} requiresEscalation
 * @param {ActionParam.PrimitiveType<"timestamp">} [routedAt]
 * @param {ActionParam.PrimitiveType<"string">} signalSeverity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface routeToResilience extends ActionDefinition<routeToResilience.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'routeToResilience';
    description: 'Routes an emitted future distribution to the resilience and preparedness pipeline, generating a signal for mitigation planning.';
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
