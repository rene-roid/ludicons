import type { SVGProps } from 'react'

export interface CloudRainWindIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Driving rain, lashed by a gust: the wind drops for a moment and the streaks fall a little straighter, then a gust
// hits from the right and whips each streak 18 degrees further over, about its top where it leaves the cloud (so the
// rain stays hanging from the cloud), all three together (staggered, the streaks crossed each other); they flutter
// there, pressed over, as the gust blows on (held still, they read as a dead freeze), and swing slowly back to their
// lean as the gust dies. The streaks stay whole: run down in dashed columns they broke into dots that read as hail.
const css = `
.la-cloud-rain-wind .la-cloud-rain-wind__l { transform-box: view-box; transform-origin: 9px 13px; }
.la-cloud-rain-wind .la-cloud-rain-wind__m { transform-box: view-box; transform-origin: 12.2px 15px; }
.la-cloud-rain-wind .la-cloud-rain-wind__r { transform-box: view-box; transform-origin: 17px 13px; }
.la-cloud-rain-wind:hover .la-cloud-rain-wind__r, .la-cloud-rain-wind.la-on .la-cloud-rain-wind__r { animation: la-cloud-rain-wind-gust 1.1s both; }
.la-cloud-rain-wind:hover .la-cloud-rain-wind__m, .la-cloud-rain-wind.la-on .la-cloud-rain-wind__m { animation: la-cloud-rain-wind-gust 1.1s both; }
.la-cloud-rain-wind:hover .la-cloud-rain-wind__l, .la-cloud-rain-wind.la-on .la-cloud-rain-wind__l { animation: la-cloud-rain-wind-gust 1.1s both; }
@keyframes la-cloud-rain-wind-gust {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  32% { transform: rotate(18deg); animation-timing-function: ease-in-out; }
  41% { transform: rotate(11deg); animation-timing-function: ease-in-out; }
  50% { transform: rotate(17deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-rain-wind .la-cloud-rain-wind__l, .la-cloud-rain-wind .la-cloud-rain-wind__m, .la-cloud-rain-wind .la-cloud-rain-wind__r { animation: none !important; } }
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
      <path className="la-cloud-rain-wind__m" d="m9.2 22 3-7" />
      <path className="la-cloud-rain-wind__l" d="m9 13-3 7" />
      <path className="la-cloud-rain-wind__r" d="m17 13-3 7" />
    </svg>
  )
}

export default CloudRainWindIcon
