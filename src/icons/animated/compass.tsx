import { type SVGProps, useId } from 'react'

export interface CompassIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Finding its bearing: the needle turns solid and swings back, sweeps round once and slows down onto its bearing, and
// opens up again.
const css = `
.la-compass .la-compass__needle, .la-compass .la-compass__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-compass .la-compass__fx-steel { opacity: 0; }
.la-compass:hover .la-compass__needle, .la-compass.la-on .la-compass__needle { animation: la-compass-needle 1.08s both; }
.la-compass:hover .la-compass__hole, .la-compass.la-on .la-compass__hole { animation: la-compass-hole 1.08s both; }
.la-compass:hover .la-compass__fx-steel, .la-compass.la-on .la-compass__fx-steel { animation: la-compass-steel 1.08s both; }
@keyframes la-compass-needle {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.37%, 23.15% { transform: rotate(-60deg); animation-timing-function: cubic-bezier(.45, 0, .15, 1); }
  77.78% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  77.96%, 100% { transform: none; }
}
@keyframes la-compass-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  18.52%, 70.37% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  95.37%, 100% { transform: none; }
}
@keyframes la-compass-steel {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-compass .la-compass__needle, .la-compass .la-compass__hole, .la-compass .la-compass__fx-steel { animation: none !important; } }
`

export function CompassIcon({ size = 24, animate, className, ...props }: CompassIconProps) {
  const id = `la-compass-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-compass${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-compass__hole" fill="#000" stroke="#000" d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g className="la-compass__needle">
        <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
        <g mask={`url(#${id}-ink)`}>
          <path className="la-compass__fx-steel" fill="currentColor" stroke="none" d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
        </g>
      </g>
    </svg>
  )
}

export default CompassIcon
