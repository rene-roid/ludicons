import { type SVGProps, useId } from 'react'

export interface ShieldPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One layer more: the plus draws in, and as it springs back to full size a second plate grows on the inside of the shield;
// it holds there, double thick, and settles into the shield again.
const css = `
.la-shield-plus .la-shield-plus__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-shield-plus .la-shield-plus__fx-thick { opacity: 0; }
.la-shield-plus:hover .la-shield-plus__sign, .la-shield-plus.la-on .la-shield-plus__sign { animation: la-shield-plus-sign 0.95s both; }
.la-shield-plus:hover .la-shield-plus__fx-thick, .la-shield-plus.la-on .la-shield-plus__fx-thick { animation: la-shield-plus-fx-thick 0.95s both; }
@keyframes la-shield-plus-sign {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.37%, 34.74% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  49.47%, 100% { transform: none; }
}
@keyframes la-shield-plus-fx-thick {
  0% { opacity: 0; stroke-width: 1; animation-timing-function: steps(1, end); }
  30.53% { opacity: 1; stroke-width: 1; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  45.26%, 58.95% { opacity: 1; stroke-width: 6.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74% { opacity: 1; stroke-width: 1; animation-timing-function: steps(1, end); }
  95.79%, 100% { opacity: 0; stroke-width: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-plus .la-shield-plus__sign, .la-shield-plus .la-shield-plus__fx-thick { animation: none !important; } }
`

export function ShieldPlusIcon({ size = 24, animate, className, ...props }: ShieldPlusIconProps) {
  const id = `la-shield-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-clip`}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </clipPath>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g clipPath={`url(#${id}-clip)`}>
        <path className="la-shield-plus__fx-thick" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </g>
      <g className="la-shield-plus__sign">
        <path d="M9 12h6" />
        <path d="M12 9v6" />
      </g>
    </svg>
  )
}

export default ShieldPlusIcon
