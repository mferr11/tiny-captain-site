import { Fragment, type CSSProperties } from 'react'
import { SCREENSHOTS, type Screenshot } from '../assets'
import About from '../components/About'
import Cta from '../components/Cta'
import Divider from '../components/Divider'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import ScreenshotImage from '../components/ScreenshotImage'
import './ReleaseNotes.css'

type ChangeKind = 'new' | 'changed' | 'fixed'

type Release = {
  version: string
  date: string
  // Optional: a sentence or two about the update as a whole.
  summary?: string
  // Shown beside the notes. Without one, the notes take the full width.
  image?: {
    src: Screenshot
    alt: string
    // CSS object-position, to choose which part of the screenshot shows.
    position?: string
  }
  changes: Partial<Record<ChangeKind, string[]>>
}

// Sections are shown in this order within each release, skipping empty ones.
const CHANGE_KINDS: { kind: ChangeKind; label: string; accent: string }[] = [
  { kind: 'new', label: 'New', accent: '#4f9e5a' },
  { kind: 'changed', label: 'Changes', accent: '#3d7bc4' },
  { kind: 'fixed', label: 'Fixes', accent: '#c1443a' },
]

// ---------------------------------------------------------------------------
// Edit these to update the page. Add each new release to the TOP of the list;
// the first one is tagged as the latest and starts with its notes open. When
// the list is empty, the page shows a "no release notes yet" message instead.
// ---------------------------------------------------------------------------
const RELEASES: Release[] = [
  {
    version: 'Demo 1.0',
    date: '8th December 2026',
    summary: 'The free Tiny Captain demo sets sail on Steam.',
    image: {
      src: SCREENSHOTS.ghostShipBattle,
      alt: 'A tiny ship trading cannon fire with a ghost ship',
    },
    changes: {
      new: ['The first public release of the Tiny Captain demo.'],
    },
  },
]

function ReleaseEntry({ release, latest }: { release: Release; latest: boolean }) {
  return (
    <article className={`release${release.image ? '' : ' release--no-image'}`}>
      <div className="release__body">
        <p className="release__date">
          {release.date}
          {latest && <span className="release__latest">Latest</span>}
        </p>
        <h3 className="release__version">{release.version}</h3>
        {release.summary && <p className="release__summary">{release.summary}</p>}

        <details className="release__notes" open={latest}>
          <summary className="release__toggle">
            <span className="release__toggle-open">Read the notes</span>
            <span className="release__toggle-close">Hide the notes</span>
          </summary>
          {CHANGE_KINDS.map(({ kind, label, accent }) => {
            const items = release.changes[kind]
            if (!items?.length) return null
            return (
              <section
                key={kind}
                className="release__section"
                style={{ '--change-accent': accent } as CSSProperties}
              >
                <h4 className="release__section-label">{label}</h4>
                <ul className="release__list">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )
          })}
        </details>
      </div>

      {release.image && (
        <div className="release__media">
          <ScreenshotImage
            className="release__image"
            image={release.image.src}
            alt={release.image.alt}
            sizes="(max-width: 900px) 100vw, 50vw"
            style={release.image.position ? { objectPosition: release.image.position } : undefined}
          />
        </div>
      )}
    </article>
  )
}

export default function ReleaseNotes() {
  return (
    <>
      <PageHero
        eyebrow="Release Notes"
        title="The Ship's Log"
        image={SCREENSHOTS.sunriseShipwreck}
        imagePosition="center 40%"
        back={{ to: '/support', label: 'Back to Support' }}
        compact
      >
        Every update to Tiny Captain, newest first: what's been added, what's changed, and which
        bugs have been sent to the bottom of the sea.
      </PageHero>

      <About heading="Updates" className="about--after-hero">
        {RELEASES.length > 0 ? (
          <ol className="release-notes">
            {RELEASES.map((release, index) => (
              <Fragment key={release.version}>
                {index > 0 && (
                  <li className="release-notes__divider" aria-hidden="true">
                    <Divider />
                  </li>
                )}
                <Reveal as="li">
                  <ReleaseEntry release={release} latest={index === 0} />
                </Reveal>
              </Fragment>
            ))}
          </ol>
        ) : (
          <Reveal as="p" className="about__text">
            No release notes yet. Check back after the next update!
          </Reveal>
        )}
      </About>

      <Cta />
    </>
  )
}
