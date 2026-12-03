import type { Screenshot } from '../assets'
import Reveal from './Reveal'
import ScreenshotImage from './ScreenshotImage'
import './GameplayShot.css'

type GameplayShotProps = {
  image: Screenshot
  alt: string
  delay?: number
}

// A full, uncropped screenshot in a gold frame, for sitting between paragraphs.
// Unlike Showcase, it keeps the whole 16:9 frame so the in-game UI stays visible.
export default function GameplayShot({ image, alt, delay }: GameplayShotProps) {
  return (
    <Reveal className="gameplay-shot" delay={delay}>
      <ScreenshotImage
        className="gameplay-shot__image"
        image={image}
        sizes="(max-width: 1100px) 100vw, 1000px"
        alt={alt}
      />
    </Reveal>
  )
}
