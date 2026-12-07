import type { ReactNode } from 'react'
import './Footnote.css'

// A gold, italic aside under a set of cards, such as "and more coming soon!".
export default function Footnote({ children }: { children: ReactNode }) {
  return <p className="footnote">{children}</p>
}
