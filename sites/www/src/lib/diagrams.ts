export interface AppDiagram {
  id: string;
  productId: "goliathapp" | "goliathomics" | "goliathgroundstation";
  group: string;
  title: string;
  benefit: string;
  sourceDoc: string;
  sourceUrl: string;
  mermaid: string;
}

export const ALL_DIAGRAMS: readonly AppDiagram[] = [
  {
    id: "app-platform-inheritance",
    productId: "goliathapp",
    group: "Architecture",
    title: "Platform core, child applications, and standalone utilities",
    benefit:
      "Build a domain app by adding only your classes, data, and worker handlers while inheriting the gateway, RBAC, and PostgreSQL core.",
    sourceDoc: "docs/architecture.md",
    sourceUrl: "https://goliath-research.github.io/GoliathApp/architecture/",
    mermaid: `flowchart TB
  subgraph platform["GoliathApp (this repository)"]
    GW["goliath-gateway"]
    SQL["PostgreSQL schemas: wf, portal, Meta, RBAC, cfg, …"]
    CAT["Entry-point catalogs: actions, semantics, profiles"]
  end

  subgraph descendant["Descendant application (your repo)"]
    APP["Domain schema + migrations"]
    EP["Python packages: goliath.action_catalogs, goliath.application_profiles, …"]
    WH["Worker handlers + executables"]
  end

  subgraph util["Standalone utility"]
    U["CLI / library with no goliath-gateway dependency"]
  end

  GW <--> SQL
  CAT --> GW
  EP --> CAT
  APP --> SQL
  WH --> GW
  util -.->|"no dependency"| platform`,
  },
  {
    id: "app-request-execution",
    productId: "goliathapp",
    group: "Architecture",
    title: "End-to-end flow: Portal reads, gateway orchestration, and workers",
    benefit:
      "Curated reads run under strict RBAC while heavy jobs dispatch safely to distributed workers with leases and heartbeats.",
    sourceDoc: "docs/architecture.md",
    sourceUrl: "https://goliath-research.github.io/GoliathApp/architecture/",
    mermaid: `sequenceDiagram
  actor User as Operator or UI
  participant Portal as portal.sp_run_semantic_request
  participant PG as PostgreSQL (Meta / cfg / views)
  participant GW as goliath-gateway
  participant WF as wf.sp_worker_*
  participant W as Worker process

  Note over User,PG: Curated reads (semantic layer)
  User->>Portal: request_code + params (JWT / session context)
  Portal->>PG: vetted SQL / function body + RBAC
  PG-->>Portal: rows / JSON
  Portal-->>User: result

  Note over User,W: Action execution (workflow)
  User->>GW: POST /v1/events or instance start (via product BFF / portal)
  GW->>WF: advance graph, READY actions
  W->>GW: enroll → claim task
  GW->>WF: wf.sp_worker_request_task
  WF-->>GW: lease + input_json
  GW-->>W: task
  W->>GW: submit / fail / heartbeat`,
  },
  {
    id: "app-meta-inheritance",
    productId: "goliathapp",
    group: "Data Model & UI",
    title: "Meta classes, inheritance, and polymorphic views",
    benefit:
      "Define domain classes once and automatically drive data grids, property grids, tree editors, and validated JSONB storage.",
    sourceDoc: "docs/architecture.md",
    sourceUrl: "https://goliath-research.github.io/GoliathApp/architecture/",
    mermaid: `flowchart TB
  C["Meta.Classes (ParentID = inherits)"]
  F["Meta.Fields"]
  DT["wf.data_type (catalog types + schema_json)"]
  O["Meta.Objs"]
  V["Meta.ObjValues (JSONB per level)"]
  VW["Meta polymorphic views (V-Class)"]

  C --> F
  F --> DT
  C --> O
  O --> V
  V --> DT
  C --> VW`,
  },
  {
    id: "app-semantic-architecture",
    productId: "goliathapp",
    group: "Semantic Layer",
    title: "Semantic layer architecture at a glance",
    benefit:
      "Expose vetted GraphQL, portal, and MCP queries through one governed semantic registry instead of scattered ad-hoc SQL.",
    sourceDoc: "docs/semantic-layer.md",
    sourceUrl: "https://goliath-research.github.io/GoliathApp/semantic-layer/",
    mermaid: `flowchart TB
  subgraph clients["Clients"]
    UI["Customer portal"]
    MCP["MCP client (optional)"]
  end

  subgraph exo["Exograph runtime"]
    GQL["GraphQL API"]
    DEN["Deno: runSemanticRequest"]
    ACC["@access + JWT context"]
  end

  subgraph pg["PostgreSQL"]
    subgraph portal["schema: portal"]
      REG["Semantic registry\\n(entities, requests, params)"]
      SP["portal.sp_*\\n(incl. semantic runner)"]
      VIEWS["Views / sample tables"]
    end
    subgraph other["Other schemas"]
      META["Meta\\n(Classes, Links, Objs)"]
      RBAC["RBAC"]
      CFG["cfg"]
      WF["wf"]
    end
  end

  UI --> GQL
  MCP --> GQL
  GQL --> ACC
  ACC --> REG
  ACC --> DEN
  DEN --> SP
  SP --> REG
  SP --> META
  SP --> RBAC
  SP --> CFG
  SP --> WF
  GQL --> VIEWS`,
  },
  {
    id: "app-audit-history",
    productId: "goliathapp",
    group: "Audit & Compliance",
    title: "Automatic hash-chained change history",
    benefit:
      "Every insert, update, and delete on Meta objects is recorded automatically with actor identity, transaction ID, and hash chain.",
    sourceDoc: "docs/history-and-audit.md",
    sourceUrl: "https://goliath-research.github.io/GoliathApp/history-and-audit/",
    mermaid: `sequenceDiagram
  participant P as Portal session API
  participant R as fn_session_resolve
  participant M as Meta.ObjValues / Objs / Links
  participant H as Meta.ObjValuesHistory
  P->>R: resolve token
  R-->>P: session, user (also set as transaction-local actor)
  P->>M: insert / update / delete
  M->>H: AFTER trigger writes the change with actor, txid, hash chain`,
  },
  {
    id: "app-retention-policy",
    productId: "goliathapp",
    group: "Audit & Compliance",
    title: "Workflow run retention with legal-hold protection",
    benefit:
      "Enforce retention policies automatically while protecting active studies under legal hold and keeping verifiable tombstones.",
    sourceDoc: "docs/history-and-audit.md",
    sourceUrl: "https://goliath-research.github.io/GoliathApp/history-and-audit/",
    mermaid: `flowchart LR
  A[PurgeExpiredRuns] --> B{matching policy?}
  B -- no --> K[keep forever]
  B -- yes --> C{legal hold?}
  C -- yes --> K2[keep]
  C -- no --> D{retention passed?}
  D -- no --> K3[keep]
  D -- yes --> E[delete runtime rows and history rows]
  E --> F[tombstones keep the chain verifiable]
  E --> G[append run.purge entry]`,
  },
  {
    id: "app-device-ingest",
    productId: "goliathapp",
    group: "Events & Devices",
    title: "Authorized device and instrument event ingest",
    benefit:
      "Connect lab instruments, sensors, or external pipelines through idempotent, role-authorized event ingestion that wakes idle workers.",
    sourceDoc: "docs/device-adapters.md",
    sourceUrl: "https://goliath-research.github.io/GoliathApp/device-adapters/",
    mermaid: `sequenceDiagram
  participant Adapter
  participant GW as Gateway
  participant DB as PostgreSQL

  Adapter->>GW: POST /v1/events (worker session)
  GW->>DB: wf.sp_worker_ingest_event
  DB-->>GW: event_id, duplicate, applied_count
  GW-->>Adapter: 200 EventIngestResponse
  Note over GW,DB: Wake fan-out may hint idle workers (dual activation)`,
  },
  {
    id: "omics-packs-ecosystem",
    productId: "goliathomics",
    group: "Packs & Multi-Omics",
    title: "Modular Packs ecosystem: Modalities, protocols, and clinical indications",
    benefit:
      "Share one informatics foundation across methylation, RNA-seq, and proteomics—then plug in new assay or indication packs without rebuilding infrastructure.",
    sourceDoc: "docs/usage/24-methylation-application-packs.md",
    sourceUrl: "https://goliath-research.github.io/GoliathOmics/usage/24-methylation-application-packs/",
    mermaid: `flowchart LR
    subgraph Process["1. Process Packs (Modality)"]
        METH["Methylation<br/>(WGBS / EM-Seq)"]
        RNA["RNA-Seq<br/>(Expression / DE)"]
        PROT["Proteomics<br/>(DIA-NN / Sage)"]
    end

    subgraph Procedure["2. Assay Procedure Packs (Protocol)"]
        BUFFY["buffy_wgbs_pangenome_gene_fc"]
        CFDNA["cfdna_wgbs_plasma"]
        EMSEQ["cfdna_emseq_targeted"]
        MHL["cfdna_emseq_mhl_survival"]
        RNA_PROC["rna_parabricks_star_de"]
    end

    subgraph Application["3. Application Packs (Indication)"]
        PROST["Prostate Cancer Gatekeeper"]
        MCRPC["mCRPC OS Prognosis<br/>(Wong / Wang method class)"]
        MCED["Multi-Cancer Liquid Biopsy"]
        AD["Alzheimer cfDNA"]
    end

    METH --> BUFFY & CFDNA & EMSEQ & MHL
    RNA --> RNA_PROC
    BUFFY --> PROST
    CFDNA --> PROST & MCED & AD
    EMSEQ --> PROST & MCED
    MHL --> MCRPC`,
  },
  {
    id: "omics-samd-regulatory",
    productId: "goliathomics",
    group: "Regulatory & Validation",
    title: "Built-in SaMD lifecycle ladder and regulatory evidence packages",
    benefit:
      "Move smoothly from exploratory discovery to sealed pivotal validation with code-enforced claim gates, provenance hashes, and FDA submission scaffolds.",
    sourceDoc: "docs/usage/18-samd-study-lifecycle.md",
    sourceUrl: "https://goliath-research.github.io/GoliathOmics/usage/18-samd-study-lifecycle/",
    mermaid: `flowchart TD
    subgraph Ladder["Three-Profile SaMD Lifecycle Ladder"]
        P1["<b>1. samd_research</b><br/>Exploratory discovery · Hyperparameter tuning<br/>Patient-disjoint partitions recommended"]
        P2["<b>2. samd_holdout_enrichment</b><br/>Locked hyperparameters · Strict locked_test holdout<br/>Freeze biological panel · Reproducibility check"]
        P3["<b>3. samd_pivotal</b><br/>Pivotal validation cohort · Sealed independent test<br/><b>Code-enforced claim gate unlocked</b>"]
        P1 --> P2 --> P3
    end

    subgraph Scaffolds["Automated Regulatory Evidence Packages"]
        D1["<b>Release Identity:</b> Docker & Git SHA hashes"]
        D2["<b>Data Provenance:</b> Non-overlapping partition IDs"]
        D3["<b>Analytical Verification:</b> Monte Carlo stability CIs"]
        D4["<b>Clinical Metrics:</b> Wilson LCB for Sensitivity, Specificity, NPV"]
        D5["<b>FDA Submission Scaffolds:</b> Auto-generated 510(k) / De Novo topic maps"]
        P3 --> D1 & D2 & D3 & D4 & D5
    end`,
  },
  {
    id: "omics-end-to-end-map",
    productId: "goliathomics",
    group: "End-to-End Pipeline",
    title: "End-to-end multi-omics workflow map",
    benefit:
      "Go from raw FASTQ sequencing files to QC, Monte Carlo stability, frozen biomarker panels, predictive models, and blind validation in one auditable flow.",
    sourceDoc: "docs/usage/index.md",
    sourceUrl: "https://goliath-research.github.io/GoliathOmics/usage/",
    mermaid: `flowchart LR
  prep["Sample prep FASTQ to HDF5"]
  qc["Alignment + extraction QC"]
  stability["MC stability centroid detector"]
  freeze["Freeze fixed panel mapper enricher"]
  model["Model train + predictor"]
  validation["Post-model validation"]
  blind["Blind prediction"]

  prep --> qc --> stability --> freeze --> model --> validation --> blind`,
  },
  {
    id: "omics-sample-prep-qc",
    productId: "goliathomics",
    group: "End-to-End Pipeline",
    title: "Automated sample preparation, QC gating, and auto-remediation",
    benefit:
      "Catch poor-quality alignments automatically, trim and re-align with fastp without manual babysitting, and archive only verified outputs.",
    sourceDoc: "docs/usage/03-sample-prep-and-qc.md",
    sourceUrl: "https://goliath-research.github.io/GoliathOmics/usage/03-sample-prep-and-qc/",
    mermaid: `flowchart TD
  dl[download_fastq] --> mode{alignmentMode}
  mode -->|linear default| ga["GoliathAlign (MojoFq2bamMeth)"]
  mode -->|linear optional| fq["Clara Parabricks (fq2bam_meth)"]
  mode -->|pangenome| gf["Giraffe (stock pangenome)"]
  mode -->|pangenome_wgbs| mg["WGBS Pangenome (GoliathAlign / methylGrapher)"]
  mode -->|nanopore_linear| lr["MojoLongReadAlign (long-read)"]
  ga --> aqc[methyl_qc]
  fq --> aqc
  gf --> aqc
  mg --> aqc
  lr --> aqc
  aqc --> gate{qcPass?}
  gate -->|yes| frag{isCfdna?}
  frag -->|yes| fm[fragmentomics_BAM]
  frag -->|no| extMode{useWgbsPangenome?}
  fm --> extMode
  extMode -->|yes| mgExt[methylgrapher_wgbs_extract]
  extMode -->|no| mex["GoliathExtractor (CG / --mod-bam)"]
  mgExt --> patterns["patterns.h5 sidecars"]
  mex --> patterns
  patterns --> eqc[extraction_qc]
  eqc --> pass{extractionQcPass?}
  pass -->|yes| archive[archive_full]
  archive --> cleanup[delete_fastqs_optional_then_delete_bam]
  gate -->|no + remediate| trim[trim_fastq_fastp]
  trim --> rmode{alignmentMode}
  rmode -->|linear default| ga2["GoliathAlign forceRealign"]
  rmode -->|linear optional| fq2["fq2bam_forceRealign"]
  rmode -->|pangenome| gf2[giraffe_forceRealign]
  rmode -->|pangenome_wgbs| mg2[methylgrapher_forceRealign]
  ga2 --> aqc2[methyl_qc_retry]
  fq2 --> aqc2
  gf2 --> aqc2
  mg2 --> aqc2
  aqc2 --> gate
  gate -->|no terminal| reject[archive_qc_only]
  pass -->|no| reject
  reject --> cleanup
  patterns -.->|downstream study lifecycle| info[pipeline.info_measures]`,
  },
  {
    id: "omics-distributed-deployment",
    productId: "goliathomics",
    group: "Deployment & Scale",
    title: "Distributed portal, gateway, and GPU worker architecture",
    benefit:
      "Run heavy alignment and extraction jobs across shared or cloud GPU workers while keeping cohort metadata and study state centralized in PostgreSQL.",
    sourceDoc: "docs/usage/14-deployment-and-distributed-workflow.md",
    sourceUrl:
      "https://goliath-research.github.io/GoliathOmics/usage/14-deployment-and-distributed-workflow/",
    mermaid: `flowchart TB
  subgraph portal ["goliath-platform-host (app / omics.goliathresearch.com)"]
    runPrep["Queue SamplePrep start"]
  end
  subgraph vault ["OpenBao (goliath-openbao-1)"]
    bao["Dynamic DB logins · Transit KEKs · AppRole"]
  end
  subgraph database ["Neon PostgreSQL 19"]
    graph["workflow version and nodes"]
    inst["workflow_instance + context_json"]
  end
  subgraph gw ["goliath-gateway (ubuntu:26.04 · gateway.goliathresearch.com)"]
    rest["goliath-gateway on 127.0.0.1:8080"]
    nginx["nginx HTTPS /v1/"]
  end
  subgraph workers ["goliath-worker (ubuntu:26.04 · prebuilt AOT)"]
    w0["download, align, QC, extract, delete_bam"]
  end
  storage[("Shared /work (results & refs)")]
  scratch[("Worker METHYL_LOCAL_TMP (scratch)")]

  runPrep --> inst
  runPrep -.-> bao
  rest -.-> bao
  graph --> inst
  nginx --> rest
  rest --> database
  w0 --> nginx
  w0 --> storage
  w0 --> scratch`,
  },
  {
    id: "omics-wf-data-driven",
    productId: "goliathomics",
    group: "Compiled Workflows",
    title: "Compiled DomainProgram: DataDriven discovery",
    benefit:
      "Parallelizes centroid estimation and differential detection across cohorts, contexts, and chromosomes before gene mapping and enrichment.",
    sourceDoc: "docs/workflows/analysis-and-detection.md",
    sourceUrl: "https://goliath-research.github.io/GoliathOmics/workflows/analysis-and-detection/",
    mermaid: `flowchart TD
  n1(["Start"])
  subgraph sg_1 ["FOREACH (parallel): comparison in project.comparisons x context in project.contexts x chromosome in project.chromosomes"]
    subgraph sg_2 ["PARALLEL"]
      n2["centroid_g1<br/>pipeline.centroid"]
      n3["centroid_g2<br/>pipeline.centroid"]
    end
    n4["detect<br/>pipeline.detector"]
  end
  n5["pipeline.mapper"]
  n6["pipeline.enricher"]
  n7(["End"])
  n1 --> n2
  n1 --> n3
  n2 --> n4
  n3 --> n4
  n4 --> n5
  n5 --> n6
  n6 --> n7
  classDef terminal fill:#e5f1ef,stroke:#0c4f4c,color:#083633
  class n1,n7 terminal`,
  },
  {
    id: "omics-wf-validation-freeze",
    productId: "goliathomics",
    group: "Compiled Workflows",
    title: "Compiled DomainProgram: ValidationFreeze",
    benefit:
      "Locks the biological feature panel, gene-disease enrichment, and frozen model bundle so downstream validation is reproducible and leak-free.",
    sourceDoc: "docs/workflows/validation-stages.md",
    sourceUrl: "https://goliath-research.github.io/GoliathOmics/workflows/validation-stages/",
    mermaid: `flowchart TD
  n1(["Start"])
  n2["prepare_freeze<br/>validation.prepare_freeze_project"]
  subgraph sg_1 ["FOREACH (parallel): group in groups x chromosome in project.chromosomes"]
    n3["freeze_centroid<br/>pipeline.centroid"]
  end
  subgraph sg_2 ["FOREACH (parallel): comparison in project.comparisons x chromosome in project.chromosomes"]
    n4["freeze_detect<br/>pipeline.detector"]
  end
  n5["pipeline.mapper"]
  n6["pipeline.enricher"]
  n7["validation.finalize_freeze_model_bundle"]
  n8["pipeline.progression"]
  n9(["End"])
  n1 --> n2
  n2 --> n3
  n3 --> n4
  n4 --> n5
  n5 --> n6
  n6 --> n7
  n7 --> n8
  n8 --> n9
  classDef terminal fill:#e5f1ef,stroke:#0c4f4c,color:#083633
  class n1,n9 terminal`,
  },
  {
    id: "omics-wf-validation-model",
    productId: "goliathomics",
    group: "Compiled Workflows",
    title: "Compiled DomainProgram: ValidationModel",
    benefit:
      "Selects the best predictive model and runs standardized post-model clinical metrics on locked partitions.",
    sourceDoc: "docs/workflows/validation-stages.md",
    sourceUrl: "https://goliath-research.github.io/GoliathOmics/workflows/validation-stages/",
    mermaid: `flowchart TD
  n1(["Start"])
  n2["validation.select_best_model"]
  n3["validation.post_model_validation"]
  n4(["End"])
  n1 --> n2
  n2 --> n3
  n3 --> n4
  classDef terminal fill:#e5f1ef,stroke:#0c4f4c,color:#083633
  class n1,n4 terminal`,
  },
  {
    id: "omics-wf-mc-stability",
    productId: "goliathomics",
    group: "Compiled Workflows",
    title: "Compiled DomainProgram: MC_Stability",
    benefit:
      "Runs Monte Carlo resampling stability checks across partitions to verify biomarker robustness before committing to a frozen panel.",
    sourceDoc: "docs/workflows/mc-stability.md",
    sourceUrl: "https://goliath-research.github.io/GoliathOmics/workflows/mc-stability/",
    mermaid: `flowchart TD
  n1(["Start"])
  n2["validation.plan_iterations"]
  subgraph sg_1 ["FOREACH (parallel): seedGroup in centroidSeedGroups x context in project.contexts x chromosome in project.chromosomes"]
    n3["centroid_seed<br/>pipeline.centroid"]
  end
  subgraph sg_2 ["FOREACH (parallel): iteration in iterations"]
    subgraph sg_3 ["FOREACH (parallel): group in iteration.centroidGroups x context in project.contexts x chromosome in project.chromosomes"]
      n4["pipeline.centroid"]
    end
    subgraph sg_4 ["FOREACH (parallel): comparison in project.comparisons"]
      subgraph sg_5 ["FOREACH (parallel): context in project.contexts x chromosome in project.chromosomes"]
        n5["detect<br/>pipeline.detector"]
        n6{"runDmpSelection?"}
        n7["pipeline.dmp_select"]
      end
      n8["pipeline.mapper"]
    end
    n9{"runBiomarkerFilter?"}
    n10["validation.biomarker_filter"]
    n11{"runGeneFeaturecuts?"}
    n12["pipeline.gene_select"]
  end
  n13["validation.stability"]
  n14["readiness<br/>validation.stability_freeze_readiness"]
  n15(["End"])
  n1 --> n2
  n2 --> n3
  n6 -->|yes| n7
  n5 --> n6
  n7 --> n8
  n6 -->|no| n8
  n4 --> n5
  n9 -->|yes| n10
  n8 --> n9
  n11 -->|yes| n12
  n10 --> n11
  n9 -->|no| n11
  n3 --> n4
  n12 --> n13
  n11 -->|no| n13
  n13 --> n14
  n14 --> n15
  classDef terminal fill:#e5f1ef,stroke:#0c4f4c,color:#083633
  class n1,n15 terminal
  classDef decision fill:#f8efd8,stroke:#8a5a12,color:#5a3808
  class n6,n9,n11 decision`,
  },
  {
    id: "omics-wf-study-lifecycle",
    productId: "goliathomics",
    group: "Compiled Workflows",
    title: "Compiled DomainProgram: StudyValidationLifecycle",
    benefit:
      "Chains stability, freeze, model selection, and post-model validation into a single declarative study program.",
    sourceDoc: "docs/workflows/study-lifecycles.md",
    sourceUrl: "https://goliath-research.github.io/GoliathOmics/workflows/study-lifecycles/",
    mermaid: `flowchart TD
  n1(["Start"])
  n2["validation.plan_iterations"]
  subgraph sg_1 ["FOREACH (parallel): seedGroup in centroidSeedGroups x context in project.contexts x chromosome in project.chromosomes"]
    n3["centroid_seed<br/>pipeline.centroid"]
  end
  subgraph sg_2 ["FOREACH (parallel): iteration in iterations"]
    subgraph sg_3 ["FOREACH (parallel): group in iteration.centroidGroups x chromosome in project.chromosomes"]
      n4["pipeline.centroid"]
    end
    subgraph sg_4 ["FOREACH (parallel): comparison in project.comparisons x chromosome in project.chromosomes"]
      n5["detect<br/>pipeline.detector"]
    end
  end
  n6["validation.stability"]
  n7["readiness<br/>validation.stability_freeze_readiness"]
  n8["prepare_freeze<br/>validation.prepare_freeze_project"]
  subgraph sg_5 ["FOREACH (parallel): group in groups x chromosome in project.chromosomes"]
    n9["freeze_centroid<br/>pipeline.centroid"]
  end
  subgraph sg_6 ["FOREACH (parallel): comparison in project.comparisons x chromosome in project.chromosomes"]
    n10["freeze_detect<br/>pipeline.detector"]
  end
  n11["pipeline.mapper"]
  n12["pipeline.derived_measures"]
  n13["pipeline.cell_deconvolution"]
  n14["pipeline.info_measures"]
  n15["pipeline.enricher"]
  n16["validation.finalize_freeze_model_bundle"]
  n17["pipeline.progression"]
  n18["validation.model_mc"]
  n19["validation.select_best_model"]
  n20["validation.post_model_validation"]
  n21(["End"])
  n1 --> n2
  n2 --> n3
  n4 --> n5
  n3 --> n4
  n5 --> n6
  n6 --> n7
  n7 --> n8
  n8 --> n9
  n9 --> n10
  n10 --> n11
  n11 --> n12
  n12 --> n13
  n13 --> n14
  n14 --> n15
  n15 --> n16
  n16 --> n17
  n17 --> n18
  n18 --> n19
  n19 --> n20
  n20 --> n21
  classDef terminal fill:#e5f1ef,stroke:#0c4f4c,color:#083633
  class n1,n21 terminal`,
  },
  {
    id: "omics-wf-sample-prep-remediation",
    productId: "goliathomics",
    group: "Compiled Workflows",
    title: "Compiled DomainProgram: SamplePrepRemediationPipeline",
    benefit:
      "Declarative DomainProgram for automated trimming, re-alignment, QC re-verification, and archiving on flagged samples.",
    sourceDoc: "docs/workflows/sample-prep.md",
    sourceUrl: "https://goliath-research.github.io/GoliathOmics/workflows/sample-prep/",
    mermaid: `flowchart TD
  n1(["Start"])
  subgraph sg_1 ["sample_prep_remediate - FOREACH (parallel): sample in samples"]
    n2["sample.download_fastq"]
    n3["sample.trim_fastq"]
    n4{"useWgbsPangenome?"}
    n5["sample.methylgrapher_wgbs_align"]
    n6{"usePangenome?"}
    n7["sample.parabricks_giraffe"]
    n8["sample.parabricks_fq2bam<br/>(GoliathAlign default / Clara optional)"]
    n9["sample.methyl_qc<br/>qcAttempt=2"]
    n10{"qcPass?"}
    n11{"deleteFastqs?"}
    n12["sample.delete_fastqs"]
    n13{"isCfdna?"}
    n14["methyl_fragmentomics<br/>sample.fragmentomics"]
    n15{"useWgbsPangenome?"}
    n16["sample.methylgrapher_wgbs_extract"]
    n17["sample.methyl_extract"]
    n18["sample.extraction_qc"]
    n19{"extractionQcPass?"}
    n20["sample.archive_sample<br/>mode=full"]
    n21["sample.delete_bam"]
    n22["extraction_qc_failed<br/>sample.qc_failed<br/>reason=extraction_qc_failed"]
    n23{"deleteFastqs?"}
    n24["delete_fastqs_fail<br/>sample.delete_fastqs"]
    n25["sample.qc_failed<br/>reason=alignment_qc_failed"]
  end
  n26(["End"])
  n1 --> n2
  n2 --> n3
  n4 -->|yes| n5
  n6 -->|yes| n7
  n6 -->|no| n8
  n4 -->|no| n6
  n3 --> n4
  n5 --> n9
  n7 --> n9
  n8 --> n9
  n11 -->|yes| n12
  n13 -->|yes| n14
  n12 --> n13
  n11 -->|no| n13
  n15 -->|yes| n16
  n15 -->|no| n17
  n14 --> n15
  n13 -->|no| n15
  n16 --> n18
  n17 --> n18
  n20 --> n21
  n19 -->|yes| n20
  n19 -->|no| n22
  n18 --> n19
  n10 -->|yes| n11
  n23 -->|yes| n24
  n24 --> n25
  n23 -->|no| n25
  n10 -->|no| n23
  n9 --> n10
  n21 --> n26
  n22 --> n26
  n25 --> n26
  classDef terminal fill:#e5f1ef,stroke:#0c4f4c,color:#083633
  class n1,n26 terminal
  classDef decision fill:#f8efd8,stroke:#8a5a12,color:#5a3808
  class n4,n6,n10,n11,n13,n15,n19,n23 decision
  classDef failNode fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class n22,n25 failNode`,
  },
  {
    id: "ggs-product-map",
    productId: "goliathgroundstation",
    group: "Architecture",
    title: "Ground-station product map and platform reuse",
    benefit:
      "Reuses GoliathApp for operator identity, campaigns, and RBAC while keeping a dedicated real-time OPC UA gateway for telemetry fan-out.",
    sourceDoc: "docs/conversion-plan.md",
    sourceUrl: "https://github.com/Goliath-Research/GoliathGroundStation/blob/main/docs/conversion-plan.md",
    mermaid: `flowchart TB
  web["GoliathWeb / Academy\\nCatalog and customer-facing story"]
  ggs["GoliathGroundStation\\nCustom app: tenancy, config, campaigns"]
  app["GoliathApp\\nRBAC, portal shell, DomainPrograms"]
  bridge["Ground gateway (singleton)\\nIngest, decode, publish OPC UA"]
  codec["Codec / TMoIP utilities\\nStandalone like GoliathAlign / GoliathExtractor"]
  ui["Monitor stations (N)\\nLabVIEW and other OPC clients"]
  web -->|presents| ggs
  ggs -->|depends on| app
  ggs -->|operates| bridge
  ggs -->|uses| codec
  bridge -->|OPC publish| ui
  app -.->|identity / RBAC| ui`,
  },
  {
    id: "ggs-live-data-path",
    productId: "goliathgroundstation",
    group: "Telemetry Plane",
    title: "Single-publish live telemetry data path",
    benefit:
      "Decode umbilical and RF frames once at the singleton gateway and fan out to unlimited authorized monitor stations without duplicating ingest load.",
    sourceDoc: "docs/conversion-plan.md",
    sourceUrl: "https://github.com/Goliath-Research/GoliathGroundStation/blob/main/docs/conversion-plan.md",
    mermaid: `flowchart TB
  src(["Ingest sources\\nUmbilical poll · RF event"])
  gw["Singleton ground gateway\\nDecode → transform → publish"]
  opc["OPC UA variable bus\\nOne publish, many subscribers"]
  m1["Monitor station A\\nEngine bay variables"]
  m2["Monitor station B\\nVehicle / guidance"]
  mn["Monitor station N\\nIntegration / customer UI"]
  sec["GoliathApp RBAC\\nWho may subscribe / operate"]
  src -->|poll or event| gw
  gw -->|publish once| opc
  opc -->|subscribe| m1
  opc -->|subscribe| m2
  opc -->|subscribe| mn
  sec -.->|authorize| m1
  sec -.->|authorize| m2
  sec -.->|authorize| mn`,
  },
  {
    id: "ggs-opc-vs-workflows",
    productId: "goliathgroundstation",
    group: "Workflow Boundary",
    title: "Hard boundary: Real-time OPC control vs. DomainProgram workflows",
    benefit:
      "Keeps low-latency telemetry completely isolated from workflow orchestration so batch exports and campaign jobs never stall live monitoring.",
    sourceDoc: "docs/dual-activation-tier2.md",
    sourceUrl:
      "https://github.com/Goliath-Research/GoliathGroundStation/blob/main/docs/dual-activation-tier2.md",
    mermaid: `flowchart TB
  opc["Live OPC path\\n(gateway publish)"]
  edge["GGS batch edges\\nconfigurator · exporter · campaign API"]
  gw["goliath-gateway\\nwf.sp_ingest_event + optional NOTIFY"]
  bus["GoliathApp wake bus\\nPostgres LISTEN/NOTIFY"]
  w["Ground worker VM\\ncapabilities: ground.*"]
  claim["POST /v1/workers/tasks/request"]
  db[(PostgreSQL\\ntestlog + wf)]
  opc -.->|no wake/claim| opc
  edge -->|POST /v1/events or future start| gw
  gw --> bus
  bus --> w
  w --> claim
  claim --> gw
  w -->|ACTION handlers| db`,
  },
];

export function diagramsForProduct(productId: string): readonly AppDiagram[] {
  return ALL_DIAGRAMS.filter((diagram) => diagram.productId === productId);
}

export function featuredDiagramsById(ids: readonly string[]): AppDiagram[] {
  const byId = new Map(ALL_DIAGRAMS.map((diagram) => [diagram.id, diagram]));
  const result: AppDiagram[] = [];
  for (const id of ids) {
    const match = byId.get(id);
    if (match) result.push(match);
  }
  return result;
}
