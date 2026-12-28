import { type SVGProps } from 'react'

export interface PauseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stop here: the two bars stand open like a gate, and shut to their place in one firm move and stay there. Same
// moves in circle-pause and square-pause.
const css = `
.la-pause:hover .la-pause__left, .la-pause.la-on .la-pause__left { animation: la-pause-left 0.8s both; }
.la-pause:hover .la-pause__right, .la-pause.la-on .la-pause__right { animation: la-pause-right 0.8s both; }
@keyframes la-pause-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 48% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.6, 0, .15, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-pause-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 48% { transform: translateX(3px); animation-timing-function: cubic-bezier(.6, 0, .15, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pause .la-pause__left, .la-pause .la-pause__right { animation: none !important; } }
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
      <rect className="la-pause__right" x="14" y="3" width="5" height="18" rx="1" />
      <rect className="la-pause__left" x="5" y="3" width="5" height="18" rx="1" />
    </svg>
  )
}

export default PauseIcon
