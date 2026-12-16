import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace seedLatentPersona {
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
    isSynthetic: {
      displayName: 'IsSynthetic';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    latentDisposition: {
      displayName: 'LatentDisposition';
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
    personaSeed: {
      displayName: 'PersonaSeed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Registers a new fictional latent persona into the hakoniwa simulation world using a deterministic seed. No PII is accepted or stored.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSynthetic: ActionParam.PrimitiveType<'boolean'>;

    readonly latentDisposition: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly personaSeed: ActionParam.PrimitiveType<'integer'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new fictional latent persona into the hakoniwa simulation world using a deterministic seed. No PII is accepted or stored.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: seedLatentPersona.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<seedLatentPersona.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new fictional latent persona into the hakoniwa simulation world using a deterministic seed. No PII is accepted or stored.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isSynthetic
 * @param {ActionParam.PrimitiveType<"string">} latentDisposition
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} personaSeed
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface seedLatentPersona extends ActionDefinition<seedLatentPersona.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'seedLatentPersona';
    description: 'Registers a new fictional latent persona into the hakoniwa simulation world using a deterministic seed. No PII is accepted or stored.';
    displayName: 'Seed Latent Persona';
    modifiedEntities: {
      LatentPersona: {
        created: true;
        modified: false;
      };
    };
    parameters: seedLatentPersona.ParamsDefinition;
    rid: 'ri.action.seed-latent-persona';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seed-latent-persona';

    signatures: seedLatentPersona.Signatures;
  };
  apiName: 'seedLatentPersona';
  type: 'action';
  unsanitizedApiName: 'seed-latent-persona';
  osdkMetadata: typeof $osdkMetadata;
}

export const seedLatentPersona: seedLatentPersona = {
  apiName: 'seedLatentPersona',
  type: 'action',
  unsanitizedApiName: 'seed-latent-persona',
  osdkMetadata: $osdkMetadata,
};
