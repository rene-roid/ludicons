import { type SVGProps } from 'react'

export interface BlindsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Raised and lowered: the cord is pulled and the bottom slat goes up, picking up the others one by one until
// they are stacked tight under the rail and the window is clear; then the cord is let go and they drop back
// into place.
const css = `
.la-blinds:hover .la-blinds__cord, .la-blinds.la-on .la-blinds__cord { animation: la-blinds-cord 1s both; }
.la-blinds:hover .la-blinds__four, .la-blinds.la-on .la-blinds__four { animation: la-blinds-four 1s both; }
.la-blinds:hover .la-blinds__three, .la-blinds.la-on .la-blinds__three { animation: la-blinds-three 1s both; }
.la-blinds:hover .la-blinds__two, .la-blinds.la-on .la-blinds__two { animation: la-blinds-two 1s both; }
.la-blinds:hover .la-blinds__one, .la-blinds.la-on .la-blinds__one { animation: la-blinds-one 1s both; }
@keyframes la-blinds-cord {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11%, 56% { transform: translate(0px, 1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-blinds-four {
  0%, 9% { transform: none; animation-timing-function: linear; }
  40%, 56% { transform: translate(0px, -8.5px); animation-timing-function: linear; }
  87%, 100% { transform: none; }
}
@keyframes la-blinds-three {
  0%, 18.1% { transform: none; animation-timing-function: linear; }
  40%, 56% { transform: translate(0px, -6px); animation-timing-function: linear; }
  77.9%, 100% { transform: none; }
}
@keyframes la-blinds-two {
  0%, 27.3% { transform: none; animation-timing-function: linear; }
  40%, 56% { transform: translate(0px, -3.5px); animation-timing-function: linear; }
  68.7%, 100% { transform: none; }
}
@keyframes la-blinds-one {
  0%, 36.4% { transform: none; animation-timing-function: linear; }
  40%, 56% { transform: translate(0px, -1px); animation-timing-function: linear; }
  59.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-blinds .la-blinds__cord, .la-blinds .la-blinds__four, .la-blinds .la-blinds__three, .la-blinds .la-blinds__two, .la-blinds .la-blinds__one { animation: none !important; } }
`

export function BlindsIcon({ size = 24, animate, className, ...props }: BlindsIconProps) {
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
      className={`la-blinds${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-blinds__cord">
        <path d="M4 3v14" />
        <circle cx="4" cy="19" r="2" />
      </g>
      <path className="la-blinds__one" d="M20 7H8" />
      <path className="la-blinds__two" d="M20 11H8" />
      <path className="la-blinds__three" d="M8 15h12" />
      <path className="la-blinds__four" d="M10 19h10" />
      <path d="M3 3h18" />
    </svg>
  )
}

export default BlindsIcon
