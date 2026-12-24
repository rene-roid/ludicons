import { type SVGProps, useId } from 'react'

export interface TimerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Set and ring: the button on top is pressed, the hand sweeps once round and fills the dial with the time gone by.
// Full: it rings, a white hand on a solid face, shaking with sound; another press and the hand wipes it clean (base
// of timer-*).
const css = `
.la-timer .la-timer__hand { transform-box: view-box; transform-origin: 12px 14px; }
.la-timer .la-timer__fx-dial { opacity: 0; }
.la-timer .la-timer__all { transform-box: view-box; transform-origin: 12px 14px; }
.la-timer .la-timer__fx-white { opacity: 0; }
.la-timer .la-timer__fx-ding { opacity: 0; }
.la-timer:hover .la-timer__crown, .la-timer.la-on .la-timer__crown { animation: la-timer-press 1.2s both; }
.la-timer:hover .la-timer__hand, .la-timer.la-on .la-timer__hand { animation: la-timer-run 1.2s both; }
.la-timer:hover .la-timer__fx-dial, .la-timer.la-on .la-timer__fx-dial { animation: la-timer-dial-show 1.2s both; }
.la-timer:hover .la-timer__fx-dial-time, .la-timer.la-on .la-timer__fx-dial-time { animation: la-timer-time 1.2s both; }
.la-timer:hover .la-timer__all, .la-timer.la-on .la-timer__all { animation: la-timer-ring 1.2s both; }
.la-timer:hover .la-timer__hand-ink, .la-timer.la-on .la-timer__hand-ink { animation: la-timer-hand-ink-hide 1.2s both; }
.la-timer:hover .la-timer__fx-white, .la-timer.la-on .la-timer__fx-white { animation: la-timer-white-show 1.2s both; }
.la-timer:hover .la-timer__fx-ding, .la-timer.la-on .la-timer__fx-ding { animation: la-timer-ding-show 1.2s both; }
@keyframes la-timer-press {
  0% { transform: none; animation-timing-function: linear; }
  2.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.67% { transform: translate(0px, 1.4px); animation-timing-function: linear; }
  9.17% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: none; animation-timing-function: linear; }
  70.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75% { transform: translate(0px, 1.4px); animation-timing-function: linear; }
  77.5% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-timer-run {
  0% { transform: none; animation-timing-function: linear; }
  6.67% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  46.67% { transform: rotate(360deg); animation-timing-function: linear; }
  75% { transform: rotate(360deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  95% { transform: rotate(719.64deg); animation-timing-function: steps(1, end); }
  95.17%, 100% { transform: none; }
}
@keyframes la-timer-dial-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; animation-timing-function: steps(1, end); }
  95.25%, 100% { opacity: 0; }
}
@keyframes la-timer-time {
  0% { stroke-dasharray: 0 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  6.67% { stroke-dasharray: 0 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  46.67% { stroke-dasharray: 1.02 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  75% { stroke-dasharray: 1.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  95% { stroke-dasharray: 1.02 3; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  95.17%, 100% { stroke-dasharray: 1.02 3; stroke-dashoffset: -1.02; }
}
@keyframes la-timer-ring {
  0% { transform: none; animation-timing-function: linear; }
  46.67% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.17% { transform: translate(-0.7px, 0px) rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  53.17% { transform: translate(0.7px, 0px) rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57.17% { transform: translate(-0.7px, 0px) rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.17% { transform: translate(0.7px, 0px) rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  65.17% { transform: translate(-0.7px, 0px) rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.17% { transform: translate(0.7px, 0px) rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70.83%, 100% { transform: none; }
}
@keyframes la-timer-hand-ink-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  46.67% { opacity: 0; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 1; }
}
@keyframes la-timer-white-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 0; }
}
@keyframes la-timer-ding-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  47.92% { opacity: 1; animation-timing-function: steps(1, end); }
  55.42% { opacity: 0; animation-timing-function: steps(1, end); }
  57.92% { opacity: 1; animation-timing-function: steps(1, end); }
  65.42% { opacity: 0; animation-timing-function: steps(1, end); }
  67.08% { opacity: 1; animation-timing-function: steps(1, end); }
  71.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-timer .la-timer__crown, .la-timer .la-timer__hand, .la-timer .la-timer__fx-dial, .la-timer .la-timer__fx-dial-time, .la-timer .la-timer__all, .la-timer .la-timer__hand-ink, .la-timer .la-timer__fx-white, .la-timer .la-timer__fx-ding { animation: none !important; } }
`

export function TimerIcon({ size = 24, animate, className, ...props }: TimerIconProps) {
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
      className={`la-timer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-timer-hand-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-timer__fx-white" stroke="#000" d="m12 14 3-3" />
        </mask>
      </defs>
      <g className="la-timer__all">
        <line className="la-timer__crown" x1="10" x2="14" y1="2" y2="2" />
        <g mask={`url(#la-timer-hand-${uid})`}>
          <g className="la-timer__fx-dial">
        <circle className="la-timer__fx-dial-time" cx="12" cy="14" r="3.65" pathLength={1} strokeWidth={7.3} strokeLinecap="butt" strokeDasharray="0 3" transform="rotate(-45 12 14)" />
      </g>
        </g>
        <g className="la-timer__hand-ink">
          <line className="la-timer__hand" x1="12" x2="15" y1="14" y2="11" />
        </g>
        <circle cx="12" cy="14" r="8" />
      </g>
      <path className="la-timer__fx-ding" d="M2.8 6.3A12 12 0 0 1 6.4 3.4M21.2 6.3A12 12 0 0 0 17.6 3.4" />
    </svg>
  )
}

export default TimerIcon
