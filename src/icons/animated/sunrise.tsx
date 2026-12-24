import { type SVGProps, useId } from 'react'

export interface SunriseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sun comes up: it draws in its rays and dips below the horizon with the arrow, then rises again, carrying the
// arrow up with it, and its rays shoot out, first at the sides and then above.
const css = `
.la-sunrise:hover .la-sunrise__sun, .la-sunrise.la-on .la-sunrise__sun { animation: la-sunrise-sun 1.05s both; }
.la-sunrise:hover .la-sunrise__arrow, .la-sunrise.la-on .la-sunrise__arrow { animation: la-sunrise-arrow 1.05s both; }
.la-sunrise:hover .la-sunrise__ray-0, .la-sunrise.la-on .la-sunrise__ray-0 { animation: la-sunrise-ray-0 1.05s both; }
.la-sunrise:hover .la-sunrise__ray-2, .la-sunrise.la-on .la-sunrise__ray-2 { animation: la-sunrise-ray-2 1.05s both; }
.la-sunrise:hover .la-sunrise__ray-1, .la-sunrise.la-on .la-sunrise__ray-1 { animation: la-sunrise-ray-1 1.05s both; }
@keyframes la-sunrise-sun {
  0%, 3.81% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.52%, 35.24% { transform: translateY(9.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  72.38%, 100% { transform: none; }
}
@keyframes la-sunrise-arrow {
  0%, 3.81% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.52%, 35.24% { transform: translateY(4px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  72.38%, 100% { transform: none; }
}
@keyframes la-sunrise-ray-0 {
  0%, 4.76% { stroke-dasharray: 2 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.1% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.99; stroke-width: 2px; animation-timing-function: linear; }
  22.86%, 61.9% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.99; stroke-width: 0px; animation-timing-function: linear; }
  66.67% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.99; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  83.81%, 100% { stroke-dasharray: 3 60; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-sunrise-ray-2 {
  0%, 4.76% { stroke-dasharray: 2 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18.1% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: linear; }
  22.86%, 61.9% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; stroke-width: 0px; animation-timing-function: linear; }
  66.67% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  83.81%, 100% { stroke-dasharray: 3 60; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-sunrise-ray-1 {
  0% { stroke-dasharray: 1.994 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13.33% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.984; stroke-width: 2px; animation-timing-function: linear; }
  18.1%, 70.48% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.984; stroke-width: 0px; animation-timing-function: linear; }
  75.24% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.984; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92.38%, 100% { stroke-dasharray: 2.994 60; stroke-dashoffset: 0; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-sunrise .la-sunrise__sun, .la-sunrise .la-sunrise__arrow, .la-sunrise .la-sunrise__ray-0, .la-sunrise .la-sunrise__ray-2, .la-sunrise .la-sunrise__ray-1 { animation: none !important; } }
`

export function SunriseIcon({ size = 24, animate, className, ...props }: SunriseIconProps) {
  const id = `la-sunrise-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-sunrise${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-sky`}>
          <path d="M0 0h24v20H0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-sky)`}>
        <path className="la-sunrise__sun" d="M16 17a4 4 0 0 0-8 0" />
      </g>
      <path className="la-sunrise__ray-1" d="m19.07 9.93-1.41 1.41" />
      <path className="la-sunrise__ray-0" d="M2 17h2" />
      <path className="la-sunrise__ray-2" d="M20 17h2" />
      <path className="la-sunrise__ray-1" d="m4.93 9.93 1.41 1.41" />
      <path d="M22 21H2" />
      <g className="la-sunrise__arrow">
        <path d="M12 3v6" />
        <path d="m9 6 3-3 3 3" />
      </g>
    </svg>
  )
}

export default SunriseIcon
