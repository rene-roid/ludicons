import { type SVGProps } from 'react'

export interface CirclePauseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running, then paused: the two bars pump up and down against each other, one long stroke each way, slow down and
// come to rest side by side, level.
const css = `
.la-circle-pause:hover .la-circle-pause__left, .la-circle-pause.la-on .la-circle-pause__left { animation: la-circle-pause-left 0.88s both; }
.la-circle-pause:hover .la-circle-pause__right, .la-circle-pause.la-on .la-circle-pause__right { animation: la-circle-pause-right 0.88s both; }
@keyframes la-circle-pause-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19.32% { transform: translate(0px, -3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50% { transform: translate(0px, 3px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95.45%, 100% { transform: none; }
}
@keyframes la-circle-pause-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19.32% { transform: translate(0px, 3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50% { transform: translate(0px, -3px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95.45%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-pause .la-circle-pause__left, .la-circle-pause .la-circle-pause__right { animation: none !important; } }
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
      <circle cx="12" cy="12" r="10" />
      <line className="la-circle-pause__left" x1="10" x2="10" y1="15" y2="9" />
      <line className="la-circle-pause__right" x1="14" x2="14" y1="15" y2="9" />
    </svg>
  )
}

export default CirclePauseIcon
