import type { SVGProps } from 'react'

export interface PauseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running, then paused: like square-pause, the two bars pump up and down against each other like pistons, one long
// stroke each way, then both stop dead side by side, level: paused. They turn solid as
// they stop, pressed down 1px, and are let go.
const css = `
.la-pause .la-pause__fx-solid { opacity: 0; }
.la-pause:hover .la-pause__fx-solid, .la-pause.la-on .la-pause__fx-solid { animation: la-pause-solid 1s steps(1, end) both; }
.la-pause:hover .la-pause__button, .la-pause.la-on .la-pause__button { animation: la-pause-press 1s both; }
.la-pause:hover .la-pause__left, .la-pause.la-on .la-pause__left { animation: la-pause-left 1s both; }
.la-pause:hover .la-pause__right, .la-pause.la-on .la-pause__right { animation: la-pause-right 1s both; }
@keyframes la-pause-solid {
  0% { opacity: 0; }
  72% { opacity: 1; }
  88%, 100% { opacity: 0; }
}
@keyframes la-pause-press {
  0%, 71.9% { transform: none; animation-timing-function: steps(1, end); }
  72%, 86% { transform: translateY(1px); animation-timing-function: ease-out; }
  97%, 100% { transform: none; }
}
@keyframes la-pause-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(-2px); animation-timing-function: ease-in-out; }
  38% { transform: translateY(2px); animation-timing-function: ease-in-out; }
  60% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  72%, 100% { transform: none; }
}
@keyframes la-pause-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(2px); animation-timing-function: ease-in-out; }
  38% { transform: translateY(-2px); animation-timing-function: ease-in-out; }
  60% { transform: translateY(2px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pause .la-pause__fx-solid, .la-pause .la-pause__button, .la-pause .la-pause__left, .la-pause .la-pause__right { animation: none !important; } }
`

export function PauseIcon({ size = 24, animate, className, ...props }: PauseIconProps) {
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
      className={`la-pause${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-pause__button">
        <rect className="la-pause__right" x="14" y="3" width="5" height="18" rx="1" />
        <rect className="la-pause__left" x="5" y="3" width="5" height="18" rx="1" />
        <path className="la-pause__fx-solid" d="M5 3h5v18H5zM14 3h5v18h-5z" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default PauseIcon
