import type { SVGProps } from 'react'

export interface Redo2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Redone: the whole arrow is hauled back through its U-turn like a rope round a pulley, its tail running out along the ground,
// held for a beat, then let go: it shoots round the bend and out along the straight, runs on a little and eases home.
// The sliding line is an __fx- copy of the path, longer at both ends, with a dash of the line's own length moving along it.
const css = `
.la-redo-2__fx-rope { opacity: 0; }
.la-redo-2:hover .la-redo-2__line, .la-redo-2.la-on .la-redo-2__line { animation: la-redo-2-swap 1.05s steps(1, end) both; }
.la-redo-2:hover .la-redo-2__fx-rope, .la-redo-2.la-on .la-redo-2__fx-rope { animation: la-redo-2-rope 1.05s both; }
.la-redo-2:hover .la-redo-2__head, .la-redo-2.la-on .la-redo-2__head { animation: la-redo-2-haul 1.05s both; }
@keyframes la-redo-2-swap {
  0% { opacity: 1; }
  .1% { opacity: 0; }
  84%, 100% { opacity: 1; }
}
@keyframes la-redo-2-rope {
  0% { opacity: 1; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -3px; animation-timing-function: ease-in-out; }
  30%, 37% { opacity: 1; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -10.5px; animation-timing-function: cubic-bezier(.6, 0, .9, .7); }
  53% { opacity: 1; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -1.2px; animation-timing-function: ease-in-out; }
  84% { opacity: 1; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -3px; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -3px; }
}
@keyframes la-redo-2-haul {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 37% { transform: translateX(-7.5px); animation-timing-function: cubic-bezier(.6, 0, .9, .7); }
  53% { transform: translateX(1.8px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-redo-2 .la-redo-2__line, .la-redo-2 .la-redo-2__fx-rope, .la-redo-2 .la-redo-2__head { animation: none !important; } }
`

export function Redo2Icon({ size = 24, animate, className, ...props }: Redo2IconProps) {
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
      className={`la-redo-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-redo-2__head" d="m15 14 5-5-5-5" />
      <path className="la-redo-2__line" d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13" />
      <path className="la-redo-2__fx-rope" d="M23 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H22" />
    </svg>
  )
}

export default Redo2Icon
