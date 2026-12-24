import { type SVGProps, useId } from 'react'

export interface RectangleCircleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Where the two shapes overlap: ink runs in from the edge of the circle up to the edge of the rectangle, which
// marks out just the part they share, waits there, and then runs on through the rest of the circle and out.
const css = `
.la-rectangle-circle .la-rectangle-circle__fx-ink { transform: translateX(-18px); }
.la-rectangle-circle .la-rectangle-circle__fx-ink { opacity: 0; }
.la-rectangle-circle:hover .la-rectangle-circle__fx-ink, .la-rectangle-circle.la-on .la-rectangle-circle__fx-ink { animation: la-rectangle-circle-fx-ink 0.9s both; }
@keyframes la-rectangle-circle-fx-ink {
  0%, 3.33% { opacity: 1; transform: translateX(-18px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.22%, 44.44% { opacity: 1; transform: translateX(-9px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  93.33%, 100% { opacity: 1; transform: translateX(18px); }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-circle .la-rectangle-circle__fx-ink { animation: none !important; } }
`

export function RectangleCircleIcon({ size = 24, animate, className, ...props }: RectangleCircleIconProps) {
  const id = `la-rectangle-circle-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-rectangle-circle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-round`}>
          <circle cx="14" cy="12" r="8" />
        </clipPath>
      </defs>
      <path d="M14 4v16H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
      <circle cx="14" cy="12" r="8" />
      <g clipPath={`url(#${id}-round)`}>
        <path className="la-rectangle-circle__fx-ink" fill="currentColor" stroke="none" d="M5 3h18v18H5z" />
      </g>
    </svg>
  )
}

export default RectangleCircleIcon
