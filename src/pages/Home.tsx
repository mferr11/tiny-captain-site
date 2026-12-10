import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { HERO_SLIDES, ICONS, SCREENSHOTS } from '../assets'
import About from '../components/About'
import Carousel from '../components/Carousel'
import Cta from '../components/Cta'
import ExternalLink from '../components/ExternalLink'
import Reveal from '../components/Reveal'
import Showcase from '../components/Showcase'
import { steamUrl } from '../constants'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import './Home.css'

const ADVENTURE_IMAGES = [
  {
    image: SCREENSHOTS.sunkenBattlefield,
    alt: 'A tiny ship sailing past a smoking wreck as glowing ghost ships close in',
    title: 'Sunken Battlefield',
  },
  {
    image: SCREENSHOTS.kelpForest,
    alt: 'A tiny ship weaving through dense green kelp, past rocks and floating driftwood',
    title: 'Kelp Forest',
  },
  {
    image: SCREENSHOTS.spiritRuins,
    alt: 'A tiny ship sailing among broken stone pillars and arches set with glowing blue crystals',
    title: 'Ancient Ruins',
  },
  {
    image: SCREENSHOTS.graveyardLocation,
    alt: 'A tiny ship sailing between ancient stone pillars and a glowing archway',
    title: 'The Sunken Graveyard',
  },
  {
    image: SCREENSHOTS.sunriseShipwreck,
    alt: 'A tiny ship sailing past a shipwreck at sunrise',
    title: 'Shipwreck at Sea',
  },
  {
    image: SCREENSHOTS.ghostBrazier,
    alt: 'A tiny ship among rocks and giant ribs, below a stone tower burning with blue fire',
    title: 'A Mysterious Tower',
  },
  {
    image: SCREENSHOTS.coralReef,
    alt: 'A tiny ship sailing between flower-covered coral islands and a dark stone tower',
    title: 'Coral Reef',
  },
]

const EYEBROW_WORDS = ['Hidden Secrets', 'Untold Riches', 'Adventure and Glory']
const EYEBROW_ROTATE_MS = 3200

function EyebrowRotator() {
  const prefersReducedMotion = usePrefersReducedMotion()
  if (prefersReducedMotion) return <span>{EYEBROW_WORDS[0]}</span>
  return <AnimatedEyebrow />
}

function AnimatedEyebrow() {
  const [index, setIndex] = useState(0)
  const [hasRotated, setHasRotated] = useState(false)
  const previousIndexRef = useRef(0)

  useEffect(() => {
    const id = setTimeout(() => {
      previousIndexRef.current = index
      setHasRotated(true)
      setIndex((index + 1) % EYEBROW_WORDS.length)
    }, EYEBROW_ROTATE_MS)
    return () => clearTimeout(id)
  }, [index])

  return (
    <span className="hero__eyebrow-cycle">
      {hasRotated && (
        <span
          key={`out-${previousIndexRef.current}`}
          className="hero__eyebrow-word hero__eyebrow-word--out"
          aria-hidden="true"
        >
          {EYEBROW_WORDS[previousIndexRef.current]}
        </span>
      )}
      <span key={`in-${index}`} className="hero__eyebrow-word hero__eyebrow-word--in">
        {EYEBROW_WORDS[index]}
      </span>
    </span>
  )
}

// How long each hero slide shows before the next fades in. Keep in step with the
// pan animation's length in Home.css (this plus the fade).
const HERO_SLIDE_MS = 7000

// Loads a slide's image the same way its <img> will (same srcset and sizes), so
// the browser picks the same file and the <img> finds it already cached.
function preloadSlide(slide: (typeof HERO_SLIDES)[number]) {
  const img = new Image()
  img.sizes = '100vw'
  img.srcset = slide.srcSet
  img.src = slide.src
  return img.decode()
}

function HeroSlideshow() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: -1 })
  // Only the first slide is in the initial markup. Each later one is added once
  // it has downloaded, so the page doesn't fetch every image up front.
  const [mounted, setMounted] = useState(1)

  useEffect(() => {
    if (prefersReducedMotion || HERO_SLIDES.length < 2) return
    let cancelled = false
    const next = (index + 1) % HERO_SLIDES.length
    let timer = 0
    const shown = new Promise<void>((resolve) => {
      timer = window.setTimeout(resolve, HERO_SLIDE_MS)
    })
    const loaded = preloadSlide(HERO_SLIDES[next]).then(() => {
      if (!cancelled) setMounted((count) => Math.max(count, next + 1))
    })
    // Waits for both, so a slow connection holds the current slide rather than
    // fading to a blank one. If the image fails, the current slide stays.
    Promise.all([shown, loaded])
      .then(() => {
        if (!cancelled) setSlide({ index: next, previous: index })
      })
      .catch(() => {})
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [index, prefersReducedMotion])

  return (
    <div className="hero__slides" aria-hidden="true">
      {HERO_SLIDES.slice(0, mounted).map((slide, i) => {
        const state = i === index ? 'active' : i === previous ? 'previous' : 'hidden'
        return (
          <img
            key={slide.src}
            className={`hero__slide hero__slide--${state} hero__slide--pan-${i % 2 ? 'b' : 'a'}`}
            src={slide.src}
            srcSet={slide.srcSet}
            sizes="100vw"
            alt=""
            decoding="async"
            // Lowercase, as React 18 doesn't know the fetchPriority prop.
            {...(i === 0 && { fetchpriority: 'high' })}
          />
        )
      })}
    </div>
  )
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroSlideshow />
        <div className="hero__overlay" />
        <div className="hero__inner">
          <p className="hero__eyebrow">
            A World of <EyebrowRotator />
          </p>
          <h1 className="hero__title">
            Tiny
            <br />
            Captain
          </h1>
          <p className="hero__byline">A game by Mitchell Ferreira</p>
          <div className="btn-row hero__cta">
            <ExternalLink className="btn-gold" href={steamUrl('home-hero')}>
              Wishlist on Steam
            </ExternalLink>
            <ExternalLink className="btn-outline" href={steamUrl('home-hero-demo')}>
              Play the Free Demo
            </ExternalLink>
          </div>
        </div>
      </section>
      <Showcase
        image={SCREENSHOTS.ghostBrazier}
        alt="A tiny ship among rocks and giant ribs, below a stone tower burning with blue fire"
        topCaption="Discover an epic pirate adventure"
        bottomCaption="out on the waves"
        topTilt="right"
        bottomTilt="left"
      />
      <About
        heading="About the Game"
        leftImage={ICONS.compass}
        leftShift="top"
        rightImage={ICONS.scroll}
        rightShift="bottom"
        cta={
          <Link to="/story" className="btn-gold">
            Learn more about the story
          </Link>
        }
      >
        <Reveal as="p" className="about__text">
          Become a Tiny Captain and command a tiny ship in a vast, cursed ocean.
          <span className="about__emphasis"> Sail, fight, and loot</span> your way across a variety
          of regions, from sun-drenched isles to cursed graveyards. Trade cannon fire with rival
          pirates, dodge disciplined broadsides from the Navy, and brave fog-choked shores where
          ghost ships still sail long after their crews went down. Every voyage brings treasure,
          every upgrade makes you deadlier, and every encounter brings you closer to uncovering the
          secrets of this world.
        </Reveal>

        <Reveal as="p" className="about__text" delay={100}>
          But not every wreck is just wreckage. Legend speaks of
          <span className="about__emphasis"> Captain Marrow</span>, and of three relics tied to
          whatever fate befell her. Rumour has it the first lies deep in cursed waters, protected by
          an ancient foe. Chase the legend far enough, and you might uncover
          <span className="about__emphasis"> her long-lost treasure</span>, along with what really
          happened to Marrow, and what's waiting to rise if you're not careful...
        </Reveal>
      </About>

      <Showcase
        image={SCREENSHOTS.kelpForest}
        alt="A tiny ship weaving through dense green kelp, past rocks and floating driftwood"
        topCaption="Secrets lurk in every corner"
        bottomCaption="waiting to be discovered"
        topTilt="left"
        bottomTilt="right"
      />

      <About
        heading="Explore a World of Adventure"
        leftImage={ICONS.yen}
        leftShift="bottom"
        rightImage={ICONS.barrel}
        rightShift="top"
      >
        <Reveal as="p" className="about__text">
          Your journey starts in the <span className="about__emphasis">Sunshard Isles</span>, an
          idyllic archipelago inhabited by rogue merchants. As you explore you'll encounter
          beautiful coral reefs and verdant kelp forests, but also treacherous whirlpools and sunken
          ruins. And be ready to batten down the hatches as you weather dangerous storms and
          navigate through thick fog banks, as even the ocean itself can be a formidable adversary.
        </Reveal>

        <Reveal as="p" className="about__text" delay={100}>
          Outside the Sunshard Isles, you'll find the{' '}
          <span className="about__emphasis">Pirate Freewaters</span>, the{' '}
          <span className="about__emphasis">Navy's Iron Dominion</span>, and the eerie
          <span className="about__emphasis"> Sunken Graveyard</span>, each with its own dangers and
          secrets. Travel beyond these three regions, and danger lurks in the unknown and uncharted
          waters, where something bigger than any ship may be waiting to strike...
        </Reveal>
      </About>

      <Carousel images={ADVENTURE_IMAGES} label="Places to explore" />

      <section className="home-demo">
        <Reveal as="p" className="about__text">
          Want to see these waters for yourself? The free Tiny Captain demo is out now, letting you
          sail through the <span className="about__emphasis">Sunshard Isles</span> and brave the{' '}
          <span className="about__emphasis">Sunken Graveyard</span>.
        </Reveal>
        <div className="btn-row home-demo__actions">
          <ExternalLink className="btn-gold" href={steamUrl('home-demo')}>
            Play the Free Demo
          </ExternalLink>
          <Link to="/demo" className="btn-outline">
            Learn about the demo
          </Link>
        </div>
      </section>

      <Showcase
        image={SCREENSHOTS.bountyVoyage}
        alt="A tiny ship firing on rogue merchant ships during a bounty voyage to sink their flagship"
        topCaption="Sink rival crews"
        bottomCaption="and establish your reputation"
        topTilt="right"
        bottomTilt="left"
        imagePosition="center 15%"
      />

      <About
        heading="Level Up Your Ship"
        leftImage={ICONS.pvp}
        leftShift="top"
        rightImage={ICONS.chest}
        rightShift="bottom"
        cta={
          <Link to="/gameplay" className="btn-gold">
            Explore gameplay features
          </Link>
        }
      >
        <Reveal as="p" className="about__text">
          Complete voyages, loot sunken wrecks, and defeat rival crews to earn
          <span className="about__emphasis"> gold and fame.</span> Use gold to purchase supplies and
          cosmetics, allowing you to customise your ship's appearance to your liking. And when you
          earn enough fame you'll level up your ship, boosting your health, speed, cargo capacity
          and firepower!
        </Reveal>

        <Reveal as="p" className="about__text" delay={100}>
          But gaining fame isn't the only way to strengthen your ship. Collect resources and{' '}
          <span className="about__emphasis">unlock crafting recipes for perks</span>, powerful
          abilities that can turn the tide of battle in your favour. Overwhelm your foes with the
          mighty triple gun, sustain yourself during battle with lifestealing leeching rounds, or
          outmanoeuvre your enemies with the speed of the wind burst! Combine perks to create a ship
          that suits your playstyle, and{' '}
          <span className="about__emphasis">become the most feared pirate on the seas!</span>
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
