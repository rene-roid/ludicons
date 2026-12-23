import type { SVGProps } from 'react'

export interface ScanLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanning: the brackets spread and the line sweeps up to the top, all the way down to the bottom and back to
// the middle, where the brackets snap in on it: got it.
const css = `
.la-scan-line .la-scan-line__tl { --x: -1; --y: -1; }
.la-scan-line .la-scan-line__tr { --x: 1; --y: -1; }
.la-scan-line .la-scan-line__br { --x: 1; --y: 1; }
.la-scan-line .la-scan-line__bl { --x: -1; --y: 1; }
.la-scan-line:hover .la-scan-line__corner, .la-scan-line.la-on .la-scan-line__corner { animation: la-scan-line-lock 1.1s both; }
.la-scan-line:hover .la-scan-line__line, .la-scan-line.la-on .la-scan-line__line { animation: la-scan-line-sweep 1.1s both; }
@keyframes la-scan-line-lock {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); }
  54% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 72% { transform: translate(calc(var(--x) * -1.2px), calc(var(--y) * -1.2px)); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-scan-line-sweep {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: translateY(-5.8px); animation-timing-function: ease-in-out; }
  38% { transform: translateY(5.8px); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-line .la-scan-line__corner, .la-scan-line .la-scan-line__line { animation: none !important; } }
`

export function ScanLineIcon({ size = 24, animate, className, ...props }: ScanLineIconProps) {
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
      className={`la-scan-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-scan-line__corner la-scan-line__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-line__corner la-scan-line__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-line__corner la-scan-line__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-line__corner la-scan-line__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <path className="la-scan-line__line" d="M7 12h10" />
    </svg>
  )
}

export default ScanLineIcon
