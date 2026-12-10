import type { SVGProps } from 'react'

export interface CanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened: the peeled-back lid swings down on its hinge, faster and faster, and slaps shut onto the rim; the tin
// jolts down under it and the lid sits shut a beat; then it is yanked back open on its hinge, the tin lifting
// a little with the pull before it settles.
const css = `
.la-can__tin { transform-box: view-box; transform-origin: 12px 21px; }
.la-can__lid { transform-box: view-box; transform-origin: 21px 10.5px; }
.la-can:hover .la-can__tin, .la-can.la-on .la-can__tin { animation: la-can-jolt 1s both; }
.la-can:hover .la-can__lid, .la-can.la-on .la-can__lid { animation: la-can-hinge 1s both; }
@keyframes la-can-hinge {
  0% { transform: none; animation-timing-function: ease-out; }
  6% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  24%, 44% { transform: translate(-.08px, -.33px) rotate(-25.32deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-can-jolt {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateY(.8px) scale(1.03, .96); animation-timing-function: ease-out; }
  40%, 44% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: translateY(-.7px); animation-timing-function: ease-in-out; }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-can .la-can__tin, .la-can .la-can__lid { animation: none !important; } }
`

export function CanIcon({ size = 24, animate, className, ...props }: CanIconProps) {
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
      className={`la-can${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-can__tin">
        <path d="M21 10.5a9 2.5 0 0 1-18 0v8a9 2.5 0 0 0 18 0z" />
        <path d="M3 10.5a9 2.5 0 0 1 6.527-2.405" />
        <path d="M9 16.858a31 31 0 0 0 6 0" />
        <path className="la-can__lid" d="M21 10.5A9 2.5 25.32 0 0 4.59 3.47 9 2.5 25.32 0 0 21 10.5" />
      </g>
    </svg>
  )
}

export default CanIcon
