import type { SVGProps } from 'react'

export interface DiameterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The diameter sets the circle: its far end is reeled in like a tape measure and the ring shrinks back with it, then the tape
// shoots straight across and both halves of the ring sweep round to meet its end.
const css = `
.la-diameter:hover .la-diameter__end, .la-diameter.la-on .la-diameter__end { animation: la-diameter-end 1.05s both; }
.la-diameter:hover .la-diameter__tape, .la-diameter.la-on .la-diameter__tape { animation: la-diameter-tape 1.05s both; }
.la-diameter:hover .la-diameter__arc, .la-diameter.la-on .la-diameter__arc { animation: la-diameter-arc 1.05s both; }
@keyframes la-diameter-end {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  34%, 43% { transform: translate(-8.5px, -8.5px); animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-diameter-tape {
  0% { stroke-dasharray: 15.82 40; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  34%, 43% { stroke-dasharray: 3.8 40; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  60%, 100% { stroke-dasharray: 15.82 40; }
}
@keyframes la-diameter-arc {
  0% { stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  34%, 54% { stroke-dasharray: .4 3; animation-timing-function: cubic-bezier(.4, 0, .5, .9); }
  94%, 100% { stroke-dasharray: 1.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-diameter .la-diameter__end, .la-diameter .la-diameter__tape, .la-diameter .la-diameter__arc { animation: none !important; } }
`

export function DiameterIcon({ size = 24, animate, className, ...props }: DiameterIconProps) {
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
      className={`la-diameter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-diameter__end" cx="19" cy="19" r="2" />
      <circle cx="5" cy="5" r="2" />
      <path className="la-diameter__arc" pathLength={1} d="M6.48 3.66a10 10 0 0 1 13.86 13.86" />
      <path className="la-diameter__tape" d="m6.41 6.41 11.18 11.18" />
      <path className="la-diameter__arc" pathLength={1} d="M3.66 6.48a10 10 0 0 0 13.86 13.86" />
    </svg>
  )
}

export default DiameterIcon
