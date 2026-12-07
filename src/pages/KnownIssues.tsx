import type { CSSProperties } from 'react'
import { ICONS, SCREENSHOTS } from '../assets'
import About from '../components/About'
import Cta from '../components/Cta'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { SUPPORT_EMAIL } from '../constants'
import './KnownIssues.css'

type IssueStatus = 'investigating' | 'fix-coming' | 'fixed'

type KnownIssue = {
  title: string
  description: string
  status: IssueStatus
  // Optional: something players can do in the meantime.
  workaround?: string
}

const STATUS: Record<IssueStatus, { label: string; accent: string }> = {
  investigating: { label: 'Investigating', accent: '#d97b2e' },
  'fix-coming': { label: 'Fix Coming', accent: '#3d7bc4' },
  fixed: { label: 'Fixed', accent: '#4f9e5a' },
}

// ---------------------------------------------------------------------------
// Edit these to update the page. Bump LAST_UPDATED whenever the list changes.
// When the list is empty, the page shows a "no known issues" message instead.
// ---------------------------------------------------------------------------
const LAST_UPDATED = '8 December 2026'

const KNOWN_ISSUES: KnownIssue[] = [
  {
    title: 'Example issue: replace me',
    description:
      'A short description of what goes wrong and when it happens, so players can tell whether it matches what they saw.',
    status: 'investigating',
    workaround: 'If there is one, a way to avoid or get past the issue until the fix lands.',
  },
]

export default function KnownIssues() {
  return (
    <>
      <PageHero
        eyebrow="Known Issues"
        title="Rough Waters Ahead"
        image={SCREENSHOTS.ghostBrazier}
        imagePosition="center 40%"
        back={{ to: '/support', label: 'Back to Support' }}
      >
        Tiny Captain is still being built, and not every plank is nailed down yet. These are the
        bugs I already know about and where each fix is at.
      </PageHero>

      <About heading="Current Issues" leftImage={ICONS.skull} rightImage={ICONS.explosion}>
        <Reveal as="p" className="about__text known-issues__updated">
          Last updated {LAST_UPDATED}
        </Reveal>

        {KNOWN_ISSUES.length > 0 ? (
          <ul className="known-issues">
            {KNOWN_ISSUES.map((issue, index) => {
              const status = STATUS[issue.status]
              return (
                <Reveal as="li" key={issue.title} delay={index * 100}>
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
                </Reveal>
              )
            })}
          </ul>
        ) : (
          <Reveal as="p" className="about__text">
            Smooth sailing! There are no known issues right now.
          </Reveal>
        )}

        <Reveal as="p" className="about__text known-issues__report">
          Found something that isn't listed? Send the details to{' '}
          <a className="about__link" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
          , including what you were doing when it happened.
        </Reveal>
      </About>

      <Cta />
    </>
  )
}
