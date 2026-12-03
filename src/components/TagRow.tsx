import type { CSSProperties, ReactNode } from 'react'
import Divider from './Divider'
import './TagRow.css'

type Tag = {
  label: string
  detail?: string
  // Dot points shown under the label. Only the feature variant renders these.
  points?: string[]
  // Extra dot points, greyed out, for things only in the full game.
  fullGamePoints?: string[]
  accent?: string
  kind?: 'active' | 'passive'
}

type TagRowVariant = 'feature' | 'list' | 'chips' | 'marquee'

type TagRowProps = {
  tags: Tag[]
  variant?: TagRowVariant
  footnote?: string
  // Feature variant only: a fixed number of columns instead of as many as fit.
  columns?: number
  // Feature variant only: an accent-coloured border and a lift on hover.
  bordered?: boolean
  // Feature variant only: decorative dashes either side of each label.
  dashedLabels?: boolean
}

// The longest word in a label, in characters. With dashes, the two dashes and
// their gaps sit beside every line, taking about two letters' width.
function longestLineLength(label: string, dashed: boolean) {
  const longest = Math.max(...label.split(/\s+/).map((word) => word.length))
  return dashed ? longest + 2 : longest
}

export default function TagRow({
  tags,
  variant = 'list',
  footnote,
  columns,
  bordered = false,
  dashedLabels = false,
}: TagRowProps) {
  let list: ReactNode

  if (variant === 'feature') {
    list = (
      <ul
        className={`tag-row tag-row--feature${bordered ? ' tag-row--bordered' : ''}${dashedLabels ? ' tag-row--dashed-labels' : ''}`}
        style={columns ? ({ '--tag-columns': columns } as CSSProperties) : undefined}
      >
        {tags.map((tag) => (
          <li
            className="tag-feature"
            key={tag.label}
            style={
              {
                ...(tag.accent && { '--tag-accent': tag.accent }),
                // Labels wrap between words, so only the longest word has to fit.
                '--tag-label-chars': longestLineLength(tag.label, dashedLabels),
              } as CSSProperties
            }
          >
            <span className="tag-feature__label">{tag.label}</span>
            {tag.detail && <span className="tag-feature__detail">{tag.detail}</span>}
            {(tag.points || tag.fullGamePoints) && (
              <ul className="tag-feature__points">
                {tag.points?.map((point) => (
                  <li key={point}>{point}</li>
                ))}
                {tag.points?.length && tag.fullGamePoints?.length ? (
                  <li className="tag-feature__points-divider" aria-hidden="true">
                    <Divider size="small" />
                    <span className="tag-feature__full-game-label">Full game</span>
                  </li>
                ) : null}
                {tag.fullGamePoints?.map((point) => (
                  <li key={point} className="tag-feature__point--full-game">
                    {point}
                    <span className="visually-hidden"> (full game)</span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    )
  } else if (variant === 'chips') {
    list = (
      <ul className="tag-row tag-row--chips">
        {tags.map((tag) => (
          <li className="tag-chip" key={tag.label}>
            <span className="tag-chip__dot" aria-hidden="true" />
            <span className="tag-chip__label">{tag.label}</span>
          </li>
        ))}
      </ul>
    )
  } else if (variant === 'marquee') {
    // The track holds the tags twice so the scroll can loop seamlessly. The second
    // copy is hidden from screen readers, and from everyone under reduced motion,
    // where the track stops scrolling and wraps into a static grid instead.
    const looped = [...tags, ...tags]
    list = (
      <div
        className="tag-marquee"
        role="region"
        tabIndex={0}
        aria-label="Scrolling list, focus to pause"
      >
        <ul
          className="tag-marquee__track"
          style={{ '--tag-marquee-count': tags.length } as CSSProperties}
        >
          {looped.map((tag, index) => {
            const isClone = index >= tags.length
            return (
              <li
                className={`tag-marquee__card${isClone ? ' tag-marquee__card--clone' : ''}`}
                key={`${tag.label}-${index}`}
                aria-hidden={isClone || undefined}
              >
                {tag.kind && (
                  <span className={`tag-marquee__kind tag-marquee__kind--${tag.kind}`}>
                    {tag.kind}
                  </span>
                )}
                <span className="tag-marquee__label">{tag.label}</span>
                {tag.detail && <span className="tag-marquee__detail">{tag.detail}</span>}
              </li>
            )
          })}
        </ul>
      </div>
    )
  } else {
    list = (
      <ul className="tag-row tag-row--list">
        {tags.map((tag) => (
          <li
            className="tag-row__item"
            key={tag.label}
            style={tag.accent ? ({ '--tag-accent': tag.accent } as CSSProperties) : undefined}
          >
            <span className="tag-row__label">{tag.label}</span>
            {tag.detail && <span className="tag-row__detail">{tag.detail}</span>}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <>
      {list}
      {footnote && <p className="tag-row__footnote">{footnote}</p>}
    </>
  )
}
