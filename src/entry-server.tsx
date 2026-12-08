// Build-time entry point: renders a page to HTML so it can be baked into that
// page's .html file (see scripts/postbuild.mjs). Never runs in the browser.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from 'react-router-dom/server'
import { routes } from './routes'

// The release notes' version pages, which aren't in pageMeta.json, for
// scripts/postbuild.mjs to write out alongside the others.
export { VERSION_PAGE_META as extraPages } from './releaseNotes'

export async function render(path: string) {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(`http://localhost${path}`))
  if (context instanceof Response) throw new Error(`prerender: ${path} redirected`)
  const router = createStaticRouter(handler.dataRoutes, context)
  return renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
}
