import type { ReactNode } from 'react'
import type { Screenshot } from '../assets'
import ScreenshotImage from './ScreenshotImage'
import './PageHero.css'

type PageHeroProps = {
  eyebrow: string
  title: string
  image: Screenshot
  imagePosition?: string
  children: ReactNode
}

// The background is a real image rather than a CSS background, so the browser
// finds it in the HTML straight away and can pick the small copy on phones.
export default function PageHero({
  eyebrow,
  title,
  image,
  imagePosition = 'center',
  children,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <ScreenshotImage
        className="page-hero__image"
        image={image}
        sizes="100vw"
        alt=""
        style={{ objectPosition: imagePosition }}
        priority
      />
      <div className="page-hero__inner">
        <p className="page-hero__eyebrow">{eyebrow}</p>
        <h1 className="page-hero__title">{title}</h1>
        <p className="page-hero__text">{children}</p>
      </div>
    </section>
  )
}
