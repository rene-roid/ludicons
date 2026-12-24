import { useId, type SVGProps } from 'react'

export interface LightbulbIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the current climbs the wire into the filament and the glass lights up solid with rays around it; it
// shines for a moment, then the rays draw in and the light drains back down into the socket.
const css = `
.la-lightbulb { overflow: visible; }
.la-lightbulb .la-lightbulb__fx-glow, .la-lightbulb .la-lightbulb__fx-rays, .la-lightbulb .la-lightbulb__fx-stem, .la-lightbulb .la-lightbulb__fx-arms { opacity: 0; }
.la-lightbulb:hover .la-lightbulb__fx-stem, .la-lightbulb.la-on .la-lightbulb__fx-stem { animation: la-lightbulb-stem 1.1s both; }
.la-lightbulb:hover .la-lightbulb__fx-arms, .la-lightbulb.la-on .la-lightbulb__fx-arms { animation: la-lightbulb-arms 1.1s both; }
.la-lightbulb:hover .la-lightbulb__fx-glow, .la-lightbulb.la-on .la-lightbulb__fx-glow { animation: la-lightbulb-glow 1.1s both; }
.la-lightbulb:hover .la-lightbulb__level, .la-lightbulb.la-on .la-lightbulb__level { animation: la-lightbulb-level 1.1s both; }
.la-lightbulb:hover .la-lightbulb__fx-rays, .la-lightbulb.la-on .la-lightbulb__fx-rays { animation: la-lightbulb-rays 1.1s both; }
@keyframes la-lightbulb-stem {
  0% { opacity: 0; stroke-dasharray: .1 3; animation-timing-function: steps(1, end); }
  3.64% { opacity: 1; stroke-dasharray: .1 3; animation-timing-function: linear; }
  13.64% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  25.45%, 100% { opacity: 0; stroke-dasharray: 1.05 3; }
}
@keyframes la-lightbulb-arms {
  0% { opacity: 0; stroke-dasharray: .1 3; animation-timing-function: steps(1, end); }
  13.64% { opacity: 1; stroke-dasharray: .1 3; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  21.82% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  25.45%, 100% { opacity: 0; stroke-dasharray: 1.05 3; }
}
@keyframes la-lightbulb-glow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.45% { opacity: 1; animation-timing-function: steps(1, end); }
  94.55%, 100% { opacity: 0; }
}
@keyframes la-lightbulb-level {
  0%, 69.09% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.55% { transform: translateY(17px); animation-timing-function: steps(1, end); }
  96.36%, 100% { transform: none; }
}
@keyframes la-lightbulb-rays {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .1 3; animation-timing-function: steps(1, end); }
  25.45% { opacity: 1; stroke-width: 2; stroke-dasharray: .1 3; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  36.36%, 69.09% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  87.27% { opacity: 1; stroke-width: .3; stroke-dasharray: .1 3; animation-timing-function: steps(1, end); }
  87.36%, 100% { opacity: 0; stroke-width: .3; stroke-dasharray: .1 3; }
}
@media (prefers-reduced-motion: reduce) { .la-lightbulb .la-lightbulb__fx-stem, .la-lightbulb .la-lightbulb__fx-arms, .la-lightbulb .la-lightbulb__fx-glow, .la-lightbulb .la-lightbulb__level, .la-lightbulb .la-lightbulb__fx-rays { animation: none !important; } }
`

export function LightbulbIcon({ size = 24, animate, className, ...props }: LightbulbIconProps) {
  const id = `la-lightbulb-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-level`}>
          <path className="la-lightbulb__level" d="M0 0h24v15H0z" />
        </clipPath>
      </defs>
      <g mask={`url(#${id}-wire)`}>
        <g clipPath={`url(#${id}-level)`}>
          <path className="la-lightbulb__fx-glow" fill="currentColor" d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5z" />
        </g>
      </g>
      <path className="la-lightbulb__fx-rays" pathLength={1} d="M2.5 8H.4" />
      <path className="la-lightbulb__fx-rays" pathLength={1} d="M5.28 1.28 3.8-.2" />
      <path className="la-lightbulb__fx-rays" pathLength={1} d="M12-1.5v-2.1" />
      <path className="la-lightbulb__fx-rays" pathLength={1} d="M18.72 1.28 20.2-.2" />
      <path className="la-lightbulb__fx-rays" pathLength={1} d="M21.5 8h2.1" />
      <path className="la-lightbulb__fx-stem" pathLength={1} d="M12 15v-5" />
      <path className="la-lightbulb__fx-arms" pathLength={1} d="M12 10 9.4 7.4" />
      <path className="la-lightbulb__fx-arms" pathLength={1} d="m12 10 2.6-2.6" />
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  )
}

export default LightbulbIcon
