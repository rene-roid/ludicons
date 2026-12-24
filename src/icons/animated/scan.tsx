import { type SVGProps } from 'react'

export interface ScanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanned: the four brackets spread, a bold laser line sweeps down between them and back up to the middle, and
// there the brackets snap in and lock on as the line closes; then they open out again.
const css = `
.la-scan .la-scan__fx-laser { opacity: 0; }
.la-scan .la-scan__tl { --x: -1; --y: -1; }
.la-scan .la-scan__tr { --x: 1; --y: -1; }
.la-scan .la-scan__br { --x: 1; --y: 1; }
.la-scan .la-scan__bl { --x: -1; --y: 1; }
.la-scan:hover .la-scan__corner, .la-scan.la-on .la-scan__corner { animation: la-scan-corner 0.96s both; }
.la-scan:hover .la-scan__fx-laser, .la-scan.la-on .la-scan__fx-laser { animation: la-scan-laser 0.96s both; }
@keyframes la-scan-corner {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.54%, 56.25% { transform: translate(calc(var(--x) * 1.1px), calc(var(--y) * 1.1px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.5%, 76.04% { transform: translate(calc(var(--x) * -3px), calc(var(--y) * -3px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.88%, 100% { transform: none; }
}
@keyframes la-scan-laser {
  0% { opacity: 0; stroke-dasharray: .1 20; stroke-dashoffset: -7; transform: translate(0px, -5.5px); animation-timing-function: steps(1, end); }
  6.25% { opacity: 1; stroke-dasharray: .1 20; stroke-dashoffset: -7; transform: translate(0px, -5.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.63% { opacity: 1; stroke-dasharray: 14.7 20; stroke-dashoffset: 0; transform: translate(0px, -5.5px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  38.54% { opacity: 1; stroke-dasharray: 14.7 20; stroke-dashoffset: 0; transform: translate(0px, 5.5px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  58.33% { opacity: 1; stroke-dasharray: 14.7 20; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.04% { opacity: 1; stroke-dasharray: 4 20; stroke-dashoffset: -5; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.54% { opacity: 1; stroke-dasharray: .1 20; stroke-dashoffset: -7; transform: none; animation-timing-function: steps(1, end); }
  89.58%, 100% { opacity: 0; stroke-dasharray: .1 20; stroke-dashoffset: -7; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan .la-scan__corner, .la-scan .la-scan__fx-laser { animation: none !important; } }
`

export function ScanIcon({ size = 24, animate, className, ...props }: ScanIconProps) {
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
      className={`la-scan${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-scan__corner la-scan__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan__corner la-scan__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan__corner la-scan__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan__corner la-scan__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <path className="la-scan__fx-laser" d="M5 12h14" />
    </svg>
  )
}

export default ScanIcon
