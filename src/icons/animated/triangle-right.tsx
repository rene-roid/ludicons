import { type SVGProps } from 'react'

export interface TriangleRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A right angle: the long side runs off down to its foot, the small square is drawn into the corner where the other
// two meet, and then the long side is drawn up again and the mark is taken away.
const css = `
.la-triangle-right .la-triangle-right__fx-line, .la-triangle-right .la-triangle-right__fx-mark { opacity: 0; }
.la-triangle-right:hover .la-triangle-right__whole, .la-triangle-right.la-on .la-triangle-right__whole { animation: la-triangle-right-whole 1.05s both; }
.la-triangle-right:hover .la-triangle-right__fx-line, .la-triangle-right.la-on .la-triangle-right__fx-line { animation: la-triangle-right-line 1.05s both; }
.la-triangle-right:hover .la-triangle-right__fx-mark, .la-triangle-right.la-on .la-triangle-right__fx-mark { animation: la-triangle-right-mark 1.05s both; }
@keyframes la-triangle-right-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  99.05%, 100% { opacity: 1; }
}
@keyframes la-triangle-right-line {
  0%, 1.9% { opacity: 1; stroke-dasharray: 44.85 0.00 60; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.52%, 47.62% { opacity: 1; stroke-dasharray: 23.59 21.26 60; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.1% { opacity: 1; stroke-dasharray: 44.85 0.00 60; animation-timing-function: steps(1, end); }
  99.05%, 100% { opacity: 0; stroke-dasharray: 44.85 0 60; }
}
@keyframes la-triangle-right-mark {
  0% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.04; animation-timing-function: steps(1, end); }
  21.9% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.04; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  42.86%, 68.57% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.04; animation-timing-function: steps(1, end); }
  95.33%, 100% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.04; }
}
@media (prefers-reduced-motion: reduce) { .la-triangle-right .la-triangle-right__whole, .la-triangle-right .la-triangle-right__fx-line, .la-triangle-right .la-triangle-right__fx-mark { animation: none !important; } }
`

export function TriangleRightIcon({ size = 24, animate, className, ...props }: TriangleRightIconProps) {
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
      className={`la-triangle-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-triangle-right__whole" d="M22 18a2 2 0 0 1-2 2H3c-1.1 0-1.3-.6-.4-1.3L20.4 4.3c.9-.7 1.6-.4 1.6.7Z" />
      <path className="la-triangle-right__fx-line" d="M22 18a2 2 0 0 1-2 2H3c-1.1 0-1.3-.6-.4-1.3L20.4 4.3c.9-.7 1.6-.4 1.6.7Z" />
      <path className="la-triangle-right__fx-mark" pathLength={1} d="M16 20v-6h6" />
    </svg>
  )
}

export default TriangleRightIcon
