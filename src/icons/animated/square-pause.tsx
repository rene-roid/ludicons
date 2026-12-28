import { type SVGProps } from 'react'

export interface SquarePauseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stop here: the two bars stand open like a gate, and shut to their place in one firm move and stay there. As
// in pause.
const css = `
.la-square-pause:hover .la-square-pause__left, .la-square-pause.la-on .la-square-pause__left { animation: la-square-pause-left 0.8s both; }
.la-square-pause:hover .la-square-pause__right, .la-square-pause.la-on .la-square-pause__right { animation: la-square-pause-right 0.8s both; }
@keyframes la-square-pause-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 48% { transform: translateX(-3.5px); animation-timing-function: cubic-bezier(.6, 0, .15, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-square-pause-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 48% { transform: translateX(3.5px); animation-timing-function: cubic-bezier(.6, 0, .15, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-pause .la-square-pause__left, .la-square-pause .la-square-pause__right { animation: none !important; } }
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
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <line className="la-square-pause__left" x1="10" x2="10" y1="15" y2="9" />
      <line className="la-square-pause__right" x1="14" x2="14" y1="15" y2="9" />
    </svg>
  )
}

export default SquarePauseIcon
