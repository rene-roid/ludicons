import type { SVGProps } from 'react'

export interface CloudSnowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snowfall: each column of flakes is one dotted __fx line from inside the cloud to just below its lowest flake, its
// dots spaced exactly on Lucide's flakes, so at rest it is identical. The flakes float slowly down two places while
// the whole fall drifts left and then right on the breeze, a full slow sway, and back to the middle as the flakes
// settle into place. A new flake appears at the top of each column inside the cloud and the lowest slips away a unit
// below its place. All columns move together, so the rows stay staggered.
const css = `
.la-cloud-snow .la-cloud-snow__fx-col-l, .la-cloud-snow .la-cloud-snow__fx-col-m, .la-cloud-snow .la-cloud-snow__fx-col-r { opacity: 0; }
.la-cloud-snow:hover .la-cloud-snow__flakes, .la-cloud-snow.la-on .la-cloud-snow__flakes { animation: la-cloud-snow-hide 1.4s steps(1, end) both; }
.la-cloud-snow:hover .la-cloud-snow__fx-col-l, .la-cloud-snow.la-on .la-cloud-snow__fx-col-l { animation: la-cloud-snow-fall-o 1.4s cubic-bezier(.4, 0, .6, 1) both; }
.la-cloud-snow:hover .la-cloud-snow__fx-col-m, .la-cloud-snow.la-on .la-cloud-snow__fx-col-m { animation: la-cloud-snow-fall-m 1.4s cubic-bezier(.4, 0, .6, 1) both; }
.la-cloud-snow:hover .la-cloud-snow__fx-col-r, .la-cloud-snow.la-on .la-cloud-snow__fx-col-r { animation: la-cloud-snow-fall-o 1.4s cubic-bezier(.4, 0, .6, 1) both; }
.la-cloud-snow:hover .la-cloud-snow__sway, .la-cloud-snow.la-on .la-cloud-snow__sway { animation: la-cloud-snow-sway 1.4s both; }
@keyframes la-cloud-snow-hide {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-cloud-snow-fall-o {
  0% { opacity: 1; stroke-dasharray: .01 3.99; stroke-dashoffset: -3; }
  99.9% { opacity: 1; stroke-dasharray: .01 3.99; stroke-dashoffset: -11; }
  100% { opacity: 0; stroke-dasharray: .01 3.99; stroke-dashoffset: -11; }
}
@keyframes la-cloud-snow-fall-m {
  0% { opacity: 1; stroke-dasharray: .01 3.99; stroke-dashoffset: -3.5; }
  99.9% { opacity: 1; stroke-dasharray: .01 3.99; stroke-dashoffset: -11.5; }
  100% { opacity: 0; stroke-dasharray: .01 3.99; stroke-dashoffset: -11.5; }
}
@keyframes la-cloud-snow-sway {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28% { transform: translateX(-1.5px); animation-timing-function: ease-in-out; }
  68% { transform: translateX(1.5px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-snow .la-cloud-snow__flakes, .la-cloud-snow .la-cloud-snow__fx-col-l, .la-cloud-snow .la-cloud-snow__fx-col-m, .la-cloud-snow .la-cloud-snow__fx-col-r, .la-cloud-snow .la-cloud-snow__sway { animation: none !important; } }
`

export function CloudSnowIcon({ size = 24, animate, className, ...props }: CloudSnowIconProps) {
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
      className={`la-cloud-snow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <g className="la-cloud-snow__flakes">
        <path d="M8 15h.01" />
        <path d="M8 19h.01" />
        <path d="M12 17h.01" />
        <path d="M12 21h.01" />
        <path d="M16 15h.01" />
        <path d="M16 19h.01" />
      </g>
      {/* each column of flakes as one dotted line, swaying together */}
      <g className="la-cloud-snow__sway">
        <path className="la-cloud-snow__fx-col-l" d="M8 12v8" />
        <path className="la-cloud-snow__fx-col-m" d="M12 13.5v8.5" />
        <path className="la-cloud-snow__fx-col-r" d="M16 12v8" />
      </g>
    </svg>
  )
}

export default CloudSnowIcon
