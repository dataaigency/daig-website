import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = resolve('dist')
const { render, allRoutes, metaFor, postsByRoute, SITE_URL, BRAND, LINKS } = await import(
  pathToFileURL(resolve('dist-ssr/entry-server.js')).href
)

const template = readFileSync(join(dist, 'index.html'), 'utf-8')
const routes = allRoutes()
const posts = postsByRoute()

// Preload the two fonts every page uses above the fold (Latin subset only), so
// text does not wait for the CSS to be parsed. File names are hashed per build.
const assets = readdirSync(join(dist, 'assets'))
const fontPreloads = ['space-grotesk-latin-wght-normal', 'hanken-grotesk-latin-wght-normal'].map((name) => {
  const file = assets.find((f) => f.startsWith(`${name}-`) && f.endsWith('.woff2'))
  if (!file) throw new Error(`font to preload not found in dist/assets: ${name}`)
  return `<link rel="preload" as="font" type="font/woff2" href="/assets/${file}" crossorigin />`
})

// GitHub Pages 301s /services -> /services/, so canonical/og:url/sitemap URLs
// carry the trailing slash for non-root routes; root stays bare SITE_URL.
const canonicalUrl = (route) => (route === '/' ? SITE_URL : `${SITE_URL}${route}/`)
const escapeAttr = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const escapeText = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
// HTML entities are NOT decoded inside <script>, so JSON-LD is escaped at the
// JSON level instead: only `<` (and the JS line terminators) can break out.
const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data)
    .replaceAll('<', '\\u003c')
    .replaceAll('\u2028', '\\u2028')
    .replaceAll('\u2029', '\\u2029')}</script>`

const SAME_AS = [LINKS.linkedin, LINKS.github]

// Machine-readable service area: fully remote across the EU, with the markets
// where the languages are covered listed explicitly. No physical location on
// purpose: the practice is remote and the owner's location stays off the site.
const AREA_SERVED = [
  { '@type': 'Place', name: 'European Union' },
  ...['Belgium', 'Netherlands', 'France', 'Germany', 'Spain', 'Portugal'].map((name) => ({
    '@type': 'Country',
    name,
  })),
]

const LANGUAGES = ['English', 'Dutch', 'French', 'German', 'Spanish', 'Portuguese']

// The four service pages, in the order they appear on /services. Names are the
// owner-locked service names; the paths are the child routes.
const SERVICES = [
  { name: 'Lakehouse architecture', route: '/services/lakehouse-architecture' },
  { name: 'Automation & DataOps', route: '/services/automation-dataops' },
  { name: 'AI-ready data & MLOps', route: '/services/ai-ready-data-mlops' },
  { name: 'AI governance & LLMOps', route: '/services/ai-governance-llmops' },
]

const KNOWS_ABOUT = [
  'Data engineering',
  'Data architecture',
  'Lakehouse architecture',
  'Medallion architecture',
  'Microsoft Fabric',
  'Google BigQuery',
  'dbt',
  'Apache Airflow',
  'Power BI',
  'Microsoft Purview',
  'Google Cloud Dataplex',
  'Azure AI Foundry',
  'Vertex AI',
  'Delta Lake',
  'Apache Iceberg',
  'DataOps',
  'MLOps',
  'LLMOps',
  'Data governance',
  'AI governance',
  'EU AI Act',
  'GDPR',
]

// Every page is parsed on its own, so references carry a name and url next to
// the @id instead of pointing at a node that only exists on another page.
const ORG_REF = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: BRAND,
  url: SITE_URL,
  logo: `${SITE_URL}/logo-full.png`,
}
const PERSON_REF = {
  '@type': 'Person',
  '@id': `${SITE_URL}/about/#person`,
  name: 'Vadim Lucas',
  url: canonicalUrl('/about'),
  sameAs: SAME_AS,
}

const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: BRAND,
  url: SITE_URL,
  inLanguage: 'en',
  publisher: { '@id': `${SITE_URL}/#organization` },
})

const organization = () => ({
  '@context': 'https://schema.org',
  ...ORG_REF,
  image: `${SITE_URL}/og-image.png`,
  description: metaFor('/').description,
  founder: PERSON_REF,
  areaServed: AREA_SERVED,
  knowsLanguage: LANGUAGES,
  knowsAbout: KNOWS_ABOUT,
  sameAs: SAME_AS,
})

const professionalService = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#service`,
  name: BRAND,
  url: SITE_URL,
  logo: `${SITE_URL}/logo-full.png`,
  image: `${SITE_URL}/og-image.png`,
  description: metaFor('/').description,
  parentOrganization: ORG_REF,
  founder: PERSON_REF,
  areaServed: AREA_SERVED,
  knowsLanguage: LANGUAGES,
  sameAs: SAME_AS,
  knowsAbout: KNOWS_ABOUT,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Data and AI consulting services',
    itemListElement: SERVICES.map((service) => ({ '@type': 'Offer', itemOffered: serviceNode(service) })),
  },
})

const serviceNode = (service) => ({
  '@type': 'Service',
  '@id': `${canonicalUrl(service.route)}#service`,
  name: service.name,
  serviceType: service.name,
  description: metaFor(service.route).description,
  url: canonicalUrl(service.route),
  provider: ORG_REF,
  areaServed: AREA_SERVED,
})

const homeStructuredData = () => [website(), organization(), professionalService()]

const breadcrumbs = (...trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...trail].map(([name, route], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: canonicalUrl(route),
  })),
})

const serviceStructuredData = (service) => [
  { '@context': 'https://schema.org', ...serviceNode(service) },
  breadcrumbs(['Services', '/services'], [service.name, service.route]),
]

const aboutStructuredData = () => ({
  '@context': 'https://schema.org',
  ...PERSON_REF,
  image: `${SITE_URL}/vadim-headshot.jpg`,
  jobTitle: 'Data & AI architect',
  worksFor: ORG_REF,
  knowsLanguage: LANGUAGES,
  knowsAbout: KNOWS_ABOUT,
})

const postStructuredData = (route, post) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.summary,
  datePublished: post.date,
  dateModified: post.date,
  inLanguage: post.lang,
  keywords: post.tags,
  url: canonicalUrl(route),
  mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl(route) },
  image: `${SITE_URL}/og-image.png`,
  author: PERSON_REF,
  publisher: ORG_REF,
})

for (const route of routes) {
  const meta = metaFor(route)
  const post = posts[route]
  const service = SERVICES.find((s) => s.route === route)
  const head = [
    ...fontPreloads,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:site_name" content="${BRAND}" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:title" content="${escapeAttr(post?.title ?? meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:type" content="${post ? 'article' : 'website'}" />`,
    ...(post
      ? [`<meta property="article:published_time" content="${escapeAttr(post.date)}" />`]
      : []),
    `<meta property="og:url" content="${canonicalUrl(route)}" />`,
    `<meta property="og:image" content="${SITE_URL}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${BRAND}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<link rel="canonical" href="${canonicalUrl(route)}" />`,
    ...(route === '/' ? homeStructuredData().map(jsonLd) : []),
    ...(route === '/services' ? [professionalService(), breadcrumbs(['Services', '/services'])].map(jsonLd) : []),
    ...(service ? serviceStructuredData(service).map(jsonLd) : []),
    ...(route === '/about' ? [jsonLd(aboutStructuredData())] : []),
    ...(post ? [jsonLd(postStructuredData(route, post)), jsonLd(breadcrumbs(['Work', '/work'], [post.title, route]))] : []),
  ].join('\n    ')
  const html = template
    .replace('<html lang="en">', () => `<html lang="${escapeAttr(post?.lang ?? 'en')}">`)
    .replace('<!--app-head-->', () => head)
    .replace(/<title>.*?<\/title>/, () => `<title>${escapeText(meta.title)}</title>`)
    .replace('<!--app-html-->', () => render(route))
  const outDir = route === '/' ? dist : join(dist, route.slice(1))
  mkdirSync(outDir, { recursive: true })
  writeFileSync(join(outDir, 'index.html'), html)
  console.log('prerendered', route)
}

// 404.html is the unprerendered SPA template (empty #root -> client renders
// fresh), so unknown paths on GitHub Pages boot as a plain SPA without a
// flash of home-page content or a hydration mismatch. Written from `template`
// (read before the loop) because the loop overwrites dist/index.html. It gets
// noindex + its own title so the soft-404 never competes with the home page.
const notFoundTitle = `Page not found | ${BRAND}`
const notFound = template
  .replace('<!--app-head-->', () => '<meta name="robots" content="noindex, follow" />')
  .replace(/<title>.*?<\/title>/, () => `<title>${escapeText(notFoundTitle)}</title>`)
writeFileSync(join(dist, '404.html'), notFound)

// lastmod only where the date is real: posts, and the pages that list the newest
// ones. Stamping every static page with the build date on each deploy teaches
// Google to ignore the field, so those pages simply leave it out.
const newestPost = Object.values(posts).map((p) => p.date).sort().at(-1)
const lastmodFor = (route) =>
  posts[route]?.date ?? (route === '/' || route === '/work' || route.startsWith('/work/page/') ? newestPost : undefined)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => {
    const lastmod = lastmodFor(r)
    return `  <url><loc>${canonicalUrl(r)}</loc>${lastmod ? `<lastmod>${escapeText(lastmod)}</lastmod>` : ''}</url>`
  })
  .join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
console.log(`done: ${routes.length} routes + 404.html + sitemap.xml`)
