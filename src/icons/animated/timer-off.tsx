import { type SVGProps, useId } from 'react'

export interface TimerOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slash pulls out, the button is pressed and the hand runs round filling the dial as in timer, and the slash
// strikes: the timer is cut and stops, and the time on the dial runs back out.
const css = `
.la-timer-off .la-timer-off__fx-on-hand { transform-box: view-box; transform-origin: 12px 14px; }
.la-timer-off .la-timer-off__fx-dial { opacity: 0; }
.la-timer-off .la-timer-off__fx-on { opacity: 0; }
.la-timer-off:hover .la-timer-off__slash, .la-timer-off.la-on .la-timer-off__slash { animation: la-timer-off-slash 1.08s both; }
.la-timer-off:hover .la-timer-off__cut, .la-timer-off.la-on .la-timer-off__cut { animation: la-timer-off-cut 1.08s both; }
.la-timer-off:hover .la-timer-off__crown, .la-timer-off.la-on .la-timer-off__crown { animation: la-timer-off-press 1.08s both; }
.la-timer-off:hover .la-timer-off__fx-on-hand, .la-timer-off.la-on .la-timer-off__fx-on-hand { animation: la-timer-off-run 1.08s both; }
.la-timer-off:hover .la-timer-off__fx-dial, .la-timer-off.la-on .la-timer-off__fx-dial { animation: la-timer-off-dial-show 1.08s both; }
.la-timer-off:hover .la-timer-off__fx-dial-time, .la-timer-off.la-on .la-timer-off__fx-dial-time { animation: la-timer-off-time 1.08s both; }
.la-timer-off:hover .la-timer-off__fx-on, .la-timer-off.la-on .la-timer-off__fx-on { animation: la-timer-off-on-show 1.08s both; }
.la-timer-off:hover .la-timer-off__off, .la-timer-off.la-on .la-timer-off__off { animation: la-timer-off-off-hide 1.08s both; }
.la-timer-off:hover .la-timer-off__jolt, .la-timer-off.la-on .la-timer-off__jolt { animation: la-timer-off-jolt 1.08s both; }
@keyframes la-timer-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  11.11% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  11.2% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  61.11% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.59%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-timer-off-cut {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  11.11% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  11.2% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  61.11% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.59%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-timer-off-press {
  0% { transform: none; animation-timing-function: linear; }
  12.96% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.59% { transform: translate(0px, 1.4px); animation-timing-function: linear; }
  20.37% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.7%, 100% { transform: none; }
}
@keyframes la-timer-off-run {
  0% { transform: none; animation-timing-function: linear; }
  17.59% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  63.89%, 71% { transform: rotate(288deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-timer-off-dial-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; }
}
@keyframes la-timer-off-time {
  0% { stroke-dasharray: 0 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  17.59% { stroke-dasharray: 0 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  63.89%, 71% { stroke-dasharray: 0.82 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { stroke-dasharray: 0 3; stroke-dashoffset: 0; }
}
@keyframes la-timer-off-on-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; }
}
@keyframes la-timer-off-off-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 0; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 1; }
}
@keyframes la-timer-off-jolt {
  0% { transform: none; animation-timing-function: linear; }
  67.59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.22% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-timer-off .la-timer-off__slash, .la-timer-off .la-timer-off__cut, .la-timer-off .la-timer-off__crown, .la-timer-off .la-timer-off__fx-on-hand, .la-timer-off .la-timer-off__fx-dial, .la-timer-off .la-timer-off__fx-dial-time, .la-timer-off .la-timer-off__fx-on, .la-timer-off .la-timer-off__off, .la-timer-off .la-timer-off__jolt { animation: none !important; } }
`

export function TimerOffIcon({ size = 24, animate, className, ...props }: TimerOffIconProps) {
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
      className={`la-timer-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-timer-off-cut-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-timer-off__cut" pathLength={1} stroke="#000" strokeWidth={5.4} d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-timer-off__jolt">
        <path className="la-timer-off__crown" d="M10 2h4" />
        <g className="la-timer-off__off">
          <path d="M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7" />
          <path d="M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 10.2" />
          <path d="M12 12v-2" />
        </g>
        <g className="la-timer-off__fx-on" mask={`url(#la-timer-off-cut-${uid})`}>
          <g className="la-timer-off__fx-dial">
        <circle className="la-timer-off__fx-dial-time" cx="12" cy="14" r="3.65" pathLength={1} strokeWidth={7.3} strokeLinecap="butt" strokeDasharray="0 3" transform="rotate(-90 12 14)" />
      </g>
          <path className="la-timer-off__fx-on-hand" d="M12 14v-4" />
          <circle className="la-timer-off__fx-on-ring" cx="12" cy="14" r="8" />
        </g>
        <path className="la-timer-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default TimerOffIcon
