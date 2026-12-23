import type { SVGProps } from 'react'
import { useId } from 'react'

export interface BuildingComplexIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A storey goes up: the lights go out and the tower sinks into the ground until its roof is level with the wing, then
// it shoots back up to full height and its two floors light up, the lower one first (shared by building-complex-*).
const css = `
.la-building-complex:hover .la-building-complex__tower, .la-building-complex.la-on .la-building-complex__tower { animation: la-building-complex-rise 1.05s both; }
.la-building-complex:hover .la-building-complex__floor-1, .la-building-complex.la-on .la-building-complex__floor-1 { animation: la-building-complex-floor-1 1.05s steps(1, end) both; }
.la-building-complex:hover .la-building-complex__floor-2, .la-building-complex.la-on .la-building-complex__floor-2 { animation: la-building-complex-floor-2 1.05s steps(1, end) both; }
@keyframes la-building-complex-rise {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  26%, 34% { transform: translateY(4px); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-building-complex-floor-1 {
  0% { opacity: 1; }
  4% { opacity: 0; }
  52% { opacity: 1; }
  56% { opacity: 0; }
  62%, 100% { opacity: 1; }
}
@keyframes la-building-complex-floor-2 {
  0% { opacity: 1; }
  4% { opacity: 0; }
  68% { opacity: 1; }
  72% { opacity: 0; }
  78%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-building-complex .la-building-complex__tower, .la-building-complex .la-building-complex__floor-1, .la-building-complex .la-building-complex__floor-2 { animation: none !important; } }
`

export function BuildingComplexIcon({ size = 24, animate, className, ...props }: BuildingComplexIconProps) {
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
      className={`la-building-complex${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-building-complex-ground`}>
          <path d="M0 0h24v22H0z" />
        </clipPath>
      </defs>
      <path className="la-building-complex__floor-1" d="M10 12h4" />
      <path className="la-building-complex__floor-2" d="M10 8h4" />
      <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
      <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
      {/* the tower slides behind the ground line */}
      <g clipPath={`url(#${id}-building-complex-ground)`}>
        <path className="la-building-complex__tower" d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
      </g>
    </svg>
  )
}

export default BuildingComplexIcon
