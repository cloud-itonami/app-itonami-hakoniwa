import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLatentPersona = defineObject({
  apiName: "LatentPersona",
  displayName: "Latent Persona",
  pluralDisplayName: "Latent Personas",
  description: "A fictional synthetic persona used exclusively for forward-simulation; contains no PII and exists solely within the hakoniwa sandbox.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaSeed: int(),
    latentDisposition: str(),
    isSynthetic: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimulationStep = defineObject({
  apiName: "SimulationStep",
  displayName: "Simulation Step",
  pluralDisplayName: "Simulation Steps",
  description: "A single discrete time-step in the forward-simulation run, capturing state transitions across all active personas.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepIndex: int(),
    entropyDelta: dbl(),
    isTerminal: bool(),
    executedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFutureDistribution = defineObject({
  apiName: "FutureDistribution",
  displayName: "Future Distribution",
  pluralDisplayName: "Future Distributions",
  description: "A probability distribution over possible future states, never a point prediction; embodies the 非終末論 (non-eschatological) principle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    distributionEntropy: dbl(),
    peakProbability: dbl(),
    isEgressPermitted: bool(),
    emittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResilienceSignal = defineObject({
  apiName: "ResilienceSignal",
  displayName: "Resilience Signal",
  pluralDisplayName: "Resilience Signals",
  description: "A preparedness signal derived from future distributions, routed to resilience and mitigation planning rather than persuasion or steering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalSeverity: str(),
    preparednessScore: dbl(),
    requiresEscalation: bool(),
    routedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMitooshiFeed = defineObject({
  apiName: "MitooshiFeed",
  displayName: "Mitooshi Feed",
  pluralDisplayName: "Mitooshi Feeds",
  description: "An ingest feed providing proper-scoring loop data from the mitooshi system, supplying ground-truth distributions for hakoniwa to score against.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedUri: str(),
    scoringWindowDays: int(),
    isLeakFree: bool(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngestSource = defineObject({
  apiName: "IngestSource",
  displayName: "Ingest Source",
  pluralDisplayName: "Ingest Sources",
  description: "A registered data source for the hakoniwa simulation world, including seed scenarios and external observation feeds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceType: str(),
    ingestDepth: int(),
    isActive: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPersonaSimulatedInStep = defineLink({
  apiName: "personaSimulatedInStep",
  one: {
    object: objLatentPersona,
    metadata: {
      apiName: "simulatedSteps",
      displayName: "simulatedSteps",
      pluralDisplayName: "simulatedSteps",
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

export const linkStepEmitsDistribution = defineLink({
  apiName: "stepEmitsDistribution",
  one: {
    object: objSimulationStep,
    metadata: {
      apiName: "emittedDistributions",
      displayName: "emittedDistributions",
      pluralDisplayName: "emittedDistributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFutureDistribution,
    metadata: {
      apiName: "originatingStep",
      displayName: "originatingStep",
      pluralDisplayName: "originatingStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDistributionRoutedToResilience = defineLink({
  apiName: "distributionRoutedToResilience",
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
      apiName: "sourceDistribution",
      displayName: "sourceDistribution",
      pluralDisplayName: "sourceDistribution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMitooshiFeedScoresDistribution = defineLink({
  apiName: "mitooshiFeedScoresDistribution",
  one: {
    object: objMitooshiFeed,
    metadata: {
      apiName: "scoredDistributions",
      displayName: "scoredDistributions",
      pluralDisplayName: "scoredDistributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFutureDistribution,
    metadata: {
      apiName: "scoringFeed",
      displayName: "scoringFeed",
      pluralDisplayName: "scoringFeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIngestSourceFeedsSimulation = defineLink({
  apiName: "ingestSourceFeedsSimulation",
  one: {
    object: objIngestSource,
    metadata: {
      apiName: "fedSteps",
      displayName: "fedSteps",
      pluralDisplayName: "fedSteps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimulationStep,
    metadata: {
      apiName: "ingestSources",
      displayName: "ingestSources",
      pluralDisplayName: "ingestSources",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hakoniwaForwardSimulationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hakoniwaForwardSimulationGovernedRecords",
      displayName: "hakoniwaForwardSimulationGovernedRecords",
      pluralDisplayName: "hakoniwaForwardSimulationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLatentPersona,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hakoniwaForwardSimulationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hakoniwaForwardSimulationDomainItems",
      displayName: "hakoniwaForwardSimulationDomainItems",
      pluralDisplayName: "hakoniwaForwardSimulationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLatentPersona,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSeedLatentPersona = defineCreateObjectAction({
  objectType: objLatentPersona,
  apiName: "seed-latent-persona",
  displayName: "Seed Latent Persona",
  description: "Registers a new fictional latent persona into the hakoniwa simulation world using a deterministic seed. No PII is accepted or stored.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    personaSeed: reqInt(),
    latentDisposition: reqStr(),
    isSynthetic: reqBool(),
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
  description: "Computes the next discrete time-step in the forward-simulation run, advancing all active personas and recording entropy delta.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stepIndex: reqInt(),
    entropyDelta: reqDbl(),
    isTerminal: reqBool(),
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
  description: "Produces a probability distribution over possible futures from the current simulation state. Never emits a point prediction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    distributionEntropy: reqDbl(),
    peakProbability: reqDbl(),
    isEgressPermitted: reqBool(),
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
  description: "Routes an emitted future distribution to the resilience and preparedness pipeline, generating a signal for mitigation planning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalSeverity: reqStr(),
    preparednessScore: reqDbl(),
    requiresEscalation: reqBool(),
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
  description: "Establishes a connection to a mitooshi feed for proper-scoring loop integration, verifying leak-free status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedUri: reqStr(),
    scoringWindowDays: reqInt(),
    isLeakFree: reqBool(),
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
  description: "Registers a new data source (seed scenario, external feed, or synthetic) for ingestion into the simulation world.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceType: reqStr(),
    ingestDepth: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
