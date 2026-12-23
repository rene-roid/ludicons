import type { SVGProps } from 'react'

export interface RecycleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Recycled: the three arrows wind back, then chase one another one full turn round the triangle, each passing through the other
// two places, and brake smoothly into their own. The pivot is the centre of the triangle that the three arrow tips make, and the
// loop is drawn in a touch while it turns so its corners stay in the frame.
const css = `
.la-recycle__fit, .la-recycle__chase { transform-box: view-box; transform-origin: 11.89px 13.08px; }
.la-recycle:hover .la-recycle__fit, .la-recycle.la-on .la-recycle__fit { animation: la-recycle-fit 1.15s both; }
.la-recycle:hover .la-recycle__chase, .la-recycle.la-on .la-recycle__chase { animation: la-recycle-chase 1.15s both; }
@keyframes la-recycle-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 58% { transform: translateY(-.6px) scale(.94); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-recycle-chase {
  0% { transform: none; animation-timing-function: ease-in-out; }
  21% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  86% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  86.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-recycle .la-recycle__fit, .la-recycle .la-recycle__chase { animation: none !important; } }
`

export function RecycleIcon({ size = 24, animate, className, ...props }: RecycleIconProps) {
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
      className={`la-recycle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-recycle__fit">
        <g className="la-recycle__chase">
          <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.79 1.79 0 0 1-.004-1.784L7.196 9.5" />
          <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.78 1.78 0 0 0 0-1.775l-1.226-2.12" />
          <path d="m14 16-3 3 3 3" />
          <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
          <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.78 1.78 0 0 1 1.546.888l3.943 6.843" />
          <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
        </g>
      </g>
    </svg>
  )
}

export default RecycleIcon
