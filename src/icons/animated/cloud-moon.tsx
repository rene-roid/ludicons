import { type SVGProps, useId } from 'react'

export interface CloudMoonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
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
const css = `
.la-cloud-moon:hover .la-cloud-moon__cloud, .la-cloud-moon.la-on .la-cloud-moon__cloud,
.la-cloud-moon:hover .la-cloud-moon__shade, .la-cloud-moon.la-on .la-cloud-moon__shade { animation: la-cloud-moon-drift 1.2s both; }
.la-cloud-moon:hover .la-cloud-moon__body, .la-cloud-moon.la-on .la-cloud-moon__body { animation: la-cloud-moon-hide-body 1.2s both; }
@keyframes la-cloud-moon-hide-body {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14%, 60% { opacity: 0; }
  62%, 100% { opacity: 1; }
}
@keyframes la-cloud-moon-drift {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .15, 1); }
  32%, 46% { transform: translate(6px, -9px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-moon .la-cloud-moon__cloud, .la-cloud-moon .la-cloud-moon__shade, .la-cloud-moon .la-cloud-moon__body { animation: none !important; } }
`

export function CloudMoonIcon({ size = 24, animate, className, ...props }: CloudMoonIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-cloud-moon-shade-${uid}`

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
      className={`la-cloud-moon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the moon is hidden wherever the cloud, padded by 1.2 units, passes in front of it */}
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" />
          <path className="la-cloud-moon__shade" d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" fill="black" stroke="black" strokeWidth="5.2" />
        </mask>
      </defs>
      <g className="la-cloud-moon__body" mask={`url(#${shadeId})`}>
        <path d="M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36" />
      </g>
      <path className="la-cloud-moon__cloud" d="M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z" />
    </svg>
  )
}

export default CloudMoonIcon
