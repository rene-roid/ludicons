import type { SVGProps } from 'react'

export interface CircleSlashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slashed in two: the slash winds back towards the bottom-left rim, then strikes from rim to rim, and the ring's two halves
// slip apart along the cut, hang there a beat and slide back together. The halves only ever move along the slash's own
// line. Stand-ins: a rim-to-rim line whose middle part is the slash, and the ring split where that line meets it.
const css = `
.la-circle-slash .la-circle-slash__fx-blade, .la-circle-slash .la-circle-slash__fx-half-a, .la-circle-slash .la-circle-slash__fx-half-b { opacity: 0; }
.la-circle-slash:hover .la-circle-slash__whole, .la-circle-slash.la-on .la-circle-slash__whole { animation: la-circle-slash-hide 1.1s steps(1, end) both; }
.la-circle-slash:hover .la-circle-slash__fx-blade, .la-circle-slash.la-on .la-circle-slash__fx-blade { animation: la-circle-slash-strike 1.1s both; }
.la-circle-slash:hover .la-circle-slash__fx-half-a, .la-circle-slash.la-on .la-circle-slash__fx-half-a { animation: la-circle-slash-slip-a 1.1s both; }
.la-circle-slash:hover .la-circle-slash__fx-half-b, .la-circle-slash.la-on .la-circle-slash__fx-half-b { animation: la-circle-slash-slip-b 1.1s both; }
@keyframes la-circle-slash-hide {
  0% { opacity: 0; }
  99%, 100% { opacity: 1; }
}
@keyframes la-circle-slash-strike {
  0% { opacity: 1; stroke-dasharray: 0.4243 3; stroke-dashoffset: -0.2879; animation-timing-function: ease-in-out; }
  17%, 20% { opacity: 1; stroke-dasharray: 0.4 3; stroke-dashoffset: -0.2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28%, 35% { opacity: 1; stroke-dasharray: 0.94 3; stroke-dashoffset: -0.03; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 98.9% { opacity: 1; stroke-dasharray: 0.4243 3; stroke-dashoffset: -0.2879; animation-timing-function: step-end; }
  99%, 100% { opacity: 0; stroke-dasharray: 0.4243 3; stroke-dashoffset: -0.2879; }
}
@keyframes la-circle-slash-slip-a {
  0%, 33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 62% { opacity: 1; transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 98.9% { opacity: 1; transform: none; animation-timing-function: step-end; }
  99%, 100% { opacity: 0; transform: none; }
}
@keyframes la-circle-slash-slip-b {
  0%, 33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 62% { opacity: 1; transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 98.9% { opacity: 1; transform: none; animation-timing-function: step-end; }
  99%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-slash .la-circle-slash__whole, .la-circle-slash .la-circle-slash__fx-blade, .la-circle-slash .la-circle-slash__fx-half-a, .la-circle-slash .la-circle-slash__fx-half-b { animation: none !important; } }
`

export function CircleSlashIcon({ size = 24, animate, className, ...props }: CircleSlashIconProps) {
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
      className={`la-circle-slash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-slash__whole">
        <circle cx="12" cy="12" r="10" />
        <line x1="9" x2="15" y1="15" y2="9" />
      </g>
      <path className="la-circle-slash__fx-half-a" d="M4.929 19.071A10 10 0 0 1 19.071 4.929" />
      <path className="la-circle-slash__fx-half-b" d="M19.071 4.929A10 10 0 0 1 4.929 19.071" />
      <path className="la-circle-slash__fx-blade" pathLength={1} d="M4.929 19.071 19.071 4.929" />
    </svg>
  )
}

export default CircleSlashIcon
