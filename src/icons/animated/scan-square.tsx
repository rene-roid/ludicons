import type { SVGProps } from 'react'

export interface ScanSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A moving target: the brackets spread, the square dodges to one side and then to the other, and is pinned in
// the middle when they snap shut.
const css = `
.la-scan-square .la-scan-square__tl { --x: -1; --y: -1; }
.la-scan-square .la-scan-square__tr { --x: 1; --y: -1; }
.la-scan-square .la-scan-square__br { --x: 1; --y: 1; }
.la-scan-square .la-scan-square__bl { --x: -1; --y: 1; }
.la-scan-square:hover .la-scan-square__corner, .la-scan-square.la-on .la-scan-square__corner { animation: la-scan-square-lock 1.1s both; }
.la-scan-square:hover .la-scan-square__target, .la-scan-square.la-on .la-scan-square__target { animation: la-scan-square-dodge 1.1s both; }
@keyframes la-scan-square-lock {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); }
  54% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 72% { transform: translate(calc(var(--x) * -1.2px), calc(var(--y) * -1.2px)); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-scan-square-dodge {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12%, 21% { transform: translate(-3.2px, -2.4px); animation-timing-function: ease-in-out; }
  33%, 42% { transform: translate(3.2px, 2.4px); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-square .la-scan-square__corner, .la-scan-square .la-scan-square__target { animation: none !important; } }
`

export function ScanSquareIcon({ size = 24, animate, className, ...props }: ScanSquareIconProps) {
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
      className={`la-scan-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-scan-square__corner la-scan-square__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-square__corner la-scan-square__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-square__corner la-scan-square__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-square__corner la-scan-square__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <rect className="la-scan-square__target" width="8" height="8" x="8" y="8" rx="1" />
    </svg>
  )
}

export default ScanSquareIcon
