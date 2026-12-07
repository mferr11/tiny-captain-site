import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ICONS, SCREENSHOTS } from '../assets'
import About from '../components/About'
import Cta from '../components/Cta'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { SUPPORT_EMAIL } from '../constants'
import './Support.css'

type SupportCard = {
  label: string
  detail: ReactNode
  icon: string
  // A route on the site, or an href (like mailto:) for anything else.
  to?: string
  href?: string
  action: string
}

const CARDS: SupportCard[] = [
  {
    label: 'FAQ',
    detail: 'Answers to the most common questions about the game, the demo, and your PC.',
    icon: ICONS.scroll,
    to: '/faq',
    action: 'Read the FAQ',
  },
  {
    label: 'Known Issues',
    detail: 'Bugs I already know about, and where each fix is at. Check here before reporting one.',
    icon: ICONS.skull,
    to: '/known-issues',
    action: 'See known issues',
  },
  {
    label: 'Report a Bug',
    detail: (
      <>
        Found something new, or have feedback? Email me at{' '}
        <span className="support-card__email">{SUPPORT_EMAIL}</span>.
      </>
    ),
    icon: ICONS.map,
    href: `mailto:${SUPPORT_EMAIL}`,
    action: 'Send an email',
  },
]

function SupportCardBody({ card }: { card: SupportCard }) {
  return (
    <>
      <span
        className="support-card__icon"
        style={{ '--icon-src': `url("${card.icon}")` } as CSSProperties}
        aria-hidden="true"
      />
      <span className="support-card__label">{card.label}</span>
      <span className="support-card__detail">{card.detail}</span>
      <span className="support-card__action">
        {card.action}
        <span aria-hidden="true"> →</span>
      </span>
    </>
  )
}

export default function Support() {
  return (
    <>
      <PageHero
        eyebrow="Support"
        title="Need a Hand, Captain?"
        image={SCREENSHOTS.spiritRuins}
        imagePosition="center 40%"
        compact
      >
        Whether you've got a question, hit a bug, or just want to share some feedback, this is the
        place to start.
      </PageHero>

      <About heading="How Can I Help?" className="support-section">
        <ul className="support-cards">
          {CARDS.map((card, index) => (
            <Reveal as="li" key={card.label} delay={index * 100}>
              {card.to ? (
                <Link className="support-card" to={card.to}>
                  <SupportCardBody card={card} />
                </Link>
              ) : (
                <a className="support-card" href={card.href}>
                  <SupportCardBody card={card} />
                </a>
              )}
            </Reveal>
          ))}
        </ul>
      </About>

      <Cta />
    </>
  )
}
