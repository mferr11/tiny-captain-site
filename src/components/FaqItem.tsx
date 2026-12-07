import { useRef, type MouseEvent, type ReactNode } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import './FaqItem.css'

type FaqItemProps = {
  question: string
  children: ReactNode
}

const DURATION = 300
const EASING = 'cubic-bezier(0.25, 0.8, 0.25, 1)'

// A native <details>, so it opens before JavaScript loads and with find-in-page.
// Once hydrated, clicks on the question animate the height instead of snapping.
// Closing keeps the element open until the animation ends, then closes it.
export default function FaqItem({ question, children }: FaqItemProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null)
  const summaryRef = useRef<HTMLElement>(null)
  const answerRef = useRef<HTMLParagraphElement>(null)
  const animationsRef = useRef<Animation[]>([])
  const closingRef = useRef(false)
  const reducedMotion = usePrefersReducedMotion()

  function handleClick(event: MouseEvent<HTMLElement>) {
    const details = detailsRef.current
    const summary = summaryRef.current
    const answer = answerRef.current
    if (!details || !summary || !answer || reducedMotion) return
    event.preventDefault()

    // Read the current height before cancelling, so a click mid-animation
    // reverses from where it is rather than jumping.
    const startHeight = details.offsetHeight
    const startOpacity = getComputedStyle(answer).opacity
    animationsRef.current.forEach((animation) => animation.cancel())

    const opening = !details.open || closingRef.current
    closingRef.current = !opening
    details.classList.toggle('faq-item--closing', !opening)

    let endHeight: number
    if (opening) {
      details.open = true
      endHeight = details.offsetHeight
    } else {
      const borders = details.offsetHeight - details.clientHeight
      endHeight = summary.offsetHeight + borders
    }

    const options = { duration: DURATION, easing: EASING }
    const heightAnimation = details.animate(
      { height: [`${startHeight}px`, `${endHeight}px`] },
      options,
    )
    const fadeAnimation = answer.animate({ opacity: [startOpacity, opening ? '1' : '0'] }, options)
    animationsRef.current = [heightAnimation, fadeAnimation]

    heightAnimation.onfinish = () => {
      if (closingRef.current) {
        details.open = false
        closingRef.current = false
        details.classList.remove('faq-item--closing')
      }
      animationsRef.current = []
    }
  }

  return (
    <details ref={detailsRef} className="faq-item">
      <summary ref={summaryRef} className="faq-item__question" onClick={handleClick}>
        {question}
      </summary>
      <p ref={answerRef} className="faq-item__answer">
        {children}
      </p>
    </details>
  )
}
