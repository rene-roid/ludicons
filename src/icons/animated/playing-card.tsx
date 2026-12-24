import type { SVGProps } from 'react'

export interface PlayingCardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dealt up: the pip lights up solid and parts in two, one going up and one down the card; they hold as a pair, slide back into one
// and it opens up again.
const css = `
.la-playing-card .la-playing-card__pip, .la-playing-card .la-playing-card__fx-core, .la-playing-card .la-playing-card__fx-twin { transform-box: view-box; transform-origin: 12px 12px; }
.la-playing-card .la-playing-card__fx-core, .la-playing-card .la-playing-card__fx-twin { opacity: 0; }
.la-playing-card:hover .la-playing-card__pip, .la-playing-card.la-on .la-playing-card__pip { animation: la-playing-card-pip 1s both; }
.la-playing-card:hover .la-playing-card__fx-core, .la-playing-card.la-on .la-playing-card__fx-core { animation: la-playing-card-fx-core 1s both; }
.la-playing-card:hover .la-playing-card__fx-twin, .la-playing-card.la-on .la-playing-card__fx-twin { animation: la-playing-card-fx-twin 1s both; }
@keyframes la-playing-card-pip {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19% { transform: scale(0.72); animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  45%, 58% { transform: translateY(-4.5px) scale(0.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: scale(0.72); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-playing-card-fx-core {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 81% { opacity: 1; transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-playing-card-fx-twin {
  0% { opacity: 0; transform: scale(0.72); animation-timing-function: steps(1, end); }
  19% { opacity: 1; transform: scale(0.72); animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  45%, 58% { opacity: 1; transform: translateY(4.5px) scale(0.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: scale(0.72); animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: scale(0.72); }
}
@media (prefers-reduced-motion: reduce) { .la-playing-card .la-playing-card__pip, .la-playing-card .la-playing-card__fx-core, .la-playing-card .la-playing-card__fx-twin { animation: none !important; } }
`

export function PlayingCardIcon({ size = 24, animate, className, ...props }: PlayingCardIconProps) {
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
      className={`la-playing-card${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <g className="la-playing-card__pip">
        <path className="la-playing-card__fx-core" fill="currentColor" stroke="none" d="M12.832 8.445a1 1 0 0 0-1.589-.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2-3a1 1 0 0 0 0-1.11z" />
        <path d="M12.832 8.445a1 1 0 0 0-1.589-.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2-3a1 1 0 0 0 0-1.11z" />
      </g>
      <path className="la-playing-card__fx-twin" fill="currentColor" d="M12.832 8.445a1 1 0 0 0-1.589-.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2-3a1 1 0 0 0 0-1.11z" />
    </svg>
  )
}

export default PlayingCardIcon
