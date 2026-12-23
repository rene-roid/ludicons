import type { SVGProps } from 'react'

export interface RadicalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taking the root of x: the bar is reeled back to the sign's peak, an x drops into the open space, and the bar shoots out
// over it to take it under the root; the x is squeezed away and the plain sign is left.
const css = `
.la-radical .la-radical__fx-x { opacity: 0; transform-box: view-box; transform-origin: 18.2px 13px; }
.la-radical:hover .la-radical__root, .la-radical.la-on .la-radical__root { animation: la-radical-cover 1.1s both; }
.la-radical:hover .la-radical__fx-x, .la-radical.la-on .la-radical__fx-x { animation: la-radical-term 1.1s both; }
@keyframes la-radical-cover {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 46% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .3; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  60%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-radical-term {
  0%, 13.9% { opacity: 0; transform: translateY(-8.3px) scale(.45); animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: translateY(-8.3px) scale(.45); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  23% { opacity: 1; transform: translateY(-8.3px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  39%, 78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  87% { opacity: 1; transform: scale(.45); animation-timing-function: steps(1, end); }
  87.1%, 100% { opacity: 0; transform: scale(.45); }
}
@media (prefers-reduced-motion: reduce) { .la-radical .la-radical__root, .la-radical .la-radical__fx-x { animation: none !important; } }
`

export function RadicalIcon({ size = 24, animate, className, ...props }: RadicalIconProps) {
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
      className={`la-radical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-radical__root" pathLength={1} d="M3 12h3.28a1 1 0 0 1 .948.684l2.298 7.934a.5.5 0 0 0 .96-.044L13.82 4.771A1 1 0 0 1 14.792 4H21" />
      <path className="la-radical__fx-x" d="m15.7 10.5 5 5m0-5-5 5" />
    </svg>
  )
}

export default RadicalIcon
