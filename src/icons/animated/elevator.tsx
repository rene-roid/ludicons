import { type SVGProps, useId } from 'react'

export interface ElevatorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going up: the up arrow lights the call, the doors slide open on an empty shaft, a passenger rides up into view and
// stops, the doors shut on them and the down arrow takes them away.
const css = `
.la-elevator .la-elevator__fx-left, .la-elevator .la-elevator__fx-right, .la-elevator .la-elevator__fx-rider { opacity: 0; }
.la-elevator .la-elevator__gap { transform-box: view-box; transform-origin: 9px 12px; }
.la-elevator:hover .la-elevator__up, .la-elevator.la-on .la-elevator__up { animation: la-elevator-up 1.2s both; }
.la-elevator:hover .la-elevator__down, .la-elevator.la-on .la-elevator__down { animation: la-elevator-down 1.2s both; }
.la-elevator:hover .la-elevator__door, .la-elevator.la-on .la-elevator__door { animation: la-elevator-door-show 1.2s steps(1, end) both; }
.la-elevator:hover .la-elevator__fx-left, .la-elevator.la-on .la-elevator__fx-left { animation: la-elevator-fx-left-show 1.2s steps(1, end) both, la-elevator-fx-left 1.2s both; }
.la-elevator:hover .la-elevator__fx-right, .la-elevator.la-on .la-elevator__fx-right { animation: la-elevator-fx-right-show 1.2s steps(1, end) both, la-elevator-fx-right 1.2s both; }
.la-elevator:hover .la-elevator__gap, .la-elevator.la-on .la-elevator__gap { animation: la-elevator-gap 1.2s both; }
.la-elevator:hover .la-elevator__fx-rider, .la-elevator.la-on .la-elevator__fx-rider { animation: la-elevator-fx-rider-show 1.2s steps(1, end) both, la-elevator-fx-rider 1.2s both; }
@keyframes la-elevator-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.5% { transform: translateY(-2.5px); }
  21.67% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-elevator-down {
  0% { transform: none; }
  75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.67% { transform: translateY(2.5px); }
  85.83% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5% { transform: none; }
  100% { transform: none; }
}
@keyframes la-elevator-door-show {
  0% { opacity: 1; }
  10% { opacity: 0; }
  75% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-elevator-fx-left-show {
  0% { opacity: 0; }
  10% { opacity: 1; }
  75% { opacity: 0; }
}
@keyframes la-elevator-fx-left {
  0% { transform: none; }
  10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: translateX(-5px); }
  61.67% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.17% { transform: none; }
  100% { transform: none; }
}
@keyframes la-elevator-fx-right-show {
  0% { opacity: 0; }
  10% { opacity: 1; }
  75% { opacity: 0; }
}
@keyframes la-elevator-fx-right {
  0% { transform: none; }
  10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: translateX(5px); }
  61.67% { transform: translateX(5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.17% { transform: none; }
  100% { transform: none; }
}
@keyframes la-elevator-gap {
  0% { transform: none; animation-timing-function: steps(1, end); }
  9.17% { transform: scaleX(0); }
  10% { transform: scaleX(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: none; }
  61.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.17% { transform: scaleX(0); animation-timing-function: steps(1, end); }
  75% { transform: none; }
  100% { transform: none; }
}
@keyframes la-elevator-fx-rider-show {
  0% { opacity: 0; }
  16.67% { opacity: 1; }
  74.17% { opacity: 0; }
}
@keyframes la-elevator-fx-rider {
  0% { transform: translateY(12px); }
  19.17% { transform: translateY(12px); animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  44.17% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-elevator .la-elevator__up, .la-elevator .la-elevator__down, .la-elevator .la-elevator__door, .la-elevator .la-elevator__fx-left, .la-elevator .la-elevator__fx-right, .la-elevator .la-elevator__gap, .la-elevator .la-elevator__fx-rider { animation: none !important; } }
`

export function ElevatorIcon({ size = 24, animate, className, ...props }: ElevatorIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const carId = `la-elevator-car-${uid}`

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
      className={`la-elevator${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={carId}>
          <rect className="la-elevator__gap" x="4" y="6" width="10" height="12" />
        </clipPath>
      </defs>
      <path className="la-elevator__up" d="m18 10 2-2 2 2" />
      <path className="la-elevator__down" d="m18 14 2 2 2-2" />
      <path d="M2 19h14" />
      <path d="M4 19V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v12" />
      <path className="la-elevator__door" d="M9 5v14" />
      <path className="la-elevator__fx-left" d="M9 5v14" />
      <path className="la-elevator__fx-right" d="M9 5v14" />
      <g clipPath={`url(#${carId})`}>
        <g className="la-elevator__fx-rider">
          <circle className="la-elevator__fx-rider-head" cx="9" cy="10" r="2" fill="currentColor" stroke="none" />
          <path className="la-elevator__fx-rider-body" fill="currentColor" stroke="none" d="M6.2 19v-3.2a2.8 2.8 0 0 1 5.6 0V19z" />
        </g>
      </g>
    </svg>
  )
}

export default ElevatorIcon
