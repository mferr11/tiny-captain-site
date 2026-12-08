import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import '@fontsource/josefin-sans/400.css'
import '@fontsource/josefin-sans/700.css'
import './index.css'
import { routes } from './routes'

const router = createBrowserRouter(routes)
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

// The build pre-renders each page into its HTML (scripts/postbuild.mjs) and
// records which path it rendered. Hydrate when that matches the URL. Otherwise,
// such as 404.html served for an unknown or old path, or the dev server's empty
// page, render from scratch. A trailing slash is ignored, since GitHub Pages
// can serve a page from its folder's index.html at /page/.
const container = document.getElementById('root')!
const currentPath = window.location.pathname.replace(/(.)\/+$/, '$1')
if (container.dataset.prerenderedPath === currentPath) {
  hydrateRoot(container, app)
} else {
  container.replaceChildren()
  createRoot(container).render(app)
}
