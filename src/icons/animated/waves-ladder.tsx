import { type SVGProps, useId } from 'react'

export interface WavesLadderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of the pool: a swimmer comes up between the rails, climbs one step, then another, stands there a moment, and
// drops back in with a splash on both sides.
const css = `
.la-waves-ladder .la-waves-ladder__fx-swimmer { opacity: 0; }
.la-waves-ladder .la-waves-ladder__fx-splash { opacity: 0; }
.la-waves-ladder:hover .la-waves-ladder__rungs, .la-waves-ladder.la-on .la-waves-ladder__rungs { animation: la-waves-ladder-hide-rungs 1.25s steps(1, end) both; }
.la-waves-ladder:hover .la-waves-ladder__fx-swimmer, .la-waves-ladder.la-on .la-waves-ladder__fx-swimmer { animation: la-waves-ladder-swimmer 1.25s both, la-waves-ladder-show-swimmer 1.25s steps(1, end) both; }
.la-waves-ladder:hover .la-waves-ladder__fx-splash, .la-waves-ladder.la-on .la-waves-ladder__fx-splash { animation: la-waves-ladder-splash 1.25s both, la-waves-ladder-show-splash 1.25s steps(1, end) both; }
@keyframes la-waves-ladder-hide-rungs {
  0% { opacity: 1; }
  10.4% { opacity: 0; }
  84.8% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-waves-ladder-swimmer {
  0%, 8% { transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.4%, 26.4% { transform: translateY(6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4%, 42.4% { transform: translateY(3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4%, 62.4% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.8%, 100% { transform: translateY(13px); }
}
@keyframes la-waves-ladder-show-swimmer {
  0% { opacity: 0; }
  8% { opacity: 1; }
  76.8% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-waves-ladder-splash {
  0%, 74.4% { transform: translateY(3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.8%, 100% { transform: translateY(2.500px); }
}
@keyframes la-waves-ladder-show-splash {
  0% { opacity: 0; }
  74.4% { opacity: 1; }
  92.8% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-waves-ladder .la-waves-ladder__rungs, .la-waves-ladder .la-waves-ladder__fx-swimmer, .la-waves-ladder .la-waves-ladder__fx-splash { animation: none !important; } }
`

export function WavesLadderIcon({ size = 24, animate, className, ...props }: WavesLadderIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const waterId = `la-waves-ladder-water-${uid}`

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
      className={`la-waves-ladder${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={waterId}>
          <path d="M0-2h24v17.7H0z" />
        </clipPath>
      </defs>
      <path d="M19 5a2 2 0 0 0-2 2v11" />
      <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <g className="la-waves-ladder__rungs">
        <path d="M7 13h10" />
        <path d="M7 9h10" />
      </g>
      <path d="M9 5a2 2 0 0 0-2 2v11" />
      <g clipPath={`url(#${waterId})`}>
        <path className="la-waves-ladder__fx-swimmer" fill="currentColor" stroke="none" d="M9.3 5.2a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0zM8.9 26V12a3.1 3.1 0 0 1 6.2 0v14z" />
      </g>
      <path className="la-waves-ladder__fx-splash" fill="currentColor" stroke="none" d="M3.4 9.6c1 1.4 1.4 2 1.4 2.7a1.4 1.4 0 0 1-2.8 0c0-.7.4-1.3 1.4-2.7zM20.6 9.6c1 1.4 1.4 2 1.4 2.7a1.4 1.4 0 0 1-2.8 0c0-.7.4-1.3 1.4-2.7zM12 8.2c1.2 1.7 1.7 2.4 1.7 3.2a1.7 1.7 0 0 1-3.4 0c0-.8.5-1.5 1.7-3.2z" />
    </svg>
  )
}

export default WavesLadderIcon
