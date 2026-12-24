import type { SVGProps } from 'react'

export interface PhoneMissedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Missed: the cross runs off, the phone rings, nobody answers, and the cross is struck again stroke by stroke; the ringing stops.
const css = `
.la-phone-missed .la-phone-missed__phone { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-missed:hover .la-phone-missed__phone, .la-phone-missed.la-on .la-phone-missed__phone { animation: la-phone-missed-phone 1s both; }
.la-phone-missed:hover .la-phone-missed__one, .la-phone-missed.la-on .la-phone-missed__one { animation: la-phone-missed-one 1s both; }
.la-phone-missed:hover .la-phone-missed__two, .la-phone-missed.la-on .la-phone-missed__two { animation: la-phone-missed-two 1s both; }
@keyframes la-phone-missed-phone {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50% { transform: none; animation-timing-function: steps(1, end); }
  72% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77% { transform: translate(-.7px, .7px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-phone-missed-one {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.1% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  63%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-phone-missed-two {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.1% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  73%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-missed .la-phone-missed__phone, .la-phone-missed .la-phone-missed__one, .la-phone-missed .la-phone-missed__two { animation: none !important; } }
`

export function PhoneMissedIcon({ size = 24, animate, className, ...props }: PhoneMissedIconProps) {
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
      className={`la-phone-missed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-phone-missed__one" pathLength={1} d="m16 2 6 6" />
      <path className="la-phone-missed__two" pathLength={1} d="m22 2-6 6" />
      <path className="la-phone-missed__phone" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
    </svg>
  )
}

export default PhoneMissedIcon
