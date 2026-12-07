import { useLocation } from 'react-router-dom'
import { SCREENSHOTS } from '../assets'
import { steamUrl } from '../constants'
import ExternalLink from './ExternalLink'
import ScreenshotImage from './ScreenshotImage'
import './Cta.css'

export default function Cta() {
  // Tag the link with the page it's on, e.g. cta-story, so Steam's UTM report
  // shows which page's call to action drives wishlists.
  const { pathname } = useLocation()
  const page = pathname.replace(/^\/+|\/+$/g, '') || 'home'

  return (
    <section className="cta">
      <ScreenshotImage
        className="cta__image"
        image={SCREENSHOTS.lowHealthCombat}
        sizes="100vw"
        alt=""
      />
      <div className="cta__overlay" />
      <div className="cta__inner">
        <h2 className="cta__heading">Set Sail Today</h2>
        <p className="cta__text">
          The free demo is out now on Steam. Take the helm of your own tiny ship today, and wishlist
          Tiny Captain to be the first to know when the full game sets sail.
        </p>
        <div className="btn-row cta__actions">
          <ExternalLink className="btn-gold btn-gold--large" href={steamUrl(`cta-${page}`)}>
            Wishlist on Steam
          </ExternalLink>
          <ExternalLink className="btn-outline btn-gold--large" href={steamUrl(`cta-${page}-demo`)}>
            Play the Free Demo
          </ExternalLink>
        </div>
      </div>
    </section>
  )
}
