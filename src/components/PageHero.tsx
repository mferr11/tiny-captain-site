import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Screenshot } from '../assets'
import Chevron from './Chevron'
import ScreenshotImage from './ScreenshotImage'
import './PageHero.css'

type PageHeroProps = {
  eyebrow: string
  title: string
  image: Screenshot
  imagePosition?: string
  // A small link above the eyebrow, for pages that sit under a hub page.
  back?: { to: string; label: string }
  // Less height and padding, for hub pages whose content should show above the fold.
  compact?: boolean
  // Buttons under the text.
  actions?: ReactNode
  children: ReactNode
}

// The background is a real image rather than a CSS background, so the browser
// finds it in the HTML straight away and can pick the small copy on phones.
export default function PageHero({
  eyebrow,
  title,
  image,
  imagePosition = 'center',
  back,
  compact = false,
  actions,
  children,
}: PageHeroProps) {
  return (
    <section className={`page-hero${compact ? ' page-hero--compact' : ''}`}>
      <ScreenshotImage
        className="page-hero__image"
        image={image}
        sizes="100vw"
        alt=""
        style={{ objectPosition: imagePosition }}
        priority
      />
      <div className="page-hero__inner">
        {back && (
          <Link className="page-hero__back" to={back.to}>
            <Chevron direction="left" />
            {back.label}
          </Link>
        )}
        <p className="page-hero__eyebrow">{eyebrow}</p>
        <h1 className="page-hero__title">{title}</h1>
        <p className="page-hero__text">{children}</p>
        {actions && <div className="btn-row page-hero__actions">{actions}</div>}
      </div>
    </section>
  )
}
