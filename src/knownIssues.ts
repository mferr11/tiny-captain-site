export type IssueStatus = 'investigating' | 'fix-coming' | 'fixed'

export type KnownIssue = {
  title: string
  description: string
  status: IssueStatus
  // Optional: something players can do in the meantime.
  workaround?: string
}

// ---------------------------------------------------------------------------
// Edit this list to update the Known Issues page. When it's empty, the page
// shows a "no known issues" message instead. The page's "Last updated" date is
// the date of the last commit that changed this file (see vite.config.ts), so
// keep anything that isn't the list itself out of here.
// ---------------------------------------------------------------------------
export const KNOWN_ISSUES: KnownIssue[] = [
  {
    title: 'Ship Buoyancy and Ocean Wave Desync',
    description:
      'Pausing the game can cause the ship to become desynced with the ocean waves, resulting in the ship floating above or below the water surface.',
    status: 'fix-coming',
  },
  {
    title: 'Storm Transition Wave Speed',
    description:
      'When a storm begins, ocean waves will be greatly sped up before returning to regular storm values once the storm has settled in.',
    status: 'fix-coming',
  },
  {
    title: 'Physics Issues After Being Hit by a Cannonball',
    description:
      'After being shot by a cannonball, ships can sometimes receive larger than intended physics impulses and flip upside down, becoming stuck.',
    status: 'fix-coming',
  },
  {
    title: 'Level Up Sound Effect Not Playing',
    description: 'The level up sound effect is not playing when players reach a new level.',
    status: 'fix-coming',
  },
  {
    title: 'Jarring Water Region Colour Transitions',
    description:
      'When moving back and forth between different regions or biomes in quick succession, the water and atmosphere colours can change abruptly, rather than smoothly transitioning.',
    status: 'fix-coming',
  },
  {
    title: 'Hold to Interact Timer Builds Up Without a Target',
    description:
      'If you hold the interact button while not looking at a valid interaction target, the time can accrue and cause an interaction to trigger when you look at a valid target, without needing to hold the interact button for the full interact duration.',
    status: 'fix-coming',
  },
  {
    title: 'Last Stand Effect Always Active',
    description: "The Last Stand perk effect is always active, regardless of the player's health.",
    status: 'fix-coming',
  },
]
