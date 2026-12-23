import type { SVGProps } from 'react'

export interface CaravanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unhitched: with nothing holding its drawbar the caravan seesaws on its single axle: it tips back, then its nose drops
// and thumps on the ground, rests there, and is cranked back up level.
const css = `
.la-caravan__van { transform-box: view-box; transform-origin: 8px 19px; }
.la-caravan:hover .la-caravan__van, .la-caravan.la-on .la-caravan__van { animation: la-caravan-tip 1.15s both; }
@keyframes la-caravan-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  20% { transform: rotate(-5.5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36%, 54% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-caravan .la-caravan__van { animation: none !important; } }
`

export function CaravanIcon({ size = 24, animate, className, ...props }: CaravanIconProps) {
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
      className={`la-caravan${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-caravan__van">
        <path d="M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2" />
        <path d="M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2" />
        <path d="M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9" />
      </g>
      <circle cx="8" cy="19" r="2" />
    </svg>
  )
}

export default CaravanIcon
