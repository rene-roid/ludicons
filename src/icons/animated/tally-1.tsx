import type { SVGProps } from 'react'

export interface Tally1IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keeping score: the old mark is wiped away, then a pencil scratches one fresh mark from top to bottom.
const css = `
.la-tally-1 { overflow: visible; }
.la-tally-1 .la-tally-1__fx-pencil { opacity: 0; }
.la-tally-1:hover .la-tally-1__mark-1, .la-tally-1.la-on .la-tally-1__mark-1 { animation: la-tally-1-mark-1 0.8s both; }
.la-tally-1:hover .la-tally-1__fx-pencil, .la-tally-1.la-on .la-tally-1__fx-pencil { animation: la-tally-1-write 0.8s both; }
@keyframes la-tally-1-mark-1 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, start); }
  14.12%, 24.88% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  25% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  70%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tally-1-write {
  0%, 14.75% { opacity: 0; transform: translate(8px, 8px); animation-timing-function: steps(1, start); }
  15% { opacity: 1; transform: translate(8px, 8px); animation-timing-function: ease-out; }
  25% { opacity: 1; transform: translate(4px, 4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  70% { opacity: 1; transform: translate(4px, 20px); animation-timing-function: ease-out; }
  83.75% { opacity: 1; transform: translate(6.5px, 17.5px); animation-timing-function: steps(1, start); }
  84.5%, 100% { opacity: 0; transform: translate(6.5px, 17.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-tally-1 .la-tally-1__mark-1, .la-tally-1 .la-tally-1__fx-pencil { animation: none !important; } }
`

export function Tally1Icon({ size = 24, animate, className, ...props }: Tally1IconProps) {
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
      className={`la-tally-1${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-tally-1__mark-1" pathLength={1} d="M4 4v16" />
      <path className="la-tally-1__fx-pencil" fill="currentColor" strokeWidth={1} d="M0.14 -0.14 L2.9 -0.92 L0.92 -2.9 Z M4.24 -2.12 L7.42 -5.3 L5.3 -7.42 L2.12 -4.24 Z" />
    </svg>
  )
}

export default Tally1Icon
