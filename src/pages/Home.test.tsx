import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import '../i18n'
import { getPosts } from '../lib/posts'
import Home from './Home'

test('home renders hero, four services, process CTA', () => {
  render(<MemoryRouter><Home /></MemoryRouter>)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('From chaos to clarity.')
  expect(screen.getByText("How many versions of last month's revenue do you have?")).toBeInTheDocument()
  expect(screen.getByText('Scattered sources')).toBeInTheDocument()
  expect(screen.getByText('One governed flow, from sources to answers.')).toBeInTheDocument()
  expect(screen.getByText('What you keep.')).toBeInTheDocument()
  expect(screen.getByText('Bronze')).toBeInTheDocument()
  expect(screen.getByText('Lakehouse architecture')).toBeInTheDocument()
  expect(screen.getByText('AI governance & LLMOps')).toBeInTheDocument()
  expect(screen.getAllByRole('link', { name: 'Book a free intake call' }).length).toBeGreaterThanOrEqual(2)
})

test('each service card shows outcome and stack, and links to its service page', () => {
  render(<MemoryRouter><Home /></MemoryRouter>)
  const expected = [
    ['Lakehouse architecture', '/services/lakehouse-architecture', 'Purview'],
    ['Automation & DataOps', '/services/automation-dataops', 'dbt'],
    ['AI-ready data & MLOps', '/services/ai-ready-data-mlops', 'Power BI'],
    ['AI governance & LLMOps', '/services/ai-governance-llmops', 'Azure AI Foundry'],
  ]
  for (const [name, href, tool] of expected) {
    const link = screen.getByRole('link', { name })
    expect(link).toHaveAttribute('href', `${href}/`)
    const card = within(link.closest('article')!)
    expect(card.getByText('What you get')).toBeInTheDocument()
    expect(card.getByText(tool)).toBeInTheDocument()
  }
})

test('home names the markets, languages and GDPR, and links the three latest posts', () => {
  render(<MemoryRouter><Home /></MemoryRouter>)
  expect(screen.getByText(/Belgium, the Netherlands, France, Germany, Spain, Portugal/)).toHaveTextContent(/GDPR/)
  for (const post of getPosts().slice(0, 3)) {
    expect(screen.getByRole('link', { name: post.title })).toHaveAttribute('href', `/work/${post.slug}/`)
  }
})

test('technology table names both cloud routes', () => {
  render(<MemoryRouter><Home /></MemoryRouter>)
  const table = screen.getByRole('table', { name: /technology we work with/i })
  expect(within(table).getByRole('row', { name: 'Govern Purview Dataplex' })).toBeInTheDocument()
})
