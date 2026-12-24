import type { SVGProps } from 'react'

export interface ListRestartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// From the top: the round arrow winds up and races a whole turn backwards, and the list is rewound with it from the
// last row up to the first; when it brakes, the rows play again from the top down.
const css = `
.la-list-restart .la-list-restart__arrow { transform-box: view-box; transform-origin: 16.3px 15.2px; }
.la-list-restart:hover .la-list-restart__arrow, .la-list-restart.la-on .la-list-restart__arrow { animation: la-list-restart-arrow 1.13s both; }
.la-list-restart:hover .la-list-restart__row-1, .la-list-restart.la-on .la-list-restart__row-1 { animation: la-list-restart-row-1 1.13s both; }
.la-list-restart:hover .la-list-restart__row-2, .la-list-restart.la-on .la-list-restart__row-2 { animation: la-list-restart-row-2 1.13s both; }
.la-list-restart:hover .la-list-restart__row-3, .la-list-restart.la-on .la-list-restart__row-3 { animation: la-list-restart-row-3 1.13s both; }
@keyframes la-list-restart-arrow {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11.5% { transform: rotate(22deg) scale(.9); animation-timing-function: cubic-bezier(.5, 0, .85, .85); }
  23.89% { transform: rotate(-80deg) scale(.8); animation-timing-function: linear; }
  41.59% { transform: rotate(-290deg) scale(.8); animation-timing-function: cubic-bezier(.25, .5, .5, 1); }
  58.41% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  59.29%, 100% { transform: none; }
}
@keyframes la-list-restart-row-1 {
  0%, 26.55% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.05%, 49.56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.86; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  72.57%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-restart-row-2 {
  0%, 20.35% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.86%, 59.29% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.86; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  82.3%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-restart-row-3 {
  0%, 14.16% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.66%, 69.03% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.86; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  92.04%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-restart .la-list-restart__arrow, .la-list-restart .la-list-restart__row-1, .la-list-restart .la-list-restart__row-2, .la-list-restart .la-list-restart__row-3 { animation: none !important; } }
`

export function ListRestartIcon({ size = 24, animate, className, ...props }: ListRestartIconProps) {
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
      className={`la-list-restart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-restart__row-1" pathLength={1} d="M21 5H3" />
      <path className="la-list-restart__row-2" pathLength={1} d="M7 12H3" />
      <path className="la-list-restart__row-3" pathLength={1} d="M7 19H3" />
      <g className="la-list-restart__arrow">
        <path d="M12 18a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L11 14" />
        <path d="M11 10v4h4" />
      </g>
    </svg>
  )
}

export default ListRestartIcon
