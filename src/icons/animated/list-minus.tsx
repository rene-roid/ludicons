import type { SVGProps } from 'react'

export interface ListMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taken off the list: the minus draws back and jabs along its own line, knocking the middle row off the list; the rows
// above and below close up the gap for a beat, then they part again and the row slides back in.
const css = `
.la-list-minus:hover .la-list-minus__minus, .la-list-minus.la-on .la-list-minus__minus { animation: la-list-minus-jab 1.05s linear both; }
.la-list-minus:hover .la-list-minus__row-2, .la-list-minus.la-on .la-list-minus__row-2 { animation: la-list-minus-knock-out 1.05s linear both; }
.la-list-minus:hover .la-list-minus__row-1, .la-list-minus.la-on .la-list-minus__row-1 { animation: la-list-minus-close-down 1.05s linear both; }
.la-list-minus:hover .la-list-minus__row-3, .la-list-minus.la-on .la-list-minus__row-3 { animation: la-list-minus-close-up 1.05s linear both; }
@keyframes la-list-minus-jab {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15% { transform: translateX(1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26%, 31% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-list-minus-knock-out {
  0%, 20% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: linear; }
  28% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.95; opacity: 1; animation-timing-function: steps(1, end); }
  28.1%, 66% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.95; opacity: 0; animation-timing-function: steps(1, end); }
  66.1% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.95; opacity: 1; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  96%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-list-minus-close-down {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46%, 60% { transform: translateY(3.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-list-minus-close-up {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46%, 60% { transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-minus .la-list-minus__minus, .la-list-minus .la-list-minus__row-2, .la-list-minus .la-list-minus__row-1, .la-list-minus .la-list-minus__row-3 { animation: none !important; } }
`

export function ListMinusIcon({ size = 24, animate, className, ...props }: ListMinusIconProps) {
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
      className={`la-list-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-minus__row-1" d="M16 5H3" />
      <path className="la-list-minus__row-2" pathLength={1} d="M11 12H3" />
      <path className="la-list-minus__row-3" d="M16 19H3" />
      <path className="la-list-minus__minus" d="M21 12h-6" />
    </svg>
  )
}

export default ListMinusIcon
