import type { SVGProps } from 'react'

export interface SquareArrowDownExitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cannon: the arrow is drawn back into the box like a shell, holds a beat, then is fired out through the opening
// to its place and stops dead, while the box recoils 2u the other way and eases home. The arrow's tip sits by the
// frame edge, so it never goes past its rest place.
const css = `
.la-square-arrow-down-exit:hover .la-square-arrow-down-exit__arrow, .la-square-arrow-down-exit.la-on .la-square-arrow-down-exit__arrow { animation: la-square-arrow-down-exit-fire 1s both; }
.la-square-arrow-down-exit:hover .la-square-arrow-down-exit__box, .la-square-arrow-down-exit.la-on .la-square-arrow-down-exit__box { animation: la-square-arrow-down-exit-recoil 1s both; }
@keyframes la-square-arrow-down-exit-fire {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  32%, 42% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  54%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-exit-recoil {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  50%, 60% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-down-exit .la-square-arrow-down-exit__arrow, .la-square-arrow-down-exit .la-square-arrow-down-exit__box { animation: none !important; } }
`

export function SquareArrowDownExitIcon({ size = 24, animate, className, ...props }: SquareArrowDownExitIconProps) {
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
      className={`la-square-arrow-down-exit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-square-arrow-down-exit__box" d="M17.67 21H19a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h1.33" />
      <g className="la-square-arrow-down-exit__arrow">
        <path d="M12 11v10" />
        <path d="m8 17 4 4 4-4" />
      </g>
    </svg>
  )
}

export default SquareArrowDownExitIcon
