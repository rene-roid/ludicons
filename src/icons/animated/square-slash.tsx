import type { SVGProps } from 'react'

export interface SquareSlashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slashed in two: the slash winds back towards the bottom-left corner, then strikes corner to corner, and the square's two
// halves slip apart along the cut, hang there a beat and slide back together. The halves only ever move along the slash's
// own line. Stand-ins: a corner-to-corner line whose middle third is the slash, and the square split at those corners.
const css = `
.la-square-slash .la-square-slash__fx-blade, .la-square-slash .la-square-slash__fx-half-a, .la-square-slash .la-square-slash__fx-half-b { opacity: 0; }
.la-square-slash:hover .la-square-slash__whole, .la-square-slash.la-on .la-square-slash__whole { animation: la-square-slash-hide 1.1s steps(1, end) both; }
.la-square-slash:hover .la-square-slash__fx-blade, .la-square-slash.la-on .la-square-slash__fx-blade { animation: la-square-slash-strike 1.1s both; }
.la-square-slash:hover .la-square-slash__fx-half-a, .la-square-slash.la-on .la-square-slash__fx-half-a { animation: la-square-slash-slip-a 1.1s both; }
.la-square-slash:hover .la-square-slash__fx-half-b, .la-square-slash.la-on .la-square-slash__fx-half-b { animation: la-square-slash-slip-b 1.1s both; }
@keyframes la-square-slash-hide {
  0% { opacity: 0; }
  99%, 100% { opacity: 1; }
}
@keyframes la-square-slash-strike {
  0% { opacity: 1; stroke-dasharray: 0.3333 3; stroke-dashoffset: -0.3333; animation-timing-function: ease-in-out; }
  17%, 20% { opacity: 1; stroke-dasharray: 0.31 3; stroke-dashoffset: -0.17; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28%, 35% { opacity: 1; stroke-dasharray: 0.94 3; stroke-dashoffset: -0.03; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 98.9% { opacity: 1; stroke-dasharray: 0.3333 3; stroke-dashoffset: -0.3333; animation-timing-function: step-end; }
  99%, 100% { opacity: 0; stroke-dasharray: 0.3333 3; stroke-dashoffset: -0.3333; }
}
@keyframes la-square-slash-slip-a {
  0%, 33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 62% { opacity: 1; transform: translate(1.7px, -1.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 98.9% { opacity: 1; transform: none; animation-timing-function: step-end; }
  99%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-slash-slip-b {
  0%, 33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 62% { opacity: 1; transform: translate(-1.7px, 1.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 98.9% { opacity: 1; transform: none; animation-timing-function: step-end; }
  99%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-slash .la-square-slash__whole, .la-square-slash .la-square-slash__fx-blade, .la-square-slash .la-square-slash__fx-half-a, .la-square-slash .la-square-slash__fx-half-b { animation: none !important; } }
`

export function SquareSlashIcon({ size = 24, animate, className, ...props }: SquareSlashIconProps) {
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
      className={`la-square-slash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-slash__whole">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <line x1="9" x2="15" y1="15" y2="9" />
      </g>
      <path className="la-square-slash__fx-half-a" d="M3.586 20.414A2 2 0 0 1 3 19V5a2 2 0 0 1 2-2h14a2 2 0 0 1 1.414 .586" />
      <path className="la-square-slash__fx-half-b" d="M20.414 3.586A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-1.414-.586" />
      <path className="la-square-slash__fx-blade" pathLength={1} d="M3 21 21 3" />
    </svg>
  )
}

export default SquareSlashIcon
