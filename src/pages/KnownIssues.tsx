import { Fragment, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ICONS, SCREENSHOTS } from '../assets'
import About from '../components/About'
import Cta from '../components/Cta'
import PageHero from '../components/PageHero'
import Divider from '../components/Divider'
import Reveal from '../components/Reveal'
import { KNOWN_ISSUES, type IssueStatus } from '../knownIssues'
import './KnownIssues.css'

const STATUS: Record<IssueStatus, { label: string; accent: string }> = {
  investigating: { label: 'Investigating', accent: '#c1443a' },
  'fix-coming': { label: 'Fix Coming Next Update', accent: '#3d7bc4' },
  fixed: { label: 'Fixed', accent: '#4f9e5a' },
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

function ordinal(day: number) {
  if (day >= 11 && day <= 13) return `${day}th`
  const suffixes: Record<number, string> = { 1: 'st', 2: 'nd', 3: 'rd' }
  return `${day}${suffixes[day % 10] ?? 'th'}`
}

// '2026-12-09' -> '9th December 2026', written like the release notes' dates.
function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return `${ordinal(day)} ${MONTHS[month - 1]} ${year}`
}

// The date src/knownIssues.ts was last committed, filled in by the build
// (vite.config.ts), so it changes whenever the list does.
const LAST_UPDATED = formatDate(__KNOWN_ISSUES_UPDATED__)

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
