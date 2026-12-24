import type { SVGProps } from 'react'

export interface Maximize2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pulled wide open: the two arrows meet tail to tail in one line and stretch it out to the corners; the line lets go
// in the middle and runs back into the arrows.
const css = `
.la-maximize-2 .la-maximize-2__fx-line { opacity: 0; }
.la-maximize-2:hover .la-maximize-2__up, .la-maximize-2.la-on .la-maximize-2__up { animation: la-maximize-2-up 0.88s both; }
.la-maximize-2:hover .la-maximize-2__down, .la-maximize-2.la-on .la-maximize-2__down { animation: la-maximize-2-down 0.88s both; }
.la-maximize-2:hover .la-maximize-2__fx-line, .la-maximize-2.la-on .la-maximize-2__fx-line { animation: la-maximize-2-fx-line 0.88s both; }
@keyframes la-maximize-2-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.91%, 18.18% { transform: translate(-2px, 2px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40.91%, 61.36% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-maximize-2-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.91%, 18.18% { transform: translate(2px, -2px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40.91%, 61.36% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-maximize-2-fx-line {
  0% { opacity: 0; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  15.91% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: linear; }
  61.36% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95.45% { opacity: 1; stroke-dasharray: .3 3; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: .3 3; }
}
@media (prefers-reduced-motion: reduce) { .la-maximize-2 .la-maximize-2__up, .la-maximize-2 .la-maximize-2__down, .la-maximize-2 .la-maximize-2__fx-line { animation: none !important; } }
`

export function Maximize2Icon({ size = 24, animate, className, ...props }: Maximize2IconProps) {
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
      className={`la-maximize-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-maximize-2__up">
        <path d="M15 3h6v6" />
        <path d="m21 3-7 7" />
      </g>
      <g className="la-maximize-2__down">
        <path d="m3 21 7-7" />
        <path d="M9 21H3v-6" />
      </g>
      <path className="la-maximize-2__fx-line" pathLength={1} d="m15.5 8.5-3.5 3.5" />
      <path className="la-maximize-2__fx-line" pathLength={1} d="M8.5 15.5 12 12" />
    </svg>
  )
}

export default Maximize2Icon
