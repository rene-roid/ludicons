import type { SVGProps } from 'react'

export interface BoltIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Torqued: the nut is ratcheted on in two hard cranks, each a small wind back and a 30deg snap with a jolt, then held;
// a last squeeze strains it a few degrees further and it judders as it bites. The hexagon is 6-fold symmetric, so the
// second crank's overshoot (64deg) jumps to 4deg with steps(1,end) mid-snap and the nut ends on `none`.
const css = `
.la-bolt__nut { transform-box: view-box; transform-origin: 12px 12px; }
.la-bolt:hover .la-bolt__nut, .la-bolt.la-on .la-bolt__nut { animation: la-bolt-crank 1.1s both; }
@keyframes la-bolt-crank {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  10%  { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  16%  { transform: rotate(35deg); animation-timing-function: ease-out; }
  20%  { transform: rotate(28deg); animation-timing-function: ease-in-out; }
  23%  { transform: rotate(31deg); animation-timing-function: ease-in-out; }
  26%, 33% { transform: rotate(30deg); animation-timing-function: ease-in-out; }
  41%  { transform: rotate(22deg); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  47%  { transform: rotate(65deg); animation-timing-function: steps(1, end); }
  47.1% { transform: rotate(5deg); animation-timing-function: ease-out; }
  51%  { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  54%, 61% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67%  { transform: rotate(9deg); animation-timing-function: linear; }
  70%  { transform: rotate(5deg); animation-timing-function: linear; }
  73%  { transform: rotate(8deg); animation-timing-function: linear; }
  76%  { transform: rotate(4deg); animation-timing-function: linear; }
  79%  { transform: rotate(6deg); animation-timing-function: linear; }
  82%  { transform: rotate(3deg); animation-timing-function: ease-out; }
  90%  { transform: rotate(-.8deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bolt .la-bolt__nut { animation: none !important; } }
`

export function BoltIcon({ size = 24, animate, className, ...props }: BoltIconProps) {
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
      className={`la-bolt${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bolt__nut">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
        <circle cx="12" cy="12" r="4" />
      </g>
    </svg>
  )
}

export default BoltIcon
