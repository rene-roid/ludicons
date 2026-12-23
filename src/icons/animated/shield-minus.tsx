import { useId, type SVGProps } from 'react'

export interface ShieldMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One layer less: the shield's double-thick plating swells up, the minus draws in and punches out, and the outer layer
// is thrown off, spreading away from the shield until it is gone.
const css = `
.la-shield-minus { overflow: visible; }
.la-shield-minus .la-shield-minus__fx-plate { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-shield-minus .la-shield-minus__fx-thick { opacity: 0; }
.la-shield-minus .la-shield-minus__bar { transform-box: view-box; transform-origin: 12px 12px; }
.la-shield-minus:hover .la-shield-minus__bar, .la-shield-minus.la-on .la-shield-minus__bar { animation: la-shield-minus-bar 1s both; }
.la-shield-minus:hover .la-shield-minus__fx-thick, .la-shield-minus.la-on .la-shield-minus__fx-thick { animation: la-shield-minus-fx-thick 1s both; }
.la-shield-minus:hover .la-shield-minus__fx-plate, .la-shield-minus.la-on .la-shield-minus__fx-plate { animation: la-shield-minus-fx-plate 1s both; }
@keyframes la-shield-minus-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  26%, 34% { transform: scaleX(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-shield-minus-fx-thick {
  0% { opacity: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  2% { opacity: 1; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  26%, 36% { opacity: 1; stroke-width: 6.5; animation-timing-function: steps(1, end); }
  36.1%, 100% { opacity: 0; stroke-width: 2; }
}
@keyframes la-shield-minus-fx-plate {
  0% { opacity: 0; transform: scale(1.26); stroke-width: 1.905; animation-timing-function: steps(1, end); }
  36% { opacity: 1; transform: scale(1.26); stroke-width: 1.905; animation-timing-function: linear; }
  40.75% { opacity: 1; transform: scale(1.341); stroke-width: 1.603; animation-timing-function: linear; }
  45.5% { opacity: 1; transform: scale(1.415); stroke-width: 1.343; animation-timing-function: linear; }
  50.25% { opacity: 1; transform: scale(1.48); stroke-width: 1.115; animation-timing-function: linear; }
  55% { opacity: 1; transform: scale(1.537); stroke-width: .911; animation-timing-function: linear; }
  59.75% { opacity: 1; transform: scale(1.585); stroke-width: .726; animation-timing-function: linear; }
  64.5% { opacity: 1; transform: scale(1.622); stroke-width: .555; animation-timing-function: linear; }
  69.25% { opacity: 1; transform: scale(1.648); stroke-width: .394; animation-timing-function: linear; }
  74% { opacity: 1; transform: scale(1.66); stroke-width: .241; animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; transform: scale(1.66); stroke-width: .241; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-minus .la-shield-minus__bar, .la-shield-minus .la-shield-minus__fx-thick, .la-shield-minus .la-shield-minus__fx-plate { animation: none !important; } }
`

export function ShieldMinusIcon({ size = 24, animate, className, ...props }: ShieldMinusIconProps) {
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
      className={`la-shield-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shield-minus-clip-${id}`}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </clipPath>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g clipPath={`url(#la-shield-minus-clip-${id})`}>
        <path className="la-shield-minus__fx-thick" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </g>
      <path className="la-shield-minus__fx-plate" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path className="la-shield-minus__bar" d="M9 12h6" />
    </svg>
  )
}

export default ShieldMinusIcon
