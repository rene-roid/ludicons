import type { SVGProps } from 'react'

export interface Grid3x3PlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snake: a three-cell snake comes in at the top left, winds cell by cell back and forth through the three rows of
// the grid and slips out at the bottom right.
const css = `
.la-grid-3x3-playful .la-grid-3x3-playful__fx-snake { opacity: 0; }
.la-grid-3x3-playful:hover .la-grid-3x3-playful__fx-snake, .la-grid-3x3-playful.la-on .la-grid-3x3-playful__fx-snake { animation: la-grid-3x3-playful-snake 1.1s both; }
@keyframes la-grid-3x3-playful-snake {
  0% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: 18; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: 12; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: 6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: -6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: -12; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: -18; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: -24; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: -30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: -36; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: -42; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: -48; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; stroke-dasharray: 18 100; stroke-dashoffset: -54; animation-timing-function: steps(1, end); }
  96.09%, 100% { opacity: 0; stroke-dasharray: 18 100; stroke-dashoffset: -54; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-3x3-playful .la-grid-3x3-playful__fx-snake { animation: none !important; } }
`

export function Grid3x3PlayfulIcon({ size = 24, animate, className, ...props }: Grid3x3PlayfulIconProps) {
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
      className={`la-grid-3x3-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-grid-3x3-playful__fx-snake" d="M3 6H18V12H6V18H21" strokeWidth={6} strokeLinecap="butt" strokeLinejoin="miter" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="M3 15h18" />
      <path d="M9 3v18" />
      <path d="M15 3v18" />
    </svg>
  )
}

export default Grid3x3PlayfulIcon
