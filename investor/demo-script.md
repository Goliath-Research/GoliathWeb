# Goliath Research — 2-minute investor demo script

Date: 29 December 2026  
Presenter: David Izada Rodriguez  
Length: 2:00 recorded. A 6-minute live meeting version follows.  
Hosts: [omics.goliathresearch.com](https://omics.goliathresearch.com) · [www.goliathresearch.com](https://www.goliathresearch.com)

## What this demo proves

1. Sample Preparation Flow is running software, with studies, runs, alignments, and an operations dashboard on the live Omics host.
2. The aligner is a swappable worker capability. The documented portal canary used Clara `fq2bam_meth`. The 19 December AMD report shows the same method class on GoliathAlign.
3. Modular’s 15 December hardware plugins are the reason that capability can follow new accelerators without rewriting the lab graph.

## What this demo must not say

- “HIPAA compliant” or “HIPAA certified.” Say “HIPAA-ready architecture” or “HIPAA-aligned technical safeguards.”
- A full-sample 53M-read WGS speedup versus Clara. The verified speedups are **1.52× versus 24-thread BWA-MEM on the mapping stage** (AMD Radeon 890M) and **15.5 s vs. 158.8 s on simulated 100k-pair WGBS** (NVIDIA A100 `dd9e7aa`). Full 53.3M `parabricks_sample` is `346.0 s` map / `516.6 s` wrapper (incl. `~170.6 s` `samtools stats`) vs. Clara `152–255 s`.
- That Qualcomm Cloud AI 100 or Dragonfly has been benchmarked. Say `dragonfly` is now an auto-detect candidate and waits on hardware.
- That Crop, Factory, or Realty are live products.
- Any patient name, MRN, date of birth, or raw FASTQ content. The safe on-screen example is the public canary: Study 79, accession `SRR28293403`, sample code `3311`.

Study 79 (`SamplePrep_e2e_clara_linear_canary`) is a **Clara linear canary**, not a GoliathAlign run. Narrate it as the governed SamplePrep record. Cut to the AMD report for the Mojo aligner. If a completed `align.linear.mojo` study is in the portal by recording day, use that study instead and say the engine name that the Alignment results column actually shows.

## Pre-record checklist

- Sign in at `https://omics.goliathresearch.com` with the Microsoft operator account **before** you press record. Confirm the session is the production scope that contains Study 79.
- Switch to an operator role that can read studies and dashboards. Crop or avoid lingering on `god_architect` in the header.
- Open these tabs and leave them loaded:
  1. `https://omics.goliathresearch.com/app/views/dashboards` → Omics operations
  2. `https://omics.goliathresearch.com/app/entities/omics/study/79`
  3. A still of the 19 December AMD result (the mapped-rate table, or a terminal showing `99.14%` mapped and `map_wall_s 20.48`)
  4. `https://www.goliathresearch.com` only if you want a 3-second company card. Skip it if time is tight.
- Browser zoom 110%. Hide bookmarks. Close mail, chat, and any window with credentials.
- Record 1920×1080, 30 fps. Cursor large. No background music under the numbers.
- Rehearse once with a timer. The cut points below assume you do not click around searching.

## 2:00 shot list

| Time | On screen | Say |
|---|---|---|
| 0:00–0:12 | Title card, or the Omics host already signed in. | “Goliath Research builds the infrastructure a genomics lab needs when the work has to be audited. The product is the Sample Preparation Flow: raw reads in, QC-gated methylation matrices out.” |
| 0:12–0:28 | Omics operations dashboard. Pause on Studies by state and Recent alignment results by engine. | “This is the live operator portal. One published study, six sequencing runs, six alignment results. The engine on this canary is Clara Parabricks. The workflow, the audit record, and the QC gates are ours.” |
| 0:28–0:48 | Study 79 detail. Point at status `published`, run count 6, then the Alignment results tab. | “Every sample is a typed workflow in PostgreSQL. Align, alignment QC, extract, extraction QC. A sample that fails a gate is quarantined. It does not enter the cohort. The BAM stays on the worker that aligned it. Shared storage gets the matrices.” |
| 0:48–1:05 | Stay on one alignment row. Point at `sample.parabricks_fq2bam` and the local BAM path under `/tmp/methyl-pb`. | “Switching the aligner is a procedure flag, not a new pipeline. The same node runs GoliathAlign when the engine is set to Mojo. QC, fragmentomics, extraction, and the study record do not change.” |
| 1:05–1:32 | Cut to the AMD report still. Highlight mapped rate, Spearman, 1.52×, and GATK mate-flag 0. | “GoliathAlign is written in Mojo against one device interface. On 19 December, on an integrated AMD GPU Clara cannot use, two hundred thousand reads against full GRCh38 mapped at 99.14 percent versus 99.67 for 24-thread BWA-MEM. Chromosome correlation was 1.00. The mapping stage was one and a half times faster. The full 53 million read sample completed, extraction of all 24 chromosomes took 18 seconds, and GATK mate-strand errors went from 26 million to zero.” |
| 1:32–1:48 | Same still, or a one-line device list: CPU, NVIDIA, AMD. | “On 15 December Modular published hardware plugins for Qualcomm’s datacenter accelerators, with source. Our kernels already dispatch through that interface. NVIDIA, AMD, and CPU are tested. The next accelerator is a worker target, not a rewrite.” |
| 1:48–2:00 | Return to the Omics dashboard, or a closing card with the ask placeholder. | “FDA approved the first multi-cancer methylation blood test on 15 December. Sensitivity was about one in three cancers. Labs need better extraction and QC infrastructure to close that gap. That is what we are raising to put into paying pilots. Goliath Research, Winter Haven.” |

Stop at 2:00 even if a sentence remains. Do not add a Clara multiplier in the edit.

## On-screen captions

Use these exact lines, not paraphrases, if you burn captions:

1. Sample Preparation Flow — live on omics.goliathresearch.com
2. Two QC gates. Failed samples stay out of the cohort.
3. Aligner is a worker capability: Clara on this canary, GoliathAlign on the same node.
4. AMD Radeon 890M, 19 Dec 2026: 99.14% mapped · Spearman 1.000 · 1.52× vs 24-thread BWA-MEM
5. Full sample: 53.3 million reads, exit 0. Extractor: 24 chromosomes in 17.9 s. GATK mate-strand errors: 0.
6. Tested: CPU, NVIDIA, AMD. MAX plugins wired, including Qualcomm, not yet hardware-tested.
7. HIPAA-ready architecture. Not a compliance certification.
8. Raising [AMOUNT] pre-seed · Winter Haven, Florida

## 6-minute live meeting

Use this when an investor is on the call and can ask questions. Keep the same claims.

| Time | Do | Say |
|---|---|---|
| 0:00–0:40 | Omics operations dashboard. | Same opening as the video. Name the study as a Clara canary so nobody thinks the engine column is GoliathAlign. |
| 0:40–1:30 | Study 79 → Alignment results. Open one result. | Walk download → align → QC → extract → archive in one sentence per step. Point at the local BAM path as the privacy and I/O control. |
| 1:30–2:20 | Workflows → Domain programs, or the study’s record actions. Do not click `request_study_start`. | “These actions are methods on the study. The graph is compiled into the database. Workers claim tasks through the gateway. They never open PostgreSQL.” |
| 2:20–3:20 | A100 `dd9e7aa` &amp; AMD reports. | “On 29 December on NVIDIA A100, `GoliathAlign dd9e7aa` matched Clara on WGBS methylation accuracy (CpG β RMSE `0.0782` vs `0.0773`), beat Clara on `MAPQ 60` error (`0.267%` vs `1.629%`), adapter clipping (`91.17%` vs `75.39%`), and `NM` compliance (`100%` exact and `0` GATK STRICT errors, whereas Clara fails all three datasets on `INVALID_TAG_NM`: `3.46M`, `190k`, and `4.01M`). Small WGBS ran in `15.5 s` vs `158.8 s`. On full 53.3M WGS, AMD v2 finished in `53m 45s` (`113.66 s` BAM gather, 25.15× faster) and A100 finished `map 346.0 s` / `sort 9.94 s` / `libdeflate BGZF 20.69 s` (`516.6 s` with QC vs Clara `152–255 s`), with cross-chr mates cut 40% to `78.7k` (Clara `27.3k`). Modular is also adding plugins for **Apple Metal, AWS Trainium, Google TPU, and Broadcom**.” |
| 3:20–4:10 | If asked about other assays, stay in the portal nav: Samples, then mention RNA, proteomics, and Nanopore as additional SamplePrep programs. Do not open unfinished screens. | “Methylation is the wedge. The same platform runs EM-Seq, RNA-seq, proteomics, and a Nanopore bacterial methylome path. That last one is the DHS proposal.” |
| 4:10–5:00 | Galleri, only if they ask about market. | “FDA approved Galleri on 15 December. 35 percent and 31.6 percent sensitivity. We do not sell a cancer test. We sell the picks and shovels: extraction, fragmentomics, and an audit record.” |
| 5:00–6:00 | Close on the ask. | Two paying pilots, HIPAA-aligned deployment, close remaining full-WGS throughput & cross-chr mate gaps, 18 months, plus SBIR. Offer the one-page outline. |

## If something fails

- **Login wall.** Do not type a password on camera. Cut to the 15 December operator-guide stills in `GoliathOmics/docs/images/operator-guide/` (`13-dashboard-omics-ops.png`, `03-study-detail.png`) and say they were captured on the production host.
- **Study 79 missing.** Use the newest published SamplePrep study whose sample codes are public or synthetic. Read the aligner action from the screen before you name the engine.
- **Investor asks for a live alignment.** Decline. Even after the 25.15× parallel BAM gather speedup, the full 53.3 million read AMD v2 run took 53m 45s (3,225.37 s). Offer the completed BAM metrics, GATK mate-flag result, and extractor timing instead.
- **Investor asks about HIPAA.** “The technical safeguards are in the product. Compliance also requires policies, training, BAAs, and the gated rollout. We do not process identifiable patient data until that is done.”

## B-roll to shoot once and reuse

- 5 seconds of the signed-in header: GoliathOmics, your name, active role.
- 8 seconds scrolling the Omics operations widgets, no mouse hunting.
- 8 seconds on Study 79 attributes and the alignment table.
- 10 seconds on the AMD report with the three numbers already highlighted.
- 4 seconds of a closing card: company, city, email, raise placeholder.

Edit in that order. The narration above is written to this picture order.
