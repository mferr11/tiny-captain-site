import { ICONS, SCREENSHOTS } from '../assets'
import About from '../components/About'
import Cta from '../components/Cta'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Showcase from '../components/Showcase'

export default function Story() {
  return (
    <>
      <PageHero
        eyebrow="The Story"
        title="Some Legends Are Best Left Buried"
        image={SCREENSHOTS.sunkenBattlefield}
      >
        The Sunken Graveyard is a place of mystery and danger, where the spirits of the past still
        linger and roam looking for vengeance. But it wasn't always this way, and the story of how
        it changed begins with a legend some sailors still whisper about...
      </PageHero>

      <Showcase
        image={SCREENSHOTS.ghostCombat}
        alt="A tiny ship trading cannon fire with two glowing ghost ships beside an old wreck and giant ribs"
        topCaption="An ancient curse wreaks havoc"
        bottomCaption="on the ocean and beyond"
        topTilt="left"
        bottomTilt="right"
        imagePosition="center 20%"
        priority
      />

      <About heading="The Lost Treasure of Captain Marrow" leftImage={ICONS.chest}>
        <Reveal as="p" className="about__text">
          Long ago a pirate captain named Marrow vanished into legend, taking her fortune and her
          crew down with her. No wreck was ever found and no grave ever marked, only a story passed
          from port to port of a treasure still waiting at the bottom of the world. Three relics are
          said to hold the key to it. One is locked away in a Navy vault. One was hidden by someone
          who hopes it is never found. And one went down with her ship, guarded by hands that never
          let go.
        </Reveal>
      </About>

      <About heading="An Ancient Curse Is Unleashed" rightImage={ICONS.fire}>
        <Reveal as="p" className="about__text" delay={100}>
          There was one rule every sailor understood without ever needing to say it aloud: Don't
          disturb the dead. The Navy didn't know that rule, or didn't care. Chasing a rich vein of
          ore, their drilling rigs bore straight into a wreck that should have been left alone,
          unleashing something ancient and restless out onto the world. The fleet they sent never
          left the Graveyard, but something else did...
        </Reveal>
      </About>

      <About heading="The Spirit's Vengeance" leftImage={ICONS.skull}>
        <Reveal as="p" className="about__text" delay={200}>
          Marrow's crew rise not to guard their gold, but to finish a fight they never got to have.
          Ghost ships begin drifting past the Graveyard's old boundaries, a rising tide of hauntings
          that bleeds out into the world. Sailors speak of spectral sails on the horizon, and
          sightings of ghostly fog and ancient stone towers rising from the depths. Somewhere
          beneath it all, Marrow's own crew is still out there, closer than anyone sailing these
          waters would like to believe.
        </Reveal>
      </About>

      <About heading="And Then There's You">
        <Reveal as="p" className="about__text">
          You don't know any of this. You're the captain of a tiny ship, looking for steady work, a
          little gold, and maybe a better boat. So when someone offers to pay you to find a missing
          sailor, you take the job. It should be simple. But each job is stranger than the last, the
          trail keeps leading back to the Graveyard, and the deeper you dig, the worse things seem
          to get.
        </Reveal>
      </About>

      <Showcase
        image={SCREENSHOTS.graveyardLocation}
        alt="A tiny ship sailing between ancient stone pillars and a glowing archway"
        topCaption="Ancient ruins are"
        bottomCaption="waiting to be uncovered"
        topTilt="right"
        bottomTilt="left"
        imagePosition="center 10%"
      />

      <Cta />
    </>
  )
}
