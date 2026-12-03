// Converts the PNG screenshots in src/assets/images to WebP, which is a fraction
// of the size at the same visual quality. Export a screenshot as a 1920x1080 PNG,
// drop it in the folder, and run `npm run images`: this writes name.webp plus a
// 960px-wide name-960.webp for small screens (unless a -960 PNG already exists),
// then deletes the PNG.
import { readdirSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const IMAGES_DIR = fileURLToPath(new URL('../src/assets/images/', import.meta.url))
const QUALITY = 82
const SMALL_WIDTH = 960
// Images that aren't screenshots, so don't need a small copy.
const NO_SMALL_COPY = ['hero-poster']

const pngs = readdirSync(IMAGES_DIR).filter((file) => file.endsWith('.png'))
if (pngs.length === 0) console.log('convert-images: no PNGs to convert')

for (const file of pngs) {
  const name = file.slice(0, -'.png'.length)
  const source = join(IMAGES_DIR, file)

  await sharp(source)
    .webp({ quality: QUALITY, effort: 6 })
    .toFile(join(IMAGES_DIR, `${name}.webp`))

  const isSmall = name.endsWith(`-${SMALL_WIDTH}`)
  const hasSmallPng = pngs.includes(`${name}-${SMALL_WIDTH}.png`)
  if (!isSmall && !hasSmallPng && !NO_SMALL_COPY.includes(name)) {
    await sharp(source)
      .resize({ width: SMALL_WIDTH })
      .webp({ quality: QUALITY, effort: 6 })
      .toFile(join(IMAGES_DIR, `${name}-${SMALL_WIDTH}.webp`))
  }

  unlinkSync(source)
  console.log(`convert-images: ${file} -> ${name}.webp`)
}
