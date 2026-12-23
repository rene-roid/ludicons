import type { SVGProps } from 'react'

export interface CirclePauseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running, then paused: the two bars pump up and down against each other like pistons, one long stroke each way, then
// the round button goes down 1px and both stop dead side by side, level: paused. The button comes back up.
const css = `
.la-circle-pause:hover .la-circle-pause__button, .la-circle-pause.la-on .la-circle-pause__button { animation: la-circle-pause-press 1s both; }
@keyframes la-circle-pause-press {
  0%, 71.9% { transform: none; animation-timing-function: steps(1, end); }
  72%, 82% { transform: translateY(1px); animation-timing-function: ease-out; }
  94%, 100% { transform: none; }
}
.la-circle-pause:hover .la-circle-pause__left, .la-circle-pause.la-on .la-circle-pause__left { animation: la-circle-pause-left 1s both; }
.la-circle-pause:hover .la-circle-pause__right, .la-circle-pause.la-on .la-circle-pause__right { animation: la-circle-pause-right 1s both; }
@keyframes la-circle-pause-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(-3px); animation-timing-function: ease-in-out; }
  38% { transform: translateY(3px); animation-timing-function: ease-in-out; }
  60% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  72%, 100% { transform: none; }
}
@keyframes la-circle-pause-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(3px); animation-timing-function: ease-in-out; }
  38% { transform: translateY(-3px); animation-timing-function: ease-in-out; }
  60% { transform: translateY(3px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-pause .la-circle-pause__button, .la-circle-pause .la-circle-pause__left, .la-circle-pause .la-circle-pause__right { animation: none !important; } }
`

export function CirclePauseIcon({ size = 24, animate, className, ...props }: CirclePauseIconProps) {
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
      className={`la-circle-pause${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-pause__button">
        <circle cx="12" cy="12" r="10" />
        <line className="la-circle-pause__left" x1="10" x2="10" y1="15" y2="9" />
        <line className="la-circle-pause__right" x1="14" x2="14" y1="15" y2="9" />
      </g>
    </svg>
  )
}

export default CirclePauseIcon
