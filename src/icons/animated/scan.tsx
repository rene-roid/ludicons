import type { SVGProps } from 'react'

export interface ScanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Autofocus hunting: the brackets spread, snap together into a small tight reticle, which darts to the top left
// and then to the bottom right looking for something to focus on, comes back to the middle and opens up again.
const css = `
.la-scan .la-scan__tl { --x: -1; --y: -1; }
.la-scan .la-scan__tr { --x: 1; --y: -1; }
.la-scan .la-scan__br { --x: 1; --y: 1; }
.la-scan .la-scan__bl { --x: -1; --y: 1; }
.la-scan:hover .la-scan__corner, .la-scan.la-on .la-scan__corner { animation: la-scan-lock 1.15s both; }
.la-scan:hover .la-scan__finder, .la-scan.la-on .la-scan__finder { animation: la-scan-hunt 1.15s both; }
@keyframes la-scan-lock {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19%, 74% { transform: translate(calc(var(--x) * -3px), calc(var(--y) * -3px)); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-scan-hunt {
  0%, 24% { transform: none; animation-timing-function: ease-in-out; }
  36%, 43% { transform: translate(-2.8px, -2.8px); animation-timing-function: ease-in-out; }
  57%, 64% { transform: translate(2.8px, 2.8px); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan .la-scan__corner, .la-scan .la-scan__finder { animation: none !important; } }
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
      <g className="la-scan__finder">
        <path className="la-scan__corner la-scan__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path className="la-scan__corner la-scan__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path className="la-scan__corner la-scan__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path className="la-scan__corner la-scan__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      </g>
    </svg>
  )
}

export default ScanIcon
