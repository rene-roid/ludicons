import { useId, type SVGProps } from 'react'

export interface ShieldBanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bar is a barrier arm hinged at the top left: it swings up while the shield leans back, then slams shut as the
// shield bashes forward.
const css = `
.la-shield-ban .la-shield-ban__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-ban .la-shield-ban__bar { transform-box: view-box; transform-origin: 4.243px 5.21px; }
.la-shield-ban:hover .la-shield-ban__guard, .la-shield-ban.la-on .la-shield-ban__guard { animation: la-shield-ban-guard 1s both; }
.la-shield-ban:hover .la-shield-ban__bar, .la-shield-ban.la-on .la-shield-ban__bar { animation: la-shield-ban-bar 1s both; }
@keyframes la-shield-ban-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-ban-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-ban .la-shield-ban__guard, .la-shield-ban .la-shield-ban__bar { animation: none !important; } }
`

export function ShieldBanIcon({ size = 24, animate, className, ...props }: ShieldBanIconProps) {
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
      className={`la-shield-ban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shield-ban-${id}`}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </clipPath>
      </defs>
      <g className="la-shield-ban__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <g clipPath={`url(#la-shield-ban-${id})`}>
          <path className="la-shield-ban__bar" d="m4.243 5.21 14.39 12.472" />
        </g>
      </g>
    </svg>
  )
}

export default ShieldBanIcon
