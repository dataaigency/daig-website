import { getPosts } from './lib/posts'

export const SITE_URL = 'https://dataaigency.com'

export const BRAND = 'Data Aigency'

export type Meta = { title: string; description: string }

const FALLBACK: Meta = {
  title: BRAND,
  description:
    'Data and AI architecture consulting: lakehouses, dbt pipelines and governed AI adoption for small and mid-sized teams.',
}

const META: Record<string, Meta> = {
  '/': {
    title: 'Data engineering and AI consultant in Europe | Data Aigency',
    description:
      'Independent data engineering and AI consultancy for EU companies. Lakehouses on Microsoft Fabric or BigQuery, dbt pipelines and AI governance.',
  },
  '/services': {
    title: 'Lakehouse, dbt and AI governance consulting | Data Aigency',
    description:
      'Four data and AI services for European teams: lakehouse architecture, dbt pipelines and DataOps, AI-ready data and MLOps, and governed AI in production.',
  },
  '/services/lakehouse-architecture': {
    title: 'Lakehouse consultant: Microsoft Fabric, BigQuery | Data Aigency',
    description:
      'One governed lakehouse on Microsoft Fabric or BigQuery, with medallion design, a semantic layer and access rules from day one. Built, documented, handed over.',
  },
  '/services/automation-dataops': {
    title: 'dbt consultant for data pipelines and DataOps | Data Aigency',
    description:
      'Automated reporting your team can trust: dbt pipelines on BigQuery or Microsoft Fabric, scheduled, tested and monitored, so analysts get their week back.',
  },
  '/services/ai-ready-data-mlops': {
    title: 'AI-ready data and MLOps consultant | Data Aigency',
    description:
      'Data your models and analysts can use from day one: feature stores, embeddings and analytics layers on BigQuery or Microsoft Fabric, with full lineage.',
  },
  '/services/ai-governance-llmops': {
    title: 'AI governance consultant: EU AI Act, LLMOps | Data Aigency',
    description:
      'Take AI from pilot to production one use case at a time, with access control, evaluation and audit logs built in. Practical groundwork for the EU AI Act.',
  },
  '/work': {
    title: 'Data engineering, EU AI Act and GDPR guides | Data Aigency',
    description:
      'Plain-spoken guides for European teams on Microsoft Fabric, BigQuery, dbt, GDPR and the EU AI Act, with prices in euros and the sources linked.',
  },
  '/about': {
    title: 'Vadim Lucas, data and AI consultant in Europe | Data Aigency',
    description:
      'Meet Vadim Lucas, the data and AI architect behind Data Aigency. Remote across the EU, working in English, Dutch, French, German, Spanish and Portuguese.',
  },
  '/contact': {
    title: 'Book a free intake call | Data Aigency',
    description:
      'Book a free 30-minute intake call. Ask any question about your data stack, and leave with an answer or a clear next step. No deck, no obligations.',
  },
}

// Roughly what a search result shows before it cuts the text off.
const TITLE_MAX = 65
const DESCRIPTION_MAX = 160

/** Whole sentences that fill a search snippet. When they would leave it half
 *  empty, the text is cut at a word instead. The full summary stays on the page
 *  and in the JSON-LD. */
export function snippet(text: string, max = DESCRIPTION_MAX): string {
  if (text.length <= max) return text
  let whole = ''
  for (const sentence of text.split(/(?<=[.?!])\s+(?=[A-Z])/)) {
    const next = whole ? `${whole} ${sentence}` : sentence
    if (next.length > max) break
    whole = next
  }
  if (whole.length >= 110) return whole
  return `${text.slice(0, max - 3).replace(/[\s,;:.]+\S*$/, '')}...`
}

/** Title/description for a single MDX post, kept in one place so the
 *  pre-rendered head and the client-side document.title agree. The brand suffix
 *  is dropped when it would push the post's own words out of the result. */
export function metaForPost(post: { title: string; summary: string }): Meta {
  const branded = `${post.title} | ${BRAND}`
  return {
    title: branded.length <= TITLE_MAX ? branded : post.title,
    description: snippet(post.summary),
  }
}

export function metaFor(path: string): Meta {
  // GitHub Pages serves directory routes with a trailing slash (/services/),
  // so normalize before lookup to keep titles correct on hydration.
  const normalized = path.replace(/\/+$/, '') || '/'
  const staticMeta = META[normalized]
  if (staticMeta) return staticMeta

  const pageMatch = normalized.match(/^\/work\/page\/(\d+)$/)
  if (pageMatch) {
    return {
      title: `Data engineering and AI guides, page ${pageMatch[1]} | ${BRAND}`,
      description: `Page ${pageMatch[1]} of our guides on data engineering, Microsoft Fabric, BigQuery, dbt, GDPR and the EU AI Act, written for European teams.`,
    }
  }

  const slug = normalized.startsWith('/work/') ? normalized.slice('/work/'.length) : null
  if (slug) {
    const post = getPosts().find((p) => p.slug === slug)
    if (post) return metaForPost(post)
  }

  return FALLBACK
}
