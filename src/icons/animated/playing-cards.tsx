import { type SVGProps, useId } from 'react'

export interface PlayingCardsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shuffled up and shown: the card behind is squared up under the front one, whose pip lights up solid as they meet, and the two are
// fanned out again. The hidden card is a whole copy, masked by the one in front.
const css = `
.la-playing-cards .la-playing-cards__fx-back { opacity: 0; }
.la-playing-cards .la-playing-cards__card { transform-box: view-box; transform-origin: 18.04px 18.04px; }
.la-playing-cards .la-playing-cards__fx-core { transform-box: view-box; transform-origin: 14px 12px; opacity: 0; }
.la-playing-cards:hover .la-playing-cards__sliver, .la-playing-cards.la-on .la-playing-cards__sliver { animation: la-playing-cards-sliver 0.95s both; }
.la-playing-cards:hover .la-playing-cards__fx-back, .la-playing-cards.la-on .la-playing-cards__fx-back { animation: la-playing-cards-fx-back 0.95s both; }
.la-playing-cards:hover .la-playing-cards__card, .la-playing-cards.la-on .la-playing-cards__card { animation: la-playing-cards-card 0.95s both; }
.la-playing-cards:hover .la-playing-cards__fx-core, .la-playing-cards.la-on .la-playing-cards__fx-core { animation: la-playing-cards-fx-core 0.95s both; }
@keyframes la-playing-cards-sliver {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  98.95%, 100% { opacity: 1; }
}
@keyframes la-playing-cards-fx-back {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.95%, 100% { opacity: 0; }
}
@keyframes la-playing-cards-card {
  0% { transform: rotate(-24.444deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.58%, 47.37% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74% { transform: rotate(-24.444deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-playing-cards-fx-core {
  0% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  18.95% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.89%, 54.74% { opacity: 1; transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.21% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-playing-cards .la-playing-cards__sliver, .la-playing-cards .la-playing-cards__fx-back, .la-playing-cards .la-playing-cards__card, .la-playing-cards .la-playing-cards__fx-core { animation: none !important; } }
`

export function PlayingCardsIcon({ size = 24, animate, className, ...props }: PlayingCardsIconProps) {
  const id = `la-playing-cards-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-playing-cards${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect width="14" height="20" x="7" y="2" rx="2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-playing-cards__sliver" d="m7.18 20.827-5-11a2 2 0 0 1 .993-2.647L7 5.44" />
      <g className="la-playing-cards__fx-back" mask={`url(#${id}-behind)`}>
        <path className="la-playing-cards__fx-back-s la-playing-cards__card" d="M7 16.08V4a2 2 0 0 1 2-2h4.2" />
      </g>
      <rect width="14" height="20" x="7" y="2" rx="2" />
      <path className="la-playing-cards__fx-core" fill="currentColor" stroke="none" d="M14.832 8.445a1 1 0 0 0-1.589-.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2-3a1 1 0 0 0 0-1.11z" />
      <path d="M14.832 8.445a1 1 0 0 0-1.589-.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2-3a1 1 0 0 0 0-1.11z" />
    </svg>
  )
}

export default PlayingCardsIcon
