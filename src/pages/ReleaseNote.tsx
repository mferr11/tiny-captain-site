import type { CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import About from '../components/About'
import Cta from '../components/Cta'
import Divider from '../components/Divider'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import {
  CHANGE_KINDS,
  DEFAULT_UPDATE_IMAGE,
  VERSION_PAGES,
  versionPath,
  versionTitle,
} from '../releaseNotes'
import NotFound from './NotFound'
import './ReleaseNotes.css'

// '**Z-Targeting.** Lock onto...' -> the starred parts in <strong>.
function withBold(text: string) {
  return text
    .split(/\*\*(.+?)\*\*/)
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))
}

// One version's notes, at /release-notes/<update-name>-<version>. The notes come from
// src/releaseNotes.ts.
export default function ReleaseNote() {
  const { pathname } = useLocation()
  const page = VERSION_PAGES[pathname.replace(/\/+$/, '')]
  if (!page) return <NotFound />

  const { title, update, version } = page
  const index = update.versions.indexOf(version)
  const previous = update.versions[index - 1]
  const next = update.versions[index + 1]

  return (
    <>
      <PageHero
        eyebrow={version.date}
        title={title}
        image={(update.image ?? DEFAULT_UPDATE_IMAGE).src}
        imagePosition={update.image?.position ?? 'center 40%'}
        back={{ to: '/release-notes', label: 'Back to Release Notes' }}
        compact
      >
        {version.summary ?? `Everything new, changed, and fixed in ${title}.`}
      </PageHero>

      <About heading="Release Notes" className="about--after-hero">
        {/* One fade for the whole panel, starting as soon as its top is in view:
            on a phone it can be too tall for 20% of it (Reveal's default) to fit. */}
        <Reveal className="release-note" threshold={0}>
          {CHANGE_KINDS.map(({ kind, label, accent, icon }) => {
            const items = version.changes[kind]
            if (!items?.length) return null
            return (
              <section
                key={kind}
                className="release__section"
                style={{ '--change-accent': accent } as CSSProperties}
              >
                <h3 className="release__section-label">
                  {label}
                  <span className="release__count">
                    <span className="visually-hidden">(</span>
                    {items.length}
                    <span className="visually-hidden">)</span>
                  </span>
                </h3>
                <ul className={`release__list release__list--${icon}`}>
                  {items.map((item) => (
                    <li key={item}>{withBold(item)}</li>
                  ))}
                </ul>
              </section>
            )
          })}

          <p className="release-note__footer">
            Run into a bug? Check the{' '}
            <Link className="about__link" to="/known-issues">
              Known Issues
            </Link>{' '}
            page to see if it's already on my list.
          </p>
        </Reveal>

        {(previous || next) && (
          <>
            <Divider />
            <nav className="release-note__nav" aria-label="Other versions">
              {previous ? (
                <Link className="about__link" to={versionPath(update, previous)}>
                  <span aria-hidden="true">← </span>
                  {versionTitle(update, previous)}
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link className="about__link" to={versionPath(update, next)}>
                  {versionTitle(update, next)}
                  <span aria-hidden="true"> →</span>
                </Link>
              )}
            </nav>
          </>
        )}
      </About>

      <Cta />
    </>
  )
}
