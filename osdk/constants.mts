export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hakoniwa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hakoniwa-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hakoniwaforwardsimulation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHakoniwa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hakoniwa Forward-Simulation Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a contained miniature world of fictional latent personas that runs forward in discrete steps and reads out distributions over possible futures routed to resilience and preparedness." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "IngestSource": "entityId",
  "MitooshiFeed": "entityId"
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
  "register-ingest-source": {
    "objectType": "IngestSource",
    "primaryKey": "entityId"
  },
  "connect-mitooshi-feed": {
    "objectType": "MitooshiFeed",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
