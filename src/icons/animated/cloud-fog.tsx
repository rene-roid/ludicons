import type { SVGProps } from 'react'

export interface CloudFogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fog streams across under the cloud: each bank is one long dash of a line that runs the width of its layer, so it drains away at
// the far end while the next one grows in behind it. The top layer streams right, the bottom one left, gathering speed and
// easing off. At rest the dashes lie exactly on Lucide's lines.
const css = `
.la-cloud-fog .la-cloud-fog__fx-high, .la-cloud-fog .la-cloud-fog__fx-low { opacity: 0; }
.la-cloud-fog:hover .la-cloud-fog__fog, .la-cloud-fog.la-on .la-cloud-fog__fog { animation: la-cloud-fog-hide 1.2s steps(1, end) both; }
.la-cloud-fog:hover .la-cloud-fog__fx-high, .la-cloud-fog.la-on .la-cloud-fog__fx-high { animation: la-cloud-fog-high 1.2s both; }
.la-cloud-fog:hover .la-cloud-fog__fx-low, .la-cloud-fog.la-on .la-cloud-fog__fx-low { animation: la-cloud-fog-low 1.2s both; }
@keyframes la-cloud-fog-hide {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-cloud-fog-high {
  0% { opacity: 1; stroke-dasharray: 9 5; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  99.9% { opacity: 1; stroke-dasharray: 9 5; stroke-dashoffset: -16; }
  100% { opacity: 0; stroke-dasharray: 9 5; stroke-dashoffset: -16; }
}
@keyframes la-cloud-fog-low {
  0% { opacity: 1; stroke-dasharray: 8 7; stroke-dashoffset: -7; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  99.9% { opacity: 1; stroke-dasharray: 8 7; stroke-dashoffset: 8; }
  100% { opacity: 0; stroke-dasharray: 8 7; stroke-dashoffset: 8; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-fog .la-cloud-fog__fog, .la-cloud-fog .la-cloud-fog__fx-high, .la-cloud-fog .la-cloud-fog__fx-low { animation: none !important; } }
`

export function CloudFogIcon({ size = 24, animate, className, ...props }: CloudFogIconProps) {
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
      className={`la-cloud-fog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <g className="la-cloud-fog__fog">
        <path d="M16 17H7" />
        <path d="M17 21H9" />
      </g>
      {/* each layer of fog as one dashed line across the frame: the dashes are the banks */}
      <path className="la-cloud-fog__fx-high" d="M5 17h12.6" />
      <path className="la-cloud-fog__fx-low" d="M2 21h20" />
    </svg>
  )
}

export default CloudFogIcon
