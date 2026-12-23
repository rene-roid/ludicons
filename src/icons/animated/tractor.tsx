import type { SVGProps } from 'react'

export interface TractorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pulling hard: the engine chugs twice, and with each chug the tractor rears up on its big rear wheel while a
// round puff of smoke is blown out of the exhaust pipe and drifts back; the second one is bigger.
const css = `
.la-tractor { overflow: visible; }
.la-tractor__body { transform-box: view-box; transform-origin: 7px 15px; }
.la-tractor__fx-puff-a, .la-tractor__fx-puff-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-tractor:hover .la-tractor__body, .la-tractor.la-on .la-tractor__body { animation: la-tractor-chug 1.15s both; }
.la-tractor:hover .la-tractor__fx-puff-a, .la-tractor.la-on .la-tractor__fx-puff-a { animation: la-tractor-puff-a .46s .12s both; }
.la-tractor:hover .la-tractor__fx-puff-b, .la-tractor.la-on .la-tractor__fx-puff-b { animation: la-tractor-puff-b .56s .5s both; }
@keyframes la-tractor-chug {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  17% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  33% { transform: none; animation-timing-function: linear; }
  37% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  54%, 60% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.6, 0, .5, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-tractor-puff-a {
  0% { opacity: 0; transform: translate(-.3px, 2px) scale(.35); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  6% { opacity: 1; }
  45% { opacity: 1; transform: translate(-1.8px, -1.4px) scale(.85); animation-timing-function: linear; }
  75% { opacity: 1; }
  100% { opacity: 0; transform: translate(-6px, -3px) scale(.95); }
}
@keyframes la-tractor-puff-b {
  0% { opacity: 0; transform: translate(-.3px, 2px) scale(.35); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  6% { opacity: 1; }
  45% { opacity: 1; transform: translate(-1.8px, -1.4px) scale(1.15); animation-timing-function: linear; }
  75% { opacity: 1; }
  100% { opacity: 0; transform: translate(-6px, -3px) scale(1.3); }
}
@media (prefers-reduced-motion: reduce) { .la-tractor .la-tractor__body, .la-tractor .la-tractor__fx-puff-a, .la-tractor .la-tractor__fx-puff-b { animation: none !important; } }
`

export function TractorIcon({ size = 24, animate, className, ...props }: TractorIconProps) {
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
      className={`la-tractor${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-tractor__body">
        <path d="m10 11 11 .9a1 1 0 0 1 .8 1.1l-.665 4.158a1 1 0 0 1-.988.842H20" />
        <path d="M16 18h-5" />
        <path d="M18 5a1 1 0 0 0-1 1v5.573" />
        <path d="M3 4h8.129a1 1 0 0 1 .99.863L13 11.246" />
        <path d="M4 11V4" />
        <path d="M8 10.1V4" />
        <circle cx="18" cy="18" r="2" />
      </g>
      <path d="M7 15h.01" />
      <circle cx="7" cy="15" r="5" />
      {/* exhaust smoke blown out of the pipe, one puff per chug */}
      <path className="la-tractor__fx-puff-a" d="M15.4 2.2a1.6 1.6 0 0 1-.2-3.2 2.2 2.2 0 0 1 4.1-.6 1.9 1.9 0 0 1 .3 3.8Z" fill="currentColor" stroke="none" />
      <path className="la-tractor__fx-puff-b" d="M15.4 2.2a1.6 1.6 0 0 1-.2-3.2 2.2 2.2 0 0 1 4.1-.6 1.9 1.9 0 0 1 .3 3.8Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default TractorIcon
