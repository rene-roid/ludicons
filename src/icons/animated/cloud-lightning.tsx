import { type SVGProps } from 'react'

export interface CloudLightningIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lightning strikes: the bolt is drawn up into the cloud, the cloud holds its breath for a beat, and the bolt cracks
// down out of it, blinks once, and stays; the cloud lifts a little with the thunderclap and sinks back.
const css = `
.la-cloud-lightning:hover .la-cloud-lightning__bolt, .la-cloud-lightning.la-on .la-cloud-lightning__bolt { animation: la-cloud-lightning-bolt 0.95s both; }
.la-cloud-lightning:hover .la-cloud-lightning__storm, .la-cloud-lightning.la-on .la-cloud-lightning__storm { animation: la-cloud-lightning-storm 0.95s both; }
@keyframes la-cloud-lightning-bolt {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, 1); }
  21.05% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  21.26% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  33.68% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  44.21% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  50.53% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  57.37%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-lightning-storm {
  0%, 42.11% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  52.63% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-lightning .la-cloud-lightning__bolt, .la-cloud-lightning .la-cloud-lightning__storm { animation: none !important; } }
`

export function CloudLightningIcon({ size = 24, animate, className, ...props }: CloudLightningIconProps) {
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
      className={`la-cloud-lightning${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cloud-lightning__storm">
        <path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" />
        <path className="la-cloud-lightning__bolt" pathLength={1} d="m13 12-3 5h4l-3 5" />
      </g>
    </svg>
  )
}

export default CloudLightningIcon
