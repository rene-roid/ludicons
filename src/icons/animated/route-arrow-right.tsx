import type { SVGProps } from 'react'

export interface RouteArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The whole way in one go: the arrow is wound back along the route, round both bends, right up to the start, which gives under
// the pull; then it is let go and races all the way through the bends to where it points, with its road unrolling behind it.
// The head steers with offset-path, folding in a little for the bends, and the road is cut to it by dash.
const css = `
.la-route-arrow-right .la-route-arrow-right__head { offset-path: path('M9 5H17.5A3.5 3.5 0 0 1 17.5 12H6.5A3.5 3.5 0 0 0 6.5 19H22.4'); offset-rotate: auto; offset-anchor: 21px 19px; offset-distance: 55.99px; transform-box: view-box; transform-origin: 21px 19px; }
.la-route-arrow-right .la-route-arrow-right__barbs { transform-box: view-box; transform-origin: 21px 19px; }
.la-route-arrow-right .la-route-arrow-right__fx-road { opacity: 0; }
.la-route-arrow-right:hover .la-route-arrow-right__head, .la-route-arrow-right.la-on .la-route-arrow-right__head { animation: la-route-arrow-right-ride 1.1s both; }
.la-route-arrow-right:hover .la-route-arrow-right__barbs, .la-route-arrow-right.la-on .la-route-arrow-right__barbs { animation: la-route-arrow-right-fold 1.1s both; }
.la-route-arrow-right:hover .la-route-arrow-right__road, .la-route-arrow-right.la-on .la-route-arrow-right__road { animation: la-route-arrow-right-gone 1.1s both; }
.la-route-arrow-right:hover .la-route-arrow-right__fx-road, .la-route-arrow-right.la-on .la-route-arrow-right__fx-road { animation: la-route-arrow-right-unroll 1.1s both; }
.la-route-arrow-right:hover .la-route-arrow-right__start, .la-route-arrow-right.la-on .la-route-arrow-right__start { animation: la-route-arrow-right-pull 1.1s both; }
@keyframes la-route-arrow-right-ride {
  0%, 1.82% { offset-distance: 55.99px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  35.45%, 41.82% { offset-distance: 4.8px; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  75.45% { offset-distance: 57.19px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.27%, 100% { offset-distance: 55.99px; }
}
@keyframes la-route-arrow-right-fold {
  0%, 1.82% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.09%, 24.09% { transform: scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.82%, 44.55% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.91%, 71.36% { transform: scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-route-arrow-right-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .91% { opacity: 0; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 1; }
}
@keyframes la-route-arrow-right-unroll {
  0% { opacity: 0; stroke-dasharray: 55.99 99; animation-timing-function: steps(1, end); }
  1.82% { opacity: 1; stroke-dasharray: 55.99 99; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  35.45%, 41.82% { opacity: 1; stroke-dasharray: 4.8 99; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  75.45% { opacity: 1; stroke-dasharray: 57.19 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.27% { opacity: 1; stroke-dasharray: 55.99 99; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 0; stroke-dasharray: 55.99 99; }
}
@keyframes la-route-arrow-right-pull {
  0%, 25.45% { fill: none; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.45% { fill: none; transform: translateX(-1.8px); animation-timing-function: steps(1, end); }
  35.55% { fill: currentColor; transform: translateX(-1.8px); animation-timing-function: linear; }
  41.82% { fill: currentColor; transform: translateX(-1.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.55% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  58.18%, 100% { fill: none; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-route-arrow-right .la-route-arrow-right__head, .la-route-arrow-right .la-route-arrow-right__barbs, .la-route-arrow-right .la-route-arrow-right__road, .la-route-arrow-right .la-route-arrow-right__fx-road, .la-route-arrow-right .la-route-arrow-right__start { animation: none !important; } }
`

export function RouteArrowRightIcon({ size = 24, animate, className, ...props }: RouteArrowRightIconProps) {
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
      className={`la-route-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-route-arrow-right__head">
        <path className="la-route-arrow-right__barbs" d="m18 22 3-3-3-3" />
      </g>
      <path className="la-route-arrow-right__road" d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H21" />
      <path className="la-route-arrow-right__fx-road" d="M9 5h8.5a3.5 3.5 0 0 1 0 7h-11a3.5 3.5 0 0 0 0 7H22.4" />
      <circle className="la-route-arrow-right__start" cx="6" cy="5" r="3" />
    </svg>
  )
}

export default RouteArrowRightIcon
