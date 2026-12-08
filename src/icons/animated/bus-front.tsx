import type { SVGProps } from 'react'

export interface BusFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pulling in at the stop, seen head-on (like bus): the body rides up as it rolls in, then brakes hard and dips down
// onto its front wheels, the mirrors whipping down on their stalks a beat later, while dust kicks out sideways
// off both tyres; it holds the dip as it stops, then eases back up.
const css = `
.la-bus-front__mirror-l { transform-box: view-box; transform-origin: 4px 6px; }
.la-bus-front__mirror-r { transform-box: view-box; transform-origin: 20px 6px; }
.la-bus-front__fx-dust-l, .la-bus-front__fx-dust-r { opacity: 0; }
.la-bus-front:hover .la-bus-front__body, .la-bus-front.la-on .la-bus-front__body { animation: la-bus-front-brake 1.1s both; }
.la-bus-front:hover .la-bus-front__mirror-l, .la-bus-front.la-on .la-bus-front__mirror-l { animation: la-bus-front-whip-l 1.1s both; }
.la-bus-front:hover .la-bus-front__mirror-r, .la-bus-front.la-on .la-bus-front__mirror-r { animation: la-bus-front-whip-r 1.1s both; }
.la-bus-front:hover .la-bus-front__fx-dust-l, .la-bus-front.la-on .la-bus-front__fx-dust-l { animation: la-bus-front-dust-l .55s .3s ease-out both; }
.la-bus-front:hover .la-bus-front__fx-dust-r, .la-bus-front.la-on .la-bus-front__fx-dust-r { animation: la-bus-front-dust-r .55s .3s ease-out both; }
@keyframes la-bus-front-brake {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: translateY(-.7px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32% { transform: translateY(1.5px); animation-timing-function: ease-in-out; }
  48% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-bus-front-whip-l {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  37% { transform: rotate(-28deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-bus-front-whip-r {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  37% { transform: rotate(28deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-bus-front-dust-l {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  10% { opacity: 1; }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(-.8px, -.4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-bus-front-dust-r {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  10% { opacity: 1; }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(.8px, -.4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-bus-front .la-bus-front__body, .la-bus-front .la-bus-front__mirror-l, .la-bus-front .la-bus-front__mirror-r, .la-bus-front .la-bus-front__fx-dust-l, .la-bus-front .la-bus-front__fx-dust-r { animation: none !important; } }
`

export function BusFrontIcon({ size = 24, animate, className, ...props }: BusFrontIconProps) {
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
      className={`la-bus-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bus-front__body">
        <path className="la-bus-front__mirror-l" d="M4 6 2 7" />
        <path d="M10 6h4" />
        <path className="la-bus-front__mirror-r" d="m22 7-2-1" />
        <rect width="16" height="16" x="4" y="3" rx="2" />
        <path d="M4 11h16" />
        <path d="M8 15h.01" />
        <path d="M16 15h.01" />
      </g>
      <path d="M6 19v2" />
      <path d="M18 21v-2" />
      {/* brake dust kicked out sideways off the tyres: only exists while stopping */}
      <path className="la-bus-front__fx-dust-l" pathLength={1} strokeWidth={1.5} d="M4.3 21.8c-1.3.3-2.5-.1-3-1.2" />
      <path className="la-bus-front__fx-dust-r" pathLength={1} strokeWidth={1.5} d="M19.7 21.8c1.3.3 2.5-.1 3-1.2" />
    </svg>
  )
}

export default BusFrontIcon
