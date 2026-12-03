import type { CSSProperties } from 'react'
import { ICONS } from '../assets'
import './Divider.css'

type DividerProps = {
  icon?: string
  // small: a compact version with no outer spacing, for use inside cards.
  size?: 'default' | 'small'
}

export default function Divider({ icon = ICONS.skull, size = 'default' }: DividerProps) {
  return (
    <div className={`divider${size === 'small' ? ' divider--small' : ''}`} aria-hidden="true">
      <span className="divider__line divider__line--left" />
      <span className="divider__icon" style={{ '--icon-src': `url("${icon}")` } as CSSProperties} />
      <span className="divider__line divider__line--right" />
    </div>
  )
}
