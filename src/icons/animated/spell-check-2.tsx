import { type SVGProps } from 'react'

export interface SpellCheck2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spelling checked: the wavy line under the letter is wiped off, a check is ticked in its place and held, and it
// gives way again to the line under the next word.
const css = `
.la-spell-check-2 .la-spell-check-2__fx-check { opacity: 0; }
.la-spell-check-2:hover .la-spell-check-2__wavy, .la-spell-check-2.la-on .la-spell-check-2__wavy { animation: la-spell-check-2-wavy 1.05s both; }
.la-spell-check-2:hover .la-spell-check-2__fx-check, .la-spell-check-2.la-on .la-spell-check-2__fx-check { animation: la-spell-check-2-fx-check 1.05s both; }
@keyframes la-spell-check-2-wavy {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.81% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  24.29% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  66.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-spell-check-2-fx-check {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  24.76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.81%, 60.95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  76.67%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; }
}
@media (prefers-reduced-motion: reduce) { .la-spell-check-2 .la-spell-check-2__wavy, .la-spell-check-2 .la-spell-check-2__fx-check { animation: none !important; } }
`

export function SpellCheck2Icon({ size = 24, animate, className, ...props }: SpellCheck2IconProps) {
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
      className={`la-spell-check-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m6 16 6-12 6 12" />
      <path d="M8 12h8" />
      <path className="la-spell-check-2__wavy" pathLength={1} d="M4 21c1.1 0 1.1-1 2.3-1s1.1 1 2.3 1c1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1" />
      <path className="la-spell-check-2__fx-check" pathLength={1} d="m8.8 20 2 2 4.2-4" />
    </svg>
  )
}

export default SpellCheck2Icon
