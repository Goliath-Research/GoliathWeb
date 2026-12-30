const LIVE_STATUSES = new Set(["active", "stable", "ready"]);
const EARLY_STATUSES = new Set(["alpha", "beta", "experimental"]);
const PLANNED_STATUSES = new Set(["planned", "draft"]);

const CATEGORY_LABELS: Record<string, string> = {
  platform: "Core Platform",
  application: "Domain Application",
  component: "Standalone Tool",
};

const STATUS_LABELS: Record<string, string> = {
  active: "Active",
  stable: "Ready",
  ready: "Ready",
  alpha: "In Development",
  beta: "In Development (Beta)",
  experimental: "In Development",
  planned: "Planned",
};

const PRODUCT_STATUS_LABEL_OVERRIDES: Record<string, string> = {
  goliathalign: "Ready · Continuous Development",
  "goliath-extractor": "Ready · Standalone Tool",
  goliathapp: "Active Development · Core Platform",
  goliathomics: "Active Development · Pilot Ready",
  goliathgroundstation: "In Development · Pilot Validation",
  goliathcrop: "Planned · Seeking Pilot Partners",
  goliathfactory: "Planned · Seeking Pilot Partners",
  goliathrealty: "Planned · Seeking Pilot Partners",
};

const PRODUCT_STATUS_CLASS_OVERRIDES: Record<string, string> = {
  goliathalign: "status-live",
  "goliath-extractor": "status-live",
  goliathapp: "status-early",
  goliathomics: "status-early",
  goliathgroundstation: "status-early",
  goliathcrop: "status-planned",
  goliathfactory: "status-planned",
  goliathrealty: "status-planned",
};

const PRODUCT_DOMAIN_LABELS: Record<string, string> = {
  goliathapp: "Shared Application Platform",
  goliathomics: "Genomics & Bioinformatics",
  goliathgroundstation: "Aerospace & Telemetry Ops",
  goliathcrop: "Agriculture & Field Trials",
  goliathfactory: "Manufacturing & Quality Ops",
  goliathrealty: "Real Estate Brokerage Ops",
  goliathalign: "Multi-Platform Sequence Alignment",
  "goliath-extractor": "DNA Methylation & Base-Modification Extraction",
};

const PRODUCT_USER_SUMMARIES: Record<string, string> = {
  goliathapp:
    "MIT-licensed application platform (IP owned by Goliath Research Inc.) with an enterprise security foundation: RBAC, OpenBao-backed secrets and Transit key providers (refusing local keys in production), OpenBao-issued short-lived PostgreSQL logins, G1 field-level AES-256-GCM encryption, verified TLS, audit history, semantic schemas, workflow orchestration, and distributed workers.",
  goliathomics:
    "Bioinformatics workflow application built on GoliathApp orchestrating bisulfite, pangenome, and Nanopore long-read pipelines with GoliathAlign and GoliathExtractor; built with HIPAA-aligned technical safeguards (not a compliance claim—organizational/legal prerequisites and gated rollout required before processing PHI).",
  goliathgroundstation:
    "Launch operations and ground-station monitoring application on GoliathApp with telemetry gateway ingest, OPC fan-out, and operator identity.",
  goliathcrop:
    "Planned crop-management application on GoliathApp for commercial farms and research stations: fields, seasons, sensors, drone/satellite imagery, and trials.",
  goliathfactory:
    "Planned manufacturing-operations application on GoliathApp for precision shops and food processors: work orders, signed travelers, QC inspections, lot genealogy, and NCR/CAPA.",
  goliathrealty:
    "Planned real estate brokerage application on GoliathApp for brokers, agents, and clients: listings, transactions, compliance review, escrow ledger, and commissions.",
  goliathalign:
    "Ready Mojo 1.4 / MAX 27.1 sequence aligner with SIMD FASTQ, bgzf=libdeflate default parallel BGZF BAM (with pure-Mojo fallback), cached AOT CLI, and open DeviceContext(api=...) dispatch for built-in CPU/CUDA/HIP/Metal and MAX hardware plugins; verified on CPU, NVIDIA A100 (dd9e7aa), and AMD, awaiting hardware availability and vendor plugin releases for remaining platforms.",
  "goliath-extractor":
    "Standalone native C extractor (originated from MethylDackel and extended with QC statistics and native HTSlib MM/ML modBAM extraction for gDNA 4mC, 5mC, 6mA, and 5hmC beyond bisulfite contexts) writing Zstd HDF5.",
};

const PRODUCT_LICENSE_OVERRIDES: Record<string, string> = {
  goliathapp: "MIT",
};

export function productLicenseLabel(id: string, fallbackLicense: string): string {
  return PRODUCT_LICENSE_OVERRIDES[id] ?? fallbackLicense;
}

export function categoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? category;
}

export function productDomainLabel(id: string, fallbackCategory?: string): string {
  return PRODUCT_DOMAIN_LABELS[id] ?? (fallbackCategory ? categoryLabel(fallbackCategory) : "Software");
}

export function productUserSummary(id: string, fallbackTagline: string): string {
  return PRODUCT_USER_SUMMARIES[id] ?? fallbackTagline;
}

export function statusLabel(status: string, productId?: string): string {
  if (productId && PRODUCT_STATUS_LABEL_OVERRIDES[productId]) {
    return PRODUCT_STATUS_LABEL_OVERRIDES[productId];
  }
  return STATUS_LABELS[status] ?? status;
}

export function statusClass(status: string, productId?: string): string {
  if (productId && PRODUCT_STATUS_CLASS_OVERRIDES[productId]) {
    return PRODUCT_STATUS_CLASS_OVERRIDES[productId];
  }
  if (LIVE_STATUSES.has(status)) return "status-live";
  if (EARLY_STATUSES.has(status)) return "status-early";
  if (PLANNED_STATUSES.has(status)) return "status-planned";
  return "status-unknown";
}

export function formatList(items: readonly string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0] ?? ""} and ${items[1] ?? ""}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1] ?? ""}`;
}

export function emptyDependencyNote(id: string): string {
  switch (id) {
    case "goliathapp":
      return "GoliathApp is the core platform foundation. Domain applications build on top of it.";
    case "goliathomics":
    case "goliathgroundstation":
    case "goliathcrop":
    case "goliathfactory":
    case "goliathrealty":
      return "Built on the GoliathApp platform.";
    case "goliathalign":
    case "goliath-extractor":
      return "Standalone command-line utility. Runs independently on its own and can also be invoked by GoliathOmics workflows.";
    default:
      return "Standalone software component.";
  }
}
