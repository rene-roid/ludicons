import type { SVGProps } from 'react'

export interface BusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pulling in at the stop: the bus sits back on its rear as it rolls in, then brakes hard: the body pitches
// nose-down over the front wheel while the wheels stay on the road, and dust kicks back off both tyres;
// it holds the dip a beat as it stops, then eases back level.
const css = `
.la-bus__body { transform-box: view-box; transform-origin: 16px 20px; }
.la-bus__fx-dust-f, .la-bus__fx-dust-r { opacity: 0; }
.la-bus:hover .la-bus__body, .la-bus.la-on .la-bus__body { animation: la-bus-brake 1.1s both; }
.la-bus:hover .la-bus__fx-dust-f, .la-bus.la-on .la-bus__fx-dust-f { animation: la-bus-dust .55s .3s ease-out both; }
.la-bus:hover .la-bus__fx-dust-r, .la-bus.la-on .la-bus__fx-dust-r { animation: la-bus-dust .55s .34s ease-out both; }
@keyframes la-bus-brake {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: rotate(-2.5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32% { transform: translateX(-.6px) rotate(8deg); animation-timing-function: ease-in-out; }
  48% { transform: translateX(-.6px) rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-bus-dust {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  10% { opacity: 1; }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(-1px, -.4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-bus .la-bus__body, .la-bus .la-bus__fx-dust-f, .la-bus .la-bus__fx-dust-r { animation: none !important; } }
`

export function BusIcon({ size = 24, animate, className, ...props }: BusIconProps) {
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
      className={`la-bus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bus__body">
        <path d="M8 6v6" />
        <path d="M15 6v6" />
        <path d="M2 12h19.6" />
        <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
        <path d="M9 18h5" />
      </g>
      <circle cx="7" cy="18" r="2" />
      <circle cx="16" cy="18" r="2" />
      {/* brake dust kicked back off the tyres: only exists while stopping */}
      <path className="la-bus__fx-dust-f" pathLength={1} strokeWidth={1.5} d="M13 21.6c-1.4.5-3 .2-3.5-1.2" />
      <path className="la-bus__fx-dust-r" pathLength={1} strokeWidth={1.5} d="M4.1 21.6c-1.2.5-2.3.2-2.6-1" />
    </svg>
  )
}

export default BusIcon
