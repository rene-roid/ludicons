import type { SVGProps } from 'react'

export interface CloudLightningIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thunderstorm: the cloud rumbles, shuddering from side to side, while its bolt is drawn up into it until it is gone;
// the rumble stops, the empty cloud holds a beat, then the bolt cracks down out of it to its foot in an instant and
// the cloud jumps with the thunderclap; the bolt flickers off and on twice, as lightning does (each blink held about 60ms so it is seen), and the cloud
// settles. The bolt is drawn from its top (dash offset on pathLength 1), so it always grows out of the cloud.
const css = `
.la-cloud-lightning .la-cloud-lightning__storm { transform-box: view-box; transform-origin: 12px 12px; }
.la-cloud-lightning:hover .la-cloud-lightning__storm, .la-cloud-lightning.la-on .la-cloud-lightning__storm { animation: la-cloud-lightning-rumble .95s both; }
.la-cloud-lightning:hover .la-cloud-lightning__bolt, .la-cloud-lightning.la-on .la-cloud-lightning__bolt { animation: la-cloud-lightning-strike .95s both; }
.la-cloud-lightning:hover .la-cloud-lightning__flash, .la-cloud-lightning.la-on .la-cloud-lightning__flash { animation: la-cloud-lightning-flicker .95s steps(1, end) both; }
@keyframes la-cloud-lightning-rumble {
  0% { transform: none; animation-timing-function: ease-in-out; }
  6% { transform: translateX(-.9px) rotate(-3deg); animation-timing-function: ease-in-out; }
  12% { transform: translateX(.9px) rotate(3deg); animation-timing-function: ease-in-out; }
  18% { transform: translateX(-.9px) rotate(-3deg); animation-timing-function: ease-in-out; }
  24% { transform: translateX(.9px) rotate(3deg); animation-timing-function: ease-in-out; }
  30%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translateY(-1.5px); animation-timing-function: ease-in-out; }
  72%, 100% { transform: none; }
}
@keyframes la-cloud-lightning-strike {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  16%, 37% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  42%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-lightning-flicker {
  0%, 47% { opacity: 1; }
  53% { opacity: 0; }
  60% { opacity: 1; }
  67% { opacity: 0; }
  73%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-lightning .la-cloud-lightning__storm, .la-cloud-lightning .la-cloud-lightning__bolt, .la-cloud-lightning .la-cloud-lightning__flash { animation: none !important; } }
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
        <g className="la-cloud-lightning__flash">
          <path className="la-cloud-lightning__bolt" pathLength={1} d="m13 12-3 5h4l-3 5" />
        </g>
      </g>
    </svg>
  )
}

export default CloudLightningIcon
