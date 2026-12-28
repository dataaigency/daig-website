import { Link } from 'react-router'
import type { LinkProps } from 'react-router'
import { withTrailingSlash } from '../lib/paths'

/** Internal link. Always use this instead of react-router's Link: GitHub Pages
 *  redirects /services to /services/, and links should hit the canonical URL
 *  directly rather than a 301. */
export default function SiteLink({ to, ...rest }: Omit<LinkProps, 'to'> & { to: string }) {
  return <Link {...rest} to={withTrailingSlash(to)} />
}
