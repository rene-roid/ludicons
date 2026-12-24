import type { SVGProps } from 'react'

export interface SquareScissorsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snip: the scissors open wide, a thread is let down between the blades from the ceiling of the box and pulled tight,
// and they shut on it: cut, the two ends whip back up and down out of sight, and the scissors ease open again.
// The long blade is split at the screw, so the blades can close further than the finger holes, which would run into each other.
const css = `
.la-square-scissors .la-square-scissors__down, .la-square-scissors .la-square-scissors__hole-up, .la-square-scissors .la-square-scissors__hole-down { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-scissors .la-square-scissors__fx-blade, .la-square-scissors .la-square-scissors__fx-hand { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-square-scissors .la-square-scissors__fx-thread, .la-square-scissors .la-square-scissors__fx-ends { opacity: 0; }
.la-square-scissors:hover .la-square-scissors__down, .la-square-scissors.la-on .la-square-scissors__down { animation: la-square-scissors-down 1.12s both; }
.la-square-scissors:hover .la-square-scissors__fx-blade, .la-square-scissors.la-on .la-square-scissors__fx-blade { animation: la-square-scissors-blade 1.12s both; }
.la-square-scissors:hover .la-square-scissors__fx-hand, .la-square-scissors.la-on .la-square-scissors__fx-hand { animation: la-square-scissors-hand 1.12s both; }
.la-square-scissors:hover .la-square-scissors__hole-up, .la-square-scissors.la-on .la-square-scissors__hole-up { animation: la-square-scissors-hole-up 1.12s both; }
.la-square-scissors:hover .la-square-scissors__hole-down, .la-square-scissors.la-on .la-square-scissors__hole-down { animation: la-square-scissors-hole-down 1.12s both; }
.la-square-scissors:hover .la-square-scissors__whole, .la-square-scissors.la-on .la-square-scissors__whole { animation: la-square-scissors-whole 1.12s both; }
.la-square-scissors:hover .la-square-scissors__pull, .la-square-scissors.la-on .la-square-scissors__pull { animation: la-square-scissors-pull 1.12s both; }
.la-square-scissors:hover .la-square-scissors__fx-thread, .la-square-scissors.la-on .la-square-scissors__fx-thread { animation: la-square-scissors-thread 1.12s both; }
.la-square-scissors:hover .la-square-scissors__fx-ends, .la-square-scissors.la-on .la-square-scissors__fx-ends { animation: la-square-scissors-ends 1.12s both; }
@keyframes la-square-scissors-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.18%, 29.46% { transform: rotate(19deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.61%, 62.5% { transform: rotate(-38deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71%, 100% { transform: none; }
}
@keyframes la-square-scissors-blade {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.18%, 29.46% { opacity: 1; transform: rotate(-19deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.61%, 62.5% { opacity: 1; transform: rotate(38deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.62% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  85.71%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-scissors-hand {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.18%, 29.46% { opacity: 1; transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.61%, 62.5% { opacity: 1; transform: rotate(13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.62% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  85.71%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-scissors-hole-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.18%, 29.46% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.61%, 62.5% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71%, 100% { transform: none; }
}
@keyframes la-square-scissors-hole-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.18%, 29.46% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.61%, 62.5% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71%, 100% { transform: none; }
}
@keyframes la-square-scissors-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 0; animation-timing-function: steps(1, end); }
  85.71%, 100% { opacity: 1; }
}
@keyframes la-square-scissors-pull {
  0%, 35.27% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.86%, 62.5% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71%, 100% { transform: none; }
}
@keyframes la-square-scissors-thread {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  9.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.82%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-scissors-ends {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .06; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.64%, 53.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  64.38%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; }
}
@media (prefers-reduced-motion: reduce) { .la-square-scissors .la-square-scissors__down, .la-square-scissors .la-square-scissors__fx-blade, .la-square-scissors .la-square-scissors__fx-hand, .la-square-scissors .la-square-scissors__hole-up, .la-square-scissors .la-square-scissors__hole-down, .la-square-scissors .la-square-scissors__whole, .la-square-scissors .la-square-scissors__pull, .la-square-scissors .la-square-scissors__fx-thread, .la-square-scissors .la-square-scissors__fx-ends { animation: none !important; } }
`

export function SquareScissorsIcon({ size = 24, animate, className, ...props }: SquareScissorsIconProps) {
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
      className={`la-square-scissors${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-scissors__fx-thread" pathLength={1} d="M17.2 3v18" />
      <path className="la-square-scissors__fx-ends" pathLength={1} d="M17.2 3v9" />
      <path className="la-square-scissors__fx-ends" pathLength={1} d="M17.2 21v-9" />
      <g className="la-square-scissors__pull">
        <g className="la-square-scissors__hole-down">
          <path d="M9.56 9.56 12 12" />
          <circle cx="8.5" cy="8.5" r="1.5" />
        </g>
        <path className="la-square-scissors__down" d="m17 17-2.18-2.18" />
        <circle className="la-square-scissors__hole-up" cx="8.5" cy="15.5" r="1.5" />
        <path className="la-square-scissors__whole" d="M9.56 14.44 17 7" />
        <path className="la-square-scissors__fx-blade" d="M12 12 17 7" />
        <path className="la-square-scissors__fx-hand" d="M9.56 14.44 12 12" />
      </g>
    </svg>
  )
}

export default SquareScissorsIcon
