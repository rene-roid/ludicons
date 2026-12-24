import type { SVGProps } from 'react'

export interface PhoneLogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two more calls for the list: each time the phone buzzes, the entries move down one line, the oldest one runs out and the new
// one is written in at the top.
const css = `
.la-phone-log .la-phone-log__phone { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-log .la-phone-log__fx-new { opacity: 0; }
.la-phone-log:hover .la-phone-log__phone, .la-phone-log.la-on .la-phone-log__phone { animation: la-phone-log-phone 1.05s both; }
.la-phone-log:hover .la-phone-log__first, .la-phone-log.la-on .la-phone-log__first { animation: la-phone-log-first 1.05s both; }
.la-phone-log:hover .la-phone-log__second, .la-phone-log.la-on .la-phone-log__second { animation: la-phone-log-second 1.05s both; }
.la-phone-log:hover .la-phone-log__fx-new, .la-phone-log.la-on .la-phone-log__fx-new { animation: la-phone-log-fx-new 1.05s both; }
@keyframes la-phone-log-phone {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  2.74% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  9.14% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13.71% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.29% { transform: none; animation-timing-function: steps(1, end); }
  45.71% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.46% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54.86% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59.43% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-phone-log-first {
  0% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.86% { transform: translateY(4px); stroke-dasharray: 1.05 3; stroke-dashoffset: -0.411; animation-timing-function: steps(1, end); }
  45.71% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.71% { transform: translateY(4px); stroke-dasharray: 1.05 3; stroke-dashoffset: -0.411; animation-timing-function: steps(1, end); }
  92.38%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-phone-log-second {
  0% { opacity: 1; transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.86% { opacity: 1; transform: translateY(4px); stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; stroke-width: .6; animation-timing-function: steps(1, end); }
  26.95% { opacity: 0; transform: translateY(4px); stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; stroke-width: .6; animation-timing-function: steps(1, end); }
  45.71% { opacity: 1; transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.71% { opacity: 1; transform: translateY(4px); stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; stroke-width: .6; animation-timing-function: steps(1, end); }
  73.81% { opacity: 0; transform: translateY(4px); stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; stroke-width: .6; animation-timing-function: steps(1, end); }
  92.38%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2; }
}
@keyframes la-phone-log-fx-new {
  0% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.22% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  45.71% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  61.58% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.38% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.38%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-log .la-phone-log__phone, .la-phone-log .la-phone-log__first, .la-phone-log .la-phone-log__second, .la-phone-log .la-phone-log__fx-new { animation: none !important; } }
`

export function PhoneLogIcon({ size = 24, animate, className, ...props }: PhoneLogIconProps) {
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
      className={`la-phone-log${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-phone-log__phone" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
      <path className="la-phone-log__first" pathLength={1} d="M14.396 4.171h7.171" />
      <path className="la-phone-log__second" pathLength={1} d="M17.343 8.17h4.224" />
      <path className="la-phone-log__fx-new" pathLength={1} d="M14.396 4.171h7.171" />
    </svg>
  )
}

export default PhoneLogIcon
