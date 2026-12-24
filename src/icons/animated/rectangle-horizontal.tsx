import type { SVGProps } from 'react'

export interface RectangleHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Wide format: the two short sides slide in until it is a square, hold, and shoot back out to full width.
// Two halves stand in for the rectangle; their long edges overlap, so the outline stays closed at every width.
const css = `
.la-rectangle-horizontal .la-rectangle-horizontal__fx-a, .la-rectangle-horizontal .la-rectangle-horizontal__fx-b { opacity: 0; }
.la-rectangle-horizontal:hover .la-rectangle-horizontal__whole, .la-rectangle-horizontal.la-on .la-rectangle-horizontal__whole { animation: la-rectangle-horizontal-whole 0.75s both; }
.la-rectangle-horizontal:hover .la-rectangle-horizontal__fx-a, .la-rectangle-horizontal.la-on .la-rectangle-horizontal__fx-a { animation: la-rectangle-horizontal-a 0.75s both; }
.la-rectangle-horizontal:hover .la-rectangle-horizontal__fx-b, .la-rectangle-horizontal.la-on .la-rectangle-horizontal__fx-b { animation: la-rectangle-horizontal-b 0.75s both; }
@keyframes la-rectangle-horizontal-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 1; }
}
@keyframes la-rectangle-horizontal-a {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 52% { opacity: 1; transform: translateX(3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rectangle-horizontal-b {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 52% { opacity: 1; transform: translateX(-3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-horizontal .la-rectangle-horizontal__whole, .la-rectangle-horizontal .la-rectangle-horizontal__fx-a, .la-rectangle-horizontal .la-rectangle-horizontal__fx-b { animation: none !important; } }
`

export function RectangleHorizontalIcon({ size = 24, animate, className, ...props }: RectangleHorizontalIconProps) {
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
      className={`la-rectangle-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-rectangle-horizontal__whole" x="2" y="5" width="20" height="14" rx="2" />
      <path className="la-rectangle-horizontal__fx-a" d="M12 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8" />
      <path className="la-rectangle-horizontal__fx-b" d="M12 5h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8" />
    </svg>
  )
}

export default RectangleHorizontalIcon
