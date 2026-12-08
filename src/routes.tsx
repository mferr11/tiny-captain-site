import { Navigate, type RouteObject } from 'react-router-dom'
import App from './App'
import Demo from './pages/Demo'
import Faq from './pages/Faq'
import KnownIssues from './pages/KnownIssues'
import Gameplay from './pages/Gameplay'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ReleaseNote from './pages/ReleaseNote'
import ReleaseNotes from './pages/ReleaseNotes'
import Report from './pages/Report'
import Story from './pages/Story'
import Support from './pages/Support'

// Shared by the browser (main.tsx) and the build-time pre-render (entry-server.tsx).
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'story', element: <Story /> },
      { path: 'gameplay', element: <Gameplay /> },
      { path: 'demo', element: <Demo /> },
      { path: 'support', element: <Support /> },
      { path: 'faq', element: <Faq /> },
      { path: 'known-issues', element: <KnownIssues /> },
      { path: 'report', element: <Report /> },
      { path: 'release-notes', element: <ReleaseNotes /> },
      // One page per version, listed in src/releaseNotes.ts.
      { path: 'release-notes/:slug', element: <ReleaseNote /> },
      // The Gameplay page used to be called Features; keep old links working.
      { path: 'features', element: <Navigate to="/gameplay" replace /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
