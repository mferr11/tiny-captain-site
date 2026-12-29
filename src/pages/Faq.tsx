import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ICONS, SCREENSHOTS } from '../assets'
import About from '../components/About'
import Cta from '../components/Cta'
import ExternalLink from '../components/ExternalLink'
import FaqItem from '../components/FaqItem'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { steamUrl } from '../constants'
import './Faq.css'

type Question = {
  question: string
  answer: ReactNode
}

type QuestionGroup = {
  heading: string
  leftImage: string
  rightImage: string
  questions: Question[]
}

const GROUPS: QuestionGroup[] = [
  {
    heading: 'The Game',
    leftImage: ICONS.compass,
    rightImage: ICONS.flag,
    questions: [
      {
        question: 'What is Tiny Captain?',
        answer: (
          <>
            Tiny Captain is a pirate adventure on the high seas. You command a tiny ship in a vast,
            cursed ocean, taking on voyages, exploring uncharted waters, battling rival ships, and
            upgrading your ship along the way. See the{' '}
            <Link className="about__link" to="/gameplay">
              Gameplay
            </Link>{' '}
            page for a closer look.
          </>
        ),
      },
      {
        question: 'Is there a story or campaign?',
        answer: (
          <>
            Yes. Alongside the repeatable voyages there's a story campaign, told through one-shot
            campaign voyages that follow the lost treasure of Captain Marrow and the curse rising
            from the Sunken Graveyard. Read more on the{' '}
            <Link className="about__link" to="/story">
              Story
            </Link>{' '}
            page.
          </>
        ),
      },
      {
        question: 'Is there multiplayer?',
        answer: (
          <>
            No. Tiny Captain is a single-player adventure. It's just you, your tiny ship, and
            whatever's lurking out on the waves.
          </>
        ),
      },
      {
        question: 'How much does Tiny Captain cost?',
        answer: <>As the game is still being built, there's no price to share just yet.</>,
      },
      {
        question: 'Who is making Tiny Captain?',
        answer: <>Just me! I'm Mitchell Ferreira, and I'm developing Tiny Captain solo.</>,
      },
    ],
  },
  {
    heading: 'The Demo',
    leftImage: ICONS.map,
    rightImage: ICONS.scroll,
    questions: [
      {
        question: 'Where can I play the demo?',
        answer: (
          <>
            The demo is out now, and it's free! Download it from the Tiny Captain page on{' '}
            <ExternalLink className="about__link" href={steamUrl('faq-demo')}>
              Steam
            </ExternalLink>
            .
          </>
        ),
      },
      {
        question: "What's in the demo?",
        answer: (
          <>
            Two major regions, two biomes, a small selection of enemies, perks, and voyages, and the
            first campaign voyage of the story. The{' '}
            <Link className="about__link" to="/demo">
              Demo
            </Link>{' '}
            page lists everything that's included.
          </>
        ),
      },
      {
        question: 'Will demo progress carry over to the full game?',
        answer: (
          <>
            No. As the demo is a work in progress and many things may change as new content is
            added, progress made in the demo will not carry over.
          </>
        ),
      },
      {
        question: 'How do I report a bug or send feedback?',
        answer: (
          <>
            First check the{' '}
            <Link className="about__link" to="/known-issues">
              Known Issues
            </Link>{' '}
            page to see if it's already on my list. If it isn't, send it through the{' '}
            <Link className="about__link" to="/report">
              report form
            </Link>
            . Tiny Captain is still being built, so every piece of feedback helps shape the full
            game.
          </>
        ),
      },
    ],
  },
  {
    heading: 'Platforms & Requirements',
    leftImage: ICONS.pvp,
    rightImage: ICONS.barrel,
    questions: [
      {
        question: 'What platforms is Tiny Captain on?',
        answer: (
          <>
            Tiny Captain is coming to PC on{' '}
            <ExternalLink className="about__link" href={steamUrl('faq-platforms')}>
              Steam
            </ExternalLink>
            .
          </>
        ),
      },
      {
        question: 'What are the minimum system requirements?',
        answer: (
          <>
            Windows 10, an Intel i5 quad-core at 2.7 GHz, 8 GB of RAM, a GTX 660 or RX 460, and 2 GB
            of storage. These are also listed on the{' '}
            <Link className="about__link" to="/demo">
              Demo
            </Link>{' '}
            page.
          </>
        ),
      },
      {
        question: 'Can I play with a controller?',
        answer: (
          <>
            Yes! The whole demo, menus included, can be played with a controller as of demo version
            1.2, and the on-screen prompts switch between keyboard and controller. For now, the demo
            only shows PlayStation button icons.
          </>
        ),
      },
    ],
  },
  {
    heading: 'Support & Contact',
    leftImage: ICONS.chest,
    rightImage: ICONS.skull,
    questions: [
      {
        question: 'How can I support Tiny Captain?',
        answer: (
          <>
            The best way is to{' '}
            <ExternalLink className="about__link" href={steamUrl('faq-support')}>
              wishlist it on Steam
            </ExternalLink>
            . Wishlists help the game get seen, and you'll hear about the full release the moment it
            lands. Telling a friend or two doesn't hurt either!
          </>
        ),
      },
      {
        question: "My question isn't answered here.",
        answer: (
          <>
            Ask me through the{' '}
            <Link className="about__link" to="/report?type=question">
              contact form
            </Link>{' '}
            and I'll get back to you.
          </>
        ),
      },
    ],
  },
]

export default function Faq() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions From the Crew"
        image={SCREENSHOTS.kelpForest}
        back={{ to: '/support', label: 'Back to Support' }}
        compact
        imagePosition="center 40%"
      >
        Everything you've been wondering about Tiny Captain, from what's in the demo to what your
        ship needs to set sail. Can't find your answer?{' '}
        <Link className="about__link" to="/report?type=question">
          Send me a message
        </Link>
        .
      </PageHero>

      {GROUPS.map((group, groupIndex) => (
        <About
          key={group.heading}
          heading={group.heading}
          className={groupIndex === 0 ? 'about--after-hero' : undefined}
          leftImage={group.leftImage}
          leftShift="top"
          rightImage={group.rightImage}
          rightShift="bottom"
        >
          <div className="faq-list">
            {group.questions.map((item, index) => (
              <Reveal key={item.question} delay={index * 100}>
                <FaqItem question={item.question}>{item.answer}</FaqItem>
              </Reveal>
            ))}
          </div>
        </About>
      ))}

      <Cta />
    </>
  )
}
