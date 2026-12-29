import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ICONS, SCREENSHOTS } from '../assets'
import About from '../components/About'
import Chevron from '../components/Chevron'
import Cta from '../components/Cta'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import './Support.css'

type SupportCard = {
  label: string
  detail: ReactNode
  icon: string
  // A route on the site, or an href (like mailto:) for anything else.
  to?: string
  href?: string
  action: string
  // Spans the whole row under the others, laid out side to side.
  wide?: boolean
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
    label: 'Bug Reports and Feedback',
    detail: (
      <>
        Found a bug, have some feedback, or want to ask a question? Send it straight to me, right
        here on the site.
      </>
    ),
    icon: ICONS.map,
    to: '/report',
    action: 'Send a message',
  },
  {
    label: 'Release Notes',
    detail: "See what's new in Tiny Captain and every past update.",
    icon: ICONS.compass,
    to: '/release-notes',
    action: 'Read the release notes',
    wide: true,
  },
]

function cardClass(card: SupportCard) {
  return card.wide ? 'support-card support-card--wide' : 'support-card'
}

function SupportCardBody({ card }: { card: SupportCard }) {
  return (
    <>
      <span
        className="support-card__icon"
        style={{ '--icon-src': `url("${card.icon}")` } as CSSProperties}
        aria-hidden="true"
      />
      <span className="support-card__text">
        <span className="support-card__label">{card.label}</span>
        <span className="support-card__detail">{card.detail}</span>
      </span>
      <span className="support-card__action">
        {card.action}
        <Chevron direction="right" />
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
        Whether you've got a question, hit a bug, want to see what's changed, or just want to share
        some feedback, this is the place to start.
      </PageHero>

      <About heading="How Can I Help?" className="support-section">
        {/* One reveal for the whole set, so the wide card below the row appears with
            the others rather than waiting to be scrolled to. Each card still
            staggers in by its --card-index (Support.css). */}
        <Reveal as="ul" className="support-cards">
          {CARDS.map((card, index) => (
            <li
              key={card.label}
              className={card.wide ? 'support-cards__wide' : undefined}
              style={{ '--card-index': index } as CSSProperties}
            >
              {card.to ? (
                <Link className={cardClass(card)} to={card.to}>
                  <SupportCardBody card={card} />
                </Link>
              ) : (
                <a className={cardClass(card)} href={card.href}>
                  <SupportCardBody card={card} />
                </a>
              )}
            </li>
          ))}
        </Reveal>
      </About>

      <Cta />
    </>
  )
}
