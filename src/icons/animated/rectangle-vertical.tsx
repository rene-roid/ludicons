import type { SVGProps } from 'react'

export interface RectangleVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tall format: the top and bottom slide in until it is a square, hold, and shoot back out to full height.
// Two halves stand in for the rectangle; their long edges overlap, so the outline stays closed at every height.
const css = `
.la-rectangle-vertical .la-rectangle-vertical__fx-a, .la-rectangle-vertical .la-rectangle-vertical__fx-b { opacity: 0; }
.la-rectangle-vertical:hover .la-rectangle-vertical__whole, .la-rectangle-vertical.la-on .la-rectangle-vertical__whole { animation: la-rectangle-vertical-whole 0.75s both; }
.la-rectangle-vertical:hover .la-rectangle-vertical__fx-a, .la-rectangle-vertical.la-on .la-rectangle-vertical__fx-a { animation: la-rectangle-vertical-a 0.75s both; }
.la-rectangle-vertical:hover .la-rectangle-vertical__fx-b, .la-rectangle-vertical.la-on .la-rectangle-vertical__fx-b { animation: la-rectangle-vertical-b 0.75s both; }
@keyframes la-rectangle-vertical-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 1; }
}
@keyframes la-rectangle-vertical-a {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 52% { opacity: 1; transform: translateY(3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rectangle-vertical-b {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 52% { opacity: 1; transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-vertical .la-rectangle-vertical__whole, .la-rectangle-vertical .la-rectangle-vertical__fx-a, .la-rectangle-vertical .la-rectangle-vertical__fx-b { animation: none !important; } }
`

export function RectangleVerticalIcon({ size = 24, animate, className, ...props }: RectangleVerticalIconProps) {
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
      className={`la-rectangle-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-rectangle-vertical__whole" width="14" height="20" x="5" y="2" rx="2" />
      <path className="la-rectangle-vertical__fx-a" d="M5 12V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8" />
      <path className="la-rectangle-vertical__fx-b" d="M5 12v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8" />
    </svg>
  )
}

export default RectangleVerticalIcon
