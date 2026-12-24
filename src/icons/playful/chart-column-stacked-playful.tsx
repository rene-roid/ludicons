import { type SVGProps, useId } from 'react'

export interface ChartColumnStackedPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Linked pistons, like chart-column-big: a heavy ball drops onto the first stack and squeezes both its parts
// together, which pushes the other stack up; it is thrown over to the tall one, squeezes that so the first
// stretches up, and is thrown down off the end while both even out again.
const css = `
.la-chart-column-stacked-playful .la-chart-column-stacked-playful__fx-cols, .la-chart-column-stacked-playful .la-chart-column-stacked-playful__fx-ball { opacity: 0; }
.la-chart-column-stacked-playful .la-chart-column-stacked-playful__fx-ball-dot { transform-box: fill-box; transform-origin: center; }
.la-chart-column-stacked-playful:hover .la-chart-column-stacked-playful__real, .la-chart-column-stacked-playful.la-on .la-chart-column-stacked-playful__real { animation: la-chart-column-stacked-playful-real 1.24s both; }
.la-chart-column-stacked-playful:hover .la-chart-column-stacked-playful__fx-cols, .la-chart-column-stacked-playful.la-on .la-chart-column-stacked-playful__fx-cols { animation: la-chart-column-stacked-playful-cols 1.24s both; }
.la-chart-column-stacked-playful:hover .la-chart-column-stacked-playful__top-a, .la-chart-column-stacked-playful.la-on .la-chart-column-stacked-playful__top-a { animation: la-chart-column-stacked-playful-top-a 1.24s both; }
.la-chart-column-stacked-playful:hover .la-chart-column-stacked-playful__div-a, .la-chart-column-stacked-playful.la-on .la-chart-column-stacked-playful__div-a { animation: la-chart-column-stacked-playful-div-a 1.24s both; }
.la-chart-column-stacked-playful:hover .la-chart-column-stacked-playful__top-b, .la-chart-column-stacked-playful.la-on .la-chart-column-stacked-playful__top-b { animation: la-chart-column-stacked-playful-top-b 1.24s both; }
.la-chart-column-stacked-playful:hover .la-chart-column-stacked-playful__div-b, .la-chart-column-stacked-playful.la-on .la-chart-column-stacked-playful__div-b { animation: la-chart-column-stacked-playful-div-b 1.24s both; }
.la-chart-column-stacked-playful:hover .la-chart-column-stacked-playful__fx-ball, .la-chart-column-stacked-playful.la-on .la-chart-column-stacked-playful__fx-ball { animation: la-chart-column-stacked-playful-ball 1.24s both; }
.la-chart-column-stacked-playful:hover .la-chart-column-stacked-playful__fx-ball-x, .la-chart-column-stacked-playful.la-on .la-chart-column-stacked-playful__fx-ball-x { animation: la-chart-column-stacked-playful-ball-x 1.24s both; }
.la-chart-column-stacked-playful:hover .la-chart-column-stacked-playful__fx-ball-y, .la-chart-column-stacked-playful.la-on .la-chart-column-stacked-playful__fx-ball-y { animation: la-chart-column-stacked-playful-ball-y 1.24s both; }
.la-chart-column-stacked-playful:hover .la-chart-column-stacked-playful__fx-ball-dot, .la-chart-column-stacked-playful.la-on .la-chart-column-stacked-playful__fx-ball-dot { animation: la-chart-column-stacked-playful-ball-dot 1.24s both; }
@keyframes la-chart-column-stacked-playful-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.61% { opacity: 0; animation-timing-function: steps(1, end); }
  85.48%, 100% { opacity: 1; }
}
@keyframes la-chart-column-stacked-playful-cols {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.61% { opacity: 1; animation-timing-function: steps(1, end); }
  85.48%, 100% { opacity: 0; }
}
@keyframes la-chart-column-stacked-playful-top-a {
  0%, 4.84% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  13.71% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.77%, 26.61% { transform: translateY(4.2px); animation-timing-function: cubic-bezier(.5, 0, .8, .8); }
  32.26% { transform: translateY(0.6px); animation-timing-function: cubic-bezier(.2, .6, .5, 1); }
  45.16% { transform: translateY(-0.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.23%, 58.06% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  77.42%, 100% { transform: none; }
}
@keyframes la-chart-column-stacked-playful-div-a {
  0%, 4.84% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  13.71% { transform: translateY(0.62px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.77%, 26.61% { transform: translateY(1.87px); animation-timing-function: cubic-bezier(.5, 0, .8, .8); }
  32.26% { transform: translateY(0.27px); animation-timing-function: cubic-bezier(.2, .6, .5, 1); }
  45.16% { transform: translateY(-0.27px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.23%, 58.06% { transform: translateY(-1.11px); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  77.42%, 100% { transform: none; }
}
@keyframes la-chart-column-stacked-playful-top-b {
  0%, 4.84% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  13.71% { transform: translateY(-0.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.77%, 26.61% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  45.16% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.23%, 58.06% { transform: translateY(5.4px); animation-timing-function: cubic-bezier(.5, 0, .8, .8); }
  63.71%, 70.97% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.87%, 100% { transform: none; }
}
@keyframes la-chart-column-stacked-playful-div-b {
  0%, 4.84% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  13.71% { transform: translateY(-0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.77%, 26.61% { transform: translateY(-1.07px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  45.16% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.23%, 58.06% { transform: translateY(3.6px); animation-timing-function: cubic-bezier(.5, 0, .8, .8); }
  63.71%, 70.97% { transform: translateY(1.07px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.87%, 100% { transform: none; }
}
@keyframes la-chart-column-stacked-playful-ball {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.42% { opacity: 1; animation-timing-function: steps(1, end); }
  95.16%, 100% { opacity: 0; }
}
@keyframes la-chart-column-stacked-playful-ball-x {
  0%, 32.26% { transform: translateX(9px); animation-timing-function: linear; }
  45.16%, 63.71% { transform: translateX(17px); animation-timing-function: cubic-bezier(.3, .4, .6, 1); }
  71.77% { transform: translateX(21.9px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chart-column-stacked-playful-ball-y {
  0%, 4.03% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  13.71% { transform: translateY(6.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.77%, 26.61% { transform: translateY(9.3px); animation-timing-function: cubic-bezier(.5, 0, .8, .8); }
  32.26% { transform: translateY(5.7px); animation-timing-function: cubic-bezier(.2, .5, .45, 1); }
  38.71% { transform: translateY(2.1px); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  45.16% { transform: translateY(3.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.23%, 58.06% { transform: translateY(7.5px); animation-timing-function: cubic-bezier(.5, 0, .8, .8); }
  63.71% { transform: translateY(3.7px); animation-timing-function: cubic-bezier(.2, .5, .45, 1); }
  68.15% { transform: translateY(2.1px); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  83.87% { transform: translateY(18.1px); animation-timing-function: cubic-bezier(.2, .5, .45, 1); }
  87.9% { transform: translateY(16.9px); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  91.94% { transform: translateY(18.1px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chart-column-stacked-playful-ball-dot {
  0%, 2.42% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.06%, 89.52% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.16% { transform: scale(.2); animation-timing-function: steps(1, end); }
  95.32%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-column-stacked-playful .la-chart-column-stacked-playful__real, .la-chart-column-stacked-playful .la-chart-column-stacked-playful__fx-cols, .la-chart-column-stacked-playful .la-chart-column-stacked-playful__top-a, .la-chart-column-stacked-playful .la-chart-column-stacked-playful__div-a, .la-chart-column-stacked-playful .la-chart-column-stacked-playful__top-b, .la-chart-column-stacked-playful .la-chart-column-stacked-playful__div-b, .la-chart-column-stacked-playful .la-chart-column-stacked-playful__fx-ball, .la-chart-column-stacked-playful .la-chart-column-stacked-playful__fx-ball-x, .la-chart-column-stacked-playful .la-chart-column-stacked-playful__fx-ball-y, .la-chart-column-stacked-playful .la-chart-column-stacked-playful__fx-ball-dot { animation: none !important; } }
`

export function ChartColumnStackedPlayfulIcon({ size = 24, animate, className, ...props }: ChartColumnStackedPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-chart-column-stacked-playful-floor-${uid}`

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
      className={`la-chart-column-stacked-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={floorId}>
          <path d="M4 0h18v16.5H4z" />
        </clipPath>
      </defs>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <g className="la-chart-column-stacked-playful__real">
        <path d="M11 13H7" />
        <path d="M19 9h-4" />
        <rect x="15" y="5" width="4" height="12" rx="1" />
        <rect x="7" y="8" width="4" height="9" rx="1" />
      </g>
      <g className="la-chart-column-stacked-playful__fx-cols">
        <g clipPath={`url(#${floorId})`}>
          <path className="la-chart-column-stacked-playful__fx-cols-in la-chart-column-stacked-playful__top-a" d="M7 24V9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V24" />
          <path className="la-chart-column-stacked-playful__fx-cols-in la-chart-column-stacked-playful__div-a" d="M7 13h4" />
          <path className="la-chart-column-stacked-playful__fx-cols-in la-chart-column-stacked-playful__top-b" d="M15 24V6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V24" />
          <path className="la-chart-column-stacked-playful__fx-cols-in la-chart-column-stacked-playful__div-b" d="M15 9h4" />
        </g>
        <path className="la-chart-column-stacked-playful__fx-cols-in" d="M7 16a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1" />
        <path className="la-chart-column-stacked-playful__fx-cols-in" d="M15 16a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1" />
      </g>
      <g className="la-chart-column-stacked-playful__fx-ball">
        <g className="la-chart-column-stacked-playful__fx-ball-x">
          <g className="la-chart-column-stacked-playful__fx-ball-y">
            <circle className="la-chart-column-stacked-playful__fx-ball-dot" cx="0" cy="0" r="1.9" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ChartColumnStackedPlayfulIcon
