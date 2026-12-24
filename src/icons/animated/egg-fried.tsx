import { type SVGProps, useId } from 'react'

export interface EggFriedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Frying: the heat spreads out from the yolk until the white is set and solid, with the yolk swelling bright in the
// middle of it; then it all draws in to the yolk again.
const css = `
.la-egg-fried .la-egg-fried__fx-heat { opacity: 0; }
.la-egg-fried:hover .la-egg-fried__yolk, .la-egg-fried.la-on .la-egg-fried__yolk { animation: la-egg-fried-yolk 1s both; }
.la-egg-fried:hover .la-egg-fried__fx-heat, .la-egg-fried.la-on .la-egg-fried__fx-heat { animation: la-egg-fried-fx-heat 1s both; }
@keyframes la-egg-fried-yolk {
  0% { r: 3.5px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38%, 58% { r: 5.1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { r: 3.5px; }
}
@keyframes la-egg-fried-fx-heat {
  0% { r: 3.6px; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 56% { r: 14px; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { r: 3.6px; opacity: 1; animation-timing-function: steps(1, end); }
  100% { r: 3.6px; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-egg-fried .la-egg-fried__yolk, .la-egg-fried .la-egg-fried__fx-heat { animation: none !important; } }
`

export function EggFriedIcon({ size = 24, animate, className, ...props }: EggFriedIconProps) {
  const id = `la-egg-fried-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-egg-fried${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-white`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-egg-fried__yolk" cx="11.5" cy="12.5" r="3.5" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-egg`}>
          <path d="M3 8c0-3.5 2.5-6 6.5-6 5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8" />
        </clipPath>
      </defs>
      <circle className="la-egg-fried__yolk" cx="11.5" cy="12.5" r="3.5" />
      <path d="M3 8c0-3.5 2.5-6 6.5-6 5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8" />
      <g clipPath={`url(#${id}-egg)`}>
        <g mask={`url(#${id}-white)`}>
          <circle className="la-egg-fried__fx-heat" cx="11.5" cy="12.5" r="14" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default EggFriedIcon
