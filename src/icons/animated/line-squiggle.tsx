import { type SVGProps } from 'react'

export interface LineSquiggleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn freehand: the line is taken back to its first S and drawn on from there in one go, over the hill and round
// the loop, slow in the bends and quick on the straights.
const css = `
.la-line-squiggle:hover .la-line-squiggle__line, .la-line-squiggle.la-on .la-line-squiggle__line { animation: la-line-squiggle-line 1s both; }
@keyframes la-line-squiggle-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .56; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .3; animation-timing-function: linear; }
  78% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .14; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-line-squiggle .la-line-squiggle__line { animation: none !important; } }
`

export function LineSquiggleIcon({ size = 24, animate, className, ...props }: LineSquiggleIconProps) {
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
      className={`la-line-squiggle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-line-squiggle__line" pathLength={1} d="M7 3.5c5-2 7 2.5 3 4C1.5 10 2 15 5 16c5 2 9-10 14-7s.5 13.5-4 12c-5-2.5.5-11 6-2" />
    </svg>
  )
}

export default LineSquiggleIcon
