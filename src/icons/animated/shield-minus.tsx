import { type SVGProps, useId } from 'react'

export interface ShieldMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One layer less: the shield has grown a second plate on the inside while the minus draws in; the minus shoots back out and
// takes that plate off again, and the shield is thin once more.
const css = `
.la-shield-minus .la-shield-minus__bar { transform-box: view-box; transform-origin: 12px 12px; }
.la-shield-minus .la-shield-minus__fx-thick { opacity: 0; }
.la-shield-minus:hover .la-shield-minus__bar, .la-shield-minus.la-on .la-shield-minus__bar { animation: la-shield-minus-bar 0.95s both; }
.la-shield-minus:hover .la-shield-minus__fx-thick, .la-shield-minus.la-on .la-shield-minus__fx-thick { animation: la-shield-minus-fx-thick 0.95s both; }
@keyframes la-shield-minus-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 40% { transform: scaleX(.4); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-shield-minus-fx-thick {
  0% { opacity: 1; stroke-width: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 42% { opacity: 1; stroke-width: 6.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; stroke-width: 1; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-width: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-minus .la-shield-minus__bar, .la-shield-minus .la-shield-minus__fx-thick { animation: none !important; } }
`

export function ShieldMinusIcon({ size = 24, animate, className, ...props }: ShieldMinusIconProps) {
  const id = `la-shield-minus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </clipPath>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g clipPath={`url(#${id}-clip)`}>
        <path className="la-shield-minus__fx-thick" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </g>
      <path className="la-shield-minus__bar" d="M9 12h6" />
    </svg>
  )
}

export default ShieldMinusIcon
