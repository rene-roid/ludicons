import type { SVGProps } from 'react'

export interface PhoneForwardedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Passed on: the arrow winds back to the phone, a call rings there, and the arrow carries it off to the right.
const css = `
.la-phone-forwarded .la-phone-forwarded__phone { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-forwarded:hover .la-phone-forwarded__phone, .la-phone-forwarded.la-on .la-phone-forwarded__phone { animation: la-phone-forwarded-phone 1s both; }
.la-phone-forwarded:hover .la-phone-forwarded__head, .la-phone-forwarded.la-on .la-phone-forwarded__head { animation: la-phone-forwarded-head 1s both; }
.la-phone-forwarded:hover .la-phone-forwarded__shaft, .la-phone-forwarded.la-on .la-phone-forwarded__shaft { animation: la-phone-forwarded-shaft 1s both; }
@keyframes la-phone-forwarded-phone {
  0% { transform: none; animation-timing-function: steps(1, end); }
  20% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.88% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.6% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.4% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39.2% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44%, 100% { transform: none; }
}
@keyframes la-phone-forwarded-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22% { transform: translateX(-5.5px); animation-timing-function: steps(1, end); }
  48% { transform: translateX(-5.5px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-phone-forwarded-shaft {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22% { stroke-dasharray: 0.32 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  48% { stroke-dasharray: 0.32 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  90%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-forwarded .la-phone-forwarded__phone, .la-phone-forwarded .la-phone-forwarded__head, .la-phone-forwarded .la-phone-forwarded__shaft { animation: none !important; } }
`

export function PhoneForwardedIcon({ size = 24, animate, className, ...props }: PhoneForwardedIconProps) {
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
      className={`la-phone-forwarded${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-phone-forwarded__shaft" pathLength={1} d="M14 6h8" />
      <path className="la-phone-forwarded__head" d="m18 2 4 4-4 4" />
      <path className="la-phone-forwarded__phone" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
    </svg>
  )
}

export default PhoneForwardedIcon
