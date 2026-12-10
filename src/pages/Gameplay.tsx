import { ICONS, SCREENSHOTS } from '../assets'
import About from '../components/About'
import Carousel from '../components/Carousel'
import Cta from '../components/Cta'
import Divider from '../components/Divider'
import GameplayShot from '../components/GameplayShot'
import PageHero from '../components/PageHero'
import PerkColumns, { type Perk } from '../components/PerkColumns'
import Reveal from '../components/Reveal'
import Showcase from '../components/Showcase'
import TagRow from '../components/TagRow'
import './Gameplay.css'

const ENEMY_IMAGES = [
  {
    image: SCREENSHOTS.rogueMerchantsEnemy,
    alt: 'A pair of rogue merchants',
    title: 'Rogue Merchants',
  },
  { image: SCREENSHOTS.ghostShipEnemy, alt: 'A ghost ship', title: 'Ghost Ships' },
  { image: SCREENSHOTS.pirateShipEnemy, alt: 'A pirate ship', title: 'Pirates' },
  { image: SCREENSHOTS.navyShipEnemy, alt: 'A navy ship', title: 'The Navy' },
]

const VOYAGE_TYPES = [
  { label: 'Bounty', detail: 'Hunt down and sink enemy ships', accent: '#c1443a' },
  { label: 'Escort', detail: 'Protect a vessel through hostile waters', accent: '#3d7bc4' },
  { label: 'Recovery', detail: 'Salvage cargo before it sinks to the depths' },
]

const PERKS: Perk[] = [
  {
    label: 'Triple Gun',
    detail: 'While active, each cannonshot fires three rounds for the cost of one',
    kind: 'active',
  },
  {
    label: 'Shockwave',
    detail: 'Creates a shockwave when activated that damages and knocks back nearby enemies',
    kind: 'active',
  },
  {
    label: 'Wind Burst',
    detail: "When activated, harnesses the power of the wind to boost your ship's speed",
    kind: 'active',
  },
  {
    label: 'Leeching Rounds',
    detail: 'Every cannonball drains health from enemies, but deals less damage overall',
    kind: 'passive',
  },
  {
    label: 'Durable Repairs',
    detail:
      'Grants armour to your ship every time you repair it, but repairs are twice as expensive',
    kind: 'passive',
  },
  {
    label: 'Volatile Rounds',
    detail:
      'Every cannonshot has a chance to be replaced with a flameshot, chainshot, or explosive shot',
    kind: 'passive',
  },
]

const AMMO_TYPES = [
  { label: 'Regular Shot', detail: 'A sturdy ball of iron ready to wound your enemy' },
  { label: 'Chainshot', detail: 'Tangles the rigging and slows a target', accent: '#3d7bc4' },
  {
    label: 'Flameshot',
    detail: 'Sets the hull ablaze and deals damage over time',
    accent: '#d97b2e',
  },
  {
    label: 'Explosive Shot',
    detail: 'Deals massive damage and leaves them burning',
    accent: '#c1443a',
  },
]

export default function Gameplay() {
  return (
    <>
      <PageHero
        eyebrow="The Gameplay"
        title="What Does Being a Captain Look Like?"
        image={SCREENSHOTS.sunriseShipwreck}
        imagePosition="center 30%"
      >
        Take a look at the gameplay of Tiny Captain in closer detail. The voyages you'll undertake,
        the obstacles you'll encounter, and the tools and resources you'll use to level up your
        ship.
      </PageHero>

      <Showcase
        image={SCREENSHOTS.coralReef}
        alt="A tiny ship sailing between flower-covered coral islands and a dark stone tower"
        topCaption="A whole world"
        bottomCaption="waiting to be discovered"
        topTilt="left"
        bottomTilt="right"
        priority
      />

      <About
        heading="Embark on Your Maiden Voyage"
        leftImage={ICONS.scroll}
        leftShift="bottom"
        rightImage={ICONS.barrel}
        rightShift="top"
      >
        <Reveal as="p" className="about__text">
          Voyages play an integral role in your adventure. They're the key to earning gold and
          levelling up your ship. Your main source of voyages will be purchasing them from the
          outpost, after which you can embark on a voyage from your ship's menu. There are three
          types of voyages to choose from, each with their own unique challenges and rewards.
        </Reveal>

        <Reveal delay={100}>
          <TagRow variant="feature" bordered footnote="and more coming soon!" tags={VOYAGE_TYPES} />
        </Reveal>

        <Reveal as="p" className="about__text" delay={200}>
          Each voyage is a little different from the last, but you won't have access to every voyage
          from the start. Level up your ship and you'll unlock new, harder voyages that bring better
          rewards!
        </Reveal>
      </About>

      <Divider />

      <About heading="Follow the Campaign">
        <Reveal as="p" className="about__text">
          Not every voyage is one you can repeat. Scattered across the world are
          <span className="about__emphasis"> campaign voyages</span>, one-shot, story-driven
          missions that push the plot of Tiny Captain forward instead of just paying out gold.
        </Reveal>

        <GameplayShot
          image={SCREENSHOTS.lostMerchant}
          alt="A tiny ship pulled up beside a sandy island, with a prompt to talk to the Lost Merchant"
          delay={100}
        />

        <Reveal as="p" className="about__text" delay={100}>
          These voyages are key to making meaningful progression throughout the game. Completing
          campaign voyages will unlock new quests, new encounters, and push you to discover entire
          new regions.
        </Reveal>
      </About>

      <Divider />

      <About
        heading="Explore an Uncharted Ocean"
        leftImage={ICONS.compass}
        leftShift="top"
        rightImage={ICONS.map}
        rightShift="bottom"
      >
        <Reveal as="p" className="about__text">
          The ocean is dotted with islands, outposts, and seaposts, each with its own character, and
          each worth exploring for the resources and supplies your ship needs to survive.
        </Reveal>

        <Reveal as="p" className="about__text" delay={100}>
          Finding them is only half the job. Your ship's basic charts will only mark islands, so to
          keep track of other points of interest, like a{' '}
          <span className="about__emphasis">resource-heavy coral reef</span>, you'll need better
          equipment from a cartographer.
        </Reveal>

        <GameplayShot
          image={SCREENSHOTS.whirlpool}
          alt="A tiny ship caught at the centre of a swirling whirlpool, surrounded by wreckage and rocks"
          delay={100}
        />

        <Reveal as="p" className="about__text" delay={200}>
          But no chart will save you from the weather. Storms can tear apart an unprepared ship,
          whirlpools will pull you in and turn your hull into splinters, and fog banks can rise out
          of thin air, leaving you at the mercy of whatever's lurking in the mist. Keep your eyes on
          the horizon, and your ship ready for anything.
        </Reveal>
      </About>

      <Divider />

      <About
        heading="Upgrade Your Ship"
        leftImage={ICONS.flag}
        leftShift="bottom"
        rightImage={ICONS.chest}
        rightShift="top"
        after={
          <>
            <Reveal delay={300}>
              <PerkColumns perks={PERKS} footnote="and more waiting to be discovered!" />
            </Reveal>

            <Reveal as="p" className="about__text gameplay-perks-outro">
              Choose your perks wisely. A ship built for speed can outrun trouble, while one built
              to brawl will meet it head-on. Whatever your strategy, make sure your ship is ready
              for the challenges ahead.
            </Reveal>
          </>
        }
      >
        <Reveal as="p" className="about__text">
          Every voyage you complete and battle you win earns you gold and fame. Fame levels up your
          ship, and gold buys new voyages and cosmetics. But to truly upgrade your ship, you'll need
          to gather resources and <span className="about__emphasis">craft perks</span>: powerful
          abilities that can turn the tide of battle. Resources aren't easy to come by, but the
          rewards are worth it.
        </Reveal>

        <GameplayShot
          image={SCREENSHOTS.boneShipwreckLooting}
          alt="A tiny ship salvaging a shipwreck among giant ribs, collecting planks, cannonballs, gold, and navy alloy"
          delay={100}
        />

        <Reveal as="p" className="about__text" delay={100}>
          Perks come in two types.{' '}
          <span className="about__emphasis about__emphasis--passive">Passive perks</span> give your
          ship a permanent bonus while equipped, and{' '}
          <span className="about__emphasis">active perks</span> give you a powerful ability that
          needs to recharge after use. Level up your ship to unlock more perk slots, then mix and
          match to build a ship that fights the way you want.
        </Reveal>

        <Reveal as="p" className="about__text" delay={200}>
          Here's a taste of what you can craft.
        </Reveal>
      </About>

      <Showcase
        image={SCREENSHOTS.compassWreckFight}
        alt="A tiny ship trading cannon fire with glowing ghost ships among old wrecks"
        topCaption="Dangers lurk"
        bottomCaption="out on the waves"
        topTilt="left"
        bottomTilt="right"
        imagePosition="center 20%"
      />

      <About
        heading="Master Ship-to-Ship Combat"
        leftImage={ICONS.explosion}
        leftShift="top"
        rightImage={ICONS.skull}
        rightShift="bottom"
      >
        <Reveal as="p" className="about__text">
          Out on the open sea, every fight comes down to two things. How long your hull holds, and
          how hard your cannons hit. <span className="about__emphasis">Planks</span> are used to
          repair your ship, and they're the only thing between you and the bottom of the ocean, so
          keep your hold stocked or you'll quickly sink to the depths!
        </Reveal>

        <GameplayShot
          image={SCREENSHOTS.ghostShipBattle}
          alt="A tiny ship firing on two glowing ghost ships in a foggy graveyard"
          delay={100}
        />

        <Reveal as="p" className="about__text" delay={100}>
          <span className="about__emphasis">Cannonballs</span>, on the other hand, are used to
          attack your enemies. Not every cannonball is the same. Different cannonballs have
          different properties, and some are rarer than others. Load up depending on what's in front
          of you, then make them regret being there.
        </Reveal>

        <Reveal delay={200}>
          <TagRow tags={AMMO_TYPES} />
        </Reveal>
      </About>

      <Divider />

      <About
        heading="Know Your Enemies"
        leftImage={ICONS.explosion}
        leftShift="top"
        rightImage={ICONS.skull}
        rightShift="bottom"
      >
        <Reveal as="p" className="about__text">
          Knowing who you're up against is important too. While your average rogue merchant might
          not give you much trouble, <span className="about__emphasis">ghost crews</span> can
          teleport clean through your broadside, <span className="about__emphasis">pirates</span>{' '}
          fight dirty with mixed ammo and deployable explosives, and{' '}
          <span className="about__emphasis">the Navy</span> can patch their own hull mid-fight and
          call in reinforcements.
        </Reveal>

        <div className="gameplay-carousel-gap">
          <Carousel images={ENEMY_IMAGES} label="Enemies" />
        </div>

        <Reveal as="p" className="about__text" delay={100}>
          But there are more dangers than just the regular crew. Run into a
          <span className="about__emphasis"> Captain's Ship</span> and you're facing something
          worse, an elite commander wielding their own perk they can use against you! And if you
          sail even further, you'll find unique enemies that are even more dangerous, like the{' '}
          <span className="about__emphasis">Coral Raider</span>, an armoured ship that lurks in
          coral reefs.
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
