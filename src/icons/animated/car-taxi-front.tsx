import type { SVGProps } from 'react'

export interface CarTaxiFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pothole: the cab drops onto its wheels so fast that its roof sign is left hanging in the air; the sign falls and
// clacks onto the roof, then the suspension pushes the cab back up and lifts the sign with it.
const css = `
.la-car-taxi-front:hover .la-car-taxi-front__cab, .la-car-taxi-front.la-on .la-car-taxi-front__cab { animation: la-car-taxi-front-drop 1.05s both; }
.la-car-taxi-front:hover .la-car-taxi-front__sign, .la-car-taxi-front.la-on .la-car-taxi-front__sign { animation: la-car-taxi-front-sign 1.05s both; }
@keyframes la-car-taxi-front-drop {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  12% { transform: translateY(-.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22%, 56% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-car-taxi-front-sign {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  12%, 30% { transform: translateY(-.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 56% { transform: translateY(3.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-car-taxi-front .la-car-taxi-front__cab, .la-car-taxi-front .la-car-taxi-front__sign { animation: none !important; } }
`

export function CarTaxiFrontIcon({ size = 24, animate, className, ...props }: CarTaxiFrontIconProps) {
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
      className={`la-car-taxi-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-car-taxi-front__sign" d="M10 2h4" />
      <g className="la-car-taxi-front__cab">
        <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" />
        <path d="M7 14h.01" />
        <path d="M17 14h.01" />
        <rect width="18" height="8" x="3" y="10" rx="2" />
      </g>
      <path d="M5 18v2" />
      <path d="M19 18v2" />
    </svg>
  )
}

export default CarTaxiFrontIcon
