import type { SVGProps } from 'react'

export interface LogOutIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bursting out: the arrow backs into the room and coils up against its back wall until the wall gives, then kicks
// off it and shoots out through the doorway.
const css = `
.la-log-out .la-log-out__shaft { transform-box: view-box; transform-origin: 9px 12px; }
.la-log-out:hover .la-log-out__arrow, .la-log-out.la-on .la-log-out__arrow { animation: la-log-out-launch 1s both; }
.la-log-out:hover .la-log-out__head, .la-log-out.la-on .la-log-out__head { animation: la-log-out-coil 1s both; }
.la-log-out:hover .la-log-out__shaft, .la-log-out.la-on .la-log-out__shaft { animation: la-log-out-squeeze 1s both; }
.la-log-out:hover .la-log-out__room, .la-log-out.la-on .la-log-out__room { animation: la-log-out-give 1s both; }
@keyframes la-log-out-launch {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 45% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 65% { transform: translateX(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-log-out-coil {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 45% { transform: translateX(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { transform: none; }
}
@keyframes la-log-out-squeeze {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 45% { transform: scaleX(.417); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { transform: none; }
}
@keyframes la-log-out-give {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 45% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-log-out .la-log-out__arrow, .la-log-out .la-log-out__head, .la-log-out .la-log-out__shaft, .la-log-out .la-log-out__room { animation: none !important; } }
`

export function LogOutIcon({ size = 24, animate, className, ...props }: LogOutIconProps) {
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
      className={`la-log-out${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-log-out__arrow">
        <path className="la-log-out__head" d="m16 17 5-5-5-5" />
        <path className="la-log-out__shaft" d="M21 12H9" />
      </g>
      <path className="la-log-out__room" d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    </svg>
  )
}

export default LogOutIcon
