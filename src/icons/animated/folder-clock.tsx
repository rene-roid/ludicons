import type { SVGProps } from 'react'

export interface FolderClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Time's up: a dark wedge
// sweeps clockwise round the dial like a kitchen timer, jolts the folder when the dial is full, and runs out again.
const css = `
.la-folder-clock__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-clock__fx-time { transform-box: view-box; transform-origin: 17px 17px; transform: rotate(-90deg); opacity: 0; }
.la-folder-clock:hover .la-folder-clock__folder, .la-folder-clock.la-on .la-folder-clock__folder { animation: la-folder-clock-hop .42s both; }
.la-folder-clock:hover .la-folder-clock__jolt, .la-folder-clock.la-on .la-folder-clock__jolt { animation: la-folder-clock-jolt 1.2s both; }
.la-folder-clock:hover .la-folder-clock__fx-time, .la-folder-clock.la-on .la-folder-clock__fx-time { animation: la-folder-clock-time 1.2s both; }
@keyframes la-folder-clock-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-clock-jolt {
  0%, 52.9% { transform: none; animation-timing-function: steps(1, end); }
  53%, 59% { transform: translateY(1px); animation-timing-function: ease-out; }
  68%, 100% { transform: none; }
}
@keyframes la-folder-clock-time {
  0%, 14% { opacity: 1; stroke-dasharray: 0 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .7, 1); }
  52.9% { opacity: 1; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  53%, 60.9% { opacity: 1; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  61% { opacity: 1; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  92% { opacity: 1; stroke-dasharray: 1.1 3; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-dasharray: 1.1 3; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-clock .la-folder-clock__folder, .la-folder-clock .la-folder-clock__jolt, .la-folder-clock .la-folder-clock__fx-time { animation: none !important; } }
`

export function FolderClockIcon({ size = 24, animate, className, ...props }: FolderClockIconProps) {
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
      className={`la-folder-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-clock__folder">
        <g className="la-folder-clock__jolt">
          <path d="M8.512 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.516" />
          <circle cx="17" cy="17" r="5" />
          <path d="M17 15.5v1.7l1 .625" />
          <circle className="la-folder-clock__fx-time" pathLength={1} cx="17" cy="17" r="2.2" strokeWidth={4.4} strokeLinecap="butt" />
        </g>
      </g>
    </svg>
  )
}

export default FolderClockIcon
