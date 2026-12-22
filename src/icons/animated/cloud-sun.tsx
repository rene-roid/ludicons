import { type SVGProps, useId } from 'react'

export interface CloudSunIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A cloud passes over the sun: the cloud drifts up and to the right across it, slow as a cloud, and the sun slips
// out of sight behind it (the arc is masked by the moving cloud's silhouette, padded by 1.2 units; the cloud goes
// on past the point where the sun is gone, so the last of it goes quickly) while its rays go out, each drawn back
// into the sun, all together; the cloud hangs there, then drifts slowly and evenly back off, the sun comes out from
// behind it and the rays shoot out again one after another, round from the left. The last thin slice of the sun is
// cut at once 170ms in (the mask's edge runs along the arc there and would leave a hairline; faded, it showed as a
// grey smear), and comes back in 25ms as it comes out.
const css = `
.la-cloud-sun:hover .la-cloud-sun__cloud, .la-cloud-sun.la-on .la-cloud-sun__cloud,
.la-cloud-sun:hover .la-cloud-sun__shade, .la-cloud-sun.la-on .la-cloud-sun__shade { animation: la-cloud-sun-drift 1.2s both; }
.la-cloud-sun:hover .la-cloud-sun__body, .la-cloud-sun.la-on .la-cloud-sun__body { animation: la-cloud-sun-hide-body 1.2s both; }
.la-cloud-sun:hover .la-cloud-sun__ray-tl, .la-cloud-sun.la-on .la-cloud-sun__ray-tl { animation: la-cloud-sun-ray-tl 1.2s both; }
.la-cloud-sun:hover .la-cloud-sun__ray-t, .la-cloud-sun.la-on .la-cloud-sun__ray-t { animation: la-cloud-sun-ray-t 1.2s both; }
.la-cloud-sun:hover .la-cloud-sun__ray-tr, .la-cloud-sun.la-on .la-cloud-sun__ray-tr { animation: la-cloud-sun-ray-tr 1.2s both; }
.la-cloud-sun:hover .la-cloud-sun__ray-r, .la-cloud-sun.la-on .la-cloud-sun__ray-r { animation: la-cloud-sun-ray-r 1.2s both; }
@keyframes la-cloud-sun-hide-body {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14%, 60.5% { opacity: 0; }
  62.5%, 100% { opacity: 1; }
}
@keyframes la-cloud-sun-drift {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32%, 46% { transform: translate(5px, -5px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-cloud-sun-ray-tl {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12%, 62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-sun-ray-t {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12%, 65% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-sun-ray-tr {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12%, 68% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-sun-ray-r {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12%, 71% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-sun .la-cloud-sun__cloud, .la-cloud-sun .la-cloud-sun__shade, .la-cloud-sun .la-cloud-sun__body, .la-cloud-sun .la-cloud-sun__ray-tl, .la-cloud-sun .la-cloud-sun__ray-t, .la-cloud-sun .la-cloud-sun__ray-tr, .la-cloud-sun .la-cloud-sun__ray-r { animation: none !important; } }
`

export function CloudSunIcon({ size = 24, animate, className, ...props }: CloudSunIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-cloud-sun-shade-${uid}`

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
      className={`la-cloud-sun${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the sun is hidden wherever the cloud, padded by 1.2 units, passes in front of it */}
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" />
          <path className="la-cloud-sun__shade" d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" fill="black" stroke="black" strokeWidth="4.4" />
        </mask>
      </defs>
      <path className="la-cloud-sun__ray-t" pathLength={1} d="M12 2v2" />
      <path className="la-cloud-sun__ray-tl" pathLength={1} d="m4.93 4.93 1.41 1.41" />
      <path className="la-cloud-sun__ray-r" pathLength={1} d="M20 12h2" />
      <path className="la-cloud-sun__ray-tr" pathLength={1} d="m19.07 4.93-1.41 1.41" />
      <g className="la-cloud-sun__body" mask={`url(#${shadeId})`}>
        <path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" />
      </g>
      <path className="la-cloud-sun__cloud" d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" />
    </svg>
  )
}

export default CloudSunIcon
