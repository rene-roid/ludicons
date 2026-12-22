import { type SVGProps, useId } from 'react'

export interface CloudSunRainIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A cloud passes over the sun: the cloud drifts up and to the right across it, slow as a cloud, and the sun slips
// out of sight behind it (the arc is masked by the moving cloud's silhouette, padded by 1.2 units; the cloud goes
// on past the point where the sun is gone, so the last of it goes quickly) while its rays go out, each drawn back
// into the sun; the cloud hangs there, then drifts back off, the sun comes out from behind it
// and the rays shoot out again one after another, round from the left.
// While the cloud is in front, it rains: the drops run down two places in cloud-drizzle's dashed columns, which ride
// along with the cloud and reach down past the drops' places into the room the raised cloud leaves, so the rain falls
// out below it; they stop as it drifts back.
const css = `
.la-cloud-sun-rain:hover .la-cloud-sun-rain__cloud, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__cloud,
.la-cloud-sun-rain:hover .la-cloud-sun-rain__shade, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__shade { animation: la-cloud-sun-rain-drift 1.2s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__ray-tl, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__ray-tl { animation: la-cloud-sun-rain-dim-e 1.2s .12s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__ray-t, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__ray-t { animation: la-cloud-sun-rain-dim-e 1.2s .08s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__ray-tr, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__ray-tr { animation: la-cloud-sun-rain-dim-e 1.2s .04s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__ray-r, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__ray-r { animation: la-cloud-sun-rain-dim-s 1.2s both; }
.la-cloud-sun-rain .la-cloud-sun-rain__fx-col-l, .la-cloud-sun-rain .la-cloud-sun-rain__fx-col-r { opacity: 0; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__drops, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__drops { animation: la-cloud-sun-rain-hide 1.2s steps(1, end) both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__fx-col-l, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__fx-col-l { animation: la-cloud-sun-rain-rain-l 1.2s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__fx-col-r, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__fx-col-r { animation: la-cloud-sun-rain-rain-r 1.2s both; }
@keyframes la-cloud-sun-rain-drift {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32%, 48% { transform: translate(5px, -5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-cloud-sun-rain-dim-e {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  18%, 62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-sun-rain-dim-s {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  18%, 62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-sun-rain-hide {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-cloud-sun-rain-rain-l {
  0%, 20% { opacity: 1; stroke-dasharray: 2 4.5; stroke-dashoffset: -1.5; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62%, 99.9% { opacity: 1; stroke-dasharray: 2 4.5; stroke-dashoffset: -14.5; }
  100% { opacity: 0; stroke-dasharray: 2 4.5; stroke-dashoffset: -14.5; }
}
@keyframes la-cloud-sun-rain-rain-r {
  0%, 20% { opacity: 1; stroke-dasharray: 2 4.5; stroke-dashoffset: -1.5; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62%, 99.9% { opacity: 1; stroke-dasharray: 2 4.5; stroke-dashoffset: -14.5; }
  100% { opacity: 0; stroke-dasharray: 2 4.5; stroke-dashoffset: -14.5; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-sun-rain .la-cloud-sun-rain__cloud, .la-cloud-sun-rain .la-cloud-sun-rain__shade, .la-cloud-sun-rain .la-cloud-sun-rain__ray-tl, .la-cloud-sun-rain .la-cloud-sun-rain__ray-t, .la-cloud-sun-rain .la-cloud-sun-rain__ray-tr, .la-cloud-sun-rain .la-cloud-sun-rain__ray-r, .la-cloud-sun-rain .la-cloud-sun-rain__drops, .la-cloud-sun-rain .la-cloud-sun-rain__fx-col-l, .la-cloud-sun-rain .la-cloud-sun-rain__fx-col-r { animation: none !important; } }
`

export function CloudSunRainIcon({ size = 24, animate, className, ...props }: CloudSunRainIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-cloud-sun-rain-shade-${uid}`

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
      className={`la-cloud-sun-rain${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the sun is hidden wherever the cloud, padded by 1.2 units, passes in front of it */}
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" />
          <path className="la-cloud-sun-rain__shade" d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" fill="black" stroke="black" strokeWidth="4.4" />
        </mask>
      </defs>
      <path className="la-cloud-sun-rain__ray-t" pathLength={1} d="M12 2v2" />
      <path className="la-cloud-sun-rain__ray-tl" pathLength={1} d="m4.93 4.93 1.41 1.41" />
      <path className="la-cloud-sun-rain__ray-r" pathLength={1} d="M20 12h2" />
      <path className="la-cloud-sun-rain__ray-tr" pathLength={1} d="m19.07 4.93-1.41 1.41" />
      <g mask={`url(#${shadeId})`}>
        <path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" />
      </g>
      <g className="la-cloud-sun-rain__cloud">
        <path d="M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24" />
        <g className="la-cloud-sun-rain__drops">
          <path d="M11 20v2" />
          <path d="M7 19v2" />
        </g>
        {/* each column of drops as one dashed line riding with the cloud, as in cloud-drizzle */}
        <path className="la-cloud-sun-rain__fx-col-l" d="M7 17.5v6.5" />
        <path className="la-cloud-sun-rain__fx-col-r" d="M11 18.5v6.5" />
      </g>
    </svg>
  )
}

export default CloudSunRainIcon
