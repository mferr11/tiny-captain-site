import type { CSSProperties } from 'react'
import { SCREENSHOT_HEIGHT, SCREENSHOT_WIDTH, type Screenshot } from '../assets'

type ScreenshotImageProps = {
  image: Screenshot
  alt: string
  // How wide the image renders, so the browser can pick the 960px or 1920px copy.
  sizes: string
  className?: string
  style?: CSSProperties
  loading?: 'eager' | 'lazy'
}

export default function ScreenshotImage({
  image,
  alt,
  sizes,
  className,
  style,
  loading = 'lazy',
}: ScreenshotImageProps) {
  return (
    <img
      className={className}
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={SCREENSHOT_WIDTH}
      height={SCREENSHOT_HEIGHT}
      loading={loading}
      decoding="async"
      alt={alt}
      style={style}
    />
  )
}
