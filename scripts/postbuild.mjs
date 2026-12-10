// Runs after `vite build`. Writes an HTML file per route with that route's
// title, description, and share tags, and the page itself pre-rendered into it,
// so crawlers and link previews (which may not run JavaScript) see the real
// content. The browser then hydrates it (src/main.tsx). GitHub Pages serves
// /story from story.html, so these also load with a 200 rather than falling
// through to 404.html.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import sharp from 'sharp'

const template = readFileSync('dist/index.html', 'utf8')
// Page titles, descriptions, and share images come from src/siteMeta.ts, via
// the pre-render build.
const { render, pages, notFound, siteUrl, shareImage, shareImageWidth, shareImageHeight } =
  await import(pathToFileURL('dist-ssr/entry-server.js').href)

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

// Crops a page's screenshot (already in dist, from the client build) to a
// share-sized JPEG, since some sites that show link previews can't read WebP.
async function writeShareImage(path, meta) {
  if (!meta.image) return
  const source = `dist${meta.image.src}`
  if (!existsSync(source)) throw new Error(`postbuild: ${path}'s share image ${source} is missing`)
  const file = `dist${shareImage(path, meta).url}`
  mkdirSync(dirname(file), { recursive: true })
  await sharp(source)
    .resize(shareImageWidth, shareImageHeight, { fit: 'cover' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(file)
  console.log(`postbuild: wrote ${file}`)
}

// prerenderedPath tells main.tsx which URL the markup was rendered for, so it
// only hydrates when the URL matches. sharePath is the page whose share image
// to use.
async function renderPage(meta, sharePath, url, renderPath, prerenderedPath) {
  const { title, description } = meta
  const image = shareImage(sharePath, meta)
  const imageUrl = `${siteUrl}${image.url}`
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttribute(title)}</title>`)
  html = setTagAttribute(html, 'meta\\s+name="description"', 'content', description)
  html = setTagAttribute(html, 'meta\\s+property="og:title"', 'content', title)
  html = setTagAttribute(html, 'meta\\s+property="og:description"', 'content', description)
  html = setTagAttribute(html, 'meta\\s+property="og:url"', 'content', url)
  html = setTagAttribute(html, 'meta\\s+property="og:image"', 'content', imageUrl)
  html = setTagAttribute(html, 'meta\\s+property="og:image:alt"', 'content', image.alt)
  html = setTagAttribute(html, 'meta\\s+name="twitter:title"', 'content', title)
  html = setTagAttribute(html, 'meta\\s+name="twitter:description"', 'content', description)
  html = setTagAttribute(html, 'meta\\s+name="twitter:image"', 'content', imageUrl)
  html = setTagAttribute(html, 'meta\\s+name="twitter:image:alt"', 'content', image.alt)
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

// Every page, including those generated from data, like each version of the
// release notes (/release-notes/demo-release-1-0 is written to
// dist/release-notes/demo-release-1-0.html).
for (const [path, meta] of Object.entries(pages)) {
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`
  mkdirSync(dirname(file), { recursive: true })
  const url = `${siteUrl}${path}`
  await writeShareImage(path, meta)
  const html = await renderPage(meta, path, url, path, path)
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
  .map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`)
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
writeFileSync('dist/404.html', await renderPage(notFound, '/404', `${siteUrl}/`, '/404', null))
console.log('postbuild: wrote dist/404.html')
