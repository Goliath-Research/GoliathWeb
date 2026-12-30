import { loadProducts } from "@goliath/catalog";
import { listOmicsActions, loadSemanticCatalog } from "@goliath/semantic";
import { ALL_DIAGRAMS } from "../lib/diagrams.ts";

interface SearchEntry {
  id: string;
  title: string;
  group: string;
  summary: string;
  url: string;
}

const PRIMARY_PAGES: readonly SearchEntry[] = [
  { id: "page-home", title: "Home", group: "Page", summary: "Goliath Research Inc. — Practical learning. Applied software.", url: "/" },
  { id: "page-platform", title: "GoliathApp Platform", group: "Page", summary: "MIT-licensed enterprise core: RBAC, OpenBao, G1–G8, workflow engine, and distributed workers.", url: "/platform/" },
  { id: "page-omics", title: "GoliathOmics", group: "Page", summary: "Open-source multi-omics workflows for methylation, native --mod-bam, RNA-seq, and proteomics.", url: "/omics/" },
  { id: "page-technology", title: "Technology & Capabilities", group: "Page", summary: "Architecture diagrams, semantic catalog, action vocabulary, and status matrix.", url: "/technology/" },
  { id: "page-deployments", title: "Deployments", group: "Page", summary: "Zero-secret reference stack on Ubuntu 26.04, PostgreSQL 19, OpenBao, and goliath-worker.", url: "/deployments/" },
  { id: "page-products", title: "Products & Software", group: "Page", summary: "Full catalog of standalone tools, active platform/apps, and planned domain applications.", url: "/products/" },
  { id: "page-apps", title: "Live Application Hosts", group: "Page", summary: "Verified live operator portals on goliathresearch.com.", url: "/apps/" },
  { id: "page-academy", title: "Goliath Research Academy", group: "Page", summary: "Avocational, non-credit self-study courses in Python, statistics, ML, and Goliath platforms.", url: "/academy/" },
  { id: "page-investors", title: "Investors & Pre-Seed Brochure", group: "Page", summary: "Market catalyst, A100 dd9e7aa benchmarks, competitive landscape, and zero-secret stack.", url: "/investors/" },
  { id: "page-partnerships", title: "Partnerships & Pilots", group: "Page", summary: "Education licensing, incubator cohorts, SBIR/STTR, and focused pilot partnerships.", url: "/partnerships/" },
  { id: "page-custom", title: "Custom Development", group: "Page", summary: "Applied software engineering, domain process packs, and integrations.", url: "/custom-development/" },
  { id: "page-contact", title: "Contact", group: "Page", summary: "Get in touch with Goliath Research Inc.", url: "/contact/" },
];

export async function GET() {
  const products = await loadProducts();
  const semantic = loadSemanticCatalog();
  const actions = listOmicsActions();

  const productEntries: SearchEntry[] = products.map((product) => ({
    id: `product-${product.id}`,
    title: product.name,
    group: "Product",
    summary: product.tagline,
    url: `/products/${product.id}/`,
  }));

  const diagramEntries: SearchEntry[] = ALL_DIAGRAMS.map((diagram) => ({
    id: `diagram-${diagram.id}`,
    title: diagram.title,
    group: "Diagram",
    summary: diagram.benefit,
    url: diagram.productId === "goliathomics" ? "/omics/" : diagram.productId === "goliathapp" ? "/platform/" : `/products/${diagram.productId}/`,
  }));

  const entityEntries: SearchEntry[] = Object.entries(semantic.entities).map(([code, entity]) => ({
    id: `entity-${code}`,
    title: `${entity.display_name} (${code})`,
    group: "Entity",
    summary: entity.description,
    url: "/technology/#explorer-heading",
  }));

  const actionEntries: SearchEntry[] = actions.map((action) => ({
    id: `action-${action.capability}`,
    title: action.display_name,
    group: "Action",
    summary: `${action.capability} — ${action.description}`,
    url: "/technology/#explorer-heading",
  }));

  const entries = [
    ...PRIMARY_PAGES,
    ...productEntries,
    ...diagramEntries,
    ...entityEntries,
    ...actionEntries,
  ];

  return new Response(JSON.stringify(entries), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
