import { type SVGProps, useId } from 'react'

export interface LogOutIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Gone home: the arrow winds up inside and shoots off out of the doorway, the door swings shut behind it and it is
// dark, only the white doorknob to be seen; then the door is opened again and the next one steps out.
const css = `
.la-log-out .la-log-out__door { transform-box: view-box; transform-origin: 3px 12px; }
.la-log-out .la-log-out__fx-door { opacity: 0; }
.la-log-out:hover .la-log-out__arrow, .la-log-out.la-on .la-log-out__arrow { animation: la-log-out-arrow 1.22s both; }
.la-log-out:hover .la-log-out__shaft, .la-log-out.la-on .la-log-out__shaft { animation: la-log-out-shaft 1.22s both; }
.la-log-out:hover .la-log-out__head, .la-log-out.la-on .la-log-out__head { animation: la-log-out-head 1.22s both; }
.la-log-out:hover .la-log-out__door, .la-log-out.la-on .la-log-out__door { animation: la-log-out-door 1.22s both; }
.la-log-out:hover .la-log-out__fx-door, .la-log-out.la-on .la-log-out__fx-door { animation: la-log-out-show-door 1.22s both; }
.la-log-out:hover .la-log-out__room, .la-log-out.la-on .la-log-out__room { animation: la-log-out-room 1.22s both; }
@keyframes la-log-out-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.656% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.852% { transform: none; animation-timing-function: linear; }
  67.213% { transform: none; animation-timing-function: steps(1, end); }
  67.623% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.525%, 100% { transform: none; }
}
@keyframes la-log-out-shaft {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  16.393% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.049% { opacity: 1; stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  27.131% { opacity: 0; stroke-dasharray: .05 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  68.033% { opacity: 1; stroke-dasharray: .05 3; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.246%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-log-out-head {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  22.131% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  27.869% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -.48; animation-timing-function: steps(1, end); }
  27.951% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: -.48; animation-timing-function: steps(1, end); }
  73.77% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -.48; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.246%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-log-out-door {
  0% { transform: scaleX(.12); animation-timing-function: linear; }
  27.049% { transform: scaleX(.12); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.885% { transform: none; animation-timing-function: linear; }
  61.475% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.77% { transform: scaleX(.12); animation-timing-function: steps(1, end); }
  77.049%, 100% { transform: none; }
}
@keyframes la-log-out-show-door {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.049% { opacity: 1; animation-timing-function: steps(1, end); }
  73.77%, 100% { opacity: 0; }
}
@keyframes la-log-out-room {
  0% { transform: none; animation-timing-function: linear; }
  36.066% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.164% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.459%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-log-out .la-log-out__arrow, .la-log-out .la-log-out__shaft, .la-log-out .la-log-out__head, .la-log-out .la-log-out__door, .la-log-out .la-log-out__fx-door, .la-log-out .la-log-out__room { animation: none !important; } }
`

export function LogOutIcon({ size = 24, animate, className, ...props }: LogOutIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      <defs>
        <mask id={`la-log-out-knob-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle cx="12.2" cy="12" r="1.3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-log-out__room">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <g className="la-log-out__door">
          <path className="la-log-out__fx-door" mask={`url(#la-log-out-knob-${uid})`} fill="currentColor" d="M5 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        </g>
      </g>
      <g className="la-log-out__arrow">
        <path className="la-log-out__head" pathLength={1} d="m16 17 5-5-5-5" />
        <path className="la-log-out__shaft" pathLength={1} d="M21 12H9" />
      </g>
    </svg>
  )
}

export default LogOutIcon
