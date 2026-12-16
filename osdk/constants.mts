export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hakoniwa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hakoniwa-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hakoniwaforwardsimulation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHakoniwa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hakoniwa Forward-Simulation Observatory" as const;
export const ONTOLOGY_SUMMARY = "A contained miniature world (箱庭) of fictional latent personas simulated forward in discrete steps, producing distributions over possible futures routed to resilience and preparedness." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hakoniwaForwardSimulationToRepositoryAnchor",
    "fromObject": "LatentPersona",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hakoniwaForwardSimulationToCanonicalParent",
    "fromObject": "LatentPersona",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/hakoniwa-forward-simulation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LatentPersona": "entityId",
  "SimulationStep": "entityId",
  "FutureDistribution": "entityId",
  "ResilienceSignal": "entityId",
  "MitooshiFeed": "entityId",
  "IngestSource": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "seed-latent-persona": {
    "objectType": "LatentPersona",
    "primaryKey": "entityId"
  },
  "advance-simulation-step": {
    "objectType": "SimulationStep",
    "primaryKey": "entityId"
  },
  "emit-future-distribution": {
    "objectType": "FutureDistribution",
    "primaryKey": "entityId"
  },
  "route-to-resilience": {
    "objectType": "ResilienceSignal",
    "primaryKey": "entityId"
  },
  "connect-mitooshi-feed": {
    "objectType": "MitooshiFeed",
    "primaryKey": "entityId"
  },
  "register-ingest-source": {
    "objectType": "IngestSource",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
