import { type SVGProps, useId } from 'react'

export interface CloudMoonRainIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A cloud passes in front of the moon (cloud-sun's drift): the cloud drifts all the way up and across onto the
// moon's place, slow as a cloud, and the moon slips out of sight behind it (masked by the moving cloud's silhouette,
// padded by 1.6 units: the crescent is bigger than the cloud, so it only disappears with the cloud right over it, and
// the cloud arrives fast and creeps the last bit so the moon's last sliver goes quickly);
// the cloud hangs there, then drifts slowly and evenly back down off it and the moon comes out from behind it whole.
// The last thin slice of the moon is cut at once 170ms in (the mask's edge would leave a hairline, and faded it showed
// as a grey smear), and comes back in 25ms as the moon comes out.
// It is a rain cloud, and its drops hang under it and travel with it. (Running them down in drizzle's dashed columns
// cut the 2u drops into dots that read as hail, and stretching them into streaks made "!" marks.)
const css = `
.la-cloud-moon-rain:hover .la-cloud-moon-rain__cloud, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__cloud,
.la-cloud-moon-rain:hover .la-cloud-moon-rain__shade, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__shade { animation: la-cloud-moon-rain-drift 1.2s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__body, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__body { animation: la-cloud-moon-rain-hide-body 1.2s both; }
@keyframes la-cloud-moon-rain-hide-body {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14%, 60% { opacity: 0; }
  62%, 100% { opacity: 1; }
}
@keyframes la-cloud-moon-rain-drift {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .15, 1); }
  32%, 46% { transform: translate(6px, -9px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-moon-rain .la-cloud-moon-rain__cloud, .la-cloud-moon-rain .la-cloud-moon-rain__shade, .la-cloud-moon-rain .la-cloud-moon-rain__body { animation: none !important; } }
`

export function CloudMoonRainIcon({ size = 24, animate, className, ...props }: CloudMoonRainIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-cloud-moon-rain-shade-${uid}`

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
      className={`la-cloud-moon-rain${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the moon is hidden wherever the cloud, padded by 1.2 units, passes in front of it */}
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" />
          <path className="la-cloud-moon-rain__shade" d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" fill="black" stroke="black" strokeWidth="5.2" />
        </mask>
      </defs>
      <g className="la-cloud-moon-rain__body" mask={`url(#${shadeId})`}>
        <path d="M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36" />
      </g>
      <g className="la-cloud-moon-rain__cloud">
        <path d="M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24" />
        <path d="M11 20v2" />
        <path d="M7 19v2" />
      </g>
    </svg>
  )
}

export default CloudMoonRainIcon
