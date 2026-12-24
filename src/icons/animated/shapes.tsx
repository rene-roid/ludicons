import { type SVGProps } from 'react'

export interface ShapesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rearranged: the three shapes trade places, each moving on to the next one's seat and staying upright, hold there for a
// beat, and go back to where they belong.
const css = `
.la-shapes .la-shapes__ring { transform-box: view-box; transform-origin: 12px 14.32px; }
.la-shapes .la-shapes__tri { transform-box: view-box; transform-origin: 12px 7.45px; }
.la-shapes .la-shapes__square { transform-box: view-box; transform-origin: 6.5px 17.5px; }
.la-shapes:hover .la-shapes__lift, .la-shapes.la-on .la-shapes__lift { animation: la-shapes-lift 1s both; }
.la-shapes:hover .la-shapes__ring, .la-shapes.la-on .la-shapes__ring { animation: la-shapes-ring 1s both; }
.la-shapes:hover .la-shapes__tri, .la-shapes.la-on .la-shapes__tri { animation: la-shapes-upright 1s both; }
.la-shapes:hover .la-shapes__square, .la-shapes.la-on .la-shapes__square { animation: la-shapes-upright 1s both; }
@keyframes la-shapes-lift {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 54% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  75% { transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-shapes-ring {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 54% { transform: rotate(120deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-shapes-upright {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 54% { transform: rotate(-120deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shapes .la-shapes__lift, .la-shapes .la-shapes__ring, .la-shapes .la-shapes__tri, .la-shapes .la-shapes__square { animation: none !important; } }
`

export function ShapesIcon({ size = 24, animate, className, ...props }: ShapesIconProps) {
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
      className={`la-shapes${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shapes__lift">
        <g className="la-shapes__ring">
          <path className="la-shapes__tri" d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
          <rect className="la-shapes__square" x="3" y="14" width="7" height="7" rx="1" />
          <circle cx="17.5" cy="17.5" r="3.5" />
        </g>
      </g>
    </svg>
  )
}

export default ShapesIcon
