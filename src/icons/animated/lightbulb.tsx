import { useId } from 'react'
import type { SVGProps } from 'react'

export interface LightbulbIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Eureka: a current climbs the wire out of the socket and forks into the filament, the glass floods solid with
// light and rays burst from it, flash a second time, and fly off as the light dies away.
const css = `
.la-lightbulb { overflow: visible; }
.la-lightbulb .la-lightbulb__fx-glow, .la-lightbulb .la-lightbulb__fx-rays, .la-lightbulb .la-lightbulb__fx-stem, .la-lightbulb .la-lightbulb__fx-arms { opacity: 0; }
.la-lightbulb:hover .la-lightbulb__fx-stem, .la-lightbulb.la-on .la-lightbulb__fx-stem { animation: la-lightbulb-stem 1.2s both; }
.la-lightbulb:hover .la-lightbulb__fx-arms, .la-lightbulb.la-on .la-lightbulb__fx-arms { animation: la-lightbulb-arms 1.2s both; }
.la-lightbulb:hover .la-lightbulb__fx-glow, .la-lightbulb.la-on .la-lightbulb__fx-glow { animation: la-lightbulb-glow 1.2s both; }
.la-lightbulb:hover .la-lightbulb__fx-rays, .la-lightbulb.la-on .la-lightbulb__fx-rays { animation: la-lightbulb-rays 1.2s both; }
@keyframes la-lightbulb-stem {
  0% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  15% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-lightbulb-arms {
  0% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-lightbulb-glow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 1; animation-timing-function: steps(1, end); }
  82% { opacity: 1; animation-timing-function: ease-out; }
  91% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-lightbulb-rays {
  0% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  46% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52% { opacity: 1; stroke-dasharray: .35 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  82% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  91% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; animation-timing-function: steps(1, end); }
  91.5% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; }
}
@media (prefers-reduced-motion: reduce) { .la-lightbulb .la-lightbulb__fx-stem, .la-lightbulb .la-lightbulb__fx-arms, .la-lightbulb .la-lightbulb__fx-glow, .la-lightbulb .la-lightbulb__fx-rays { animation: none !important; } }
`

export function LightbulbIcon({ size = 24, animate, className, ...props }: LightbulbIconProps) {
  const id = `la-lightbulb-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-lightbulb${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-wire`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M12 16v-6L9.4 7.4M12 10l2.6-2.6" stroke="#000" strokeWidth={1.8} />
        </mask>
      </defs>
      <g mask={`url(#${id}-wire)`}>
        <path className="la-lightbulb__fx-glow" fill="currentColor" d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5 z" />
      </g>
      <path className="la-lightbulb__fx-rays" pathLength={1} d="M2.50 8.00 0.40 8.00" />
      <path className="la-lightbulb__fx-rays" pathLength={1} d="M5.28 1.28 3.80 -0.20" />
      <path className="la-lightbulb__fx-rays" pathLength={1} d="M12.00 -1.50 12.00 -3.60" />
      <path className="la-lightbulb__fx-rays" pathLength={1} d="M18.72 1.28 20.20 -0.20" />
      <path className="la-lightbulb__fx-rays" pathLength={1} d="M21.50 8.00 23.60 8.00" />
      <path className="la-lightbulb__fx-stem" pathLength={1} d="M12 15v-5" />
      <path className="la-lightbulb__fx-arms" pathLength={1} d="M12 10 9.4 7.4" />
      <path className="la-lightbulb__fx-arms" pathLength={1} d="M12 10l2.6-2.6" />
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  )
}

export default LightbulbIcon
