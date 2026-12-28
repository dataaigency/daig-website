import { metaFor, metaForPost, snippet, BRAND } from './seo'
import { getPosts, workPageRoutes } from './lib/posts'
import { STATIC_ROUTES } from './routes'

test('known routes get specific titles, unknown fall back', () => {
  expect(metaFor('/').title).toBe('Data engineering and AI consultant in Europe | Data Aigency')
  expect(metaFor('/services').title).toContain('Lakehouse')
  expect(metaFor('/nonexistent').title).toBe(BRAND)
})

test('each service detail page gets its own query-aligned title', () => {
  expect(metaFor('/services/lakehouse-architecture').title).toBe('Lakehouse consultant: Microsoft Fabric, BigQuery | Data Aigency')
  expect(metaFor('/services/automation-dataops').title).toBe('dbt consultant for data pipelines and DataOps | Data Aigency')
  expect(metaFor('/services/ai-ready-data-mlops').title).toBe('AI-ready data and MLOps consultant | Data Aigency')
  expect(metaFor('/services/ai-governance-llmops').title).toBe('AI governance consultant: EU AI Act, LLMOps | Data Aigency')
})

test('every route title keeps the brand and avoids em dashes', () => {
  for (const path of [
    '/',
    '/services',
    '/services/lakehouse-architecture',
    '/services/automation-dataops',
    '/services/ai-ready-data-mlops',
    '/services/ai-governance-llmops',
    '/work',
    '/about',
    '/contact',
  ]) {
    const { title, description } = metaFor(path)
    expect(title).toContain(BRAND)
    expect(title).not.toContain('—')
    expect(description).not.toContain('—')
    expect(description.length).toBeGreaterThan(50)
  }
})

test('trailing slashes normalize to the same meta (GitHub Pages serves /services/)', () => {
  expect(metaFor('/services/')).toEqual(metaFor('/services'))
})

test('post routes use the MDX meta title and summary, not the fallback', () => {
  for (const post of getPosts()) {
    const meta = metaFor(`/work/${post.slug}`)
    expect(meta.title.startsWith(post.title)).toBe(true)
    expect(meta.description).toBe(snippet(post.summary))
    expect(meta.description.length).toBeLessThanOrEqual(160)
    expect(metaFor(`/work/${post.slug}/`)).toEqual(meta)
  }
})

test('unknown post slugs still fall back', () => {
  expect(metaFor('/work/not-a-post').title).toBe(BRAND)
})

test('work index pages get their own numbered title', () => {
  const meta = metaFor('/work/page/2')
  expect(meta.title).toContain('page 2')
  expect(meta.title).toContain(BRAND)
  expect(metaFor('/work/page/2/')).toEqual(meta)
})

test('no two routes share a title or a description', () => {
  const posts = getPosts()
  const metas = [...STATIC_ROUTES, ...workPageRoutes(posts.length), ...posts.map((p) => `/work/${p.slug}`)].map(metaFor)
  expect(new Set(metas.map((m) => m.title)).size).toBe(metas.length)
  expect(new Set(metas.map((m) => m.description)).size).toBe(metas.length)
})

test('static page titles and descriptions fit a search result', () => {
  for (const route of STATIC_ROUTES) {
    expect(metaFor(route).title.length).toBeLessThanOrEqual(65)
    expect(metaFor(route).description.length).toBeLessThanOrEqual(160)
  }
})

test('the brand suffix only stays on post titles that have room for it', () => {
  expect(metaForPost({ title: 'Short', summary: 'x' }).title).toBe(`Short | ${BRAND}`)
  const long = 'A post title that is already long enough to fill a search result'
  expect(metaForPost({ title: long, summary: 'x' }).title).toBe(long)
})

test('snippets keep whole sentences, or cut a long one at a word', () => {
  const first = 'The first sentence is long enough to stand alone as the whole description of a page when it shows up in a search result.'
  expect(snippet(`${first} ${'More words follow here '.repeat(6)}.`)).toBe(first)
  const cut = snippet('word '.repeat(60).trim())
  expect(cut).toMatch(/word\.\.\.$/)
  expect(cut.length).toBeLessThanOrEqual(160)
})
