import { type SVGProps } from 'react'

export interface RouteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// From here to there: the road is wound in to the start, which fills up; then it runs out again round both bends,
// the destination fills as it arrives, and opens up again.
const css = `
.la-route .la-route__fx-start, .la-route .la-route__fx-goal { transform: scale(0); transform-box: view-box; }
.la-route .la-route__fx-start { transform-origin: 6px 5px; }
.la-route .la-route__fx-goal { transform-origin: 18px 19px; }
.la-route:hover .la-route__road, .la-route.la-on .la-route__road { animation: la-route-road 1.08s both; }
.la-route:hover .la-route__fx-start, .la-route.la-on .la-route__fx-start { animation: la-route-fx-start 1.08s both; }
.la-route:hover .la-route__fx-goal, .la-route.la-on .la-route__fx-goal { animation: la-route-fx-goal 1.08s both; }
@keyframes la-route-road {
  0% { stroke-dasharray: 1.02 2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  27.78%, 32.41% { stroke-dasharray: .002 2; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  65.74%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-route-fx-start {
  0%, 13.89% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.7%, 33.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 100% { transform: scale(0); }
}
@keyframes la-route-fx-goal {
  0%, 55.56% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  68.52%, 75% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.22%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-route .la-route__road, .la-route .la-route__fx-start, .la-route .la-route__fx-goal { animation: none !important; } }
`

export function RouteIcon({ size = 24, animate, className, ...props }: RouteIconProps) {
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
      className={`la-route${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-route__road" pathLength={1} d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15" />
      <circle cx="18" cy="19" r="3" />
      <circle cx="6" cy="5" r="3" />
      <circle className="la-route__fx-start" cx="6" cy="5" r="3" fill="currentColor" stroke="none" />
      <circle className="la-route__fx-goal" cx="18" cy="19" r="3" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default RouteIcon
