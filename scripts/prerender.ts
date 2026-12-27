// Writes a real HTML file for every route, each with its own title, description and social tags,
// plus 404.html, sitemap.xml and robots.txt. Runs after the client and server builds.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

type Server = {
  render: (url: string) => string
  ROUTES: { path: string; title: string; description: string }[]
  NOT_FOUND: string
  SITE: { url: string; name: string; description: string }
}

const dist = path.resolve('dist')
const { render, ROUTES, NOT_FOUND, SITE } = (await import(
  pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href
)) as Server
const template = readFileSync(path.join(dist, 'index.html'), 'utf8')

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const address = (route: string) => SITE.url + (route === '/' ? '/' : `${route}/`)

function page(route: string, title: string, description: string, listed = true) {
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    listed ? `<link rel="canonical" href="${address(route)}" />` : '<meta name="robots" content="noindex" />',
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${escape(SITE.name)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${address(route)}" />`,
    `<meta property="og:image" content="${SITE.url}/img/social.png" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n    ')
  // Functions, because "$" has a special meaning in a replacement string.
  return template.replace('<!--head-->', () => head).replace('<!--app-->', () => render(route))
}

for (const { path: route, title, description } of ROUTES) {
  const folder = path.join(dist, route)
  mkdirSync(folder, { recursive: true })
  writeFileSync(path.join(folder, 'index.html'), page(route, title, description))
}
writeFileSync(path.join(dist, '404.html'), page('/404', NOT_FOUND, SITE.description, false))
writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
    ROUTES.map((route) => `  <url><loc>${address(route.path)}</loc></url>`).join('\n')}\n</urlset>\n`,
)
writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`)
rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log(`Prerendered ${ROUTES.length} pages and 404.html`)
