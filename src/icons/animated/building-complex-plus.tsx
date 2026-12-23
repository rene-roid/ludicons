import type { SVGProps } from 'react'
import { useId } from 'react'

export interface BuildingComplexPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more storey: the lights go out, the tower sinks into the ground and the plus closes up into a minus; then the
// plus springs open and, in the same stroke, the tower shoots back up and its floors light up, the lower one first.
const css = `
.la-building-complex-plus .la-building-complex-plus__up { transform-box: view-box; transform-origin: 19px 19px; }
.la-building-complex-plus:hover .la-building-complex-plus__tower, .la-building-complex-plus.la-on .la-building-complex-plus__tower { animation: la-building-complex-plus-rise 1.05s both; }
.la-building-complex-plus:hover .la-building-complex-plus__up, .la-building-complex-plus.la-on .la-building-complex-plus__up { animation: la-building-complex-plus-add 1.05s both; }
.la-building-complex-plus:hover .la-building-complex-plus__floor-1, .la-building-complex-plus.la-on .la-building-complex-plus__floor-1 { animation: la-building-complex-plus-floor-1 1.05s steps(1, end) both; }
.la-building-complex-plus:hover .la-building-complex-plus__floor-2, .la-building-complex-plus.la-on .la-building-complex-plus__floor-2 { animation: la-building-complex-plus-floor-2 1.05s steps(1, end) both; }
@keyframes la-building-complex-plus-rise {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  26%, 34% { transform: translateY(4px); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-building-complex-plus-add {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  26%, 34% { transform: scaleY(0); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-building-complex-plus-floor-1 {
  0% { opacity: 1; }
  4% { opacity: 0; }
  52% { opacity: 1; }
  56% { opacity: 0; }
  62%, 100% { opacity: 1; }
}
@keyframes la-building-complex-plus-floor-2 {
  0% { opacity: 1; }
  4% { opacity: 0; }
  68% { opacity: 1; }
  72% { opacity: 0; }
  78%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-building-complex-plus .la-building-complex-plus__tower, .la-building-complex-plus .la-building-complex-plus__up, .la-building-complex-plus .la-building-complex-plus__floor-1, .la-building-complex-plus .la-building-complex-plus__floor-2 { animation: none !important; } }
`

export function BuildingComplexPlusIcon({ size = 24, animate, className, ...props }: BuildingComplexPlusIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-building-complex-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-building-complex-plus-ground`}>
          <path d="M0 0h24v14.2h-9V22H0z" />
        </clipPath>
      </defs>
      <path className="la-building-complex-plus__floor-1" d="M10 12h4" />
      <path d="M10 21v-3a2 2 0 0 1 3.05-1.702" />
      <path className="la-building-complex-plus__floor-2" d="M10 8h4" />
      <path d="M16 19h6" />
      <path d="M18 7h2a2 2 0 0 1 2 2v4.355" />
      <path className="la-building-complex-plus__up" d="M19 16v6" />
      <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8.535" />
      {/* the tower slides behind the ground line and never past the plus */}
      <g clipPath={`url(#${id}-building-complex-plus-ground)`}>
        <path className="la-building-complex-plus__tower" d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7.126" />
      </g>
    </svg>
  )
}

export default BuildingComplexPlusIcon
