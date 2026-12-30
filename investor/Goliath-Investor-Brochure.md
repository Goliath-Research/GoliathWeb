# Goliath Research Inc. — Pre-Seed Investor Brochure

**Regulated multi-omics infrastructure on a reusable, database-governed platform — powered by a hardware-portable Mojo 1.4 aligner and zero-secret containers.**

*Release 2026.12.29 · 30 December 2026 · Winter Haven, Florida · David Izada Rodriguez, President (`davidizadar@goliathresearch.com`) · Florida profit corporation (filed 2021)*

| Round & Horizon | Use of Funds (18 Months) | Live Host & Walkthrough |
| --- | --- | --- |
| **Pre-Seed · 18-Month Runway** | Two paying genomics pilots, HIPAA-aligned SaaS rollout, close remaining full-WGS throughput & cross-chr mate gaps | `omics.goliathresearch.com` · `davidizadar@goliathresearch.com` |

---

## 1. The Problem & Market Catalyst

Regulated methylation, RNA-seq, and proteomics labs still stitch together fragile shell scripts on proprietary, single-vendor GPU stacks. To survive regulatory review, they need **frozen configurations, deterministic QC gates, verifiable provenance, and full audit trails** — yet the dominant linear bisulfite engine in NVIDIA shops (Clara Parabricks `fq2bam_meth`) is proprietary and locked to NVIDIA GPUs.

**Why now:**
- **15 Dec 2026 — FDA approved GRAIL Galleri** (PMA, adults 50+, cfDNA methylation), reporting **35%** sensitivity in PATHFINDER 2 and **31.6%** in NHS-Galleri. Goliath does not sell another black-box cancer test; we sell the **extraction, fragmentomics, QC, and governance infrastructure** labs need to close that sensitivity gap.
- **15 Dec 2026 — Modular published MAX hardware plugins** (including Qualcomm Cloud AI 100 Ultra and Dragonfly AI 200 source), turning single-source GPU kernels into a multi-accelerator compute wedge without rewriting the workflow graph.
- **Active non-dilutive pipeline:** NIH/NCI SBIR Phase I submitted **18 Dec 2026** (`GRANT14839991`); DHS SBIR bacterial-origin proposal via direct methylome sequencing due **20 Jan 2027**.

---

## 2. GoliathApp–Omics Workspace Architecture

**GoliathApp** is a domain-agnostic, database-governed enterprise core. **GoliathOmics** is its production genomics vertical — calling standalone MIT-licensed compute tools (**GoliathAlign** and **GoliathExtractor**) through typed worker capabilities, with zero domain leakage back into the core.

```mermaid
flowchart TB
    w_Web["GoliathWeb External Portals (app / omics.goliathresearch.com)"]
    subgraph w_Core["GoliathApp - Reusable DB-Governed Core"]
        w_Meta["Meta Object Model and RBAC"]
        w_Comp["DomainProgram Compiler"]
        w_WF["PostgreSQL 19 Workflow Engine (44 Compiled Workflows)"]
        w_GW["REST Gateway (Workers Never Open DB)"]
    end
    subgraph w_Vert["Applications on the Platform"]
        w_Omics["GoliathOmics (Production Genomics)"]
        w_GS["GroundStation (2nd Validation App)"]
        w_Plan["Planned (Not Live): Crop, Factory, Realty"]
    end
    subgraph w_Tools["Standalone MIT Compute and Enablement"]
        w_Align["GoliathAlign (Mojo 1.4 / MAX 27.1)"]
        w_Ext["GoliathExtractor (C / HTSlib / Zstd HDF5)"]
        w_Course["GoliathApp-Enterprise-Concepts & Genomics-with-GoliathOmics Courses"]
    end

    w_Web --> w_Meta
    w_Web --> w_Comp
    w_Meta --> w_WF
    w_Comp --> w_WF
    w_WF --> w_GW
    w_WF --> w_Omics
    w_WF --> w_GS
    w_WF -.-> w_Plan
    w_GW --> w_Align
    w_GW --> w_Ext
    w_Omics --> w_Course
```

- **Strict separation:** `GoliathApp` contains zero genomics types; `GoliathAlign` and `GoliathExtractor` carry zero references to `GoliathApp` or `GoliathOmics`.
- **Single-platform leverage:** New regulated verticals reuse RBAC, Meta modeling, auditing, encryption, and workflow orchestration out of the box.

---

## 3. Governed SamplePrep & Discovery Pipeline

Every sample enters a typed, PostgreSQL-compiled **SamplePrep** workflow. Configurations and QC baselines are frozen at run start; **failed samples are quarantined before they can contaminate downstream cohorts**.

```mermaid
flowchart LR
    p_In["Reads (FASTQ, POD5, FAST5)"] --> p_Aln["Swappable Aligners (GoliathAlign Default, Clara Optional, Giraffe, LongRead)"]
    p_Aln --> p_QC1["Alignment QC Gate (Pass / Trim / Quarantine)"]
    p_QC1 --> p_Frag["Optional cfDNA Fragmentomics"]
    p_Frag --> p_Ext["GoliathExtractor (MethylDackel Origin + QC + mod-bam)"]
    p_Ext --> p_QC2["Extraction QC Gate"]
    p_QC2 --> p_H5["Zstd HDF5 Matrices and QC JSON"]
    p_H5 --> p_ML["Discovery and SaMD Validation (Stability, Freeze, skops / JSON+NPZ)"]
```

- **Worker-local scratch (HIPAA `O6`):** Multi-GB intermediate BAM files stay strictly on local worker disk from alignment through extraction and cleanup — shared storage receives only compact Zstd HDF5 matrices, sidecars, and QC JSON.
- **Native `GoliathExtractor`:** Originated from MethylDackel and substantially extended with QC statistics, coordinate mate clipping, auto-detected Zstd HDF5 (`libH5Zzstd.so`, no `HDF5_PLUGIN_PATH` required), and direct HTSlib `--mod-bam` gDNA extraction (`4mC`, `5mC`, `6mA`, `5hmC`).
- **Multi-assay & multi-chemistry:** Process packs cover EM-Seq, WGBS, epi-GBS, RNA-seq, proteomics, and Nanopore native bacterial methylomes — converging older R9.4.1 FAST5 and current R10.4.1 POD5 reads through the same SamplePrep path.
- **Hardened ML lifecycle:** Monte Carlo stability selection, panel freeze, holdout validation, and blind prediction using **SHA-256-verified, zero-pickle JSON+NPZ and allow-list-checked `skops` models** (replacing unsafe `pickle`/`joblib` deserialization).

---

## 4. Verified Compute & Multi-Accelerator Wedge

Because the SamplePrep graph treats alignment as a **swappable worker capability**, switching from Clara Parabricks to Mojo or targeting a new accelerator changes one runtime flag — never the lab workflow, QC gates, or audit trail.

| Benchmark / Capability | Verified Result (19–29 Dec 2026) |
| --- | --- |
| **A100 `dd9e7aa` vs. Clara — Simulated WGBS** *(100k pairs, `wgbs_mode=1`)* | **`15.5 s`** vs. Clara **`158.8 s`** · CpG β RMSE **`0.0782`** (`r=0.9763`, Clara `0.0773`) · **`MAPQ 60` err `0.267%`** (Clara `1.629%`) · indel op **`92.65%`** · adapter clip **`91.17%`** (Clara `75.39%`) · **`100%` NM exact** (Clara `0.004%`) |
| **A100 `dd9e7aa` — Full 53.3M `parabricks_sample`** *(non-WGBS)* | `map_wall_s=346.0 s`, `sort_markdup_s=9.94 s`, `gather_bgzf_s=20.69 s` (`516.6 s` wrapper incl. `~170.6 s` `samtools stats` vs. Clara `152–255 s`) · `99.51%` mapped · cross-chr **`78,698 / 55,364`** (Clara `27,338 / 19,404`) |
| **A100 `dd9e7aa` — Real WGBS `SRR28293403`** *(4M reads, `wgbs_mode=1`)* | **`93.4 s`** (down from `150.7 s`) · `98.20%` mapped · `95.30%` proper pair (Clara `99.96% / 99.27%`) · cross-chr **`90,760 / 41,016`** |
| **Linear parity vs. 24-thread BWA-MEM** *(AMD Radeon 890M, full GRCh38, 200k reads)* | **99.14%** mapped vs. 99.67% · **Spearman 1.000** · **1.52× faster** mapping stage |
| **Full 53.3M-read v2 sample** *(AMD Radeon 890M, GRCh38)* | **53m 45s** (`3,225.37 s`), down from 1 h 41 min · BAM gather **25.15× faster** (`2,858.63 s → 113.66 s`) |
| **GoliathExtractor (24 chromosomes) & GATK** | **17.93 s** across full human set · **0 `GATK STRICT` errors** (A100 `4.6.1.0` & AMD `4.7.0.0`); Clara fails all 3 datasets on `INVALID_TAG_NM` |
| **Nanopore bacterial methylome** *(1.6 GB `LAB_MG1655_WT_5kHz`)* | **4/4 exact canonical *E. coli* K-12 MG1655 motifs** (`5mC:CCWGG`, `m6A:GATC`, bipartite EcoKI) · **0 `m4C` false positives** |
| **Hardware coverage** | **Tested:** CPU (`x86_64` / `arm64`), NVIDIA CUDA (`sm_80`), AMD ROCm/HIP (`gfx1150`). **Modular plugins wired/awaiting hardware:** Qualcomm/Dragonfly, Apple Metal, AWS Trainium, Google TPU, Broadcom. |

> *Honest benchmark boundary:* `GoliathAlign` (`engine="mojo"`, default in `GoliathOmics`) matches Clara on WGBS methylation accuracy and beats Clara on recall, adapter clipping, `MAPQ 60` calibration, `GATK STRICT` compliance, small/medium wall time, and multi-vendor portability. Open trade-offs: 53M-read full-WGS raw throughput (`346 s` map / `516.6 s` wrapper vs. Clara `152–255 s`), cross-chr mates (`78.7k` vs. `27.3k`), and noisy real-WGBS pairing (`95.3%` vs. `99.3%`). No benchmark on Qualcomm/Metal/Trainium/TPU/Broadcom hardware is claimed yet.

---

## 5. Zero-Secret Security & Multi-Platform Container Stack

The entire platform now deploys from **composable Docker Compose profiles** (`control-plane`, optional pinned **PostgreSQL 19** or managed Neon, and `worker`) with a **single public multi-arch `ubuntu:26.04` worker image** (`ghcr.io/goliath-research/goliath-worker:latest`, `linux/amd64` + `linux/arm64`, non-root `UID 10001`, **prebuilt AOT Mojo binaries** for `x86-64-v3`/`arm64`, `nvidia-sm_80`/`89`/`90`, and `amdgpu-gfx942`/`1150` — **zero `pixi` or compiler at runtime**, `sshd` disabled by default, no nested Docker, and zero Clara bundled). The live separated test deployment runs dedicated `ubuntu:26.04` `goliath-gateway` (`gateway.goliathresearch.com`, nginx + Let's Encrypt) + `goliath-openbao-1` issuing short-lived Neon `GoliathOmics_v2` logins.

```mermaid
flowchart LR
    s_User["Operator / Researcher"] --> s_Caddy["Caddy TLS (16MB Body Cap)"]
    s_Caddy --> s_Portal["Portal (Non-Root, CSP, CSRF, Rate Limit)"]
    s_Worker["Worker Container (linux/amd64 + arm64, UID 10001)"] --> s_GW["REST Gateway (4MB Cap, Rate Limit, No DB on Worker)"]
    s_Portal --> s_Bao["OpenBao goliath-openbao-1 (TLS 1.3 + mTLS Vault)"]
    s_GW --> s_Bao
    s_Portal --> s_DB["PostgreSQL 19 (TLS, SCRAM, RLS, SHA-256 Ledgers)"]
    s_GW --> s_DB
    s_Worker --> s_Pub["goliath-omics (Non-PHI Genomes / Deliverables)"]
    s_Worker --> s_Phi["goliath-omics-phi (Sealed PHI, GLTHENC1)"]
```

- **Just-in-time OpenBao secret lifecycle:** Static DB passwords and S3 keys never live in Compose files, `.env`, or worker containers. Secrets are **encrypted in DB → moved to `goliath-openbao-1` → referenced by vault path only → fetched, used in memory, and discarded/revoked**.
- **Dual bucket isolation:** Non-PHI references/deliverables route to `goliath-omics`; sample PHI routes exclusively to sealed `goliath-omics-phi` with streaming **chunked AES-256-GCM (`GLTHENC1`)** client-side encryption bound to task leases.
- **Defense-in-depth:** Fail-closed **PostgreSQL Row-Level Security (RLS)** on platform and clinical tables, `SECURITY DEFINER` `search_path` hygiene, `cfg.credential` plaintext-refusal trigger, hash-chained audit ledgers with external vault anchors, `no-new-privileges` + `cap_drop: [ALL]` + `read_only` control-plane containers, and SHA-256-verified `skops`/JSON+NPZ models.

> **Security disclosure:** GoliathApp and GoliathOmics are **built with HIPAA-aligned technical safeguards** (`HIPAA-ready architecture`), **not a HIPAA compliance claim or certification**. Processing real identifiable patient data waits on completing the gated production rollout plus organizational and legal controls: written risk analysis, HIPAA policies/officers, workforce training, signed BAAs/DUAs, and Expert Determination.

---

## 6. Business Model, Team & Pre-Seed Ask

- **Business model:** MIT open-core software (Goliath retains copyright and operated hosts) monetized via **managed SaaS, enterprise/on-prem licensing, paid disease/assay process packs, and avocational open courses** (`GoliathApp-Enterprise-Concepts` & `Genomics-with-GoliathOmics`).
- **Team:**
  - **David Izada Rodriguez** — President & Founder. 40+ years mission-critical systems; built GOLIATH 4GL (1986), Epimethyl Analytics R&D infrastructure (2024–2026), and NVIDIA/AMD GPU kernels.
  - **Dr. Gladys Casas Cardoso** — Ph.D., Mathematics / Statistics / ML; 13 peer-reviewed publications.
  - **Dr. Inty Sáez Mosquera** — Ph.D., Business Informatics; part-time Senior Software Engineer and GoliathApp collaborator since 2021.
- **Traction & pipeline:** Public GitHub stack; live portal at `omics.goliathresearch.com`; active partner conversations with Moffitt / Speros, mid-tier diagnostics, and Florida agriculture/manufacturing.
- **The ask:** **Pre-seed financing** for an **18-month runway** to close two paying genomics pilots, complete the HIPAA-aligned production rollout, and close the remaining full-WGS throughput & cross-chr mate gap on our published Clara Parabricks vs. GoliathAlign benchmarks (alongside non-dilutive SBIR awards). Request deck details and a live walkthrough at `davidizadar@goliathresearch.com`.

---

*Sources: FDA press announcement (15 Dec 2026); modular.com/blog (15 Dec 2026); GoliathAlign AMD Radeon 890M (`gfx1150`, 19–28 Dec 2026) and NVIDIA A100-SXM4-80GB (`dd9e7aa`, 29 Dec 2026) parity reports.*
