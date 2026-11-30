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
      "GoliathOmics gives biotech incubators, academic cores, and biomarker teams a single open-source platform for DNA methylation, RNA-seq, and proteomics from day one, with zero per-seat license fees.",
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
        title: "Methylation, RNA-seq, and proteomics under one roof",
        description:
          "Run WGBS, EM-Seq, cfDNA, RNA expression, and mass-spec proteomics on one unified feature seam, permission model, and execution engine.",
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
        title: "GPU-accelerated on both NVIDIA and AMD",
        description:
          "Integrates standalone GoliathAlign (CUDA and ROCm) and GoliathExtractor so teams avoid single-vendor cloud or hardware lock-in.",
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
    headline: "One open, enterprise-grade core — every app built on it inherits the full authoring UI",
    summary:
      "Stop spending months rebuilding authentication, role permissions, workflow queues, and admin screens. Add only your domain classes, data, and worker code.",
    benefits: [
      {
        tag: "Full UI Inheritance",
        title: "Inherit grids, trees, forms, and the visual workflow designer",
        description:
          "Every child application automatically receives schema-driven data grids, property grids, tree editors, and a visual workflow designer from the Meta class model.",
      },
      {
        tag: "Enterprise Core",
        title: "RBAC, audit history, and electronic signatures built in",
        description:
          "Role-based access control, hash-chained Meta object change history, workflow run retention with legal holds, and signed actions ship out of the box.",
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
        title: "Open source on standard PostgreSQL",
        description:
          "No proprietary database or per-seat SaaS tax—run on your own infrastructure, Neon, or any managed PostgreSQL host.",
      },
    ],
  },
  goliathalign: {
    headline: "High-throughput GPU sequence alignment without single-vendor hardware lock-in",
    summary:
      "Run linear and pangenome sequence alignment today on both NVIDIA CUDA and AMD ROCm GPUs from a single standalone open-source binary.",
    benefits: [
      {
        tag: "Cross-Vendor GPU",
        title: "Runs on both NVIDIA and AMD GPUs",
        description:
          "Avoid paying a hardware monopoly tax—deploy on available NVIDIA or AMD GPU nodes with portable Mojo kernels.",
      },
      {
        tag: "Linear + Pangenome",
        title: "One tool for linear WGBS and pangenome graphs",
        description:
          "Supports both classical linear bisulfite alignment and pangenome graph alignment without juggling separate incompatible toolchains.",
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
    headline: "Faster, cleaner DNA methylation extraction that drops straight into existing workflows",
    summary:
      "A performance-optimized fork of MethylDackel that produces compact, analysis-ready methylation outputs on the command line or inside GoliathOmics.",
    benefits: [
      {
        tag: "Throughput",
        title: "Optimized for large whole-genome cohorts",
        description:
          "Engineered for high-throughput WGBS and EM-Seq cohorts where legacy extractors become a storage and wall-clock bottleneck.",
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
          "Published with reproducible release tarballs and automated parity checks so longitudinal studies stay consistent.",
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
