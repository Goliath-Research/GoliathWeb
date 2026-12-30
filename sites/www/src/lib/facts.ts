export interface KpiItem {
  value: string;
  label: string;
  detail: string;
}

export interface ParityRow {
  dataset: string;
  metric: string;
  goliathAlign: string;
  clara: string;
  delta?: string;
}

export const RELEASE_VERSION = "2026.12.29";
export const WORKFLOW_COUNT = 44;
export const A100_BENCHMARK_COMMIT = "dd9e7aa";

export const INVESTOR_KPIS: readonly KpiItem[] = [
  {
    value: "15.5 s",
    label: "Simulated WGBS (100k pairs)",
    detail: "vs. 158.8 s on Clara Parabricks 4.7.0-1 (10.2× faster, map 3.28 s, bgzf 0.065 s).",
  },
  {
    value: "0.0782",
    label: "CpG β RMSE (n=9,118)",
    detail: "Matches Clara 0.0773 (r=0.9763, ρ=0.9775, bias +0.00034) via goliath-extractor.",
  },
  {
    value: "0.267%",
    label: "MAPQ 60 Error Rate",
    detail: "6.1× cleaner than Clara Parabricks (1.629%) with 91.17% adapter clipping accuracy.",
  },
  {
    value: "0 errors",
    label: "GATK 4.6.1.0 STRICT",
    detail: "100.00% exact unconverted NM tags; Clara fails all 3 datasets on INVALID_TAG_NM.",
  },
  {
    value: "44",
    label: "Compiled DomainPrograms",
    detail: "Declarative JSON workflows compiled into PostgreSQL 19 graphs with Mermaid docs.",
  },
  {
    value: "$0",
    label: "Per-Seat License Fees",
    detail: "MIT-licensed GoliathApp, GoliathOmics, GoliathAlign, and GoliathExtractor stack.",
  },
];

export const A100_PARITY_ROWS: readonly ParityRow[] = [
  {
    dataset: "Simulated GRCh38 WGBS (100k pairs)",
    metric: "Wall time",
    goliathAlign: "15.5 s",
    clara: "158.8 s",
    delta: "10.2× faster",
  },
  {
    dataset: "Simulated GRCh38 WGBS (100k pairs)",
    metric: "CpG β RMSE (goliath-extractor)",
    goliathAlign: "0.0782 (r=0.9763)",
    clara: "0.0773",
    delta: "Parity",
  },
  {
    dataset: "Simulated GRCh38 WGBS (100k pairs)",
    metric: "MAPQ 60 error rate",
    goliathAlign: "0.267%",
    clara: "1.629%",
    delta: "6.1× cleaner",
  },
  {
    dataset: "Simulated GRCh38 WGBS (100k pairs)",
    metric: "Indel op accuracy",
    goliathAlign: "92.65%",
    clara: "93.47%",
  },
  {
    dataset: "Simulated GRCh38 WGBS (100k pairs)",
    metric: "Adapter clipping accuracy",
    goliathAlign: "91.17%",
    clara: "75.39%",
    delta: "+15.8 pts",
  },
  {
    dataset: "Simulated GRCh38 WGBS (100k pairs)",
    metric: "≤5 bp recall / precision",
    goliathAlign: "93.14% / 98.00%",
    clara: "92.00% / 96.80%",
    delta: "+1.1 / +1.2 pts",
  },
  {
    dataset: "Simulated GRCh38 WGBS (100k pairs)",
    metric: "Dup F1",
    goliathAlign: "0.7021",
    clara: "0.6967",
  },
  {
    dataset: "Simulated GRCh38 WGBS (100k pairs)",
    metric: "Exact NM / GATK STRICT",
    goliathAlign: "100.00% / 0 errors",
    clara: "INVALID_TAG_NM (3.46M / 190k / 4.01M)",
    delta: "STRICT pass",
  },
  {
    dataset: "Real WGBS SRR28293403 (4M reads)",
    metric: "Wall time",
    goliathAlign: "93.4 s",
    clara: "—",
  },
  {
    dataset: "Real WGBS SRR28293403 (4M reads)",
    metric: "Mapped / proper pair",
    goliathAlign: "98.20% / 95.30%",
    clara: "—",
  },
  {
    dataset: "Full parabricks_sample (53.3M reads)",
    metric: "Map wall (gpu_kernel_s) / wrapper",
    goliathAlign: "346.0 s (248.9 s) / 516.6 s",
    clara: "152.2–255.1 s",
  },
  {
    dataset: "Full parabricks_sample (53.3M reads)",
    metric: "Sort+markdup / BGZF (libdeflate)",
    goliathAlign: "9.94 s / 20.69 s",
    clara: "—",
  },
  {
    dataset: "Full parabricks_sample (53.3M reads)",
    metric: "Mapped / proper pair",
    goliathAlign: "99.51% / 98.88%",
    clara: "—",
  },
  {
    dataset: "Full parabricks_sample (53.3M reads)",
    metric: "Cross-chr pairs (R1 / R2)",
    goliathAlign: "78,698 / 55,364",
    clara: "27,338 / 19,404",
  },
];
