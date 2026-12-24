import { type SVGProps } from 'react'

export interface AstroidIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// How the curve is made: a small circle rolls once round the inside of the star's outer circle, and the point it carries
// draws the four-pointed curve behind it, while the old line is wiped away ahead of it.
const css = `
.la-astroid .la-astroid__roll { transform-box: view-box; transform-origin: 12px 12px;; }
.la-astroid .la-astroid__fx-wheel { opacity: 0; transform-box: view-box; transform-origin: 12px 22px;; }
.la-astroid:hover .la-astroid__curve, .la-astroid.la-on .la-astroid__curve { animation: la-astroid-curve 1.15s both; }
.la-astroid:hover .la-astroid__roll, .la-astroid.la-on .la-astroid__roll { animation: la-astroid-roll 1.15s both; }
.la-astroid:hover .la-astroid__fx-wheel, .la-astroid.la-on .la-astroid__fx-wheel { animation: la-astroid-wheel 1.15s both; }
@keyframes la-astroid-curve {
  0% { stroke-dasharray: 0.000 0.000 1.05 2; animation-timing-function: linear; }
  4% { stroke-dasharray: 0.000 0.000 1.05 2; animation-timing-function: linear; }
  14% { stroke-dasharray: 0.000 0.250 1.05 2; animation-timing-function: linear; }
  19.83% { stroke-dasharray: 0.062 0.363 1.05 2; animation-timing-function: linear; }
  25.67% { stroke-dasharray: 0.187 0.391 1.05 2; animation-timing-function: linear; }
  31.5% { stroke-dasharray: 0.250 0.427 1.05 2; animation-timing-function: linear; }
  37.33% { stroke-dasharray: 0.312 0.463 1.05 2; animation-timing-function: linear; }
  43.17% { stroke-dasharray: 0.438 0.422 1.05 2; animation-timing-function: linear; }
  49% { stroke-dasharray: 0.500 0.432 1.05 2; animation-timing-function: linear; }
  54.83% { stroke-dasharray: 0.562 0.443 1.05 2; animation-timing-function: linear; }
  60.67% { stroke-dasharray: 0.687 0.333 1.05 2; animation-timing-function: linear; }
  66.5% { stroke-dasharray: 0.750 0.270 1.05 2; animation-timing-function: linear; }
  72.33% { stroke-dasharray: 0.813 0.207 1.05 2; animation-timing-function: linear; }
  78.17% { stroke-dasharray: 0.938 0.083 1.05 2; animation-timing-function: linear; }
  84%, 100% { stroke-dasharray: 1.05 0 1.05 2; }
}
@keyframes la-astroid-roll {
  0%, 14% { transform: none; animation-timing-function: linear; }
  84%, 95% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  95.1%, 100% { transform: none; }
}
@keyframes la-astroid-wheel {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; transform: none; animation-timing-function: linear; }
  74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-astroid .la-astroid__curve, .la-astroid .la-astroid__roll, .la-astroid .la-astroid__fx-wheel { animation: none !important; } }
`

export function AstroidIcon({ size = 24, animate, className, ...props }: AstroidIconProps) {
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
      className={`la-astroid${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path
        className="la-astroid__curve"
        pathLength={1}
        d="M12.983 21.186a1 1 0 0 1-1.966 0 10 10 0 0 0-8.203-8.203 1 1 0 0 1 0-1.966 10 10 0 0 0 8.203-8.203 1 1 0 0 1 1.966 0 10 10 0 0 0 8.203 8.203 1 1 0 0 1 0 1.966 10 10 0 0 0-8.203 8.203"
      />
      {/* the rolling circle: a quarter of the star's radius, so it turns the point round exactly four times */}
      <g className="la-astroid__roll">
        <circle className="la-astroid__fx-wheel" cx="12" cy="19.5" r="2.5" strokeWidth={1.5} />
      </g>
    </svg>
  )
}

export default AstroidIcon
