// Every image and icon the site uses lives in src/assets and is imported
// through here, so Vite fingerprints the files for cache-busting and a missing
// file fails loudly instead of rendering a broken image.

const imageUrls = import.meta.glob<string>('./assets/images/*.webp', {
  eager: true,
  import: 'default',
})
const iconUrls = import.meta.glob<string>('./assets/icons/*.png', {
  eager: true,
  import: 'default',
})

// Every screenshot is 1920x1080 WebP, plus a 960px-wide copy (see
// scripts/convert-images.mjs).
export const SCREENSHOT_WIDTH = 1920
export const SCREENSHOT_HEIGHT = 1080

export type Screenshot = {
  src: string
  small: string
  srcSet: string
}

function screenshot(name: string): Screenshot {
  const src = imageUrls[`./assets/images/${name}.webp`]
  const small = imageUrls[`./assets/images/${name}-960.webp`]
  if (!src || !small) throw new Error(`Missing screenshot: ${name}`)
  return { src, small, srcSet: `${small} 960w, ${src} 1920w` }
}

function icon(name: string): string {
  const url = iconUrls[`./assets/icons/${name}.png`]
  if (!url) throw new Error(`Missing icon: ${name}`)
  return url
}

export const SCREENSHOTS = {
  boneShipwreckLooting: screenshot('bone-shipwreck-looting'),
  coralRaider: screenshot('coral-raider'),
  ghostShipBattle: screenshot('ghost-ship-battle'),
  lostMerchant: screenshot('lost-merchant'),
  bountyVoyage: screenshot('bounty-voyage'),
  compassWreckFight: screenshot('compass-wreck-fight'),
  coralReef: screenshot('coral-reef'),
  ghostBrazier: screenshot('ghost-brazier'),
  ghostCombat: screenshot('ghost-combat'),
  graveyardLocation: screenshot('graveyard-location'),
  ghostShipEnemy: screenshot('ghost-ship-enemy'),
  kelpForest: screenshot('kelp-forest'),
  lowHealthCombat: screenshot('low-health-combat'),
  navyShipEnemy: screenshot('navy-ship-enemy'),
  pirateShipEnemy: screenshot('pirate-ship-enemy'),
  rogueMerchantsEnemy: screenshot('rogue-merchants-enemy'),
  spiritRuins: screenshot('spirit-ruins'),
  sunkenBattlefield: screenshot('sunken-battlefield'),
  sunriseShipwreck: screenshot('sunrise-shipwreck'),
  whirlpool: screenshot('whirlpool'),
}

export const ICONS = {
  barrel: icon('barrel'),
  chest: icon('chest'),
  compass: icon('compass'),
  explosion: icon('explosion'),
  fire: icon('fire'),
  flag: icon('flag'),
  map: icon('map'),
  paintbrush: icon('paintbrush'),
  pvp: icon('pvp'),
  scroll: icon('scroll'),
  skull: icon('skull'),
  yen: icon('yen'),
}

// The home page hero cycles through these. Only screenshots without game UI,
// since the title and buttons sit on top. The first shows before the page's
// script runs, so it should be the strongest.
export const HERO_SLIDES: Screenshot[] = [
  SCREENSHOTS.whirlpool,
  SCREENSHOTS.coralReef,
  SCREENSHOTS.kelpForest,
  SCREENSHOTS.sunkenBattlefield,
  SCREENSHOTS.sunriseShipwreck,
  SCREENSHOTS.compassWreckFight,
  SCREENSHOTS.ghostBrazier,
]
