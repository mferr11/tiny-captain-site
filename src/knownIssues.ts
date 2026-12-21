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
    status: 'investigating',
  },
  {
    title: 'Ocean Tile Flickering',
    description:
      'Ocean tiles at the edge of the screen can rapidly flicker, jittering between being visible and invisible.',
    status: 'investigating',
  },
]
