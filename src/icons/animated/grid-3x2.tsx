import type { SVGProps } from 'react'

export interface Grid3x2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Merging cells: the top row is selected cell by cell, left to right; the selection lifts and the two dividers
// under it are gone, leaving one wide cell; then the dividers shoot back up from the middle line and split it
// again.
const css = `
.la-grid-3x2 .la-grid-3x2__fx-pick { opacity: 0; transform-box: view-box; transform-origin: 3px 12px; }
.la-grid-3x2:hover .la-grid-3x2__fx-pick, .la-grid-3x2.la-on .la-grid-3x2__fx-pick { animation: la-grid-3x2-pick 1.1s both; }
.la-grid-3x2:hover .la-grid-3x2__left, .la-grid-3x2.la-on .la-grid-3x2__left { animation: la-grid-3x2-split 1.1s both; }
.la-grid-3x2:hover .la-grid-3x2__right, .la-grid-3x2.la-on .la-grid-3x2__right { animation: la-grid-3x2-split-late 1.1s both; }
@keyframes la-grid-3x2-pick {
  0% { opacity: 0; transform: scaleX(.333); animation-timing-function: steps(1, end); }
  4%, 13% { opacity: 1; transform: scaleX(.333); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  21%, 27% { opacity: 1; transform: scaleX(.667); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  35%, 45% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  45.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-grid-3x2-split {
  0%, 40% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  40.1%, 64% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-grid-3x2-split-late {
  0%, 40% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  40.1%, 72% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-3x2 .la-grid-3x2__fx-pick, .la-grid-3x2 .la-grid-3x2__left, .la-grid-3x2 .la-grid-3x2__right { animation: none !important; } }
`

export function Grid3x2Icon({ size = 24, animate, className, ...props }: Grid3x2IconProps) {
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
      className={`la-grid-3x2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-grid-3x2__fx-pick" x="3" y="3" width="18" height="9" rx="1" fill="currentColor" stroke="none" />
      <path className="la-grid-3x2__right" pathLength={1} d="M15 3v18" />
      <path d="M3 12h18" />
      <path className="la-grid-3x2__left" pathLength={1} d="M9 3v18" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export default Grid3x2Icon
