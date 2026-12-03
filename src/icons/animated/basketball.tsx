import type { SVGProps } from 'react'

export interface BasketballIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dribbled: the ball is scooped up into the hand, then slapped down so it squashes flat against the floor,
// springs back up stretched into the hand and is slapped down again, softer, the seams rolling with each bounce,
// before it settles round.
const css = `
.la-basketball__ball { transform-box: view-box; transform-origin: 12px 23px; }
.la-basketball__seams { transform-box: fill-box; transform-origin: center; }
.la-basketball:hover .la-basketball__ball, .la-basketball.la-on .la-basketball__ball { animation: la-basketball-dribble 1.1s both; }
.la-basketball:hover .la-basketball__seams, .la-basketball.la-on .la-basketball__seams { animation: la-basketball-roll 1.1s ease-in-out both; }
@keyframes la-basketball-dribble {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16% { transform: translateY(-3px) scale(.86); animation-timing-function: ease-in-out; }
  22% { transform: translateY(-3.2px) scale(.87, .85); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  29% { transform: translateY(-.6px) scale(.8, .92); animation-timing-function: linear; }
  32% { transform: scale(1.02, .66); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: translateY(-3px) scale(.82, .92); animation-timing-function: ease-out; }
  48% { transform: translateY(-3.2px) scale(.87, .85); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  55% { transform: translateY(-.5px) scale(.82, .92); animation-timing-function: linear; }
  58% { transform: scale(1, .74); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { transform: translateY(-1.6px) scale(.9, .96); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  77% { transform: scale(1.03, .92); animation-timing-function: ease-out; }
  87% { transform: scale(.99, 1.01); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-basketball-roll {
  0% { transform: none; }
  22% { transform: rotate(28deg); }
  32% { transform: rotate(-22deg); }
  48% { transform: rotate(24deg); }
  58% { transform: rotate(-16deg); }
  77% { transform: rotate(6deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-basketball .la-basketball__ball, .la-basketball .la-basketball__seams { animation: none !important; } }
`

export function BasketballIcon({ size = 24, animate, className, ...props }: BasketballIconProps) {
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
      className={`la-basketball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-basketball__ball">
        <g className="la-basketball__seams">
          <path d="M19 4.9 5 19.1" />
          <path d="M2 12A10 10 0 0 0 12 2" />
          <path d="M22 12a10 10 0 0 0-10 10" />
          <path d="m5 4.9 14 14.2" />
        </g>
        <circle cx="12" cy="12" r="10" />
      </g>
    </svg>
  )
}

export default BasketballIcon
