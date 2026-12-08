// Runs after `vite build`. Writes an HTML file per route with that route's
// title, description, and share tags, and the page itself pre-rendered into it,
// so crawlers and link previews (which may not run JavaScript) see the real
// content. The browser then hydrates it (src/main.tsx). GitHub Pages serves
// /story from story.html, so these also load with a 200 rather than falling
// through to 404.html.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'

const pageMeta = JSON.parse(readFileSync(new URL('../src/pageMeta.json', import.meta.url), 'utf8'))
const template = readFileSync('dist/index.html', 'utf8')
const { render, extraPages } = await import(pathToFileURL('dist-ssr/entry-server.js').href)

const EMPTY_ROOT = '<div id="root"></div>'
if (!template.includes(EMPTY_ROOT))
  throw new Error(`postbuild: index.html is missing ${EMPTY_ROOT}`)

function escapeAttribute(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

// Replaces the attribute `valueAttr` on the single tag matching `tagPattern`,
// failing the build if index.html no longer contains that tag.
function setTagAttribute(html, tagPattern, valueAttr, value) {
  const tagRegex = new RegExp(`<${tagPattern}[^>]*>`)
  const tag = html.match(tagRegex)?.[0]
  if (!tag) throw new Error(`postbuild: index.html is missing <${tagPattern}>`)
  const updated = tag.replace(
    new RegExp(`${valueAttr}="[^"]*"`),
    `${valueAttr}="${escapeAttribute(value)}"`,
  )
  return html.replace(tag, updated)
}

// prerenderedPath tells main.tsx which URL the markup was rendered for, so it
// only hydrates when the URL matches.
async function renderPage({ title, description }, url, renderPath, prerenderedPath) {
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttribute(title)}</title>`)
  html = setTagAttribute(html, 'meta\\s+name="description"', 'content', description)
  html = setTagAttribute(html, 'meta\\s+property="og:title"', 'content', title)
  html = setTagAttribute(html, 'meta\\s+property="og:description"', 'content', description)
  html = setTagAttribute(html, 'meta\\s+property="og:url"', 'content', url)
  html = setTagAttribute(html, 'meta\\s+name="twitter:title"', 'content', title)
  html = setTagAttribute(html, 'meta\\s+name="twitter:description"', 'content', description)
  html = setTagAttribute(html, 'link\\s+rel="canonical"', 'href', url)
  if (prerenderedPath === null)
    html = html.replace('</title>', '</title>\n    <meta name="robots" content="noindex" />')
  const body = await render(renderPath)
  const pathAttribute = prerenderedPath
    ? ` data-prerendered-path="${escapeAttribute(prerenderedPath)}"`
    : ''
  // A function, so `$` in the page text isn't treated as a replacement pattern.
  return html.replace(EMPTY_ROOT, () => `<div id="root"${pathAttribute}>${body}</div>`)
}

// pageMeta.json's pages, plus the pages generated from data, like each version
// of the release notes (/release-notes/demo-release-1-0 is written to
// dist/release-notes/demo-release-1-0.html).
const pages = { ...pageMeta.pages, ...extraPages }

for (const [path, meta] of Object.entries(pages)) {
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`
  mkdirSync(dirname(file), { recursive: true })
  const url = `${pageMeta.siteUrl}${path}`
  const html = await renderPage(meta, url, path, path)
  writeFileSync(file, html)
  console.log(`postbuild: wrote ${file}`)

  // When other pages sit under this one (/release-notes and
  // /release-notes/demo-release-1-0), dist has both release-notes.html and a
  // release-notes folder. GitHub Pages may then redirect /release-notes to
  // /release-notes/ and serve the folder's index.html, so write the page there
  // too.
  if (path !== '/' && Object.keys(pages).some((other) => other.startsWith(`${path}/`))) {
    const indexFile = `dist${path}/index.html`
    mkdirSync(dirname(indexFile), { recursive: true })
    writeFileSync(indexFile, html)
    console.log(`postbuild: wrote ${indexFile}`)
  }
}

// The sitemap lists every page above, so new release notes are included
// without editing it by hand.
const sitemapUrls = Object.keys(pages)
  .map((path) => `  <url><loc>${pageMeta.siteUrl}${path}</loc></url>`)
  .join('\n')
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`,
)
console.log('postbuild: wrote dist/sitemap.xml')

// GitHub Pages serves 404.html for any unknown path, so it can't know the URL
// ahead of time. It's pre-rendered as the "Lost at Sea" page but with no path, so
// the browser renders it fresh rather than hydrating, which also lets old paths
// like /features redirect.
writeFileSync(
  'dist/404.html',
  await renderPage(pageMeta.notFound, `${pageMeta.siteUrl}/`, '/404', null),
)
console.log('postbuild: wrote dist/404.html')
