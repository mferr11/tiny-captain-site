import { SCREENSHOTS, type Screenshot } from './assets'
import type { PageMeta } from './siteMeta'

export type ChangeKind = 'new' | 'changed' | 'fixed'

export type Version = {
  // Just the number, like '1.0'. The page title is the update's name plus this.
  version: string
  // Written like '8th December 2026'. Used to sort, so the build fails if it
  // can't be read as a date.
  date: string
  // Optional: a sentence or two about this version, shown at the top of its page.
  summary?: string
  changes: Partial<Record<ChangeKind, string[]>>
}

// A named update (Demo Release, Christmas Update, Full Game Release...) and
// every version released under it.
export type Update = {
  name: string
  summary?: string
  // Shown beside the update on the list page, and at the top of its versions' pages.
  image?: {
    src: Screenshot
    alt: string
    // CSS object-position, to choose which part of the screenshot shows.
    position?: string
  }
  // In any order: they're sorted by date (see sortByDate below). The update
  // shows its first version's date.
  versions: Version[]
}

// Sections are shown in this order on a version's page, skipping empty ones.
export const CHANGE_KINDS: { kind: ChangeKind; label: string; accent: string }[] = [
  { kind: 'new', label: 'New', accent: '#e0a940' },
  { kind: 'changed', label: 'Changes', accent: '#3d7bc4' },
  { kind: 'fixed', label: 'Fixes', accent: '#4f9e5a' },
]

// ---------------------------------------------------------------------------
// Edit these to update the release notes. Add a named update or a version
// anywhere: they're sorted by date, newest first on the page, and the newest
// version is tagged as the latest. Every version gets its own page at
// /release-notes/<update-name>-<version>, e.g. /release-notes/demo-release-1-0.
// ---------------------------------------------------------------------------
export const UPDATES: Update[] = [
  {
    name: 'Demo Release',
    summary: 'The free Tiny Captain demo sets sail on Steam.',
    image: {
      src: SCREENSHOTS.sunriseShipwreck,
      alt: 'A tiny ship sailing past a shipwreck at sunrise',
    },
    versions: [
      {
        version: '1.0',
        date: '8th December 2026',
        summary: 'The first public release of the Tiny Captain demo.',
        changes: {
          new: ['The Tiny Captain Demo is now available on Steam!'],
        },
      },
      {
        version: '1.1',
        date: '8th December 2026',
        summary: 'A day one patch to fix some issues in the demo.',
        changes: {
          fixed: [
            'Fixed a bug where the mouse position detection used to hide UI elements was not working correctly on some resolutions.',
            'Fixed a bug where sinking animations would depend on framerate.',
            'Fixed a bug where cancelling a channelled perk before the cooldown naturally ended would restart the cooldown timer.',
            "Fixed a bug where perk crafting recipes didn't display correctly.",
          ],
        },
      },
    ],
  },
]

const MONTHS = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
]

// '8th December 2026' -> a timestamp. Parsed by hand rather than with
// Date.parse, which browsers don't all read the same way for this format.
function dateValue(version: Version) {
  const match = version.date.trim().match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]+)\s+(\d{4})$/i)
  const month = match ? MONTHS.indexOf(match[2].toLowerCase()) : -1
  if (!match || month === -1) {
    throw new Error(
      `Release notes: can't read the date "${version.date}" (${version.version}). Write it like "8th December 2026".`,
    )
  }
  return Date.UTC(Number(match[3]), month, Number(match[1]))
}

function newestDate(update: Update) {
  return Math.max(...update.versions.map(dateValue))
}

// Sorts the lists above in place: each update's versions oldest first (so the
// previous and next links on a version's page go back and forward in time), and
// the updates newest first, by their most recent version.
for (const update of UPDATES) update.versions.sort((a, b) => dateValue(a) - dateValue(b))
UPDATES.sort((a, b) => newestDate(b) - newestDate(a))

// The most recent version of all, tagged as the latest on the page.
export const LATEST_VERSION: Version | undefined =
  UPDATES[0]?.versions[UPDATES[0].versions.length - 1]

export type VersionPage = {
  path: string
  title: string
  update: Update
  version: Version
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function versionTitle(update: Update, version: Version) {
  return `${update.name} ${version.version}`
}

// Every version's page, keyed by its path.
export const VERSION_PAGES: Record<string, VersionPage> = {}
for (const update of UPDATES) {
  for (const version of update.versions) {
    const title = versionTitle(update, version)
    const path = `/release-notes/${slugify(title)}`
    if (VERSION_PAGES[path]) throw new Error(`Two release notes share the path ${path}`)
    VERSION_PAGES[path] = { path, title, update, version }
  }
}

export function versionPath(update: Update, version: Version) {
  return `/release-notes/${slugify(versionTitle(update, version))}`
}

// When an update has no image of its own. Also its versions' page hero.
export const DEFAULT_UPDATE_IMAGE = {
  src: SCREENSHOTS.sunriseShipwreck,
  alt: 'A tiny ship sailing past a shipwreck at sunrise',
}

// Each version's page title, description, and share image (the update's image),
// added to the pages in src/siteMeta.ts.
export const VERSION_PAGE_META: Record<string, PageMeta> = Object.fromEntries(
  Object.values(VERSION_PAGES).map(({ path, title, update, version }) => {
    const image = update.image ?? DEFAULT_UPDATE_IMAGE
    return [
      path,
      {
        title: `${title} Release Notes | Tiny Captain`,
        description:
          version.summary ?? `Everything new, changed, and fixed in Tiny Captain ${title}.`,
        image: { src: image.src.src, alt: image.alt },
      },
    ]
  }),
)
