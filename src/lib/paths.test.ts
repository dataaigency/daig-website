import { withTrailingSlash } from './paths'

test.each([
  ['/', '/'],
  ['/services', '/services/'],
  ['/services/', '/services/'],
  ['/work/a-post#part', '/work/a-post/#part'],
  ['/og-image.png', '/og-image.png'],
  ['#part', '#part'],
  ['https://example.com/a', 'https://example.com/a'],
])('%s becomes %s', (input, expected) => {
  expect(withTrailingSlash(input)).toBe(expected)
})
