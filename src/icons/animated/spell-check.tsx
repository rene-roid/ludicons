import { type SVGProps } from 'react'

export interface SpellCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spelling checked: the check is drawn back and a wavy line runs in under the letter; it is wiped off again and
// the check is ticked in one stroke.
const css = `
.la-spell-check .la-spell-check__fx-wavy { opacity: 0; }
.la-spell-check:hover .la-spell-check__check, .la-spell-check.la-on .la-spell-check__check { animation: la-spell-check-check 1.05s both; }
.la-spell-check:hover .la-spell-check__fx-wavy, .la-spell-check.la-on .la-spell-check__fx-wavy { animation: la-spell-check-fx-wavy 1.05s both; }
@keyframes la-spell-check-check {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  17.62% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  66.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-spell-check-fx-wavy {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  16.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.95%, 50.48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  72.86%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; }
}
@media (prefers-reduced-motion: reduce) { .la-spell-check .la-spell-check__check, .la-spell-check .la-spell-check__fx-wavy { animation: none !important; } }
`

export function SpellCheckIcon({ size = 24, animate, className, ...props }: SpellCheckIconProps) {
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
      className={`la-spell-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m4 16 6-12 5.115 10.23" />
      <path d="M6 12h8" />
      <path className="la-spell-check__check" pathLength={1} d="m20 15-5.5 5.5L12 18" />
      <path className="la-spell-check__fx-wavy" pathLength={1} d="M3 21c1.1 0 1.1-1 2.3-1s1.1 1 2.3 1c1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1" />
    </svg>
  )
}

export default SpellCheckIcon
