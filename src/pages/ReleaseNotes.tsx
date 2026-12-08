import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { SCREENSHOTS } from '../assets'
import About from '../components/About'
import Cta from '../components/Cta'
import Divider from '../components/Divider'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import ScreenshotImage from '../components/ScreenshotImage'
import { LATEST_VERSION, UPDATES, versionPath, versionTitle, type Update } from '../releaseNotes'
import './ReleaseNotes.css'

// The release notes themselves live in src/releaseNotes.ts.

function UpdateEntry({ update }: { update: Update }) {
  return (
    <article className={`release${update.image ? '' : ' release--no-image'}`}>
      <div className="release__body">
        {update.versions.length > 0 && <p className="release__date">{update.versions[0].date}</p>}
        <h3 className="release__name">{update.name}</h3>
        {update.summary && <p className="release__summary">{update.summary}</p>}

        <ul className="release__versions">
          {/* Newest first; the versions are stored oldest first. */}
          {[...update.versions].reverse().map((version) => (
            <li
              key={version.version}
              className={`release__version${version === LATEST_VERSION ? ' release__version--latest' : ''}`}
            >
              <span className="release__version-date">{version.date}</span>
              <span className="release__version-title">
                <Link
                  className="about__link release__version-link"
                  to={versionPath(update, version)}
                >
                  {versionTitle(update, version)}
                </Link>
                {version === LATEST_VERSION && <span className="release__latest">Latest</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {update.image && (
        <div className="release__media">
          <ScreenshotImage
            className="release__image"
            image={update.image.src}
            alt={update.image.alt}
            sizes="(max-width: 900px) 100vw, 50vw"
            style={update.image.position ? { objectPosition: update.image.position } : undefined}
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
        See what's new, changed, and fixed in each version, and find the notes for every past update.
      </PageHero>

      <About heading="Updates" className="about--after-hero">
        {UPDATES.length > 0 ? (
          <ol className="release-notes">
            {UPDATES.map((update, index) => (
              <Fragment key={update.name}>
                {index > 0 && (
                  <li className="release-notes__divider" aria-hidden="true">
                    <Divider />
                  </li>
                )}
                <Reveal as="li">
                  <UpdateEntry update={update} />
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
