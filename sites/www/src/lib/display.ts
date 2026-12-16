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
    "MIT-licensed application platform (IP owned by Goliath Research Inc.) with an enterprise security foundation: RBAC, an OpenBao-backed secrets and Transit key contract, verified TLS, audit history, semantic schemas, workflow orchestration, and distributed workers. The platform host serving app.goliathresearch.com and omics.goliathresearch.com runs on OpenBao-issued short-lived database logins, while restricted-field encryption on write (G1) is not yet wired.",
  goliathomics:
    "Bioinformatics workflow application built on GoliathApp orchestrating bisulfite, pangenome, and Nanopore long-read pipelines with GoliathAlign and GoliathExtractor; HIPAA compliance is planned/in progress once remaining controls and testing finish (not yet certified for identifiable patient data).",
  goliathgroundstation:
    "Launch operations and ground-station monitoring application on GoliathApp with telemetry gateway ingest, OPC fan-out, and operator identity.",
  goliathcrop:
    "Planned crop-management application on GoliathApp for commercial farms and research stations: fields, seasons, sensors, drone/satellite imagery, and trials.",
  goliathfactory:
    "Planned manufacturing-operations application on GoliathApp for precision shops and food processors: work orders, signed travelers, QC inspections, lot genealogy, and NCR/CAPA.",
  goliathrealty:
    "Planned real estate brokerage application on GoliathApp for brokers, agents, and clients: listings, transactions, compliance review, escrow ledger, and commissions.",
  goliathalign:
    "Ready Mojo 1.4 / MAX 27.1 sequence aligner with SIMD FASTQ, pure-Mojo parallel BGZF BAM, cached AOT CLI, and open DeviceContext(api=...) dispatch for built-in CPU/CUDA/HIP/Metal and MAX hardware plugins; tested directly on CPU, NVIDIA, and AMD, awaiting hardware availability and vendor plugin releases for remaining platforms.",
  "goliath-extractor":
    "Standalone native C extractor for DNA methylation and microbial gDNA (not a fork of MethylDackel), supporting bisulfite methylation (CG, CHG, CHH) and native HTSlib MM/ML modBAM extraction (m6A, m4C, 5mC, 5hmC) into Zstd HDF5.",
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
