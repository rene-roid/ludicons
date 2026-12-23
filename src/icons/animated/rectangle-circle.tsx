import { useId, type SVGProps } from 'react'

export interface RectangleCircleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Intersect: the disc slides into the rectangle between its top and bottom rails until it meets the far wall, and what the
// two shapes share lights up solid; then the disc slides back out.
const css = `
.la-rectangle-circle .la-rectangle-circle__fx-shared { opacity: 0; }
.la-rectangle-circle:hover .la-rectangle-circle__disc, .la-rectangle-circle.la-on .la-rectangle-circle__disc { animation: la-rectangle-circle-slide 1s both; }
.la-rectangle-circle:hover .la-rectangle-circle__fx-shared, .la-rectangle-circle.la-on .la-rectangle-circle__fx-shared { animation: la-rectangle-circle-light 1s both; }
@keyframes la-rectangle-circle-slide {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  34%, 62% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-rectangle-circle-light {
  0%, 33.9% { opacity: 0; animation-timing-function: step-end; }
  34%, 61.9% { opacity: 1; animation-timing-function: step-end; }
  62%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-circle .la-rectangle-circle__disc, .la-rectangle-circle .la-rectangle-circle__fx-shared { animation: none !important; } }
`

export function RectangleCircleIcon({ size = 24, animate, className, ...props }: RectangleCircleIconProps) {
  const uid = `la-rectangle-circle-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={uid}>
          <circle cx="10" cy="12" r="8" />
        </clipPath>
      </defs>
      <rect className="la-rectangle-circle__fx-shared" clipPath={`url(#${uid})`} x="2" y="4" width="12" height="16" fill="currentColor" stroke="none" />
      <path d="M14 4v16H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
      <circle className="la-rectangle-circle__disc" cx="14" cy="12" r="8" />
    </svg>
  )
}

export default RectangleCircleIcon
