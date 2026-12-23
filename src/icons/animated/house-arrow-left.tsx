import type { SVGProps } from 'react'
import { useId } from 'react'

export interface HouseArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Coming home: the arrow winds back and darts in through the doorway, then the front door swings shut on its hinges with a slam that rocks the whole house up onto its
// corner.
// The door opens again and the next arrow comes in from the right.
const css = `
.la-house-arrow-left .la-house-arrow-left__fx-door { opacity: 0; transform-box: view-box; transform-origin: 9.4px 12px; transform: scaleX(0) skewY(-28deg); }
.la-house-arrow-left .la-house-arrow-left__house { transform-box: view-box; transform-origin: 20px 22px; }
.la-house-arrow-left .la-house-arrow-left__fx-next, .la-house-arrow-left .la-house-arrow-left__fx-tail { opacity: 0; }
.la-house-arrow-left:hover .la-house-arrow-left__house, .la-house-arrow-left.la-on .la-house-arrow-left__house { animation: la-house-arrow-left-rock 1.2s both; }
.la-house-arrow-left:hover .la-house-arrow-left__fx-door, .la-house-arrow-left.la-on .la-house-arrow-left__fx-door { animation: la-house-arrow-left-door 1.2s both; }
.la-house-arrow-left:hover .la-house-arrow-left__arrow, .la-house-arrow-left.la-on .la-house-arrow-left__arrow { animation: la-house-arrow-left-enter 1.2s both; }
.la-house-arrow-left:hover .la-house-arrow-left__fx-next, .la-house-arrow-left.la-on .la-house-arrow-left__fx-next { animation: la-house-arrow-left-next 1.2s both; }
.la-house-arrow-left:hover .la-house-arrow-left__fx-tail, .la-house-arrow-left.la-on .la-house-arrow-left__fx-tail { animation: la-house-arrow-left-tail 1.2s steps(1, end) both; }
@keyframes la-house-arrow-left-door {
  0%, 24% { opacity: 1; transform: scaleX(0) skewY(-28deg); animation-timing-function: cubic-bezier(.45, .1, .8, .7); }
  40%, 57% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: cubic-bezier(.35, .1, .5, 1); }
  78%, 100% { opacity: 1; transform: scaleX(0) skewY(-28deg); }
}
@keyframes la-house-arrow-left-rock {
  0%, 39.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.5% { transform: rotate(4.5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.5%, 100% { transform: none; }
}
@keyframes la-house-arrow-left-enter {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  12% { opacity: 1; transform: translateX(1.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  32% { opacity: 1; transform: translateX(-13px); animation-timing-function: steps(1, end); }
  32.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 1; transform: none; }
}
@keyframes la-house-arrow-left-next {
  0%, 68% { opacity: 0; transform: translateX(3px); animation-timing-function: steps(1, end); }
  68.1% { opacity: 1; transform: translateX(3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-house-arrow-left-tail {
  0% { opacity: 0; }
  68.1% { opacity: 1; }
  96.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-house-arrow-left .la-house-arrow-left__house, .la-house-arrow-left .la-house-arrow-left__fx-door, .la-house-arrow-left .la-house-arrow-left__arrow, .la-house-arrow-left .la-house-arrow-left__fx-next, .la-house-arrow-left .la-house-arrow-left__fx-tail { animation: none !important; } }
`

export function HouseArrowLeftIcon({ size = 24, animate, className, ...props }: HouseArrowLeftIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-house-arrow-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-house-arrow-left-doorway`}>
          <path d="M9.2 12.2h5.6v9.8H9.2z" />
        </clipPath>
        <clipPath id={`${id}-house-arrow-left-inside`}>
          <path d="M10 0h14v24H10z" />
        </clipPath>
      </defs>
      <g className="la-house-arrow-left__house">
        <g clipPath={`url(#${id}-house-arrow-left-doorway)`} fill="currentColor" stroke="none">
          <path className="la-house-arrow-left__fx-door" fillRule="evenodd" d="M9.4 12h5.2v10H9.4zM12.9 16a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z" />
        </g>
        <path d="M12.343 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.527l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10.001v2.354" />
        <path d="M9 21v-8a1 1 0 0 1 1-.999h4a1 1 0 0 1 .857.485" />
      </g>
      {/* the arrow passes behind the far door post */}
      <g clipPath={`url(#${id}-house-arrow-left-inside)`}>
        <g className="la-house-arrow-left__arrow">
          <path d="m18 15-3 3" />
          <path d="M21 18h-6l3 3" />
        </g>
      </g>
      {/* the next arrow: its head runs out of a short tail */}
      <path className="la-house-arrow-left__fx-tail" d="M21 18h-3" />
      <path className="la-house-arrow-left__fx-next" d="m18 15-3 3 3 3M15 18h3" />
    </svg>
  )
}

export default HouseArrowLeftIcon
