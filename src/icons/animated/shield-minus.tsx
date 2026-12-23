import type { SVGProps } from 'react'

export interface ShieldMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The minus draws back like a ram while the shield leans, then jabs into the far wall and drives the whole shield
// forward.
const css = `
.la-shield-minus .la-shield-minus__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-minus:hover .la-shield-minus__guard, .la-shield-minus.la-on .la-shield-minus__guard { animation: la-shield-minus-guard 1s both; }
.la-shield-minus:hover .la-shield-minus__minus, .la-shield-minus.la-on .la-shield-minus__minus { animation: la-shield-minus-ram 1s both; }
@keyframes la-shield-minus-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-minus-ram {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(3px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-minus .la-shield-minus__guard, .la-shield-minus .la-shield-minus__minus { animation: none !important; } }
`

export function ShieldMinusIcon({ size = 24, animate, className, ...props }: ShieldMinusIconProps) {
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
      className={`la-shield-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shield-minus__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path className="la-shield-minus__minus" d="M9 12h6" />
      </g>
    </svg>
  )
}

export default ShieldMinusIcon
