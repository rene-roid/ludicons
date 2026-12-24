import { type SVGProps, useId } from 'react'

export interface CardSimIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Connected: the chip is wiped away and three signal bars climb up one after another in its place, stay at full signal
// for a moment and go down again as the chip comes back.
const css = `
.la-card-sim .la-card-sim__fx-low, .la-card-sim .la-card-sim__fx-mid, .la-card-sim .la-card-sim__fx-high { opacity: 0; }
.la-card-sim:hover .la-card-sim__level, .la-card-sim.la-on .la-card-sim__level { animation: la-card-sim-level 1.1s both; }
.la-card-sim:hover .la-card-sim__fx-low, .la-card-sim.la-on .la-card-sim__fx-low { animation: la-card-sim-fx-low 1.1s both; }
.la-card-sim:hover .la-card-sim__fx-mid, .la-card-sim.la-on .la-card-sim__fx-mid { animation: la-card-sim-fx-mid 1.1s both; }
.la-card-sim:hover .la-card-sim__fx-high, .la-card-sim.la-on .la-card-sim__fx-high { animation: la-card-sim-fx-high 1.1s both; }
@keyframes la-card-sim-level {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 75.45% { transform: translateY(-12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36%, 100% { transform: none; }
}
@keyframes la-card-sim-fx-low {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  16.36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.73%, 65.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; }
}
@keyframes la-card-sim-fx-mid {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  24.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.91%, 63.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.09% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  79.18%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; }
}
@keyframes la-card-sim-fx-high {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  32.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.09%, 61.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  77.36%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; }
}
@media (prefers-reduced-motion: reduce) { .la-card-sim .la-card-sim__level, .la-card-sim .la-card-sim__fx-low, .la-card-sim .la-card-sim__fx-mid, .la-card-sim .la-card-sim__fx-high { animation: none !important; } }
`

export function CardSimIcon({ size = 24, animate, className, ...props }: CardSimIconProps) {
  const id = `la-card-sim-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-card-sim${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-chip`}>
          <path className="la-card-sim__level" d="M6 8.5h12V20H6z" />
        </clipPath>
      </defs>
      <path d="M14.172 2a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 20 7.828V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
      <g clipPath={`url(#${id}-chip)`}>
        <path d="M12 14v4" />
        <path d="M8 14h8" />
        <rect x="8" y="10" width="8" height="8" rx="2" />
      </g>
      <path className="la-card-sim__fx-low" pathLength={1} d="M8 18v-2" />
      <path className="la-card-sim__fx-mid" pathLength={1} d="M12 18v-5.5" />
      <path className="la-card-sim__fx-high" pathLength={1} d="M16 18v-9" />
    </svg>
  )
}

export default CardSimIcon
