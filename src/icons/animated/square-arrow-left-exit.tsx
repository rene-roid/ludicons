import type { SVGProps } from 'react'

export interface SquareArrowLeftExitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cannon: the arrow is drawn back into the box like a shell, holds a beat, then is fired out through the opening
// to its place and stops dead, while the box recoils 2u the other way and eases home. The arrow's tip sits by the
// frame edge, so it never goes past its rest place.
const css = `
.la-square-arrow-left-exit:hover .la-square-arrow-left-exit__arrow, .la-square-arrow-left-exit.la-on .la-square-arrow-left-exit__arrow { animation: la-square-arrow-left-exit-fire 1s both; }
.la-square-arrow-left-exit:hover .la-square-arrow-left-exit__box, .la-square-arrow-left-exit.la-on .la-square-arrow-left-exit__box { animation: la-square-arrow-left-exit-recoil 1s both; }
@keyframes la-square-arrow-left-exit-fire {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  32%, 42% { transform: translateX(5px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  54%, 100% { transform: none; }
}
@keyframes la-square-arrow-left-exit-recoil {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  50%, 60% { transform: translateX(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-left-exit .la-square-arrow-left-exit__arrow, .la-square-arrow-left-exit .la-square-arrow-left-exit__box { animation: none !important; } }
`

export function SquareArrowLeftExitIcon({ size = 24, animate, className, ...props }: SquareArrowLeftExitIconProps) {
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
      className={`la-square-arrow-left-exit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-square-arrow-left-exit__box" d="M3 17.67V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v1.33" />
      <g className="la-square-arrow-left-exit__arrow">
        <path d="M13 12H3" />
        <path d="m7 8-4 4 4 4" />
      </g>
    </svg>
  )
}

export default SquareArrowLeftExitIcon
