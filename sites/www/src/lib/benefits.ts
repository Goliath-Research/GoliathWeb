export interface ProductBenefit {
  title: string;
  description: string;
  tag?: string;
}

export interface ProductAudience {
  role: string;
  value: string;
}

export interface ProductValueProp {
  headline: string;
  summary: string;
  benefits: readonly ProductBenefit[];
  audiences?: readonly ProductAudience[];
}

const VALUE_PROPS: Record<string, ProductValueProp> = {
  goliathomics: {
    headline: "One shared open-source informatics layer — instead of every lab or startup building from scratch",
    summary:
      "GoliathOmics gives biotech incubators, academic cores, and biomarker teams a single open-source platform for DNA methylation (WGBS/EM-seq and native --mod-bam), RNA-seq, and proteomics from day one, with zero per-seat license fees. Built with HIPAA-aligned technical safeguards—not a compliance claim; organizational controls and gated rollout still apply.",
    benefits: [
      {
        tag: "Shared Service",
        title: "One platform for the whole cohort, not 20 separate builds",
        description:
          "Incubators, accelerators, and multi-lab consortia deploy one governed informatics layer every team can use immediately instead of duplicating pipelines, permissions, and storage.",
      },
      {
        tag: "Open Source",
        title: "Zero per-seat license fees",
        description:
          "100% open-source core on PostgreSQL with no per-user licensing to budget—keep capital focused on sequencing, wet-lab assays, and compute.",
      },
      {
        tag: "Multi-Omics",
        title: "Methylation, native --mod-bam, RNA-seq, and proteomics",
        description:
          "Run bisulfite WGBS/EM-seq, Nanopore bacterial gDNA native base modification (--mod-bam for m6A, m4C, 5mC, 5hmC), RNA expression, and mass-spec proteomics on one unified feature seam, permission model, and execution engine.",
      },
      {
        tag: "Modular Packs",
        title: "Extend for your own assays (SBIR/STTR-ready)",
        description:
          "Add new assay procedure packs or clinical indication packs without touching core infrastructure—ideal for grant-funded or SBIR/STTR extensions.",
      },
      {
        tag: "Regulatory Rigor",
        title: "Automated QC remediation and SaMD validation gates",
        description:
          "Built-in alignment/extraction QC with automatic trimming retries, Monte Carlo stability checks, sealed holdout/pivotal claim gates, and reproducible provenance hashes.",
      },
      {
        tag: "Hardware Freedom",
        title: "Portable across NVIDIA, AMD, CPU, and major clouds",
        description:
          "Integrates standalone GoliathAlign (Mojo, portable to every platform Modular supports across AWS, Azure, GCP, OCI, RunPod, and on-prem) and GoliathExtractor so teams avoid single-vendor cloud or hardware lock-in.",
      },
      {
        tag: "HIPAA-Aligned Safeguards",
        title: "Built with HIPAA-aligned technical safeguards — not a compliance claim",
        description:
          "Built on GoliathApp's security foundation with G1 AES-256-GCM restricted-field encryption, client-side GLTHENC1 file encryption, read auditing, fail-closed production OpenBao KeyProvider enforcement, leak review, and a gated production rollout guide. Software alone is not a HIPAA compliance claim or certification: before processing identifiable patient data (PHI), operators must complete written risk analysis, policies and officers, workforce training, executed BAAs/DUAs or Expert Determination, and the owner-gated rollout; until then, use de-identified, synthetic, or non-human data only.",
      },
    ],
    audiences: [
      {
        role: "Biotech incubators & cohorts",
        value:
          "Offer every portfolio company a shared, day-one omics informatics layer with isolated RBAC projects and zero per-seat licensing.",
      },
      {
        role: "Academic & clinical research labs",
        value:
          "Replace fragile bash scripts with reproducible, visual DomainProgram workflows that scale across local or cloud GPU workers.",
      },
      {
        role: "Diagnostic & biomarker teams",
        value:
          "Bridge early discovery to clinical validation with locked hyperparameters, patient-disjoint partitions, and audit-ready evidence packages.",
      },
    ],
  },
  goliathapp: {
    headline: "One open core with an enterprise security foundation — every app built on it inherits the UI and security contract",
    summary:
      "Stop spending months rebuilding authentication, secret and key management, role permissions, workflow queues, and admin screens. Add your domain classes, data, compliance overlays, and worker code on one hardened platform.",
    benefits: [
      {
        tag: "Full UI Inheritance",
        title: "Inherit grids, trees, forms, and the visual workflow designer",
        description:
          "Every child application automatically receives schema-driven data grids, property grids, tree editors, and a visual workflow designer from the Meta class model.",
      },
      {
        tag: "Enterprise Security",
        title: "OpenBao-backed secrets, G1 encryption, verified TLS, RBAC, and audit history",
        description:
          "GoliathApp's security contract on main provides OpenBao Transit and KV providers (refusing local key providers in production), OpenBao-issued short-lived PostgreSQL logins, G1 field-level AES-256-GCM encryption on write/read, MFA step-up, break-glass access, task-scoped worker storage credentials, and hash-chained history, alongside verified TLS, access audit hooks, legal holds, and electronic signatures.",
      },
      {
        tag: "Compliance Foundation",
        title: "Foundation for child-app HIPAA technical safeguards",
        description:
          "Provides G1 restricted-field encryption, access audit hooks, output-schema validation, and immutable provenance so regulated child applications can build HIPAA technical safeguards without rebuilding core platform security. GoliathApp itself carries no HIPAA certification; compliance is the responsibility of each deployment and child app.",
      },
      {
        tag: "Fast Pilots",
        title: "Add only your domain classes, data, and worker handlers",
        description:
          "Go from idea to working multi-user pilot in a fraction of the time by declaring your domain schema, semantic queries, and worker actions on top of the shared core.",
      },
      {
        tag: "Distributed Compute",
        title: "Orchestrate remote workers safely across clouds or on-prem",
        description:
          "Declarative DomainPrograms compile to auditable DAGs and dispatch tasks over HTTPS with leases, heartbeats, and crash recovery—no worker database credentials required.",
      },
      {
        tag: "Governed Data",
        title: "One semantic layer for UI, GraphQL, and AI/MCP clients",
        description:
          "Expose vetted read queries through one PostgreSQL-backed semantic registry instead of scattering ad-hoc SQL across apps and scripts.",
      },
      {
        tag: "Zero Lock-In",
        title: "MIT-licensed open source on standard PostgreSQL",
        description:
          "MIT-licensed (IP owned by Goliath Research Inc.) with no proprietary database or per-seat SaaS tax—run on your own infrastructure, Neon, or any managed PostgreSQL host.",
      },
    ],
  },
  goliathalign: {
    headline: "High-throughput sequence alignment in Mojo 1.4 across clouds and MAX plugins",
    summary:
      "Run linear WGBS (SIMD FASTQ + bgzf=libdeflate parallel BGZF BAM with pure-Mojo fallback; A100 dd9e7aa parity), pangenome graph, and Nanopore long-read bacterial methylome alignment with open DeviceContext(api=...) and MAX hardware plugin dispatch.",
    benefits: [
      {
        tag: "MAX Plugins & Cloud",
        title: "Built-in CPU/GPU targets plus MAX hardware plugins",
        description:
          "Ready and tested directly on CPU, NVIDIA CUDA, and AMD ROCm/HIP, with built-in Apple Metal and open DeviceContext(api=...) passthrough for MAX hardware plugins (OpenCL, Qualcomm, and upcoming AWS Trainium, Google TPU, and Broadcom plugins) via explicit -device / -target_accelerator flags and host autodetection—awaiting hardware availability and vendor plugin releases for remaining platforms.",
      },
      {
        tag: "Linear, Pangenome & Long-Read",
        title: "bgzf=libdeflate BAM, SIMD FASTQ & Nanopore methylomes",
        description:
          "Combines Mojo 1.4 linear bisulfite alignment (MojoFq2bamMeth with SIMD FASTQ conversion, bgzf=libdeflate default parallel BGZF BAM writer with pure-Mojo linear_bgzf.mojo fallback, A100 dd9e7aa 15.5 s simulated WGBS / 0.0782 CpG β RMSE parity, and cached AOT CLI) and pangenome graph mapping (MojoGiraffe, with vg giraffe as the default CPU graph engine) with parallelized MIT Nanopore long-read alignment and motif profiling (MojoLongReadAlign and MojoMotifProfile, validated directly on CPU and AMD ROCm).",
      },
      {
        tag: "Standalone",
        title: "Drop into any existing pipeline immediately",
        description:
          "Works directly from the command line with zero dependency on GoliathApp or GoliathOmics, or plugs seamlessly into GoliathOmics workers.",
      },
    ],
  },
  "goliath-extractor": {
    headline: "Native C extractor for DNA methylation and microbial gDNA into Zstd HDF5",
    summary:
      "Dual-mode native C extractor that originated from MethylDackel and was substantially extended with comprehensive QC statistics, coordinate-based mate clipping, and direct HTSlib MM/ML modBAM extraction for gDNA 4mC, 5mC, 6mA, and 5hmC beyond bisulfite contexts.",
    benefits: [
      {
        tag: "Native --mod-bam",
        title: "Microbial gDNA and long-read m6A, m4C, 5mC, and 5hmC",
        description:
          "Parses SAM/BAM MM and ML modification tags directly via HTSlib across chromosomes and plasmids with configurable --mod-contexts and probability thresholds—no bisulfite conversion required.",
      },
      {
        tag: "Bisulfite & HDF5",
        title: "Bisulfite contexts, sidecars, and Zstd HDF5 outputs",
        description:
          "Extracts strand-specific CG, CHG, and CHH counts with overlap clipping, compact 12-byte HDF5 datasets, read-level pattern and CpG haplotype sidecars, and standardized QC manifests.",
      },
      {
        tag: "Standalone CLI",
        title: "Use on its own or inside GoliathOmics",
        description:
          "Zero platform lock-in—run standalone on any Linux or HPC node today, or orchestrate at scale through GoliathOmics sample prep.",
      },
      {
        tag: "Reproducible",
        title: "Open-source and version-pinned releases",
        description:
          "Published with reproducible, version-pinned release tarballs on GitHub Releases and automated container smoke checks so longitudinal studies stay consistent.",
      },
    ],
  },
  goliathgroundstation: {
    headline: "Real-time telemetry reliability paired with enterprise campaign governance",
    summary:
      "Combines a low-latency singleton OPC UA telemetry gateway with GoliathApp's RBAC, campaign configuration, and auditable batch workflows.",
    benefits: [
      {
        tag: "Isolated Real-Time",
        title: "Batch workflows never stall live telemetry",
        description:
          "Enforces a hard architectural boundary between live OPC UA frame ingest/fan-out and DomainProgram batch processing.",
      },
      {
        tag: "Single Publish",
        title: "Decode once, fan out to unlimited monitor stations",
        description:
          "Ingests umbilical and RF streams once at the ground gateway and publishes cleanly to LabVIEW and web operators under RBAC.",
      },
      {
        tag: "Shared Core",
        title: "Inherits operator identity, audit trails, and campaigns",
        description:
          "Reuses GoliathApp for operator permissions, configuration versioning, and post-campaign exports instead of building a custom backend.",
      },
    ],
  },
  goliathcrop: {
    headline: "Unified field, sensor, imagery, and trial operations on an open platform",
    summary:
      "Designed to give commercial farms and agricultural research stations one auditable workspace for seasonal operations and field trials.",
    benefits: [
      {
        tag: "Unified Records",
        title: "Connect plots, sensors, imagery, and trials",
        description:
          "Keep field boundaries, seasonal inputs, drone/satellite passes, and trial metrics linked in one queryable Meta model.",
      },
      {
        tag: "Pilot Ready",
        title: "Inherit RBAC and workflows from day one",
        description:
          "Built on GoliathApp so pilot partners start with working multi-user roles, mobile/web grids, and automated data pipelines.",
      },
    ],
  },
  goliathfactory: {
    headline: "Traceable shop-floor travelers, QC, and lot genealogy without legacy ERP bloat",
    summary:
      "Adapts GoliathApp's signed workflows, audit history, and RBAC to work orders, QC inspections, lot genealogy, and NCR/CAPA.",
    benefits: [
      {
        tag: "Signed Traceability",
        title: "Electronic signatures and hash-chained history",
        description:
          "Inherits GoliathApp's tamper-evident history ledger and electronic signature workflows for regulated manufacturing and food processing.",
      },
      {
        tag: "Focused Pilots",
        title: "Start with one bottleneck line or quality workflow",
        description:
          "Deploy a scoped pilot for travelers, inspection gates, or lot genealogy without ripping out existing systems.",
      },
    ],
  },
  goliathrealty: {
    headline: "Structured brokerage transactions, compliance review, and escrow tracking",
    summary:
      "Brings GoliathApp's role-based approvals, document workflows, and immutable audit trails to real estate brokerages.",
    benefits: [
      {
        tag: "Compliance",
        title: "Auditable approval gates for every transaction",
        description:
          "Track broker sign-offs, compliance checklists, escrow entries, and commission splits with role-enforced permissions.",
      },
      {
        tag: "Multi-Role Portal",
        title: "Tailored views for brokers, agents, and clients",
        description:
          "Inherits GoliathApp's RBAC and semantic views so every participant sees only the records and actions they are authorized for.",
      },
    ],
  },
};

export function valuePropFor(productId: string): ProductValueProp | undefined {
  return VALUE_PROPS[productId];
}
