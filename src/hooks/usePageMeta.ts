import { useEffect } from 'react'
import { NOT_FOUND, PAGES, SITE_URL, shareImage } from '../siteMeta'

function setMetaContent(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute('content', content)
}

// Keeps the document head in sync with the current route. The build also bakes
// the same values into each page's HTML (scripts/postbuild.mjs) for crawlers and
// link previews that don't run JavaScript.
export default function usePageMeta(pathname: string) {
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const meta = PAGES[path] ?? NOT_FOUND
    const url = `${SITE_URL}${path === '/' ? '/' : path}`
    const image = shareImage(path, meta)

    document.title = meta.title
    setMetaContent('meta[name="description"]', meta.description)
    setMetaContent('meta[property="og:title"]', meta.title)
    setMetaContent('meta[property="og:description"]', meta.description)
    setMetaContent('meta[property="og:url"]', url)
    setMetaContent('meta[property="og:image"]', `${SITE_URL}${image.url}`)
    setMetaContent('meta[property="og:image:alt"]', image.alt)
    setMetaContent('meta[name="twitter:title"]', meta.title)
    setMetaContent('meta[name="twitter:description"]', meta.description)
    setMetaContent('meta[name="twitter:image"]', `${SITE_URL}${image.url}`)
    setMetaContent('meta[name="twitter:image:alt"]', image.alt)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
  }, [pathname])
}
