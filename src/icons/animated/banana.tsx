import type { SVGProps } from 'react'

export interface BananaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Peeled: the peel is zipped back up around the fruit (both flaps shrink toward the point where they part
// and fade out as short stubs, never a dot), the fruit stands up straight, then the peel is yanked open in one pull: the flaps unroll out
// from that point, flop down past where they hang and bounce, and the fruit jolts from the tug.
// The path's midpoint by length is the junction (14, 15), so a centred dash closes and opens it from there.
const css = `
.la-banana .la-banana__fruit { transform-box: view-box; transform-origin: 12px 22px; }
.la-banana .la-banana__peel { transform-box: view-box; transform-origin: 14px 15px; }
.la-banana:hover .la-banana__fruit, .la-banana.la-on .la-banana__fruit { animation: la-banana-tug 1.1s both; }
.la-banana:hover .la-banana__peel, .la-banana.la-on .la-banana__peel { animation: la-banana-peel 1.1s both; }
@keyframes la-banana-peel {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in-out; }
  20% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: -.35; transform: none; animation-timing-function: linear; }
  24%, 36% { opacity: 0; stroke-dasharray: .24 2; stroke-dashoffset: -.38; transform: none; animation-timing-function: linear; }
  38% { opacity: 1; stroke-dasharray: .36 2; stroke-dashoffset: -.32; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  55% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scale(1.06, 1.14); animation-timing-function: ease-in-out; }
  63% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scale(.98, .93); animation-timing-function: ease-in-out; }
  71% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scale(1.01, 1.03); animation-timing-function: ease-in-out; }
  79%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-banana-tug {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 37% { transform: scale(.97, 1.03); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43% { transform: scale(1.04, .92); animation-timing-function: ease-in-out; }
  51% { transform: scale(.98, 1.02); animation-timing-function: ease-in-out; }
  59%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banana .la-banana__fruit, .la-banana .la-banana__peel { animation: none !important; } }
`

export function BananaIcon({ size = 24, animate, className, ...props }: BananaIconProps) {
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
      className={`la-banana${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-banana__fruit">
        <path className="la-banana__peel" pathLength={1} d="M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5" />
        <path d="M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11" />
      </g>
    </svg>
  )
}

export default BananaIcon
