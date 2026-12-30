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
  // Start each item with a short bold lead-in, like '**Z-Targeting.** Lock onto
  // enemies...', so the list can be skimmed. **text** is bold anywhere in an item.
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
// The icon is the bullet beside each item (see .release__list--<icon> in
// ReleaseNotes.css).
export const CHANGE_KINDS: {
  kind: ChangeKind
  label: string
  accent: string
  icon: 'plus' | 'cycle' | 'check'
}[] = [
  { kind: 'new', label: 'New', accent: '#e0a940', icon: 'plus' },
  { kind: 'changed', label: 'Changes', accent: 'rgb(142, 166, 231)', icon: 'cycle' },
  { kind: 'fixed', label: 'Fixes', accent: '#689e4f', icon: 'check' },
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
          new: ['**Demo Launch.** The Tiny Captain demo is now available on Steam!'],
        },
      },
      {
        version: '1.1',
        date: '8th December 2026',
        summary: 'A day one patch to fix some issues in the demo.',
        changes: {
          fixed: [
            '**Hidden UI Detection.** Fixed a bug where the mouse position detection used to hide UI elements was not working correctly on some resolutions.',
            '**Sinking Animations.** Fixed a bug where sinking animations depended on framerate.',
            '**Channelled Perk Cooldowns.** Fixed a bug where cancelling a channelled perk before its cooldown naturally ended would restart the cooldown timer.',
            "**Perk Crafting Recipes.** Fixed a bug where perk crafting recipes didn't display correctly.",
          ],
        },
      },
      {
        version: '1.2',
        date: '30th December 2026',
        summary:
          'Happy (Early) New Year, Sailors! The first major update to the Tiny Captain demo is here, adding controller support, an improved tutorial, improvements to key mechanics, and plenty of bug fixes and polish.',
        changes: {
          new: [
            '**Controller Support.** Every menu can be navigated with a controller, the full game is playable on gamepad, and the UI will switch between keyboard and controller prompts. As a note, the demo only features PlayStation controller icons.',
            '**Lock-On Targeting.** Lock onto enemies with a single button press. An arrow shows which ship you will lock onto, and while locked on, your camera will automatically rotate and zoom to keep your ship and the target in view.',
            '**Dialogue Overhaul.** Conversations can now branch, with multiple questions to ask and choices that open up as you progress.',
            '**Button Re-Mapping.** Keybindings can now be remapped in the settings menu. Binding a key to a button that is already in use will automatically swap them.',
            '**New Perks.** "Spirit Coating" allows you to phase into the realm of the dead, and "Emergency Rum Rations" is great if you need a burst of health in a pinch!',
            '**Ship Silhouette.** A silhouette of your ship now shows through objects when it is occluded, so you can always see where it is.',
            '**Camera Rotation Options.** A new setting, "Camera Automatically Rotates with Ship", has been added, which makes the camera rotate with the ship and is enabled by default. There is an additional strength setting to tune this following effect.',
            "**Days at Sea Counter.** The pause menu now shows how many days you've survived in the demo.",
            "**Voyage Markers.** Voyage locations now appear on both your ship's map and your compass.",
            '**?????** A mysterious new location has been added to the map. Who knows what will end up being there in the full game?',
          ],
          changed: [
            "**Tutorial Additions.** The tutorial has received additions to make it more engaging, easier to follow, and relevant to the game's story.",
            '**Story Mission One.** The first story mission has had improvements to its pacing and dialogue.',
            '**Ship Sailing Algorithm.** All NPC ships have had their sailing pathfinding updated to make them less clumsy and janky, and better at finding optimal routes to their destination.',
            "**Map Moved to the Ship Menu.** The ship's map no longer has its own menu and keybinding.",
            '**Map Visual Overhaul.** The map has an updated art style and shows every island by default, with your current location and voyage highlighted. It can be zoomed in and out with the mouse wheel or controller triggers.',
            '**Outpost Menu Overhaul.** Buy and sell wares on the same screen, and see previews of your cosmetics before you purchase them, all with an updated UI!',
            '**Pause and Settings Combined.** The pause menu and settings menu are now a single menu, opened with the Escape key or the controller Menu/Options button.',
            '**Perk Slot Requirements.** Players will now unlock one active perk slot and one passive perk slot at level 3 instead of level 5, with a note giving a brief explanation on perks.',
            '**Perk Swapping.** Perks can only be swapped outside of combat.',
            '**Bottled Gale.** The old "Wind Charge" resource has been replaced with the new "Bottled Gale" resource, which can be harvested from geysers scattered throughout the world.',
            '**Clam Harvesting.** Clams now require a timing mini-game to safely harvest the Tidal Pearl.',
            '**Enemy Pursuit.** Enemies now give up the chase if you sail far enough away, and return to their regular patrol route.',
            '**Graphics Settings.** The graphics settings menu has been updated with an FPS cap option, and the presets have been modified to make the differences between them more obvious.',
            '**Camera Zoom.** The maximum distance you can zoom the camera out has been increased.',
            '**Weather Adjustments.** The timing, frequency, and strength of weather events have been adjusted.',
            '**Notification UI Limit.** There is now a limit of 8 notifications allowed to be displayed on the screen at once. Other notifications will wait for current ones to be cleared before they appear.',
          ],
          fixed: [
            '**Level 5 Softlock.** Fixed a bug where loading into a save at level 5 would break the fame limit and softlock the player if they got any additional fame.',
            '**Upside-Down Ships.** Fixed a bug where ships could sometimes receive larger than intended physics impulses and flip upside down, becoming stuck.',
            '**Enemy Spawning.** Fixed a bug where the game could freeze while looking for a safe place to spawn an enemy ship, and where enemies could spawn directly on top of the player.',
            '**Ocean Wave and Buoyancy Desync.** Fixed a bug where pausing the game could cause the ship to become desynced with the ocean waves.',
            '**Ocean Tile Flickering.** Fixed a bug where ocean tiles at the edge of the screen could rapidly flicker, jittering between being visible and invisible.',
            '**General Voyage Fixes.** Fixed several bugs that could stop voyage progress from counting or start voyages without a location.',
            '**Escort Voyage Fixes.** Fixed several bugs specific to escort voyages that could stop progress or break future escort voyages.',
            '**Story Voyage Fixes.** Fixed several bugs that would result in the order of story mission progress being mixed up.',
            '**Cancelling Voyages.** Cancelling a voyage now properly cleans up after itself, so leftover ships, treasure, and progress no longer carry over into your next one. Story voyages can no longer be cancelled.',
            '**Respawn Point Lost.** Fixed a bug where your respawn point could sometimes be reset to the world origin after dying or reloading.',
            '**Level Up Sound.** Fixed a bug where the level up sound effect was not playing when players reached a new level.',
            "**Last Stand Perk.** Fixed a bug where the Last Stand perk effect was always active, regardless of the player's health.",
            '**Hold to Interact.** Fixed a bug where the hold to interact timer could build up without a target, causing interactions to trigger unexpectedly.',
            '**Water Colour Transitions.** Fixed a bug where moving back and forth between regions or biomes in quick succession could cause jarring water colour transitions.',
            "**Storm Wave Desync.** Fixed a bug where ship buoyancy wouldn't reflect the visual choppiness of the ocean during a storm.",
            '**Storm Transition Wave Speed.** Fixed a bug where ocean waves would speed up dramatically when a storm began.',
            '**Main Menu.** Fixed some minor visual bugs in the main menu UI.',
            '**Navy Shipwrecks.** Fixed a bug where Navy Shipwrecks had the same appearance as regular shipwrecks.',
            "**Brazier Health Bar.** Fixed a bug where the Ghost Brazier's white health bar was not animating.",
          ],
        },
      },
      {
        version: '1.2.1',
        date: '30th December 2026',
        summary: 'Hotfix for button rebinding bugs.',
        changes: {
          fixed: [
            '**Controller Perk Bindings.** Fixed a bug where the perk buttons on the HUD always showed the default keyboard keys, even when playing with a controller.',
            "**Perk Key Rebinding.** Fixed a bug where the perk buttons on the HUD didn't update after changing your keybinds.",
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
// A blank item would show as an empty bullet, so the build fails instead.
for (const update of UPDATES) {
  for (const version of update.versions) {
    for (const items of Object.values(version.changes)) {
      if (items?.some((item) => !item.trim())) {
        throw new Error(`Release notes: ${update.name} ${version.version} has a blank item.`)
      }
    }
  }
}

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
