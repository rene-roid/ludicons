import { type SVGProps, useId } from 'react'

export interface CloudIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It billows: a fresh puff swells up out of the big lobe, rolls over the top of the cloud and sinks into the small one, which
// bulges up as it takes it in. The outline is built live as the union of Lucide's cloud and three round puffs that start and end
// hidden inside it: a sheet masked to everything within their outer edges minus everything within their inner edges.
const css = `
.la-cloud .la-cloud__fx-cloud { opacity: 0; }
.la-cloud .la-cloud__puff { transform-box: fill-box; transform-origin: center; }
.la-cloud .la-cloud__riser { transform-box: view-box; transform-origin: 17.5px 14.5px; }
.la-cloud:hover .la-cloud__whole, .la-cloud.la-on .la-cloud__whole { animation: la-cloud-hide 1.1s steps(1, end) both; }
.la-cloud:hover .la-cloud__fx-cloud, .la-cloud.la-on .la-cloud__fx-cloud { animation: la-cloud-show 1.1s steps(1, end) both; }
.la-cloud:hover .la-cloud__big, .la-cloud.la-on .la-cloud__big { animation: la-cloud-big 1.1s both; }
.la-cloud:hover .la-cloud__small, .la-cloud.la-on .la-cloud__small { animation: la-cloud-small 1.1s both; }
.la-cloud:hover .la-cloud__riser, .la-cloud.la-on .la-cloud__riser { animation: la-cloud-riser 1.1s both; }
.la-cloud:hover .la-cloud__puff, .la-cloud.la-on .la-cloud__puff { animation: la-cloud-puff 1.1s both; }
@keyframes la-cloud-hide {
  0% { opacity: 1; }
  1% { opacity: 0; }
  97%, 100% { opacity: 1; }
}
@keyframes la-cloud-show {
  0% { opacity: 0; }
  1% { opacity: 1; }
  97%, 100% { opacity: 0; }
}
@keyframes la-cloud-big {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26% { transform: translate(.8px, -1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-cloud-puff {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32% { transform: translate(3px, -4.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57% { transform: translate(6.8px, -3.6px) scale(.95); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80% { transform: translate(7.8px, 1.6px) scale(.82); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-cloud-small {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64% { transform: translate(0, -2.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-cloud-riser {
  0%, 38% { transform: scaleY(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94% { transform: scaleY(0); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud .la-cloud__whole, .la-cloud .la-cloud__fx-cloud, .la-cloud .la-cloud__big, .la-cloud .la-cloud__small, .la-cloud .la-cloud__riser, .la-cloud .la-cloud__puff { animation: none !important; } }
`

export function CloudIcon({ size = 24, animate, className, ...props }: CloudIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const rimId = `la-cloud-rim-${uid}`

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
      className={`la-cloud${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the cloud's outline: inside the outer edges of cloud and puffs, outside their inner edges */}
        <mask id={rimId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <g fill="white" stroke="none">
            <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9" stroke="white" />
            <circle className="la-cloud__big" cx="9" cy="12" r="8" />
            <circle className="la-cloud__puff" cx="8.8" cy="12.8" r="6.2" />
            <circle className="la-cloud__small" cx="17.5" cy="14.5" r="5.5" />
            <rect className="la-cloud__riser" x="12" y="11.9" width="11" height="2.6" />
          </g>
          <g fill="black" stroke="none">
            <circle cx="9" cy="12" r="6" />
            <rect x="8" y="11" width="13" height="7" rx="3.5" />
            <rect x="9" y="13" width="8.5" height="5" />
            <circle className="la-cloud__big" cx="9" cy="12" r="6" />
            <circle className="la-cloud__puff" cx="8.8" cy="12.8" r="4.2" />
            <circle className="la-cloud__small" cx="17.5" cy="14.5" r="3.5" />
            <rect className="la-cloud__riser" x="12" y="11.9" width="9" height="2.6" />
          </g>
        </mask>
      </defs>
      <path className="la-cloud__whole" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9" />
      <rect className="la-cloud__fx-cloud" x="0" y="0" width="24" height="24" fill="currentColor" stroke="none" mask={`url(#${rimId})`} />
    </svg>
  )
}

export default CloudIcon
