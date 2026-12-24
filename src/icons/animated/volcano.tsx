import { type SVGProps, useId } from 'react'

export interface VolcanoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It erupts: the plumes are drawn down into the crater, then three thick jets shoot out of it and lava pours
// down over the top of the mountain, stands there solid for a beat and runs off.
const css = `
.la-volcano .la-volcano__fx-lava, .la-volcano .la-volcano__fx-jet-a, .la-volcano .la-volcano__fx-jet-b { opacity: 0; }
.la-volcano:hover .la-volcano__mid, .la-volcano.la-on .la-volcano__mid { animation: la-volcano-mid 1.05s both; }
.la-volcano:hover .la-volcano__side, .la-volcano.la-on .la-volcano__side { animation: la-volcano-side 1.05s both; }
.la-volcano:hover .la-volcano__fx-jet-a, .la-volcano.la-on .la-volcano__fx-jet-a { animation: la-volcano-a 1.05s both; }
.la-volcano:hover .la-volcano__fx-jet-b, .la-volcano.la-on .la-volcano__fx-jet-b { animation: la-volcano-b 1.05s both; }
.la-volcano:hover .la-volcano__fx-lava, .la-volcano.la-on .la-volcano__fx-lava { animation: la-volcano-lava 1.05s both; }
.la-volcano:hover .la-volcano__fx-lava-down, .la-volcano.la-on .la-volcano__fx-lava-down { animation: la-volcano-down 1.05s both; }
@keyframes la-volcano-mid {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.29% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.97; opacity: 1; animation-timing-function: steps(1, end); }
  14.38% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 0; animation-timing-function: steps(1, end); }
  45.71%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-volcano-side {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.29% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.97; opacity: 1; animation-timing-function: steps(1, end); }
  14.38% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 0; animation-timing-function: steps(1, end); }
  45.71%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-volcano-a {
  0% { opacity: 0; stroke-width: 3.4px; stroke-dasharray: 1.05 3; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 3; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  36.19%, 45.71% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: -.55; animation-timing-function: steps(1, end); }
  66.76%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: -.55; }
}
@keyframes la-volcano-b {
  0% { opacity: 0; stroke-width: 3.4px; stroke-dasharray: 1.05 3; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  23.81% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 3; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 45.71% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: -.55; animation-timing-function: steps(1, end); }
  66.76%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: -.55; }
}
@keyframes la-volcano-lava {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.86% { opacity: 1; animation-timing-function: steps(1, end); }
  94.29%, 100% { opacity: 0; }
}
@keyframes la-volcano-down {
  0%, 23.81% { transform: translate(0px, -12px); animation-timing-function: cubic-bezier(.4, .1, .4, 1); }
  53.33%, 68.57% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  93.33%, 100% { transform: translate(0px, 12px); }
}
@media (prefers-reduced-motion: reduce) { .la-volcano .la-volcano__mid, .la-volcano .la-volcano__side, .la-volcano .la-volcano__fx-jet-a, .la-volcano .la-volcano__fx-jet-b, .la-volcano .la-volcano__fx-lava, .la-volcano .la-volcano__fx-lava-down { animation: none !important; } }
`

export function VolcanoIcon({ size = 24, animate, className, ...props }: VolcanoIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const downId = `la-volcano-down-${uid}`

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
      className={`la-volcano${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={downId}>
          <path className="la-volcano__fx-lava-down" d="M0 9h24v12H0z" />
        </clipPath>
      </defs>
      <path className="la-volcano__mid" pathLength={1} d="M12 5V2" />
      <path className="la-volcano__side" pathLength={1} d="M19 3a3 3 0 0 0-2.83 2" />
      <path d="M2 22c1.817-2.18 3.378-4.49 4.551-7a24.6 24.6 0 0 0 1.794-5.316.856.856 0 0 1 1.26-.566l.88.472a3 3 0 0 0 3.03 0l.878-.47a.856.856 0 0 1 1.261.565A25 25 0 0 0 17.942 16c1.104 2.127 2.485 4.112 4.058 6" />
      <path className="la-volcano__side" pathLength={1} d="M5 3a3 3 0 0 1 2.83 2" />
      <path d="M6.551 15H9a2 2 0 0 1 2 2v1a2 2 0 0 0 4 0v-1a1 1 0 0 1 1-1h1.942" />
      <g className="la-volcano__fx-lava" clipPath={`url(#${downId})`}>
        <path className="la-volcano__fx-lava-in" fill="currentColor" stroke="none" d="M6.551 15a24.6 24.6 0 0 0 1.794-5.316.856.856 0 0 1 1.26-.566l.880.472a3 3 0 0 0 3.03 0l.878-.47a.856.856 0 0 1 1.261.565A25 25 0 0 0 17.942 16H16a1 1 0 0 0-1 1v1a2 2 0 0 1-4 0v-1a2 2 0 0 0-2-2z" />
      </g>
      <path className="la-volcano__fx-jet-a" pathLength={1} d="M12 8.6V2.2" />
      <path className="la-volcano__fx-jet-b" pathLength={1} d="M9.2 7.2C8.3 4.6 7 3.1 5 3" />
      <path className="la-volcano__fx-jet-b" pathLength={1} d="M14.8 7.2C15.7 4.6 17 3.1 19 3" />
    </svg>
  )
}

export default VolcanoIcon
