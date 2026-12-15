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
      nullable: true;
      type: 'boolean';
    };
    latentTraitVector: {
      displayName: 'LatentTraitVector';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    personaLabel: {
      displayName: 'PersonaLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resilienceScore: {
      displayName: 'ResilienceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    seedEpoch: {
      displayName: 'SeedEpoch';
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
   * Creates a new fictional latent persona within the contained miniature world using a deterministic seed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSynthetic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly latentTraitVector: ActionParam.PrimitiveType<'string'>;

    readonly personaLabel: ActionParam.PrimitiveType<'string'>;

    readonly resilienceScore: ActionParam.PrimitiveType<'double'>;

    readonly seedEpoch?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new fictional latent persona within the contained miniature world using a deterministic seed.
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
 * Creates a new fictional latent persona within the contained miniature world using a deterministic seed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSynthetic]
 * @param {ActionParam.PrimitiveType<"string">} latentTraitVector
 * @param {ActionParam.PrimitiveType<"string">} personaLabel
 * @param {ActionParam.PrimitiveType<"double">} resilienceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [seedEpoch]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface seedLatentPersona extends ActionDefinition<seedLatentPersona.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'seedLatentPersona';
    description: 'Creates a new fictional latent persona within the contained miniature world using a deterministic seed.';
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
