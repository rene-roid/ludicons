import { type SVGProps, useId } from 'react'

export interface MicrochipIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Data runs through it: a fat pulse shoots in at a left pin, along the line inside and out at the right, the next one runs
// back the other way, the third across again, each leaving its line lit; then the whole chip lights up and every pin fires.
const css = `
.la-microchip .la-microchip__fx-pulse-1, .la-microchip .la-microchip__fx-pulse-2, .la-microchip .la-microchip__fx-pulse-3, .la-microchip .la-microchip__fx-lit, .la-microchip .la-microchip__fx-fire { opacity: 0; }
.la-microchip:hover .la-microchip__fx-pulse-1, .la-microchip.la-on .la-microchip__fx-pulse-1 { animation: la-microchip-pulse-1 1.05s both; }
.la-microchip:hover .la-microchip__fx-pulse-2, .la-microchip.la-on .la-microchip__fx-pulse-2 { animation: la-microchip-pulse-2 1.05s both; }
.la-microchip:hover .la-microchip__fx-pulse-3, .la-microchip.la-on .la-microchip__fx-pulse-3 { animation: la-microchip-pulse-3 1.05s both; }
.la-microchip:hover .la-microchip__line-1, .la-microchip.la-on .la-microchip__line-1 { animation: la-microchip-line-1 1.05s both; }
.la-microchip:hover .la-microchip__line-2, .la-microchip.la-on .la-microchip__line-2 { animation: la-microchip-line-2 1.05s both; }
.la-microchip:hover .la-microchip__line-3, .la-microchip.la-on .la-microchip__line-3 { animation: la-microchip-line-3 1.05s both; }
.la-microchip:hover .la-microchip__lines, .la-microchip.la-on .la-microchip__lines { animation: la-microchip-lines 1.05s both; }
.la-microchip:hover .la-microchip__fx-lit, .la-microchip.la-on .la-microchip__fx-lit { animation: la-microchip-lit 1.05s both; }
.la-microchip:hover .la-microchip__fx-fire, .la-microchip.la-on .la-microchip__fx-fire { animation: la-microchip-fire 1.05s both; }
@keyframes la-microchip-pulse-1 {
  0% { opacity: 0; stroke-dasharray: .24 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; stroke-dasharray: .24 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  20% { opacity: 1; stroke-dasharray: .24 3; stroke-dashoffset: -.76; animation-timing-function: steps(1, end); }
  20.2% { opacity: 0; stroke-dasharray: .24 3; stroke-dashoffset: -.76; }
  100% { opacity: 0; stroke-dasharray: .24 3; stroke-dashoffset: -.76; }
}
@keyframes la-microchip-pulse-2 {
  0% { opacity: 0; stroke-dasharray: .24 3; stroke-dashoffset: -.76; animation-timing-function: steps(1, end); }
  14.4% { opacity: 1; stroke-dasharray: .24 3; stroke-dashoffset: -.76; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  34.3% { opacity: 1; stroke-dasharray: .24 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.5% { opacity: 0; stroke-dasharray: .24 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: .24 3; stroke-dashoffset: 0; }
}
@keyframes la-microchip-pulse-3 {
  0% { opacity: 0; stroke-dasharray: .24 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; stroke-dasharray: .24 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  48.6% { opacity: 1; stroke-dasharray: .24 3; stroke-dashoffset: -.76; animation-timing-function: steps(1, end); }
  48.8% { opacity: 0; stroke-dasharray: .24 3; stroke-dashoffset: -.76; }
  100% { opacity: 0; stroke-dasharray: .24 3; stroke-dashoffset: -.76; }
}
@keyframes la-microchip-line-1 {
  0% { stroke-width: 2px; animation-timing-function: steps(1, end); }
  10% { stroke-width: 3.6px; animation-timing-function: steps(1, end); }
  76.2% { stroke-width: 2px; }
  100% { stroke-width: 2px; }
}
@keyframes la-microchip-line-2 {
  0% { stroke-width: 2px; animation-timing-function: steps(1, end); }
  24.3% { stroke-width: 3.6px; animation-timing-function: steps(1, end); }
  76.2% { stroke-width: 2px; }
  100% { stroke-width: 2px; }
}
@keyframes la-microchip-line-3 {
  0% { stroke-width: 2px; animation-timing-function: steps(1, end); }
  38.6% { stroke-width: 3.6px; animation-timing-function: steps(1, end); }
  76.2% { stroke-width: 2px; }
  100% { stroke-width: 2px; }
}
@keyframes la-microchip-lines {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  53.3% { opacity: 0; animation-timing-function: steps(1, end); }
  81.9% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-microchip-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  53.3% { opacity: 1; animation-timing-function: steps(1, end); }
  76.2% { opacity: 1; animation-timing-function: linear; }
  86.7% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-microchip-fire {
  0% { opacity: 0; stroke-dasharray: .55 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  53.3% { opacity: 1; stroke-dasharray: .55 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  72.4% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.8% { opacity: 1; stroke-dasharray: .55 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  84.3% { opacity: 0; stroke-dasharray: .55 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: .55 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-microchip .la-microchip__fx-pulse-1, .la-microchip .la-microchip__fx-pulse-2, .la-microchip .la-microchip__fx-pulse-3, .la-microchip .la-microchip__line-1, .la-microchip .la-microchip__line-2, .la-microchip .la-microchip__line-3, .la-microchip .la-microchip__lines, .la-microchip .la-microchip__fx-lit, .la-microchip .la-microchip__fx-fire { animation: none !important; } }
`

export function MicrochipIcon({ size = 24, animate, className, ...props }: MicrochipIconProps) {
  const id = `la-microchip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-microchip${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path d="M10 7h4M10 12h4M10 17h4" stroke="#000" strokeWidth={2} />
        </mask>
      </defs>
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <g className="la-microchip__lines">
        <path className="la-microchip__line-1" d="M10 7h4" />
        <path className="la-microchip__line-2" d="M10 12h4" />
        <path className="la-microchip__line-3" d="M10 17h4" />
      </g>
      <path d="M18 6h2" />
      <path d="M18 12h2" />
      <path d="M18 18h2" />
      <path d="M4 6h2" />
      <path d="M4 12h2" />
      <path d="M4 18h2" />
      <path className="la-microchip__fx-pulse-1" pathLength={1} strokeWidth={4.4} d="M2.6 6H6.5C8.2 6 8 7 10 7H14C16 7 15.8 6 17.5 6H21.4" />
      <path className="la-microchip__fx-pulse-2" pathLength={1} strokeWidth={4.4} d="M2.6 12H21.4" />
      <path className="la-microchip__fx-pulse-3" pathLength={1} strokeWidth={4.4} d="M2.6 18H6.5C8.2 18 8 17 10 17H14C16 17 15.8 18 17.5 18H21.4" />
      <g mask={`url(#${id}-cut)`}>
        <rect className="la-microchip__fx-lit" x="6" y="2" width="12" height="20" rx="2" fill="currentColor" />
      </g>
      <path className="la-microchip__fx-fire" pathLength={1} d="M6 6H1.6" />
      <path className="la-microchip__fx-fire" pathLength={1} d="M18 6H22.4" />
      <path className="la-microchip__fx-fire" pathLength={1} d="M6 12H1.6" />
      <path className="la-microchip__fx-fire" pathLength={1} d="M18 12H22.4" />
      <path className="la-microchip__fx-fire" pathLength={1} d="M6 18H1.6" />
      <path className="la-microchip__fx-fire" pathLength={1} d="M18 18H22.4" />
    </svg>
  )
}

export default MicrochipIcon
