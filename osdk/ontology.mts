import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-hakoniwa under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLatentPersona = defineObject({
  apiName: "LatentPersona",
  displayName: "Fictional Latent Persona",
  pluralDisplayName: "Fictional Latent Personas",
  description: "A fictional persona used exclusively for forward-simulation; carries no PII and exists only within the contained box.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaLabel: str(),
    latentTraitVector: str(),
    resilienceScore: dbl(),
    isSynthetic: bool(),
    seedEpoch: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimulationStep = defineObject({
  apiName: "SimulationStep",
  displayName: "Simulation Step",
  pluralDisplayName: "Simulation Steps",
  description: "A single discrete forward-simulation step within the miniature world, producing state transitions and distribution snapshots.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepIndex: int(),
    seedValue: int(),
    entropyDelta: dbl(),
    executedAt: ts(),
    isTerminal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFutureDistribution = defineObject({
  apiName: "FutureDistribution",
  displayName: "Future Distribution",
  pluralDisplayName: "Future Distributions",
  description: "A distribution over possible futures produced by the simulation; never asserts a single point prediction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    distributionLabel: str(),
    entropyValue: dbl(),
    peakProbability: dbl(),
    generatedAt: ts(),
    isRoutedToResilience: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResilienceSignal = defineObject({
  apiName: "ResilienceSignal",
  displayName: "Resilience Signal",
  pluralDisplayName: "Resilience Signals",
  description: "A signal derived from future distributions and routed to preparedness decision-making; steering is unrepresentable by design.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalLabel: str(),
    preparednessLevel: int(),
    confidenceBand: dbl(),
    emittedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngestSource = defineObject({
  apiName: "IngestSource",
  displayName: "Ingest Source",
  pluralDisplayName: "Ingest Sources",
  description: "A data source registered for ingestion into the miniature world, such as Wikidata entity fixtures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceLabel: str(),
    sourceUri: str(),
    recordCount: int(),
    lastSyncedAt: ts(),
    isLeakFree: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMitooshiFeed = defineObject({
  apiName: "MitooshiFeed",
  displayName: "Mitooshi Feed",
  pluralDisplayName: "Mitooshi Feeds",
  description: "A feed from the mitooshi observatory that consumes distributions produced by hakoniwa for proper-scoring loops.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedLabel: str(),
    scoringMode: str(),
    feedVersion: int(),
    lastReceivedAt: ts(),
    isConnected: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPersonaParticipatesInStep = defineLink({
  apiName: "personaParticipatesInStep",
  one: {
    object: objLatentPersona,
    metadata: {
      apiName: "participatingSteps",
      displayName: "participatingSteps",
      pluralDisplayName: "participatingSteps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimulationStep,
    metadata: {
      apiName: "participatingPersonas",
      displayName: "participatingPersonas",
      pluralDisplayName: "participatingPersonas",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStepProducesDistribution = defineLink({
  apiName: "stepProducesDistribution",
  one: {
    object: objSimulationStep,
    metadata: {
      apiName: "producedDistributions",
      displayName: "producedDistributions",
      pluralDisplayName: "producedDistributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFutureDistribution,
    metadata: {
      apiName: "producingStep",
      displayName: "producingStep",
      pluralDisplayName: "producingStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDistributionRoutedToSignal = defineLink({
  apiName: "distributionRoutedToSignal",
  one: {
    object: objFutureDistribution,
    metadata: {
      apiName: "routedSignals",
      displayName: "routedSignals",
      pluralDisplayName: "routedSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResilienceSignal,
    metadata: {
      apiName: "routingDistribution",
      displayName: "routingDistribution",
      pluralDisplayName: "routingDistribution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceFeedsPersona = defineLink({
  apiName: "sourceFeedsPersona",
  one: {
    object: objIngestSource,
    metadata: {
      apiName: "ingestedPersonas",
      displayName: "ingestedPersonas",
      pluralDisplayName: "ingestedPersonas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLatentPersona,
    metadata: {
      apiName: "ingestingSource",
      displayName: "ingestingSource",
      pluralDisplayName: "ingestingSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDistributionFedToMitooshi = defineLink({
  apiName: "distributionFedToMitooshi",
  one: {
    object: objFutureDistribution,
    metadata: {
      apiName: "fedDistributions",
      displayName: "fedDistributions",
      pluralDisplayName: "fedDistributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMitooshiFeed,
    metadata: {
      apiName: "receivingFeed",
      displayName: "receivingFeed",
      pluralDisplayName: "receivingFeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSeedLatentPersona = defineCreateObjectAction({
  objectType: objLatentPersona,
  apiName: "seed-latent-persona",
  displayName: "Seed Latent Persona",
  description: "Creates a new fictional latent persona within the contained miniature world using a deterministic seed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    personaLabel: reqStr(),
    latentTraitVector: reqStr(),
    resilienceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceSimulationStep = defineCreateObjectAction({
  objectType: objSimulationStep,
  apiName: "advance-simulation-step",
  displayName: "Advance Simulation Step",
  description: "Executes one discrete forward-simulation step, transitioning persona states and computing entropy delta.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stepIndex: reqInt(),
    seedValue: reqInt(),
    entropyDelta: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitFutureDistribution = defineCreateObjectAction({
  objectType: objFutureDistribution,
  apiName: "emit-future-distribution",
  displayName: "Emit Future Distribution",
  description: "Generates a distribution over possible futures from the current simulation state; never asserts a point prediction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    distributionLabel: reqStr(),
    entropyValue: reqDbl(),
    peakProbability: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRouteToResilience = defineCreateObjectAction({
  objectType: objResilienceSignal,
  apiName: "route-to-resilience",
  displayName: "Route to Resilience",
  description: "Routes a future distribution to the resilience and preparedness pipeline, producing a resilience signal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalLabel: reqStr(),
    preparednessLevel: reqInt(),
    confidenceBand: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterIngestSource = defineCreateObjectAction({
  objectType: objIngestSource,
  apiName: "register-ingest-source",
  displayName: "Register Ingest Source",
  description: "Registers a new data source for ingestion into the miniature world, verifying leak-free status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceLabel: reqStr(),
    sourceUri: reqStr(),
    recordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConnectMitooshiFeed = defineCreateObjectAction({
  objectType: objMitooshiFeed,
  apiName: "connect-mitooshi-feed",
  displayName: "Connect Mitooshi Feed",
  description: "Establishes a connection between a future distribution and the mitooshi proper-scoring loop.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedLabel: reqStr(),
    scoringMode: reqStr(),
    feedVersion: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
