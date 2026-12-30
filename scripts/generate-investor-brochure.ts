import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  A100_BENCHMARK_COMMIT,
  INVESTOR_KPIS,
  RELEASE_VERSION,
  WORKFLOW_COUNT,
} from "../sites/www/src/lib/facts.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outPath = join(root, "investor", "brochure.html");

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const computeKpis = INVESTOR_KPIS.slice(0, 4);
const kpiSubtitles: readonly string[] = [
  "vs. 158.8 s Clara (10.2× faster)",
  "Matches Clara 0.0773 (r=0.9763)",
  "6.1× cleaner than Clara (1.629%)",
  "100.00% exact NM tags",
];

const kpiCardsHtml = computeKpis
  .map(
    (kpi, idx) =>
      `  <div class="kpi"><span class="num">${escapeHtml(kpi.value)}</span><span class="lbl"><strong>${escapeHtml(kpi.label)}</strong><br />${escapeHtml(kpiSubtitles[idx] ?? "")}</span></div>`,
  )
  .join("\n");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Goliath Research Inc. — Pre-Seed Investor Brochure</title>
<style>
  @page { size: letter; margin: 0.30in 0.36in 0.25in 0.36in; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; color-scheme: light; }
  body {
    font-family: "Segoe UI", Calibri, -apple-system, BlinkMacSystemFont, Arial, sans-serif;
    color: #1a2330;
    font-size: 8.8pt;
    line-height: 1.28;
    max-width: 8.5in;
    margin: 0 auto;
    padding: 0.25in 0.3in;
  }
  @media print {
    body { max-width: none; padding: 0; }
    .page-break { break-before: page; page-break-before: always; }
    .no-break { break-inside: avoid; page-break-inside: avoid; }
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    border-bottom: 3px solid #0c4f4c;
    padding-bottom: 6px;
    margin-bottom: 8px;
  }
  .brand h1 {
    font-family: Georgia, Cambria, "Times New Roman", serif;
    font-size: 18.5pt;
    line-height: 1;
    margin: 0;
    color: #083633;
    letter-spacing: -0.01em;
  }
  .brand .sub {
    margin: 3px 0 0;
    font-size: 8.8pt;
    color: #5c6570;
  }
  .meta {
    text-align: right;
    font-size: 7.9pt;
    color: #46515e;
    line-height: 1.32;
  }
  .lede {
    background: linear-gradient(110deg, #083633 0%, #0c4f4c 100%);
    color: #f6f3ec;
    padding: 7px 11px;
    border-radius: 5px;
    font-size: 9.5pt;
    line-height: 1.3;
    margin: 0 0 8px;
  }
  .askbar {
    display: grid;
    grid-template-columns: 1fr 1.7fr 1.1fr;
    gap: 8px;
    margin-bottom: 8px;
  }
  .askbar div {
    background: #f7f3eb;
    border: 1px solid #ddd4c6;
    border-left: 3.5px solid #0c4f4c;
    padding: 5px 8px;
    border-radius: 0 4px 4px 0;
  }
  .askbar strong {
    display: block;
    font-size: 7.1pt;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #5c6570;
    margin-bottom: 1px;
  }
  .askbar span { font-size: 8.7pt; font-weight: 700; color: #083633; }
  .kpi-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 7px;
    margin: 5px 0 7px;
  }
  .kpi {
    background: #f7f3eb;
    border: 1px solid #ddd4c6;
    border-top: 2.8px solid #0c4f4c;
    border-radius: 4px;
    padding: 5px 6px;
    text-align: center;
  }
  .kpi .num {
    display: block;
    font-family: Georgia, Cambria, "Times New Roman", serif;
    font-size: 13pt;
    font-weight: 700;
    color: #083633;
    line-height: 1.12;
  }
  .kpi .lbl {
    display: block;
    font-size: 7pt;
    color: #4a5562;
    margin-top: 2px;
    line-height: 1.2;
  }
  h2 {
    font-family: Georgia, Cambria, "Times New Roman", serif;
    font-size: 10.1pt;
    margin: 5.5px 0 2.5px;
    color: #083633;
    border-bottom: 1.2px solid #d5cbb9;
    padding-bottom: 1.5px;
    letter-spacing: -0.005em;
  }
  h3 {
    font-size: 8.6pt;
    margin: 3.5px 0 1.5px;
    color: #0c4f4c;
  }
  p { margin: 0 0 3px; }
  ul { margin: 1.5px 0 2.5px 1.1em; padding: 0; }
  li { margin: 0 0 1.3px; }
  code {
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 0.9em;
    background: #f3efe6;
    padding: 0 2px;
    border-radius: 2px;
  }
  .cols-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .diagram-box {
    border: 1px solid #ddd4c6;
    background: #fffcf8;
    border-radius: 5px;
    padding: 5px 6px;
    margin: 4px 0 6px;
    text-align: center;
  }
  .diagram-box .cap {
    font-size: 7.4pt;
    color: #083633;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    text-align: left;
    margin-bottom: 2px;
  }
  .mermaid {
    display: flex;
    justify-content: center;
    font-size: 8px;
    margin: 0;
  }
  .mermaid svg {
    max-width: 100%;
    height: auto;
    max-height: 2.25in;
  }
  .diagram-sm .mermaid svg {
    max-height: 1.45in;
  }
  .diagram-md .mermaid svg {
    max-height: 1.44in;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 3px 0 5px;
    font-size: 7.9pt;
  }
  th, td {
    text-align: left;
    padding: 2.8px 5.5px;
    border-bottom: 1px solid #e4ddd0;
    vertical-align: top;
  }
  th {
    background: #e5f1ef;
    color: #083633;
    font-weight: 700;
  }
  .delta {
    display: inline-block;
    background: #e5f1ef;
    color: #083633;
    font-size: 6.9pt;
    font-weight: 700;
    padding: 0.5px 4px;
    border-radius: 8px;
    white-space: nowrap;
  }
  .callout {
    background: #e5f1ef;
    border-left: 3.5px solid #0c4f4c;
    padding: 4px 7.5px;
    font-size: 7.8pt;
    color: #143331;
    margin: 3.5px 0 4px;
    border-radius: 0 4px 4px 0;
  }
  .warn {
    background: #f8efd8;
    border-left: 3.5px solid #8a5a12;
    padding: 3.5px 7.5px;
    font-size: 7.5pt;
    color: #4d350f;
    margin: 3px 0 4px;
    border-radius: 0 4px 4px 0;
  }
  .pill {
    display: inline-block;
    background: #e5f1ef;
    color: #083633;
    font-size: 7pt;
    font-weight: 700;
    padding: 0.5px 4.5px;
    border-radius: 10px;
    margin-right: 2px;
  }
  footer {
    margin-top: 4px;
    padding-top: 3px;
    border-top: 1px solid #d5cbb9;
    font-size: 7.1pt;
    color: #5c6570;
    display: flex;
    justify-content: space-between;
    gap: 10px;
  }
  .p2-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    border-bottom: 2px solid #0c4f4c;
    padding-bottom: 3px;
    margin-bottom: 6px;
  }
  .p2-header strong {
    font-family: Georgia, Cambria, "Times New Roman", serif;
    font-size: 11pt;
    color: #083633;
  }
  .p2-header span { font-size: 7.8pt; color: #5c6570; }
</style>
</head>
<body>

<!-- ============================ PAGE 1 ============================ -->
<header>
  <div class="brand">
    <h1>Goliath Research Inc.</h1>
    <p class="sub">Pre-Seed Investor Brochure · GoliathApp &amp; GoliathOmics · Release ${RELEASE_VERSION} · 30 December 2026</p>
  </div>
  <div class="meta">
    David Izada Rodriguez, President<br />
    davidizadar@goliathresearch.com<br />
    Winter Haven, FL · Profit Corp. (filed 2021)
  </div>
</header>

<p class="lede">Regulated multi-omics infrastructure built on a reusable, database-governed enterprise platform — powered by a hardware-portable Mojo 1.4 aligner and zero-secret containers.</p>

<div class="askbar">
  <div><strong>Round &amp; Horizon</strong><span>Pre-Seed · 18-Month Runway</span></div>
  <div><strong>18-Month Milestones</strong><span>2 paying pilots · HIPAA-aligned SaaS · Close WGS throughput &amp; pairing gap</span></div>
  <div><strong>Live Host &amp; Walkthrough</strong><span>omics.goliathresearch.com</span></div>
</div>

<div class="cols-2">
  <div>
    <h2>1. Problem &amp; Market Catalyst</h2>
    <p>Regulated methylation, RNA-seq, and proteomics labs still rely on fragile scripts and proprietary, single-vendor GPU stacks. The incumbent linear bisulfite engine (Clara Parabricks <em>fq2bam_meth</em>) is closed and NVIDIA-only.</p>
    <ul>
      <li><strong>FDA Galleri approval (15 Dec 2026):</strong> First cfDNA methylation screening test (PMA, 50+), with <strong>35%</strong> (PATHFINDER 2) and <strong>31.6%</strong> (NHS-Galleri) sensitivity. Goliath sells the <em>extraction, fragmentomics, and QC infrastructure</em> to close that gap.</li>
      <li><strong>Modular MAX plugins (15 Dec 2026):</strong> Open hardware plugins (incl. Qualcomm Cloud AI 100 Ultra &amp; Dragonfly AI 200) let one Mojo codebase target emerging accelerators.</li>
      <li><strong>Non-dilutive pipeline:</strong> NIH/NCI SBIR Phase I submitted 18 Dec 2026 (<code>GRANT14839991</code>); DHS SBIR bacterial methylome proposal due 20 Jan 2027.</li>
    </ul>
  </div>
  <div>
    <h2>2. Reusable Platform Advantage</h2>
    <p><strong>GoliathApp</strong> keeps application logic in PostgreSQL 19: Meta object model, RBAC, DomainProgram compiler (<strong>${WORKFLOW_COUNT}</strong> compiled workflows), workflow engine, and REST gateway. Workers never open the database.</p>
    <ul>
      <li><strong>GoliathOmics</strong> is the production genomics vertical; <strong>GroundStation</strong> is the second validation app.</li>
      <li><strong>Strict decoupling:</strong> <code>GoliathApp</code> holds zero genomics types; <code>GoliathAlign</code> and <code>GoliathExtractor</code> are standalone MIT tools.</li>
      <li><strong>Zero vendor lock-in:</strong> Swapping aligners or accelerators changes one worker flag — never the lab graph, QC gates, or audit trail.</li>
      <li><strong>Planned (not live):</strong> Crop, Factory, and Realty verticals reuse the exact same platform core.</li>
    </ul>
  </div>
</div>

<div class="diagram-box no-break">
  <div class="cap">Figure 1 · GoliathApp–Omics Workspace Architecture</div>
  <pre class="mermaid">
flowchart TB
    w_Web["GoliathWeb Portals (app / omics.goliathresearch.com)"]
    subgraph w_Core["GoliathApp - Reusable DB-Governed Core"]
        w_Meta["Meta Model and RBAC"]
        w_Comp["DomainProgram Compiler"]
        w_WF["PostgreSQL 19 Workflow Engine"]
        w_GW["REST Gateway (No DB on Workers)"]
    end
    subgraph w_Vert["Applications on Platform"]
        w_Omics["GoliathOmics (Production Genomics)"]
        w_GS["GroundStation (2nd Validation App)"]
        w_Plan["Planned (Not Live): Crop, Factory, Realty"]
    end
    subgraph w_Tools["Standalone MIT Compute &amp; Academy Courses"]
        w_Align["GoliathAlign (Mojo 1.4 / MAX 27.1)"]
        w_Ext["GoliathExtractor (C / HTSlib / Zstd)"]
        w_Course["GoliathApp-Enterprise-Concepts &amp; <br/>Genomics-with-GoliathOmics"]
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
  </pre>
</div>

<h2>3. Governed SamplePrep &amp; Discovery Pipeline</h2>
<div class="diagram-box diagram-sm no-break">
  <div class="cap">Figure 2 · SamplePrep Flow: Raw Reads to Verified Models</div>
  <pre class="mermaid">
flowchart LR
    p_In["FASTQ / POD5 / FAST5"] --> p_Aln["Swappable Aligners (GoliathAlign Default · Clara Optional)"]
    p_Aln --> p_QC1["Align QC Gate"]
    p_QC1 --> p_Frag["cfDNA Fragmentomics"]
    p_Frag --> p_Ext["GoliathExtractor (QC + mod-bam)"]
    p_Ext --> p_QC2["Extract QC Gate"]
    p_QC2 --> p_H5["Zstd HDF5"]
    p_H5 --> p_ML["skops / JSON+NPZ Models"]
  </pre>
</div>

<div class="cols-2">
  <div>
    <ul>
      <li><strong>Two-gate discipline:</strong> Configs and QC baselines freeze at run start; recoverable reads trim-and-realign, failed samples stay quarantined out of cohorts.</li>
      <li><strong>Local BAM scratch (HIPAA <code>O6</code>):</strong> Multi-GB BAMs stay strictly on worker-local disk; shared storage receives compact Zstd HDF5 and QC JSON only.</li>
    </ul>
  </div>
  <div>
    <ul>
      <li><strong><code>GoliathExtractor</code>:</strong> Originated from MethylDackel; extended with QC stats, mate clipping, auto-detected <code>libH5Zzstd.so</code>, and native HTSlib <code>--mod-bam</code> gDNA (<code>4mC</code>, <code>5mC</code>, <code>6mA</code>, <code>5hmC</code>).</li>
      <li><strong>Multi-chemistry:</strong> EM-Seq, WGBS, epi-GBS, RNA-seq, proteomics, plus R9.4.1 FAST5 &amp; R10.4.1 POD5 Nanopore methylomes.</li>
    </ul>
  </div>
</div>

<footer>
  <span>Goliath Research Inc. · Page 1 of 2 · Public GitHub stack: github.com/Goliath-Research</span>
  <span>HIPAA-ready architecture (not a HIPAA compliance certification)</span>
</footer>

<!-- ============================ PAGE 2 ============================ -->
<div class="page-break"></div>

<div class="p2-header">
  <strong>Goliath Research Inc. — Compute Wedge, Security &amp; Pre-Seed Ask</strong>
  <span>Release ${RELEASE_VERSION} · 30 December 2026 · Page 2 of 2</span>
</div>

<h2>4. Verified Compute &amp; Multi-Accelerator Wedge</h2>
<div class="kpi-row no-break">
${kpiCardsHtml}
</div>

<table>
  <thead>
    <tr><th style="width:28%">Benchmark / Capability</th><th style="width:46%">Verified Result (19–29 Dec 2026)</th><th style="width:26%">Platform / Status</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>A100 <code>${A100_BENCHMARK_COMMIT}</code> vs. Clara (WGBS)</strong></td><td><strong>15.5 s</strong> vs. 158.8 s <span class="delta">10.2×</span> · CpG RMSE <strong>0.0782</strong> (0.0773) · indel <strong>92.65%</strong> (93.47%) · clip <strong>91.17%</strong> (75.39%) · <strong>100% NM</strong></td><td>A100-SXM4-80GB · 100k pairs</td></tr>
    <tr><td><strong>Full 53.3M <code>parabricks_sample</code></strong></td><td><code>map</code> <strong>346.0 s</strong> · <code>sort</code> <strong>9.94 s</strong> · <code>libdeflate</code> BGZF <strong>20.69 s</strong> · cross-chr <strong>78,698</strong> (down 39.7%) vs. Clara 27,338</td><td>A100 (516.6 s w/ QC vs. 152–255 s)</td></tr>
    <tr><td><strong>Real WGBS &amp; AMD <code>gfx1150</code></strong></td><td><code>SRR28293403</code>: <strong>93.4 s</strong>, 98.20% mapped, 95.30% proper pair · AMD 200k: 99.14% (1.52× vs. BWA) · 24-chr extract 17.93 s</td><td>A100 &amp; AMD Radeon 890M</td></tr>
    <tr><td><strong>Nanopore &amp; Accelerator coverage</strong></td><td><strong>4/4 <em>E. coli</em> K-12 motifs</strong> (0 <code>m4C</code> FP) · <span class="pill">Tested</span> CPU, NVIDIA, AMD · <span class="pill">Awaiting HW</span> Qualcomm, Metal, Trainium, TPU, Broadcom</td><td>Mojo 1.4 / MAX 27.1 · default in <code>GoliathOmics</code></td></tr>
  </tbody>
</table>

<h2>5. Zero-Secret Security &amp; Multi-Platform Deployment</h2>
<div class="diagram-box diagram-md no-break">
  <div class="cap">Figure 3 · Zero-Secret Container Stack (OpenBao TLS 1.3 + mTLS · Dual S3 Buckets · PG 19 RLS)</div>
  <pre class="mermaid">
flowchart LR
    s_User["Operator / Researcher"] --> s_Caddy["Caddy TLS (16MB Cap)"]
    s_Caddy --> s_Portal["Portal (Non-Root, CSP, CSRF)"]
    s_Worker["Worker (amd64+arm64, UID 10001)"] --> s_GW["REST Gateway (4MB Cap, Rate Limit)"]
    s_Portal --> s_Bao["OpenBao (TLS 1.3 + mTLS)"]
    s_GW --> s_Bao
    s_Portal --> s_DB["PostgreSQL 19 (TLS, SCRAM, RLS)"]
    s_GW --> s_DB
    s_Worker --> s_Pub["goliath-omics (Non-PHI)"]
    s_Worker --> s_Phi["goliath-omics-phi (GLTHENC1)"]
  </pre>
</div>

<div class="cols-2">
  <div>
    <h3>Unified Multi-Arch Worker &amp; Compose</h3>
    <ul>
      <li><strong>Single public <code>ubuntu:26.04</code> image</strong> (<code>goliath-worker:latest</code>, <code>linux/amd64</code> + <code>linux/arm64</code>): ships <strong>prebuilt AOT</strong> <code>GoliathAlign</code> (Mojo 1.4 / MAX 27.1 for <code>sm_80/89/90</code>, <code>gfx942/1150</code>, CPU — zero <code>pixi</code> or compiler at runtime), <code>GoliathExtractor</code> (Zstd), and Python 3.14 venv.</li>
      <li><strong>Composable profiles:</strong> <code>control-plane</code>, optional pinned <strong>PostgreSQL 19</strong> (or Neon), and <code>worker</code> with NVIDIA, AMD ROCm, and CPU overrides.</li>
      <li><strong>Hardened runtime:</strong> Non-root <code>UID 10001</code> (worker) &amp; <code>node</code> (portal), <code>no-new-privileges</code>, <code>cap_drop: [ALL]</code>, <code>read_only</code> control plane, no <code>sshd</code>, no nested Docker.</li>
    </ul>
  </div>
  <div>
    <h3>Secrets, PHI &amp; Model Integrity</h3>
    <ul>
      <li><strong>OpenBao just-in-time lifecycle:</strong> Encrypt in DB → vault in <code>goliath-openbao-1</code> → store vault refs only → fetch, use, discard/revoke. Zero static DB passwords or S3 keys in Compose/workers.</li>
      <li><strong>Dual bucket separation:</strong> Genomes/deliverables in <code>goliath-omics</code>; sample PHI exclusively in sealed <code>goliath-omics-phi</code> (<code>GLTHENC1</code> streaming AES-256-GCM).</li>
      <li><strong>Database &amp; ML guards:</strong> Fail-closed PostgreSQL RLS, <code>SECURITY DEFINER</code> <code>search_path</code>, <code>cfg.credential</code> plaintext-refusal trigger, hash-chained ledgers + vault anchors, CSP/CSRF/rate limits, and SHA-256-verified <strong>zero-pickle JSON+NPZ / <code>skops</code> models</strong>.</li>
    </ul>
  </div>
</div>

<div class="warn">
  <strong>HIPAA Disclosure:</strong> GoliathApp and GoliathOmics are <strong>built with HIPAA-aligned technical safeguards</strong> (not a HIPAA compliance claim or certification). Processing real identifiable patient data waits on completing the gated production rollout plus written risk analysis, policies/officers, workforce training, signed BAAs/DUAs, and Expert Determination.
</div>

<h2>6. Business Model, Team &amp; Pre-Seed Ask</h2>
<div class="cols-2">
  <div>
    <h3>Model &amp; Traction</h3>
    <ul>
      <li><strong>Open-core MIT stack:</strong> Goliath retains copyright and operated hosts; revenue from <strong>SaaS, enterprise/on-prem licensing, paid process packs, and avocational open courses</strong> (<code>GoliathApp-Enterprise-Concepts</code> &amp; <code>Genomics-with-GoliathOmics</code>).</li>
      <li><strong>Live &amp; partner pipeline:</strong> Live hosts at <code>app.goliathresearch.com</code>, <code>omics.goliathresearch.com</code>, and <code>gateway.goliathresearch.com</code>; active discussions with Moffitt / Speros, mid-tier diagnostics, and Florida agriculture/manufacturing.</li>
    </ul>
  </div>
  <div>
    <h3>Leadership Team</h3>
    <ul>
      <li><strong>David Izada Rodriguez</strong> — President. 40+ yrs mission-critical systems; GOLIATH 4GL (1986); Epimethyl Analytics R&amp;D (2024–2026); NVIDIA/AMD GPU kernels.</li>
      <li><strong>Dr. Gladys Casas Cardoso</strong> — Ph.D., Math / Statistics / ML; 13 peer-reviewed publications.</li>
      <li><strong>Dr. Inty Sáez Mosquera</strong> — Ph.D., Business Informatics; part-time Senior Software Engineer &amp; GoliathApp collaborator since 2021.</li>
    </ul>
  </div>
</div>

<div class="callout">
  <strong>Pre-Seed Ask — 18-Month Runway:</strong> Close two paying genomics pilots · complete HIPAA-aligned SaaS production rollout · close remaining full-WGS throughput &amp; cross-chr mate gaps on published Clara vs. GoliathAlign benchmarks · advance NIH/NCI &amp; DHS SBIR awards. Contact <strong>davidizadar@goliathresearch.com</strong> for financials and a live walkthrough.
</div>

<footer>
  <span>Goliath Research Inc. · Winter Haven, FL · Florida profit corporation (filed 2021) · davidizadar@goliathresearch.com</span>
  <span>Sources: FDA (15 Dec 2026) · modular.com/blog (15 Dec 2026) · AMD gfx1150 &amp; NVIDIA A100 ${A100_BENCHMARK_COMMIT} reports</span>
</footer>

<script type="module">
  import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    theme: "base",
    themeVariables: {
      fontFamily: "Segoe UI, Calibri, Arial, sans-serif",
      fontSize: "11px",
      primaryColor: "#e5f1ef",
      primaryTextColor: "#1a2330",
      primaryBorderColor: "#0c4f4c",
      lineColor: "#0c4f4c",
      secondaryColor: "#f8efd8",
      secondaryBorderColor: "#8a5a12",
      tertiaryColor: "#fffcf8",
      clusterBkg: "#f7f3eb",
      clusterBorder: "#c8beb0"
    },
    flowchart: {
      htmlLabels: true,
      curve: "basis",
      nodeSpacing: 24,
      rankSpacing: 32,
      padding: 8
    }
  });
  const nodes = Array.from(document.querySelectorAll("pre.mermaid"));
  for (let i = 0; i < nodes.length; i += 1) {
    const el = nodes[i];
    const { svg } = await mermaid.render(\`goliath-fig-\${i + 1}\`, el.textContent.trim());
    el.innerHTML = svg;
  }
</script>
</body>
</html>
`;

writeFileSync(outPath, html, "utf8");
console.log(`Wrote ${outPath} (release=${RELEASE_VERSION}, workflows=${WORKFLOW_COUNT}, a100=${A100_BENCHMARK_COMMIT})`);
