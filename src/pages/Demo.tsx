import { ICONS, SCREENSHOTS } from '../assets'
import About from '../components/About'
import Cta from '../components/Cta'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Showcase from '../components/Showcase'
import TagRow from '../components/TagRow'
import { SUPPORT_EMAIL } from '../constants'

const DEMO_CONTENTS = [
  {
    label: 'Locations',
    points: ['Sunshard Isles', 'Sunken Graveyard', 'Coral Reef', 'Kelp Forest'],
    fullGamePoints: ['Pirate Freewaters', 'Iron Dominion', 'Sapphire Expanse'],
  },
  {
    label: 'Voyages',
    points: ['Bounty Voyage', 'Escort Voyage', 'Recovery Voyage', 'First Campaign Voyage'],
    fullGamePoints: ['Full Story Campaign', 'Monster Hunting Voyages'],
  },
  {
    label: 'Enemies',
    points: ['Rogue Merchants', 'Ghost Ships', "Captain's Ships", 'Coral Raiders'],
    fullGamePoints: ['Pirate Ships', 'Navy Ships', 'Sea Monsters'],
  },
]

const SYSTEM_REQUIREMENTS = [
  { label: 'OS', detail: 'Windows 10' },
  { label: 'CPU', detail: 'Intel i5 Quad-Core, 2.7 GHz' },
  { label: 'Memory', detail: '8 GB RAM' },
  { label: 'GPU', detail: 'GTX 660 / RX 460' },
  { label: 'Storage', detail: '4 GB available space' },
  {
    label: 'Controller',
    detail: 'Not supported in the demo (planned for full release)',
    accent: '#c1443a',
  },
]

export default function Demo() {
  return (
    <>
      <PageHero
        eyebrow="The Demo"
        title="Your First Voyage Is Almost Here"
        image={SCREENSHOTS.lostMerchant}
        imagePosition="center 60%"
      >
        The Tiny Captain demo is on its way. Soon you'll be able to take the helm of your own tiny
        ship, trade cannon fire on the open sea, and get a first taste of the adventure ahead.
        Wishlist on Steam and you'll be the first to know when it's ready to play.
      </PageHero>

      <Showcase
        image={SCREENSHOTS.sunkenBattlefield}
        alt="A tiny ship sailing past a smoking wreck as glowing ghost ships close in"
        topCaption="Your maiden voyage"
        bottomCaption="is just over the horizon"
        topTilt="left"
        bottomTilt="right"
        imagePosition="center 30%"
        priority
      />

      <About heading="What's in the Demo" leftImage={ICONS.compass} rightImage={ICONS.map}>
        <Reveal as="p" className="about__text">
          The Tiny Captain demo offers a taste of what's to come in the full release. Take on a
          voyage, fight and explore, haul back your loot, and upgrade your ship before setting sail
          again. Then play the <span className="about__emphasis">first campaign voyage</span>, where
          you'll begin your journey to uncover the mysteries of the graveyard, getting a taste of
          the full story to come.
        </Reveal>

        <Reveal delay={100}>
          <TagRow variant="feature" dashedLabels tags={DEMO_CONTENTS} />
        </Reveal>
      </About>

      <About heading="Minimum System Requirements" leftImage={ICONS.pvp} rightImage={ICONS.skull}>
        <Reveal as="p" className="about__text">
          Make sure your ship is seaworthy before you set sail.
        </Reveal>

        <Reveal delay={100}>
          <TagRow variant="feature" columns={3} tags={SYSTEM_REQUIREMENTS} />
        </Reveal>
      </About>

      <About
        heading="Help Shape Tiny Captain"
        rightImage={ICONS.scroll}
        rightShift="top"
        leftImage={ICONS.paintbrush}
        leftShift="top"
      >
        <Reveal as="p" className="about__text">
          Tiny Captain is still being built, and the demo is your chance to help steer it. Found a
          bug, loved a fight, or think a voyage could be better? Every piece of feedback helps make
          the full game the best it can be. Feel free to send any feedback or bug reports to{' '}
          <a className="about__link" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
          .
        </Reveal>
      </About>

      <Showcase
        image={SCREENSHOTS.sunriseShipwreck}
        alt="A tiny ship sailing past a shipwreck at sunrise"
        topCaption="Your crew is waiting"
        bottomCaption="for their legendary captain"
        topTilt="right"
        bottomTilt="left"
        imagePosition="center 15%"
      />

      <Cta />
    </>
  )
}
