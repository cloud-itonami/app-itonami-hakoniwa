import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace connectMitooshiFeed {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    feedLabel: {
      displayName: 'FeedLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    feedVersion: {
      displayName: 'FeedVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConnected: {
      displayName: 'IsConnected';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReceivedAt: {
      displayName: 'LastReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scoringMode: {
      displayName: 'ScoringMode';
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
   * Establishes a connection between a future distribution and the mitooshi proper-scoring loop.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedLabel: ActionParam.PrimitiveType<'string'>;

    readonly feedVersion: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConnected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReceivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scoringMode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Establishes a connection between a future distribution and the mitooshi proper-scoring loop.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: connectMitooshiFeed.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<connectMitooshiFeed.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Establishes a connection between a future distribution and the mitooshi proper-scoring loop.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} feedLabel
 * @param {ActionParam.PrimitiveType<"integer">} feedVersion
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConnected]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReceivedAt]
 * @param {ActionParam.PrimitiveType<"string">} scoringMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface connectMitooshiFeed extends ActionDefinition<connectMitooshiFeed.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'connectMitooshiFeed';
    description: 'Establishes a connection between a future distribution and the mitooshi proper-scoring loop.';
    displayName: 'Connect Mitooshi Feed';
    modifiedEntities: {
      MitooshiFeed: {
        created: true;
        modified: false;
      };
    };
    parameters: connectMitooshiFeed.ParamsDefinition;
    rid: 'ri.action.connect-mitooshi-feed';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'connect-mitooshi-feed';

    signatures: connectMitooshiFeed.Signatures;
  };
  apiName: 'connectMitooshiFeed';
  type: 'action';
  unsanitizedApiName: 'connect-mitooshi-feed';
  osdkMetadata: typeof $osdkMetadata;
}

export const connectMitooshiFeed: connectMitooshiFeed = {
  apiName: 'connectMitooshiFeed',
  type: 'action',
  unsanitizedApiName: 'connect-mitooshi-feed',
  osdkMetadata: $osdkMetadata,
};
