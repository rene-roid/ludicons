import { useId, type SVGProps } from 'react'

export interface ShieldPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more layer of armour: the plus drops its upright, a second shield closes in from outside and clamps on, and the
// upright shoots back out as the rim turns twice as thick.
const css = `
.la-shield-plus { overflow: visible; }
.la-shield-plus .la-shield-plus__fx-plate { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-shield-plus .la-shield-plus__fx-thick { opacity: 0; }
.la-shield-plus .la-shield-plus__up { transform-box: view-box; transform-origin: 12px 12px; }
.la-shield-plus:hover .la-shield-plus__up, .la-shield-plus.la-on .la-shield-plus__up { animation: la-shield-plus-up 1.05s both; }
.la-shield-plus:hover .la-shield-plus__fx-plate, .la-shield-plus.la-on .la-shield-plus__fx-plate { animation: la-shield-plus-fx-plate 1.05s both; }
.la-shield-plus:hover .la-shield-plus__fx-thick, .la-shield-plus.la-on .la-shield-plus__fx-thick { animation: la-shield-plus-fx-thick 1.05s both; }
@keyframes la-shield-plus-up {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14% { opacity: 1; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  14.1% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 100% { opacity: 1; transform: none; }
}
@keyframes la-shield-plus-fx-plate {
  0% { opacity: 0; transform: scale(1.62); stroke-width: .494; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: scale(1.62); stroke-width: .494; animation-timing-function: linear; }
  13.75% { opacity: 1; transform: scale(1.607); stroke-width: .591; animation-timing-function: linear; }
  17.5% { opacity: 1; transform: scale(1.581); stroke-width: .696; animation-timing-function: linear; }
  21.25% { opacity: 1; transform: scale(1.545); stroke-width: .809; animation-timing-function: linear; }
  25% { opacity: 1; transform: scale(1.501); stroke-width: .933; animation-timing-function: linear; }
  28.75% { opacity: 1; transform: scale(1.45); stroke-width: 1.069; animation-timing-function: linear; }
  32.5% { opacity: 1; transform: scale(1.393); stroke-width: 1.221; animation-timing-function: linear; }
  36.25% { opacity: 1; transform: scale(1.329); stroke-width: 1.392; animation-timing-function: linear; }
  40% { opacity: 1; transform: scale(1.26); stroke-width: 1.587; animation-timing-function: steps(1, end); }
  40.1%, 100% { opacity: 0; transform: scale(1.26); stroke-width: 1.587; }
}
@keyframes la-shield-plus-fx-thick {
  0% { opacity: 0; stroke-width: 6.5; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-width: 6.5; animation-timing-function: steps(1, end); }
  66% { opacity: 1; stroke-width: 6.5; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  88% { opacity: 1; stroke-width: 2; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-plus .la-shield-plus__up, .la-shield-plus .la-shield-plus__fx-plate, .la-shield-plus .la-shield-plus__fx-thick { animation: none !important; } }
`

export function ShieldPlusIcon({ size = 24, animate, className, ...props }: ShieldPlusIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-shield-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shield-plus-clip-${id}`}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </clipPath>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g clipPath={`url(#la-shield-plus-clip-${id})`}>
        <path className="la-shield-plus__fx-thick" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </g>
      <path className="la-shield-plus__fx-plate" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="M9 12h6" />
      <path className="la-shield-plus__up" d="M12 9v6" />
    </svg>
  )
}

export default ShieldPlusIcon
