import type { SVGProps } from 'react'

export interface SquarePercentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Percent means "divided by": the sign winds back, clicks an eighth of a turn round so it reads as a division sign (bar
// flat, a dot above and below), holds a beat, then rolls on round until it lands as a percent again.
const css = `
.la-square-percent .la-square-percent__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-percent:hover .la-square-percent__sign, .la-square-percent.la-on .la-square-percent__sign { animation: la-square-percent-divide 1.1s both; }
@keyframes la-square-percent-divide {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 50% { transform: rotate(45deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  88%, 99% { transform: rotate(180deg); animation-timing-function: step-end; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-percent .la-square-percent__sign { animation: none !important; } }
`

export function SquarePercentIcon({ size = 24, animate, className, ...props }: SquarePercentIconProps) {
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
      className={`la-square-percent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-square-percent__sign">
        <path d="m15 9-6 6" />
        <path d="M9 9h.01" />
        <path d="M15 15h.01" />
      </g>
    </svg>
  )
}

export default SquarePercentIcon
