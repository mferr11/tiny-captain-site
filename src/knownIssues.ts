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
    title: 'Ship Map Has No Island Names',
    description:
      "Sometimes when loading into the game, the ship's map will have no island names, player ship icon, or x marks the spot icons.",
    status: 'investigating',
    workaround:
      'Check your map when you first load in, and quit to the main menu and relaunch if your map is bugged.',
  },
]
