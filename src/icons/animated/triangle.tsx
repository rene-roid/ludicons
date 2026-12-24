import type { SVGProps } from 'react'

export interface TriangleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Three points make a triangle: the sides draw back into the three corners, then run out again one after another, corner to corner, until it closes.
// Three stand-ins, each a corner with the side that follows it, are drawn by their dash.
const css = `
.la-triangle .la-triangle__fx-a, .la-triangle .la-triangle__fx-b, .la-triangle .la-triangle__fx-c { opacity: 0; }
.la-triangle:hover .la-triangle__whole, .la-triangle.la-on .la-triangle__whole { animation: la-triangle-whole 0.95s both; }
.la-triangle:hover .la-triangle__fx-a, .la-triangle.la-on .la-triangle__fx-a { animation: la-triangle-a 0.95s both; }
.la-triangle:hover .la-triangle__fx-b, .la-triangle.la-on .la-triangle__fx-b { animation: la-triangle-b 0.95s both; }
.la-triangle:hover .la-triangle__fx-c, .la-triangle.la-on .la-triangle__fx-c { animation: la-triangle-c 0.95s both; }
@keyframes la-triangle-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 1; }
}
@keyframes la-triangle-a {
  0% { opacity: 1; stroke-dasharray: 20.5 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 34% { opacity: 1; stroke-dasharray: 20.5 40; stroke-dashoffset: 16; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54% { opacity: 1; stroke-dasharray: 20.5 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; stroke-dasharray: 20.5 40; stroke-dashoffset: 0; }
}
@keyframes la-triangle-b {
  0% { opacity: 1; stroke-dasharray: 20.5 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 50% { opacity: 1; stroke-dasharray: 20.5 40; stroke-dashoffset: 16; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { opacity: 1; stroke-dasharray: 20.5 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; stroke-dasharray: 20.5 40; stroke-dashoffset: 0; }
}
@keyframes la-triangle-c {
  0% { opacity: 1; stroke-dasharray: 20.5 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 66% { opacity: 1; stroke-dasharray: 20.5 40; stroke-dashoffset: 16; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: 20.5 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; stroke-dasharray: 20.5 40; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-triangle .la-triangle__whole, .la-triangle .la-triangle__fx-a, .la-triangle .la-triangle__fx-b, .la-triangle .la-triangle__fx-c { animation: none !important; } }
`

export function TriangleIcon({ size = 24, animate, className, ...props }: TriangleIconProps) {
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
      className={`la-triangle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-triangle__whole" d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path className="la-triangle__fx-a" d="M13.73 4a2 2 0 0 0-3.46 0l-8 14" />
      <path className="la-triangle__fx-b" d="M2.27 18A2 2 0 0 0 4 21h16" />
      <path className="la-triangle__fx-c" d="M20 21a2 2 0 0 0 1.73-3l-8-14" />
    </svg>
  )
}

export default TriangleIcon
