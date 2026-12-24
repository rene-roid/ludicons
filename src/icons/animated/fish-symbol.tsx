import { type SVGProps } from 'react'

export interface FishSymbolIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn in two strokes, as people used to draw it: the lines run back into the nose, then one arc is drawn over the
// back and the other answers it under the belly, crossing it at the tail. The one path is stood in for by two halves
// that both start at the nose.
const css = `
.la-fish-symbol .la-fish-symbol__fx-over, .la-fish-symbol .la-fish-symbol__fx-under { opacity: 0; }
.la-fish-symbol:hover .la-fish-symbol__fish, .la-fish-symbol.la-on .la-fish-symbol__fish { animation: la-fish-symbol-fish 0.95s both; }
.la-fish-symbol:hover .la-fish-symbol__fx-over, .la-fish-symbol.la-on .la-fish-symbol__fx-over { animation: la-fish-symbol-over 0.95s both; }
.la-fish-symbol:hover .la-fish-symbol__fx-under, .la-fish-symbol.la-on .la-fish-symbol__fx-under { animation: la-fish-symbol-under 0.95s both; }
@keyframes la-fish-symbol-fish {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.74%, 100% { opacity: 1; }
}
@keyframes la-fish-symbol-over {
  0% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.37%, 29.47% { opacity: 1; stroke-dasharray: 0.5 3; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  63.16% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  94.74%, 100% { opacity: 0; stroke-dasharray: 1.05 3; }
}
@keyframes la-fish-symbol-under {
  0% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.37%, 49.47% { opacity: 1; stroke-dasharray: 0.5 3; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  88.42% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  94.74%, 100% { opacity: 0; stroke-dasharray: 1.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-fish-symbol .la-fish-symbol__fish, .la-fish-symbol .la-fish-symbol__fx-over, .la-fish-symbol .la-fish-symbol__fx-under { animation: none !important; } }
`

export function FishSymbolIcon({ size = 24, animate, className, ...props }: FishSymbolIconProps) {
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
      className={`la-fish-symbol${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-fish-symbol__fish" d="M2 16s9-15 20-4C11 23 2 8 2 8" />
      <path className="la-fish-symbol__fx-over" pathLength={1} d="M22 12C11 1 2 16 2 16" />
      <path className="la-fish-symbol__fx-under" pathLength={1} d="M22 12C11 23 2 8 2 8" />
    </svg>
  )
}

export default FishSymbolIcon
