import { type SVGProps, useId } from 'react'

export interface TimerResetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Back to zero: the button is pressed and the hand fills the dial as in timer; then the arrow winds up and races
// once round the ring, and the hand goes with it and wipes the time away. The arrowhead is drawn smaller while it
// travels.
const css = `
.la-timer-reset { overflow: visible; }
.la-timer-reset .la-timer-reset__hand { transform-box: view-box; transform-origin: 12px 14px; }
.la-timer-reset .la-timer-reset__fx-dial { opacity: 0; }
.la-timer-reset .la-timer-reset__arrow { transform-box: view-box; transform-origin: 12px 14px; }
.la-timer-reset .la-timer-reset__head { transform-box: view-box; transform-origin: 4px 17px; }
.la-timer-reset .la-timer-reset__fx-white { opacity: 0; }
.la-timer-reset:hover .la-timer-reset__crown, .la-timer-reset.la-on .la-timer-reset__crown { animation: la-timer-reset-press 1.18s both; }
.la-timer-reset:hover .la-timer-reset__hand, .la-timer-reset.la-on .la-timer-reset__hand { animation: la-timer-reset-run 1.18s both; }
.la-timer-reset:hover .la-timer-reset__fx-dial, .la-timer-reset.la-on .la-timer-reset__fx-dial { animation: la-timer-reset-dial-show 1.18s both; }
.la-timer-reset:hover .la-timer-reset__fx-dial-time, .la-timer-reset.la-on .la-timer-reset__fx-dial-time { animation: la-timer-reset-time 1.18s both; }
.la-timer-reset:hover .la-timer-reset__arrow, .la-timer-reset.la-on .la-timer-reset__arrow { animation: la-timer-reset-round 1.18s both; }
.la-timer-reset:hover .la-timer-reset__head, .la-timer-reset.la-on .la-timer-reset__head { animation: la-timer-reset-head 1.18s both; }
.la-timer-reset:hover .la-timer-reset__hand-ink, .la-timer-reset.la-on .la-timer-reset__hand-ink { animation: la-timer-reset-hand-ink-hide 1.18s both; }
.la-timer-reset:hover .la-timer-reset__fx-white, .la-timer-reset.la-on .la-timer-reset__fx-white { animation: la-timer-reset-white-show 1.18s both; }
@keyframes la-timer-reset-press {
  0% { transform: none; animation-timing-function: linear; }
  2.54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.78% { transform: translate(0px, 1.4px); animation-timing-function: linear; }
  9.32% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.95% { transform: none; animation-timing-function: linear; }
  50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.24% { transform: translate(0px, 1.4px); animation-timing-function: linear; }
  56.78% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.41%, 100% { transform: none; }
}
@keyframes la-timer-reset-run {
  0% { transform: none; animation-timing-function: linear; }
  6.78% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  44.07% { transform: rotate(360deg); animation-timing-function: linear; }
  55.08% { transform: rotate(360deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  94.92% { transform: rotate(719.64deg); animation-timing-function: steps(1, end); }
  95.08%, 100% { transform: none; }
}
@keyframes la-timer-reset-dial-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; animation-timing-function: steps(1, end); }
  95.17%, 100% { opacity: 0; }
}
@keyframes la-timer-reset-time {
  0% { stroke-dasharray: 0 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  6.78% { stroke-dasharray: 0 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  44.07% { stroke-dasharray: 1.02 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  55.08% { stroke-dasharray: 1.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  94.92% { stroke-dasharray: 1.02 3; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  95.08%, 100% { stroke-dasharray: 1.02 3; stroke-dashoffset: -1.02; }
}
@keyframes la-timer-reset-round {
  0% { transform: none; animation-timing-function: linear; }
  42.37% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.08% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  94.92% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  95.08%, 100% { transform: none; }
}
@keyframes la-timer-reset-head {
  0% { transform: none; animation-timing-function: linear; }
  42.37% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.08% { transform: scale(0.68); animation-timing-function: linear; }
  77.97% { transform: scale(0.68); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.37%, 100% { transform: none; }
}
@keyframes la-timer-reset-hand-ink-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  44.07% { opacity: 0; animation-timing-function: steps(1, end); }
  55.08%, 100% { opacity: 1; }
}
@keyframes la-timer-reset-white-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44.07% { opacity: 1; animation-timing-function: steps(1, end); }
  55.08%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-timer-reset .la-timer-reset__crown, .la-timer-reset .la-timer-reset__hand, .la-timer-reset .la-timer-reset__fx-dial, .la-timer-reset .la-timer-reset__fx-dial-time, .la-timer-reset .la-timer-reset__arrow, .la-timer-reset .la-timer-reset__head, .la-timer-reset .la-timer-reset__hand-ink, .la-timer-reset .la-timer-reset__fx-white { animation: none !important; } }
`

export function TimerResetIcon({ size = 24, animate, className, ...props }: TimerResetIconProps) {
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
      className={`la-timer-reset${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-timer-reset-dial-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-timer-reset__fx-white" stroke="#000" d="M12 14v-4" />
          <g className="la-timer-reset__arrow">
            <path className="la-timer-reset__head" stroke="#000" strokeWidth={5} d="M9 17H4v5" />
          </g>
        </mask>
      </defs>
      <path className="la-timer-reset__crown" d="M10 2h4" />
      <g mask={`url(#la-timer-reset-dial-${uid})`}>
        <g className="la-timer-reset__fx-dial">
        <circle className="la-timer-reset__fx-dial-time" cx="12" cy="14" r="3.65" pathLength={1} strokeWidth={7.3} strokeLinecap="butt" strokeDasharray="0 3" transform="rotate(-90 12 14)" />
      </g>
      </g>
      <g className="la-timer-reset__hand-ink">
        <path className="la-timer-reset__hand" d="M12 14v-4" />
      </g>
      <g className="la-timer-reset__arrow">
        <path d="M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14L4 17.6" />
        <path className="la-timer-reset__head" d="M9 17H4v5" />
      </g>
    </svg>
  )
}

export default TimerResetIcon
