import { type SVGProps } from 'react'

export interface ShrubIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Growing: the crown opens at the top and sinks back down both sides, leaving the twigs standing free, then it grows up
// round them again until it closes.
const css = `
.la-shrub:hover .la-shrub__crown, .la-shrub.la-on .la-shrub__crown { animation: la-shrub-crown 1.0s both; }
@keyframes la-shrub-crown {
  0% { stroke-dasharray: 1 0; stroke-dashoffset: 0.151; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34%, 42% { stroke-dasharray: 0.46 0.54; stroke-dashoffset: -0.119; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  95% { stroke-dasharray: 1 0; stroke-dashoffset: 0.151; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-shrub .la-shrub__crown { animation: none !important; } }
`

export function ShrubIcon({ size = 24, animate, className, ...props }: ShrubIconProps) {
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
      className={`la-shrub${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shrub__crown" pathLength={1} d="M17 8.8A6 6 0 0 1 13.8 20H10A6.5 6.5 0 0 1 7 8a5 5 0 0 1 10 0z" />
      <path d="M12 22v-5.172a2 2 0 0 0-.586-1.414L9.5 13.5" />
      <path d="M14.5 14.5 12 17" />
    </svg>
  )
}

export default ShrubIcon
