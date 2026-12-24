import { type SVGProps, useId } from 'react'

export interface PlayingCardsFanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A hand of cards: the two behind are squared up under the front one and then fanned out again, one after the other.
// The hidden cards are whole copies, each masked by the ones in front of it.
const css = `
.la-playing-cards-fan .la-playing-cards-fan__fx-hand { opacity: 0; }
.la-playing-cards-fan .la-playing-cards-fan__middle { transform-box: view-box; transform-origin: 1.479px 17.099px; }
.la-playing-cards-fan .la-playing-cards-fan__left { transform-box: view-box; transform-origin: 7.144px 25.055px; }
.la-playing-cards-fan:hover .la-playing-cards-fan__slivers, .la-playing-cards-fan.la-on .la-playing-cards-fan__slivers { animation: la-playing-cards-fan-slivers 1s both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__fx-hand, .la-playing-cards-fan.la-on .la-playing-cards-fan__fx-hand { animation: la-playing-cards-fan-fx-hand 1s both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__middle, .la-playing-cards-fan.la-on .la-playing-cards-fan__middle { animation: la-playing-cards-fan-middle 1s both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__left, .la-playing-cards-fan.la-on .la-playing-cards-fan__left { animation: la-playing-cards-fan-left 1s both; }
@keyframes la-playing-cards-fan-slivers {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 1; }
}
@keyframes la-playing-cards-fan-fx-hand {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; }
}
@keyframes la-playing-cards-fan-middle {
  0% { transform: rotate(-23.309deg); animation-timing-function: steps(1, end); }
  0.1% { transform: rotate(-23.309deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 42% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: rotate(-23.309deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-playing-cards-fan-left {
  0% { transform: rotate(-33.811deg); animation-timing-function: steps(1, end); }
  0.1% { transform: rotate(-33.811deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 48% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: rotate(-33.811deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-playing-cards-fan .la-playing-cards-fan__slivers, .la-playing-cards-fan .la-playing-cards-fan__fx-hand, .la-playing-cards-fan .la-playing-cards-fan__middle, .la-playing-cards-fan .la-playing-cards-fan__left { animation: none !important; } }
`

export function PlayingCardsFanIcon({ size = 24, animate, className, ...props }: PlayingCardsFanIconProps) {
  const id = `la-playing-cards-fan-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-playing-cards-fan${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path fill="#000" stroke="none" d="M12.65 7.65a2 2 0 0 1 2.629-1.046l5.51 2.374a2 2 0 0 1 1.046 2.628l-3.957 9.184a2 2 0 0 1-2.628 1.046l-5.51-2.374a2 2 0 0 1-1.046-2.628z" />
        </mask>
        <mask id={`${id}-middle`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-playing-cards-fan__middle" fill="#000" stroke="none" d="M12.65 7.65a2 2 0 0 1 2.629-1.046l5.51 2.374a2 2 0 0 1 1.046 2.628l-3.957 9.184a2 2 0 0 1-2.628 1.046l-5.51-2.374a2 2 0 0 1-1.046-2.628z" />
        </mask>
      </defs>
      <path d="M12.65 7.65a2 2 0 0 1 2.629-1.046l5.51 2.374a2 2 0 0 1 1.046 2.628l-3.957 9.184a2 2 0 0 1-2.628 1.046l-5.51-2.374a2 2 0 0 1-1.046-2.628z" />
      <g className="la-playing-cards-fan__slivers">
        <path d="M18 7.777V4a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v10a2 2 0 0 0 1.137 1.805" />
        <path d="m8 4.389-4.364.809a2 2 0 0 0-1.602 2.33l1.822 9.833a2 2 0 0 0 2.331 1.602l2.542-.47" />
      </g>
      <g className="la-playing-cards-fan__fx-hand" mask={`url(#${id}-front)`}>
        <path className="la-playing-cards-fan__fx-hand-s la-playing-cards-fan__middle" d="M12.65 7.65a2 2 0 0 1 2.629-1.046l5.51 2.374a2 2 0 0 1 1.046 2.628l-3.957 9.184a2 2 0 0 1-2.628 1.046l-5.51-2.374a2 2 0 0 1-1.046-2.628z" />
        <g mask={`url(#${id}-middle)`}>
          <path className="la-playing-cards-fan__fx-hand-s la-playing-cards-fan__left" d="M12.65 7.65a2 2 0 0 1 2.629-1.046l5.51 2.374a2 2 0 0 1 1.046 2.628l-3.957 9.184a2 2 0 0 1-2.628 1.046l-5.51-2.374a2 2 0 0 1-1.046-2.628z" />
        </g>
      </g>
    </svg>
  )
}

export default PlayingCardsFanIcon
