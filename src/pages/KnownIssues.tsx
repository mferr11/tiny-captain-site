import { Fragment, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ICONS, SCREENSHOTS } from '../assets'
import About from '../components/About'
import Cta from '../components/Cta'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import './KnownIssues.css'
import Divider from '../components/Divider'

type IssueStatus = 'investigating' | 'fix-coming' | 'fixed'

type KnownIssue = {
  title: string
  description: string
  status: IssueStatus
  // Optional: something players can do in the meantime.
  workaround?: string
}

const STATUS: Record<IssueStatus, { label: string; accent: string }> = {
  investigating: { label: 'Investigating', accent: '#c1443a' },
  'fix-coming': { label: 'Fix Coming Next Update', accent: '#3d7bc4' },
  fixed: { label: 'Fixed', accent: '#4f9e5a' },
}

// ---------------------------------------------------------------------------
// Edit these to update the page. Bump LAST_UPDATED whenever the list changes.
// When the list is empty, the page shows a "no known issues" message instead.
// ---------------------------------------------------------------------------
const LAST_UPDATED = '9 December 2026'

const KNOWN_ISSUES: KnownIssue[] = [
  {
    title: 'Physics Issues After Being Hit by a Cannonball',
    description:
      'After being shot by a cannonball, ships can sometimes recieve larger than intended physics impulses and flip upside down, becoming stuck.',
    status: 'investigating',
  },
  {
    title: 'Level Up Sound Effect Not Playing',
    description: 'The level up sound effect is not playing when players reach a new level.',
    status: 'fix-coming',
  },
  {
    title: 'Jarring Water Region Colour Transitions',
    description:
      'When moving back and forth between different regions or biomes in quick succession, the water and atmosphere colours can change abruptly, rather than smoothly transitioning.',
    status: 'fix-coming',
  },
  {
    title: 'Hold to Interact time can accrue without a valid interaction target',
    description:
      'If you hold the interact button while not looking at a valid interaction target, the time can accrue and cause an interaction to trigger when you look at a valid target, without needing to hold the interact button for the full interact duration.',
    status: 'fix-coming',
  },
  {
    title: 'Last Stand Effect Always Active',
    description: "The Last Stand perk effect is always active, regardless of the player's health.",
    status: 'fix-coming',
  },
]

// Issues are shown grouped by status, in this order, with a divider between groups.
const STATUS_ORDER: IssueStatus[] = ['investigating', 'fix-coming', 'fixed']

const SORTED_ISSUES = [...KNOWN_ISSUES].sort(
  (a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status),
)

export default function KnownIssues() {
  return (
    <>
      <PageHero
        eyebrow="Known Issues"
        title="Rough Waters Ahead"
        image={SCREENSHOTS.ghostBrazier}
        imagePosition="center 40%"
        back={{ to: '/support', label: 'Back to Support' }}
        compact
      >
        Tiny Captain is still being built, and not every ship is sea-worthy just yet. These are the
        bugs I already know about and what's being done to fix them.
      </PageHero>

      <About
        heading="Current Issues"
        className="about--after-hero"
        leftImage={ICONS.skull}
        leftShift="top"
        rightImage={ICONS.barrel}
        rightShift="bottom"
      >
        <Reveal as="p" className="about__text known-issues__updated">
          Last updated {LAST_UPDATED}
        </Reveal>

        {KNOWN_ISSUES.length > 0 ? (
          // One reveal for the whole list, so every issue appears together rather
          // than each waiting to be scrolled to. They still stagger in by their
          // --issue-index (KnownIssues.css).
          <Reveal as="ul" className="known-issues">
            {SORTED_ISSUES.map((issue, index) => {
              const status = STATUS[issue.status]
              const startsNewGroup = index > 0 && SORTED_ISSUES[index - 1].status !== issue.status
              const indexStyle = { '--issue-index': index } as CSSProperties
              return (
                <Fragment key={issue.title}>
                  {startsNewGroup && (
                    <li className="known-issues__divider" aria-hidden="true" style={indexStyle}>
                      <Divider size="small" />
                    </li>
                  )}
                  <li style={indexStyle}>
                    <article
                      className="known-issue"
                      style={{ '--issue-accent': status.accent } as CSSProperties}
                    >
                      <div className="known-issue__header">
                        <h3 className="known-issue__title">{issue.title}</h3>
                        <span className="known-issue__status">{status.label}</span>
                      </div>
                      <p className="known-issue__text">{issue.description}</p>
                      {issue.workaround && (
                        <p className="known-issue__text known-issue__workaround">
                          <span className="known-issue__workaround-label">Workaround: </span>
                          {issue.workaround}
                        </p>
                      )}
                    </article>
                  </li>
                </Fragment>
              )
            })}
          </Reveal>
        ) : (
          <Reveal as="p" className="about__text">
            Smooth sailing! There are no known issues right now.
          </Reveal>
        )}

        <Divider />

        <Reveal as="p" className="about__text known-issues__report">
          Found something that isn't listed?{' '}
          <Link className="about__link" to="/report">
            Report it here
          </Link>
          , including what you were doing when it happened.
        </Reveal>
      </About>

      <Cta />
    </>
  )
}
