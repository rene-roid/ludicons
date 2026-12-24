import { type SVGProps, useId } from 'react'

export interface ElevatorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going up: the up arrow answers the call, the doors slide apart, stand open for a moment and slide shut again.
const css = `
.la-elevator .la-elevator__fx-left, .la-elevator .la-elevator__fx-right { opacity: 0; }
.la-elevator:hover .la-elevator__up, .la-elevator.la-on .la-elevator__up { animation: la-elevator-up 1.05s both; }
.la-elevator:hover .la-elevator__door, .la-elevator.la-on .la-elevator__door { animation: la-elevator-door 1.05s both; }
.la-elevator:hover .la-elevator__fx-left, .la-elevator.la-on .la-elevator__fx-left { animation: la-elevator-fx-left 1.05s both; }
.la-elevator:hover .la-elevator__fx-right, .la-elevator.la-on .la-elevator__fx-right { animation: la-elevator-fx-right 1.05s both; }
@keyframes la-elevator-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.24%, 24.76% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.52%, 100% { transform: none; }
}
@keyframes la-elevator-door {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.52% { opacity: 0; animation-timing-function: steps(1, end); }
  99.05%, 100% { opacity: 1; }
}
@keyframes la-elevator-fx-left {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 60.95% { opacity: 1; transform: translateX(-5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  99.05%, 100% { opacity: 0; transform: none; }
}
@keyframes la-elevator-fx-right {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 60.95% { opacity: 1; transform: translateX(5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  99.05%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-elevator .la-elevator__up, .la-elevator .la-elevator__door, .la-elevator .la-elevator__fx-left, .la-elevator .la-elevator__fx-right { animation: none !important; } }
`

export function ElevatorIcon({ size = 24, animate, className, ...props }: ElevatorIconProps) {
  const id = `la-elevator-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <clipPath id={`${id}-way`}>
          <path d="M3 20V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v13z" />
        </clipPath>
      </defs>
      <path className="la-elevator__up" d="m18 10 2-2 2 2" />
      <path d="m18 14 2 2 2-2" />
      <path d="M2 19h14" />
      <path d="M4 19V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v12" />
      <path className="la-elevator__door" d="M9 5v14" />
      <g clipPath={`url(#${id}-way)`}>
        <path className="la-elevator__fx-left" d="M9 5v14" />
        <path className="la-elevator__fx-right" d="M9 5v14" />
      </g>
    </svg>
  )
}

export default ElevatorIcon
