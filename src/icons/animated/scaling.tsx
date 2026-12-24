import { type SVGProps } from 'react'

export interface ScalingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Resized: the arrow pushes the corner in and the whole square gets smaller with it, held by its opposite corner; then one long drag
// pulls it out to full size again. The stroke width is counter-scaled, so the line keeps its weight.
const css = `
.la-scaling .la-scaling__tile { transform-box: view-box; transform-origin: 3px 21px; }
.la-scaling:hover .la-scaling__tile, .la-scaling.la-on .la-scaling__tile { animation: la-scaling-tile 0.8s both; }
@keyframes la-scaling-tile {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.5%, 42.5% { transform: scale(.6); stroke-width: 3.33px; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  87.5%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-scaling .la-scaling__tile { animation: none !important; } }
`

export function ScalingIcon({ size = 24, animate, className, ...props }: ScalingIconProps) {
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
      className={`la-scaling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-scaling__tile">
        <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M14 15H9v-5" />
        <path d="M16 3h5v5" />
        <path d="M21 3 9 15" />
      </g>
    </svg>
  )
}

export default ScalingIcon
