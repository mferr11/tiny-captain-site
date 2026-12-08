export const STEAM_URL = 'https://store.steampowered.com/app/5156160/Tiny_Captain/'

// A Steam store link tagged with UTM parameters. Steam's UTM Analytics report
// (Steamworks > App Admin > Marketing & Visibility > UTM Analytics) then shows
// how many visits and wishlists came from each placement on the site.
export function steamUrl(placement: string) {
  const params = new URLSearchParams({
    utm_source: 'website',
    utm_medium: 'web',
    utm_campaign: 'official-site',
    utm_content: placement,
  })
  return `${STEAM_URL}?${params}`
}

export const SUPPORT_EMAIL = 'tinycaptaindeveloper@gmail.com'

// The Report page's form sends through https://web3forms.com, which emails each
// submission to SUPPORT_EMAIL. The key is safe to publish: it can only send to
// that address. If it's ever cleared, the form is disabled and points people to
// SUPPORT_EMAIL instead.
export const WEB3FORMS_ACCESS_KEY: string = 'cc4f15c0-abbf-40b9-acc9-7d8ad997013b'

// TODO: add the Discord invite link. The Demo page hides its Discord button until this is set.
export const DISCORD_URL = ''

export const NAV_LINKS = [
  { to: '/story', label: 'Story' },
  { to: '/gameplay', label: 'Gameplay' },
  { to: '/demo', label: 'Demo' },
  // Also shown as active on the pages the Support hub links to.
  {
    to: '/support',
    label: 'Support',
    activePaths: ['/faq', '/known-issues', '/report', '/release-notes', '/release-notes/'],
  },
] as const
