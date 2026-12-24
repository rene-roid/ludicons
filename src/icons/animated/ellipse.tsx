import { type SVGProps } from 'react'

export interface EllipseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reshaped: the ellipse draws in its width as it grows in height, through a circle to a tall one, holds for a moment
// and eases back out wide.
const css = `
.la-ellipse:hover .la-ellipse__shape, .la-ellipse.la-on .la-ellipse__shape { animation: la-ellipse-shape 0.95s both; }
@keyframes la-ellipse-shape {
  0% { rx: 10px; ry: 6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 52.63% { rx: 6px; ry: 10px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { rx: 10px; ry: 6px; }
}
@media (prefers-reduced-motion: reduce) { .la-ellipse .la-ellipse__shape { animation: none !important; } }
`

export function EllipseIcon({ size = 24, animate, className, ...props }: EllipseIconProps) {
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
      className={`la-ellipse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <ellipse className="la-ellipse__shape" cx="12" cy="12" rx="10" ry="6" />
    </svg>
  )
}

export default EllipseIcon
