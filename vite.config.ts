import { execFileSync } from 'node:child_process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The date a file was last committed, as YYYY-MM-DD. Falls back to today if
// git isn't available or the file hasn't been committed yet.
function lastCommitDate(file: string) {
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], {
      encoding: 'utf8',
    }).trim()
    if (date) return date
  } catch {
    // Not a git checkout; use today's date below.
  }
  // Today in local time (toISOString would give the UTC date, a day off in Australia).
  const today = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`
}

export default defineConfig({
  plugins: [react()],
  define: {
    // Shown as the Known Issues page's "Last updated" date.
    __KNOWN_ISSUES_UPDATED__: JSON.stringify(lastCommitDate('src/knownIssues.ts')),
  },
  ssr: {
    // Bundled into the pre-render build rather than loaded from node_modules,
    // since Node can't resolve react-router-dom/server on its own.
    noExternal: ['react-router-dom'],
  },
})
