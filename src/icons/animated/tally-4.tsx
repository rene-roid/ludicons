import type { SVGProps } from 'react'

export interface Tally4IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keeping score: the old marks are wiped away, then a pencil scratches fresh ones in one at a time, counting up to four.
const css = `
.la-tally-4 { overflow: visible; }
.la-tally-4 .la-tally-4__fx-pencil { opacity: 0; }
.la-tally-4:hover .la-tally-4__mark-1, .la-tally-4.la-on .la-tally-4__mark-1 { animation: la-tally-4-mark-1 1.15s both; }
.la-tally-4:hover .la-tally-4__mark-2, .la-tally-4.la-on .la-tally-4__mark-2 { animation: la-tally-4-mark-2 1.15s both; }
.la-tally-4:hover .la-tally-4__mark-3, .la-tally-4.la-on .la-tally-4__mark-3 { animation: la-tally-4-mark-3 1.15s both; }
.la-tally-4:hover .la-tally-4__mark-4, .la-tally-4.la-on .la-tally-4__mark-4 { animation: la-tally-4-mark-4 1.15s both; }
.la-tally-4:hover .la-tally-4__fx-pencil, .la-tally-4.la-on .la-tally-4__fx-pencil { animation: la-tally-4-write 1.15s both; }
@keyframes la-tally-4-mark-1 {
  0%, 1.74% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  9.74% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, start); }
  9.83%, 17.3% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  17.39% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  28.7%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tally-4-mark-2 {
  0%, 1.16% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  9.74% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, start); }
  9.83%, 36% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  36.09% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  47.39%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tally-4-mark-3 {
  0%, 0.58% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  9.74% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, start); }
  9.83%, 54.7% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  54.78% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  66.09%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tally-4-mark-4 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  9.74% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, start); }
  9.83%, 73.39% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  73.48% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  84.78%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tally-4-write {
  0%, 10.26% { opacity: 0; transform: translate(8px, 8px); animation-timing-function: steps(1, start); }
  10.43% { opacity: 1; transform: translate(8px, 8px); animation-timing-function: ease-out; }
  17.39% { opacity: 1; transform: translate(4px, 4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  28.7% { opacity: 1; transform: translate(4px, 20px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  36.09% { opacity: 1; transform: translate(9px, 4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  47.39% { opacity: 1; transform: translate(9px, 20px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  54.78% { opacity: 1; transform: translate(14px, 4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  66.09% { opacity: 1; transform: translate(14px, 20px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  73.48% { opacity: 1; transform: translate(19px, 4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  84.78% { opacity: 1; transform: translate(19px, 20px); animation-timing-function: ease-out; }
  94.35% { opacity: 1; transform: translate(21.5px, 17.5px); animation-timing-function: steps(1, start); }
  94.87%, 100% { opacity: 0; transform: translate(21.5px, 17.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-tally-4 .la-tally-4__mark-1, .la-tally-4 .la-tally-4__mark-2, .la-tally-4 .la-tally-4__mark-3, .la-tally-4 .la-tally-4__mark-4, .la-tally-4 .la-tally-4__fx-pencil { animation: none !important; } }
`

export function Tally4Icon({ size = 24, animate, className, ...props }: Tally4IconProps) {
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
      className={`la-tally-4${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-tally-4__mark-1" pathLength={1} d="M4 4v16" />
      <path className="la-tally-4__mark-2" pathLength={1} d="M9 4v16" />
      <path className="la-tally-4__mark-3" pathLength={1} d="M14 4v16" />
      <path className="la-tally-4__mark-4" pathLength={1} d="M19 4v16" />
      <path className="la-tally-4__fx-pencil" fill="currentColor" strokeWidth={1} d="M0.06 -0.08 L2.96 -1.43 L0.89 -3.17 Z M1.99 -4.47 L4.06 -2.73 L6.18 -5.26 L4.11 -7.00 Z M5.20 -8.30 L7.27 -6.56 L7.53 -7.26 L5.84 -8.67 Z" />
    </svg>
  )
}

export default Tally4Icon
