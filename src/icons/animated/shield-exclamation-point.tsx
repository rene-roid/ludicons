import type { SVGProps } from 'react'

export interface ShieldExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Caught dozing: the mark slumps over as the shield leans back, then snaps bolt upright to attention as it bashes
// forward.
const css = `
.la-shield-exclamation-point .la-shield-exclamation-point__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-exclamation-point .la-shield-exclamation-point__mark { transform-box: view-box; transform-origin: 12px 16px; }
.la-shield-exclamation-point:hover .la-shield-exclamation-point__guard, .la-shield-exclamation-point.la-on .la-shield-exclamation-point__guard { animation: la-shield-exclamation-point-guard 1s both; }
.la-shield-exclamation-point:hover .la-shield-exclamation-point__mark, .la-shield-exclamation-point.la-on .la-shield-exclamation-point__mark { animation: la-shield-exclamation-point-snap 1s both; }
@keyframes la-shield-exclamation-point-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-exclamation-point-snap {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 38% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-exclamation-point .la-shield-exclamation-point__guard, .la-shield-exclamation-point .la-shield-exclamation-point__mark { animation: none !important; } }
`

export function ShieldExclamationPointIcon({ size = 24, animate, className, ...props }: ShieldExclamationPointIconProps) {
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
      className={`la-shield-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shield-exclamation-point__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <g className="la-shield-exclamation-point__mark">
          <path d="M12 8v4" />
          <path d="M12 16h.01" />
        </g>
      </g>
    </svg>
  )
}

export default ShieldExclamationPointIcon
