import type { SVGProps } from 'react'

export interface HashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A tag being set: the two uprights are drawn up and strike back down, then the two crossbars shoot across them,
// all four bold for a moment.
const css = `
.la-hash:hover .la-hash__post1, .la-hash.la-on .la-hash__post1 { animation: la-hash-post1 .98s both; }
.la-hash:hover .la-hash__post2, .la-hash.la-on .la-hash__post2 { animation: la-hash-post2 .98s both; }
.la-hash:hover .la-hash__bar1, .la-hash.la-on .la-hash__bar1 { animation: la-hash-bar1 .98s both; }
.la-hash:hover .la-hash__bar2, .la-hash.la-on .la-hash__bar2 { animation: la-hash-bar2 .98s both; }
@keyframes la-hash-post1 {
  0% { stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  12.24% { stroke-width: 2; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.27% { stroke-width: 3; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.49%, 79.59% { stroke-width: 3; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-hash-post2 {
  0% { stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  12.24% { stroke-width: 2; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  21.43% { stroke-width: 3; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.65%, 79.59% { stroke-width: 3; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-hash-bar1 {
  0%, 19.39% { stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  31.63% { stroke-width: 2; stroke-dasharray: .35 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  32.65% { stroke-width: 3; stroke-dasharray: .35 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.88%, 79.59% { stroke-width: 3; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-hash-bar2 {
  0%, 24.49% { stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36.73% { stroke-width: 2; stroke-dasharray: .35 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  40.82% { stroke-width: 3; stroke-dasharray: .35 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.04%, 79.59% { stroke-width: 3; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-hash .la-hash__post1, .la-hash .la-hash__post2, .la-hash .la-hash__bar1, .la-hash .la-hash__bar2 { animation: none !important; } }
`

export function HashIcon({ size = 24, animate, className, ...props }: HashIconProps) {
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
      className={`la-hash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <line className="la-hash__bar1" pathLength={1} x1="4" x2="20" y1="9" y2="9" />
      <line className="la-hash__bar2" pathLength={1} x1="4" x2="20" y1="15" y2="15" />
      <line className="la-hash__post1" pathLength={1} x1="10" x2="8" y1="3" y2="21" />
      <line className="la-hash__post2" pathLength={1} x1="16" x2="14" y1="3" y2="21" />
    </svg>
  )
}

export default HashIcon
