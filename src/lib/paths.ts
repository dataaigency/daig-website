/** "/services" as "/services/", keeping any query or hash. The root, external
 *  URLs, in-page anchors and files with an extension are returned untouched. */
export function withTrailingSlash(href: string): string {
  const [, path, suffix] = href.match(/^([^?#]*)(.*)$/)!
  if (!path.startsWith('/') || path.startsWith('//') || path.endsWith('/') || /\.\w+$/.test(path)) return href
  return `${path}/${suffix}`
}
