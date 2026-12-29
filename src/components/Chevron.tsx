import './Chevron.css'

type ChevronProps = {
  direction: 'left' | 'right'
}

// The site's arrow, drawn thick and rounded to match Plumpfull. Decorative, so
// the link or button it sits in needs its own label.
export default function Chevron({ direction }: ChevronProps) {
  return (
    <svg className={`chevron chevron--${direction}`} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M5 2l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
