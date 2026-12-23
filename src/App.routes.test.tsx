import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import './i18n'
import App from './App'

test.each([
  ['/', 'One source of truth your whole team trusts, and analysts who get their week back. Built properly, documented fully, handed over completely. AI where it earns its place, governed from day one.'],
  ['/services', 'Data and AI consulting, done properly.'],
  ['/services/lakehouse-architecture', /five copies of the same number/],
  ['/services/automation-dataops', /fixing a broken export/],
  ['/services/ai-ready-data-mlops', /data that was never ready for it/],
  ['/services/ai-governance-llmops', /Getting an AI pilot to work is easy/],
  ['/about', 'Senior hands, end to end.'],
  ['/contact', "Let's talk about your data stack."],
  ['/work', 'Work & writing'],
  ['/some/unknown/path', 'Page not found.'],
])('route %s renders', (path, text) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
  expect(screen.getByText(text)).toBeInTheDocument()
})
