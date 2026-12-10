import { SCREENSHOTS } from './assets'
import pageMeta from './pageMeta.json'
import { VERSION_PAGE_META } from './releaseNotes'

export const SITE_URL = pageMeta.siteUrl

export type PageMeta = {
  title: string
  description: string
  // A screenshot to show when the page is shared. The build crops it to a
  // 1200x630 JPEG at shareImagePath (scripts/postbuild.mjs). Without one, the
  // page shares with DEFAULT_SHARE_IMAGE.
  image?: { src: string; alt: string }
}

// public/og-image.jpg, also the share image in index.html.
export const DEFAULT_SHARE_IMAGE = {
  url: '/og-image.jpg',
  alt: 'A tiny ship sailing through a glowing, wreck-strewn sea',
}

// The size every share image is cropped to, and the size of og-image.jpg.
export const SHARE_IMAGE_WIDTH = 1200
export const SHARE_IMAGE_HEIGHT = 630

// In pageMeta.json, image names a screenshot in SCREENSHOTS (src/assets.ts).
type PageMetaEntry = { title: string; description: string; image?: string; imageAlt?: string }

function resolve(path: string, entry: PageMetaEntry): PageMeta {
  const { title, description, image, imageAlt } = entry
  if (!image) return { title, description }
  const screenshot = SCREENSHOTS[image as keyof typeof SCREENSHOTS]
  if (!screenshot) throw new Error(`pageMeta.json: ${path} names an unknown screenshot "${image}"`)
  if (!imageAlt) throw new Error(`pageMeta.json: ${path} has an image but no imageAlt`)
  return { title, description, image: { src: screenshot.src, alt: imageAlt } }
}

// Every page's title, description, and share image, keyed by path:
// pageMeta.json's pages, plus one for each version of the release notes.
export const PAGES: Record<string, PageMeta> = {
  ...Object.fromEntries(
    Object.entries(pageMeta.pages as Record<string, PageMetaEntry>).map(([path, entry]) => [
      path,
      resolve(path, entry),
    ]),
  ),
  ...VERSION_PAGE_META,
}

export const NOT_FOUND: PageMeta = resolve('notFound', pageMeta.notFound)

// Where the build writes a page's cropped share image, e.g. /og/story.jpg or
// /og/release-notes/demo-release-1-0.jpg.
export function shareImagePath(path: string) {
  return `/og/${path === '/' ? 'home' : path.replace(/^\/+/, '')}.jpg`
}

// The share image for the page at path, as a path on the site.
export function shareImage(path: string, meta: PageMeta) {
  return meta.image ? { url: shareImagePath(path), alt: meta.image.alt } : DEFAULT_SHARE_IMAGE
}
