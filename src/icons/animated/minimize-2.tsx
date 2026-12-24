import type { SVGProps } from 'react'

export interface Minimize2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made small: the two arrows step back, close in on the middle and pull their tails in after them, hold it there,
// and stretch out again.
const css = `
.la-minimize-2:hover .la-minimize-2__up, .la-minimize-2.la-on .la-minimize-2__up { animation: la-minimize-2-up 0.88s both; }
.la-minimize-2:hover .la-minimize-2__down, .la-minimize-2.la-on .la-minimize-2__down { animation: la-minimize-2-down 0.88s both; }
.la-minimize-2:hover .la-minimize-2__shaft, .la-minimize-2.la-on .la-minimize-2__shaft { animation: la-minimize-2-shaft 0.88s both; }
.la-minimize-2:hover .la-minimize-2__shaft-in, .la-minimize-2.la-on .la-minimize-2__shaft-in { animation: la-minimize-2-shaft-in 0.88s both; }
@keyframes la-minimize-2-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05%, 19.32% { transform: translate(1.7px, -1.7px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { transform: translate(-0.5px, 0.5px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-minimize-2-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05%, 19.32% { transform: translate(-1.7px, 1.7px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { transform: translate(0.5px, -0.5px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-minimize-2-shaft {
  0%, 19.32% { stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { stroke-dasharray: .55 3; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { stroke-dasharray: 1.05 3; }
}
@keyframes la-minimize-2-shaft-in {
  0%, 19.32% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { stroke-dasharray: .6 3; stroke-dashoffset: -.45; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-minimize-2 .la-minimize-2__up, .la-minimize-2 .la-minimize-2__down, .la-minimize-2 .la-minimize-2__shaft, .la-minimize-2 .la-minimize-2__shaft-in { animation: none !important; } }
`

export function Minimize2Icon({ size = 24, animate, className, ...props }: Minimize2IconProps) {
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
      className={`la-minimize-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-minimize-2__up">
        <path className="la-minimize-2__shaft" pathLength={1} d="m14 10 7-7" />
        <path d="M20 10h-6V4" />
      </g>
      <g className="la-minimize-2__down">
        <path className="la-minimize-2__shaft-in" pathLength={1} d="m3 21 7-7" />
        <path d="M4 14h6v6" />
      </g>
    </svg>
  )
}

export default Minimize2Icon
