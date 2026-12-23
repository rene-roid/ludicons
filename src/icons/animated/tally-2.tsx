import type { SVGProps } from 'react'

export interface Tally2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keeping score: the old marks are wiped away, then a pencil scratches fresh ones in one at a time, counting up to two.
const css = `
.la-tally-2 { overflow: visible; }
.la-tally-2 .la-tally-2__fx-pencil { opacity: 0; }
.la-tally-2:hover .la-tally-2__mark-1, .la-tally-2.la-on .la-tally-2__mark-1 { animation: la-tally-2-mark-1 0.9s both; }
.la-tally-2:hover .la-tally-2__mark-2, .la-tally-2.la-on .la-tally-2__mark-2 { animation: la-tally-2-mark-2 0.9s both; }
.la-tally-2:hover .la-tally-2__fx-pencil, .la-tally-2.la-on .la-tally-2__fx-pencil { animation: la-tally-2-write 0.9s both; }
@keyframes la-tally-2-mark-1 {
  0%, 2.22% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  12.44% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, start); }
  12.56%, 22.11% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  22.22% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  43.33%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tally-2-mark-2 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  12.44% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, start); }
  12.56%, 55.44% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  55.56% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  76.67%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tally-2-write {
  0%, 13.11% { opacity: 0; transform: translate(8px, 8px); animation-timing-function: steps(1, start); }
  13.33% { opacity: 1; transform: translate(8px, 8px); animation-timing-function: ease-out; }
  22.22% { opacity: 1; transform: translate(4px, 4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  43.33% { opacity: 1; transform: translate(4px, 20px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  55.56% { opacity: 1; transform: translate(9px, 4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  76.67% { opacity: 1; transform: translate(9px, 20px); animation-timing-function: ease-out; }
  88.89% { opacity: 1; transform: translate(11.5px, 17.5px); animation-timing-function: steps(1, start); }
  89.56%, 100% { opacity: 0; transform: translate(11.5px, 17.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-tally-2 .la-tally-2__mark-1, .la-tally-2 .la-tally-2__mark-2, .la-tally-2 .la-tally-2__fx-pencil { animation: none !important; } }
`

export function Tally2Icon({ size = 24, animate, className, ...props }: Tally2IconProps) {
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
      className={`la-tally-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-tally-2__mark-1" pathLength={1} d="M4 4v16" />
      <path className="la-tally-2__mark-2" pathLength={1} d="M9 4v16" />
      <path className="la-tally-2__fx-pencil" fill="currentColor" strokeWidth={1} d="M0.14 -0.14 L2.9 -0.92 L0.92 -2.9 Z M4.24 -2.12 L7.42 -5.3 L5.3 -7.42 L2.12 -4.24 Z" />
    </svg>
  )
}

export default Tally2Icon
