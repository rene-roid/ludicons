import { type SVGProps } from 'react'

export interface RemoveFormattingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plain again: the x is pulled out and the letter thickens to bold; then the x is struck with two strokes, and as
// they land the letter slims back down to plain text.
const css = `
.la-remove-formatting:hover .la-remove-formatting__letter, .la-remove-formatting.la-on .la-remove-formatting__letter { animation: la-remove-formatting-letter 0.95s both; }
.la-remove-formatting:hover .la-remove-formatting__down, .la-remove-formatting.la-on .la-remove-formatting__down { animation: la-remove-formatting-down 0.95s both; }
.la-remove-formatting:hover .la-remove-formatting__up, .la-remove-formatting.la-on .la-remove-formatting__up { animation: la-remove-formatting-up 0.95s both; }
@keyframes la-remove-formatting-letter {
  0%, 4.21% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.37%, 49.47% { stroke-width: 3.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { stroke-width: 2px; }
}
@keyframes la-remove-formatting-down {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  13.68% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  13.79% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  42.11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.68%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-remove-formatting-up {
  0%, 6.32% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  20% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  20.11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  52.63% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.26%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-remove-formatting .la-remove-formatting__letter, .la-remove-formatting .la-remove-formatting__down, .la-remove-formatting .la-remove-formatting__up { animation: none !important; } }
`

export function RemoveFormattingIcon({ size = 24, animate, className, ...props }: RemoveFormattingIconProps) {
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
      className={`la-remove-formatting${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-remove-formatting__letter">
        <path d="M4 7V4h16v3" />
        <path d="M5 20h6" />
        <path d="M13 4 8 20" />
      </g>
      <path className="la-remove-formatting__down" pathLength={1} d="m15 15 5 5" />
      <path className="la-remove-formatting__up" pathLength={1} d="m20 15-5 5" />
    </svg>
  )
}

export default RemoveFormattingIcon
