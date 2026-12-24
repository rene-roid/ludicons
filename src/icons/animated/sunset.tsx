import { type SVGProps, useId } from 'react'

export interface SunsetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sun goes down: it draws in its rays, from the top ones to the sides, and sinks slowly behind the horizon, the
// arrow going down with it; after a moment of dusk the arrow eases home, and the sun is traced again with its rays
// round it.
const css = `
.la-sunset:hover .la-sunset__sun, .la-sunset.la-on .la-sunset__sun { animation: la-sunset-sun 1.1s both; }
.la-sunset:hover .la-sunset__arrow, .la-sunset.la-on .la-sunset__arrow { animation: la-sunset-arrow 1.1s both; }
.la-sunset:hover .la-sunset__ray-1, .la-sunset.la-on .la-sunset__ray-1 { animation: la-sunset-ray-1 1.1s both; }
.la-sunset:hover .la-sunset__ray-0, .la-sunset.la-on .la-sunset__ray-0 { animation: la-sunset-ray-0 1.1s both; }
.la-sunset:hover .la-sunset__ray-2, .la-sunset.la-on .la-sunset__ray-2 { animation: la-sunset-ray-2 1.1s both; }
@keyframes la-sunset-sun {
  0%, 5.45% { transform: none; stroke-dasharray: 13.566 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  43.64% { transform: translateY(9.5px); stroke-dasharray: 13.566 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  45.45% { transform: none; stroke-dasharray: 0.01 60; stroke-dashoffset: -12.556; stroke-width: 0px; animation-timing-function: steps(1, end); }
  56.36% { transform: none; stroke-dasharray: 0.01 60; stroke-dashoffset: -12.556; stroke-width: 0px; animation-timing-function: linear; }
  60.91% { transform: none; stroke-dasharray: 0.01 60; stroke-dashoffset: -12.556; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  83.64%, 100% { transform: none; stroke-dasharray: 12.566 60; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-sunset-arrow {
  0%, 5.45% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  43.64%, 48.18% { transform: translateY(5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72.73%, 100% { transform: none; }
}
@keyframes la-sunset-ray-1 {
  0% { stroke-dasharray: 1.994 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.55% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.984; stroke-width: 2px; animation-timing-function: linear; }
  19.09%, 70.91% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.984; stroke-width: 0px; animation-timing-function: linear; }
  75.45% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.984; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  91.82%, 100% { stroke-dasharray: 2.994 60; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-sunset-ray-0 {
  0%, 7.27% { stroke-dasharray: 2 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.73% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.99; stroke-width: 2px; animation-timing-function: linear; }
  27.27%, 63.64% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.99; stroke-width: 0px; animation-timing-function: linear; }
  68.18% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.99; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  84.55%, 100% { stroke-dasharray: 3 60; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-sunset-ray-2 {
  0%, 7.27% { stroke-dasharray: 2 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.73% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: linear; }
  27.27%, 78.18% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; stroke-width: 0px; animation-timing-function: linear; }
  82.73% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  99.09%, 100% { stroke-dasharray: 3 60; stroke-dashoffset: 0; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-sunset .la-sunset__sun, .la-sunset .la-sunset__arrow, .la-sunset .la-sunset__ray-1, .la-sunset .la-sunset__ray-0, .la-sunset .la-sunset__ray-2 { animation: none !important; } }
`

export function SunsetIcon({ size = 24, animate, className, ...props }: SunsetIconProps) {
  const id = `la-sunset-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-sunset${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-sky`}>
          <path d="M0 0h24v20H0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-sky)`}>
        <path className="la-sunset__sun" d="M16 17a4 4 0 0 0-8 0" />
      </g>
      <path className="la-sunset__ray-1" d="m19.07 9.93-1.41 1.41" />
      <path className="la-sunset__ray-0" d="M2 17h2" />
      <path className="la-sunset__ray-2" d="M20 17h2" />
      <path className="la-sunset__ray-1" d="m4.93 9.93 1.41 1.41" />
      <path d="M22 21H2" />
      <g className="la-sunset__arrow">
        <path d="M12 9V3" />
        <path d="m15 6-3 3-3-3" />
      </g>
    </svg>
  )
}

export default SunsetIcon
