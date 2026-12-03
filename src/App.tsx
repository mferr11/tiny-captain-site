import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import usePageMeta from './hooks/usePageMeta'
import './App.css'

export default function App() {
  const { pathname } = useLocation()
  usePageMeta(pathname)

  return (
    <>
      {/* New pages open at the top; Back and Forward return to where you were. */}
      <ScrollRestoration />
      <Header />
      <main key={pathname} className="page-transition">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
