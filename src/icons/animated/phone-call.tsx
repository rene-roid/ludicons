import type { SVGProps } from 'react'

export interface PhoneCallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ringing: the handset buzzes twice, and each time a new sound wave leaves the earpiece and pushes the one before it outwards,
// until the outermost one fades off its two ends.
const css = `
.la-phone-call .la-phone-call__phone { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-call .la-phone-call__outer, .la-phone-call .la-phone-call__inner { transform-box: view-box; transform-origin: 13px 11px; }
.la-phone-call .la-phone-call__fx-gone { opacity: 0; }
.la-phone-call:hover .la-phone-call__phone, .la-phone-call.la-on .la-phone-call__phone { animation: la-phone-call-phone 1s both; }
.la-phone-call:hover .la-phone-call__fx-gone, .la-phone-call.la-on .la-phone-call__fx-gone { animation: la-phone-call-fx-gone 1s both; }
.la-phone-call:hover .la-phone-call__outer, .la-phone-call.la-on .la-phone-call__outer { animation: la-phone-call-outer 1s both; }
.la-phone-call:hover .la-phone-call__inner, .la-phone-call.la-on .la-phone-call__inner { animation: la-phone-call-inner 1s both; }
@keyframes la-phone-call-phone {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  2.88% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  9.6% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.4% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19.2% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24% { transform: none; animation-timing-function: steps(1, end); }
  47% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.88% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.6% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.4% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.2% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  71%, 100% { transform: none; }
}
@keyframes la-phone-call-fx-gone {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  19.74% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; stroke-width: .4; animation-timing-function: steps(1, end); }
  19.79% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: steps(1, end); }
  47% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  67.58% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; stroke-width: .4; animation-timing-function: steps(1, end); }
  67.63%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; }
}
@keyframes la-phone-call-outer {
  0% { transform: scale(0.556); stroke-width: 3.6; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  5.64% { transform: scale(0.576); stroke-width: 3.473; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.16% { transform: scale(0.679); stroke-width: 2.945; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  21.15% { transform: scale(0.83); stroke-width: 2.41; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  29.14% { transform: scale(0.931); stroke-width: 2.148; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  37.6% { transform: scale(0.984); stroke-width: 2.033; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  47% { transform: scale(0.556); stroke-width: 3.6; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  52.88% { transform: scale(0.576); stroke-width: 3.473; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  60.72% { transform: scale(0.679); stroke-width: 2.945; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  69.05% { transform: scale(0.83); stroke-width: 2.41; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  77.38% { transform: scale(0.931); stroke-width: 2.148; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  86.2% { transform: scale(0.984); stroke-width: 2.033; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  96%, 100% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-phone-call-inner {
  0% { transform: scale(0.2); stroke-width: 0; animation-timing-function: linear; }
  5.64% { transform: scale(0.236); stroke-width: 0.867; animation-timing-function: linear; }
  13.16% { transform: scale(0.423); stroke-width: 2.963; animation-timing-function: linear; }
  21.15% { transform: scale(0.694); stroke-width: 2.882; animation-timing-function: linear; }
  29.14% { transform: scale(0.876); stroke-width: 2.283; animation-timing-function: linear; }
  37.6% { transform: scale(0.971); stroke-width: 2.06; animation-timing-function: linear; }
  47% { transform: scale(0.2); stroke-width: 0; animation-timing-function: linear; }
  52.88% { transform: scale(0.236); stroke-width: 0.867; animation-timing-function: linear; }
  60.72% { transform: scale(0.423); stroke-width: 2.963; animation-timing-function: linear; }
  69.05% { transform: scale(0.694); stroke-width: 2.882; animation-timing-function: linear; }
  77.38% { transform: scale(0.876); stroke-width: 2.283; animation-timing-function: linear; }
  86.2% { transform: scale(0.971); stroke-width: 2.06; animation-timing-function: linear; }
  96%, 100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-call .la-phone-call__phone, .la-phone-call .la-phone-call__fx-gone, .la-phone-call .la-phone-call__outer, .la-phone-call .la-phone-call__inner { animation: none !important; } }
`

export function PhoneCallIcon({ size = 24, animate, className, ...props }: PhoneCallIconProps) {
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
      className={`la-phone-call${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-phone-call__fx-gone" pathLength={1} d="M13 2a9 9 0 0 1 9 9" />
      <path className="la-phone-call__outer" pathLength={1} d="M13 2a9 9 0 0 1 9 9" />
      <path className="la-phone-call__inner" d="M13 6a5 5 0 0 1 5 5" />
      <path className="la-phone-call__phone" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
    </svg>
  )
}

export default PhoneCallIcon
