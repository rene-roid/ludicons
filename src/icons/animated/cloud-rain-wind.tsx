import type { SVGProps } from 'react'

export interface CloudRainWindIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Driving rain (cloud-rain's pour along the slant): each slanted column is one dashed __fx line from inside the cloud
// to the foot of the column, its dashes lined up exactly on Lucide's streaks, and the streaks run down it two places.
// Midway a gust hits: every column is whipped 12 degrees further over about its top, where it leaves the cloud,
// so the rain stays attached to the cloud, and swings slowly back to its lean as the gust dies. All three columns run
// together. Nothing fades.
const css = `
.la-cloud-rain-wind .la-cloud-rain-wind__fx-col-l, .la-cloud-rain-wind .la-cloud-rain-wind__fx-col-m, .la-cloud-rain-wind .la-cloud-rain-wind__fx-col-r { opacity: 0; }
.la-cloud-rain-wind .la-cloud-rain-wind__gust-l { transform-box: view-box; transform-origin: 10.576px 9.323px; }
.la-cloud-rain-wind .la-cloud-rain-wind__gust-m { transform-box: view-box; transform-origin: 13.776px 11.323px; }
.la-cloud-rain-wind .la-cloud-rain-wind__gust-r { transform-box: view-box; transform-origin: 17.788px 11.162px; }
.la-cloud-rain-wind:hover .la-cloud-rain-wind__streaks, .la-cloud-rain-wind.la-on .la-cloud-rain-wind__streaks { animation: la-cloud-rain-wind-hide 1.1s steps(1, end) both; }
.la-cloud-rain-wind:hover .la-cloud-rain-wind__fx-col-l, .la-cloud-rain-wind.la-on .la-cloud-rain-wind__fx-col-l { animation: la-cloud-rain-wind-pour 1.1s cubic-bezier(.45, 0, .55, 1) both; }
.la-cloud-rain-wind:hover .la-cloud-rain-wind__fx-col-m, .la-cloud-rain-wind.la-on .la-cloud-rain-wind__fx-col-m { animation: la-cloud-rain-wind-pour 1.1s cubic-bezier(.45, 0, .55, 1) both; }
.la-cloud-rain-wind:hover .la-cloud-rain-wind__fx-col-r, .la-cloud-rain-wind.la-on .la-cloud-rain-wind__fx-col-r { animation: la-cloud-rain-wind-pour-r 1.1s cubic-bezier(.45, 0, .55, 1) both; }
.la-cloud-rain-wind:hover .la-cloud-rain-wind__gust-l, .la-cloud-rain-wind.la-on .la-cloud-rain-wind__gust-l,
.la-cloud-rain-wind:hover .la-cloud-rain-wind__gust-m, .la-cloud-rain-wind.la-on .la-cloud-rain-wind__gust-m,
.la-cloud-rain-wind:hover .la-cloud-rain-wind__gust-r, .la-cloud-rain-wind.la-on .la-cloud-rain-wind__gust-r { animation: la-cloud-rain-wind-gust 1.1s both; }
@keyframes la-cloud-rain-wind-hide {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-cloud-rain-wind-pour {
  0% { opacity: 1; stroke-dasharray: 7.616 5; stroke-dashoffset: -4; }
  99.9% { opacity: 1; stroke-dasharray: 7.616 5; stroke-dashoffset: -29.232; }
  100% { opacity: 0; stroke-dasharray: 7.616 5; stroke-dashoffset: -29.232; }
}
@keyframes la-cloud-rain-wind-pour-r {
  0% { opacity: 1; stroke-dasharray: 7.616 5; stroke-dashoffset: -2; }
  99.9% { opacity: 1; stroke-dasharray: 7.616 5; stroke-dashoffset: -27.232; }
  100% { opacity: 0; stroke-dasharray: 7.616 5; stroke-dashoffset: -27.232; }
}
@keyframes la-cloud-rain-wind-gust {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  46%, 54% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-rain-wind .la-cloud-rain-wind__streaks, .la-cloud-rain-wind .la-cloud-rain-wind__fx-col-l, .la-cloud-rain-wind .la-cloud-rain-wind__fx-col-m, .la-cloud-rain-wind .la-cloud-rain-wind__fx-col-r, .la-cloud-rain-wind .la-cloud-rain-wind__gust-l, .la-cloud-rain-wind .la-cloud-rain-wind__gust-m, .la-cloud-rain-wind .la-cloud-rain-wind__gust-r { animation: none !important; } }
`

export function CloudRainWindIcon({ size = 24, animate, className, ...props }: CloudRainWindIconProps) {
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
      className={`la-cloud-rain-wind${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <g className="la-cloud-rain-wind__streaks">
        <path d="m9.2 22 3-7" />
        <path d="m9 13-3 7" />
        <path d="m17 13-3 7" />
      </g>
      {/* each slanted column of rain as one dashed line, turned about the point where it leaves the cloud */}
      <g className="la-cloud-rain-wind__gust-l">
        <path className="la-cloud-rain-wind__fx-col-l" d="M10.576 9.323 6 20" />
      </g>
      <g className="la-cloud-rain-wind__gust-m">
        <path className="la-cloud-rain-wind__fx-col-m" d="M13.776 11.323 9.2 22" />
      </g>
      <g className="la-cloud-rain-wind__gust-r">
        <path className="la-cloud-rain-wind__fx-col-r" d="M17.788 11.162 14 20" />
      </g>
    </svg>
  )
}

export default CloudRainWindIcon
