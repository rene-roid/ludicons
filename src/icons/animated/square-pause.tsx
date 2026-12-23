import type { SVGProps } from 'react'

export interface SquarePauseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running, then paused: the two bars pump up and down against each other like pistons, one long stroke each way, then
// the pause button goes down 1px and both stop dead side by side, level: paused. The button comes back up.
const css = `
.la-square-pause:hover .la-square-pause__button, .la-square-pause.la-on .la-square-pause__button { animation: la-square-pause-press 1s both; }
@keyframes la-square-pause-press {
  0%, 71.9% { transform: none; animation-timing-function: steps(1, end); }
  72%, 82% { transform: translateY(1px); animation-timing-function: ease-out; }
  94%, 100% { transform: none; }
}
.la-square-pause:hover .la-square-pause__left, .la-square-pause.la-on .la-square-pause__left { animation: la-square-pause-left 1s both; }
.la-square-pause:hover .la-square-pause__right, .la-square-pause.la-on .la-square-pause__right { animation: la-square-pause-right 1s both; }
@keyframes la-square-pause-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(-3px); animation-timing-function: ease-in-out; }
  38% { transform: translateY(3px); animation-timing-function: ease-in-out; }
  60% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  72%, 100% { transform: none; }
}
@keyframes la-square-pause-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(3px); animation-timing-function: ease-in-out; }
  38% { transform: translateY(-3px); animation-timing-function: ease-in-out; }
  60% { transform: translateY(3px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-pause .la-square-pause__button, .la-square-pause .la-square-pause__left, .la-square-pause .la-square-pause__right { animation: none !important; } }
`

export function SquarePauseIcon({ size = 24, animate, className, ...props }: SquarePauseIconProps) {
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
      className={`la-square-pause${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-pause__button">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <line className="la-square-pause__left" x1="10" x2="10" y1="15" y2="9" />
        <line className="la-square-pause__right" x1="14" x2="14" y1="15" y2="9" />
      </g>
    </svg>
  )
}

export default SquarePauseIcon
