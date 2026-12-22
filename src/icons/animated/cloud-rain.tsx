import type { SVGProps } from 'react'

export interface CloudRainIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It pours (cloud-drizzle's dash flow with long streaks): each column of rain is one dashed __fx line from inside the
// cloud to the foot of the column, its 6u dashes 11u apart lined up exactly on Lucide's streaks, so at rest it is
// identical. The streaks run down two places, picking up speed and easing off: each one drains away into the foot
// of its column while the next grows down out of the cloud. All three columns run together, so the middle one stays
// staggered against the outer ones. Nothing fades.
const css = `
.la-cloud-rain .la-cloud-rain__fx-col-l, .la-cloud-rain .la-cloud-rain__fx-col-m, .la-cloud-rain .la-cloud-rain__fx-col-r { opacity: 0; }
.la-cloud-rain:hover .la-cloud-rain__streaks, .la-cloud-rain.la-on .la-cloud-rain__streaks { animation: la-cloud-rain-hide 1s steps(1, end) both; }
.la-cloud-rain:hover .la-cloud-rain__fx-col-l, .la-cloud-rain.la-on .la-cloud-rain__fx-col-l { animation: la-cloud-rain-pour-o 1s cubic-bezier(.45, 0, .55, 1) both; }
.la-cloud-rain:hover .la-cloud-rain__fx-col-m, .la-cloud-rain.la-on .la-cloud-rain__fx-col-m { animation: la-cloud-rain-pour-m 1s cubic-bezier(.45, 0, .55, 1) both; }
.la-cloud-rain:hover .la-cloud-rain__fx-col-r, .la-cloud-rain.la-on .la-cloud-rain__fx-col-r { animation: la-cloud-rain-pour-o 1s cubic-bezier(.45, 0, .55, 1) both; }
@keyframes la-cloud-rain-hide {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-cloud-rain-pour-o {
  0% { opacity: 1; stroke-dasharray: 6 5; stroke-dashoffset: -4; }
  99.9% { opacity: 1; stroke-dasharray: 6 5; stroke-dashoffset: -26; }
  100% { opacity: 0; stroke-dasharray: 6 5; stroke-dashoffset: -26; }
}
@keyframes la-cloud-rain-pour-m {
  0% { opacity: 1; stroke-dasharray: 6 5; stroke-dashoffset: -4.5; }
  99.9% { opacity: 1; stroke-dasharray: 6 5; stroke-dashoffset: -26.5; }
  100% { opacity: 0; stroke-dasharray: 6 5; stroke-dashoffset: -26.5; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-rain .la-cloud-rain__streaks, .la-cloud-rain .la-cloud-rain__fx-col-l, .la-cloud-rain .la-cloud-rain__fx-col-m, .la-cloud-rain .la-cloud-rain__fx-col-r { animation: none !important; } }
`

export function CloudRainIcon({ size = 24, animate, className, ...props }: CloudRainIconProps) {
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
      className={`la-cloud-rain${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <g className="la-cloud-rain__streaks">
        <path d="M16 14v6" />
        <path d="M8 14v6" />
        <path d="M12 16v6" />
      </g>
      {/* each column of rain as one dashed line: the dashes are the streaks, so they run down without fading */}
      <path className="la-cloud-rain__fx-col-l" d="M8 10v10" />
      <path className="la-cloud-rain__fx-col-m" d="M12 11.5v10.5" />
      <path className="la-cloud-rain__fx-col-r" d="M16 10v10" />
    </svg>
  )
}

export default CloudRainIcon
