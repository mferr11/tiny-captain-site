import type { CSSProperties } from 'react'
import { SCREENSHOT_HEIGHT, SCREENSHOT_WIDTH, type Screenshot } from '../assets'

type ScreenshotImageProps = {
  image: Screenshot
  alt: string
  // How wide the image renders, so the browser can pick the 960px or 1920px copy.
  sizes: string
  className?: string
  style?: CSSProperties
  // Load straight away, ahead of other images. Use for an image that is on
  // screen when the page first loads.
  priority?: boolean
}

// React 18 doesn't know the camelCase fetchPriority prop and warns about it, but
// passes the lowercase attribute straight through to the DOM.
const HIGH_FETCH_PRIORITY = { fetchpriority: 'high' } as Record<string, string>

export default function ScreenshotImage({
  image,
  alt,
  sizes,
  className,
  style,
  priority = false,
}: ScreenshotImageProps) {
  return (
    <img
      className={className}
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={SCREENSHOT_WIDTH}
      height={SCREENSHOT_HEIGHT}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      alt={alt}
      style={style}
      {...(priority && HIGH_FETCH_PRIORITY)}
    />
  )
}
