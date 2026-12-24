import { type SVGProps } from 'react'

export interface ScanLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The scan itself: the brackets spread and the line runs up to the top, sweeps all the way down and comes back
// up to the middle, where the brackets snap in on it and open out again.
const css = `
.la-scan-line .la-scan-line__tl { --x: -1; --y: -1; }
.la-scan-line .la-scan-line__tr { --x: 1; --y: -1; }
.la-scan-line .la-scan-line__br { --x: 1; --y: 1; }
.la-scan-line .la-scan-line__bl { --x: -1; --y: 1; }
.la-scan-line:hover .la-scan-line__corner, .la-scan-line.la-on .la-scan-line__corner { animation: la-scan-line-corner 0.96s both; }
.la-scan-line:hover .la-scan-line__line, .la-scan-line.la-on .la-scan-line__line { animation: la-scan-line-line 0.96s both; }
@keyframes la-scan-line-corner {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.54%, 61.46% { transform: translate(calc(var(--x) * 1.1px), calc(var(--y) * 1.1px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.71%, 79.17% { transform: translate(calc(var(--x) * -2.2px), calc(var(--y) * -2.2px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.92%, 100% { transform: none; }
}
@keyframes la-scan-line-line {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.63% { transform: translate(0px, -6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.75% { transform: translate(0px, 6px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  66.67%, 100% { transform: none; }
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
