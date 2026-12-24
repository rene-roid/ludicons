import type { SVGProps } from 'react'

export interface LogInIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Type your password: the arrow is backspaced down to a single dot, a second and a third dot are typed after it,
// and on enter the three dots run together into the arrow, which shoots in through the doorway.
const css = `
.la-log-in .la-log-in__fx-one { transform-box: view-box; transform-origin: 4.2px 12px; }
.la-log-in .la-log-in__fx-two { transform-box: view-box; transform-origin: 9px 12px; }
.la-log-in .la-log-in__fx-three { transform-box: view-box; transform-origin: 13.8px 12px; }
.la-log-in .la-log-in__fx-one, .la-log-in .la-log-in__fx-two, .la-log-in .la-log-in__fx-three { opacity: 0; }
.la-log-in:hover .la-log-in__shaft, .la-log-in.la-on .la-log-in__shaft { animation: la-log-in-shaft 1.35s both; }
.la-log-in:hover .la-log-in__head, .la-log-in.la-on .la-log-in__head { animation: la-log-in-head 1.35s both; }
.la-log-in:hover .la-log-in__arrow, .la-log-in.la-on .la-log-in__arrow { animation: la-log-in-arrow 1.35s both; }
.la-log-in:hover .la-log-in__room, .la-log-in.la-on .la-log-in__room { animation: la-log-in-room 1.35s both; }
.la-log-in:hover .la-log-in__fx-one, .la-log-in.la-on .la-log-in__fx-one { animation: la-log-in-show-one 1.35s both; }
.la-log-in:hover .la-log-in__fx-two, .la-log-in.la-on .la-log-in__fx-two { animation: la-log-in-show-two 1.35s both; }
.la-log-in:hover .la-log-in__fx-three, .la-log-in.la-on .la-log-in__fx-three { animation: la-log-in-show-three 1.35s both; }
@keyframes la-log-in-shaft {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.074% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  14.444% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  54.074% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.96; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  60%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-log-in-head {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .7, .6); }
  6.667% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -.48; animation-timing-function: steps(1, end); }
  6.741% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: -.48; animation-timing-function: steps(1, end); }
  59.259% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -.48; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.185%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-log-in-arrow {
  0% { transform: none; animation-timing-function: linear; }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.667% { transform: translateX(2.6px); animation-timing-function: linear; }
  73.333% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.148%, 100% { transform: none; }
}
@keyframes la-log-in-room {
  0% { transform: none; animation-timing-function: linear; }
  64.444% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.148% { transform: translateX(1px); animation-timing-function: linear; }
  73.333% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.148%, 100% { transform: none; }
}
@keyframes la-log-in-show-one {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  12.593% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.259% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  57.778%, 100% { opacity: 0; transform: none; }
}
@keyframes la-log-in-show-two {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  24.444% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.111% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  58.519%, 100% { opacity: 0; transform: none; }
}
@keyframes la-log-in-show-three {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  35.556% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.222% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  59.259%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-log-in .la-log-in__shaft, .la-log-in .la-log-in__head, .la-log-in .la-log-in__arrow, .la-log-in .la-log-in__room, .la-log-in .la-log-in__fx-one, .la-log-in .la-log-in__fx-two, .la-log-in .la-log-in__fx-three { animation: none !important; } }
`

export function LogInIcon({ size = 24, animate, className, ...props }: LogInIconProps) {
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
      className={`la-log-in${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-log-in__room" d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <g className="la-log-in__arrow">
        <path className="la-log-in__head" pathLength={1} d="m10 17 5-5-5-5" />
        <path className="la-log-in__shaft" pathLength={1} d="M15 12H3" />
      </g>
      <circle className="la-log-in__fx-one" cx="4.2" cy="12" r="1.9" fill="currentColor" stroke="none" />
      <circle className="la-log-in__fx-two" cx="9" cy="12" r="1.9" fill="currentColor" stroke="none" />
      <circle className="la-log-in__fx-three" cx="13.8" cy="12" r="1.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default LogInIcon
