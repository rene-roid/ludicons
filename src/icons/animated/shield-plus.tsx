import type { SVGProps } from 'react'

export interface ShieldPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The shield leans back and the plus lifts off it, tilted; as the shield bashes forward the plus is slammed back
// on.
const css = `
.la-shield-plus .la-shield-plus__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-plus .la-shield-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-shield-plus:hover .la-shield-plus__guard, .la-shield-plus.la-on .la-shield-plus__guard { animation: la-shield-plus-guard 1s both; }
.la-shield-plus:hover .la-shield-plus__plus, .la-shield-plus.la-on .la-shield-plus__plus { animation: la-shield-plus-slam 1s both; }
@keyframes la-shield-plus-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-plus-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: translateY(-3.5px) rotate(26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-plus .la-shield-plus__guard, .la-shield-plus .la-shield-plus__plus { animation: none !important; } }
`

export function ShieldPlusIcon({ size = 24, animate, className, ...props }: ShieldPlusIconProps) {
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
      <g className="la-shield-plus__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <g className="la-shield-plus__plus">
          <path d="M9 12h6" />
          <path d="M12 9v6" />
        </g>
      </g>
    </svg>
  )
}

export default ShieldPlusIcon
