import { type SVGProps, useId } from 'react'

export interface StoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned in the light: the shade falls on the left face of the stone, moves on to the lower one, then to the right
// one, and runs out where it came in. The shade is one very thick arc drawn round the point where the three faces
// meet, cut to the outline.
const css = `
.la-stone .la-stone__fx-shade { opacity: 0; }
.la-stone:hover .la-stone__fx-shade, .la-stone.la-on .la-stone__fx-shade { animation: la-stone-fx-shade 1.05s both; }
@keyframes la-stone-fx-shade {
  0% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.9%, 29.52% { opacity: 1; stroke-dasharray: 0.386 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.67%, 54.29% { opacity: 1; stroke-dasharray: 0.22 2; stroke-dashoffset: -0.386; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72.38%, 78.1% { opacity: 1; stroke-dasharray: 0.395 2; stroke-dashoffset: -0.606; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97.14% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -1.001; animation-timing-function: steps(1, end); }
  97.24%, 100% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -1.001; }
}
@media (prefers-reduced-motion: reduce) { .la-stone .la-stone__fx-shade { animation: none !important; } }
`

export function StoneIcon({ size = 24, animate, className, ...props }: StoneIconProps) {
  const id = `la-stone-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-stone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-stone`}>
          <path d="M11.264 2.205A4 4 0 0 0 6.42 4.211l-4 8a4 4 0 0 0 1.359 5.117l6 4a4 4 0 0 0 4.438 0l6-4a4 4 0 0 0 1.576-4.592l-2-6a4 4 0 0 0-2.53-2.53z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-stone)`}>
        <path className="la-stone__fx-shade" pathLength={1} strokeWidth={16} strokeLinecap="butt" d="M10.036 5.051A8 8 0 0 0 17.964 18.949A8 8 0 0 0 10.036 5.051" />
      </g>
      <path d="M11.264 2.205A4 4 0 0 0 6.42 4.211l-4 8a4 4 0 0 0 1.359 5.117l6 4a4 4 0 0 0 4.438 0l6-4a4 4 0 0 0 1.576-4.592l-2-6a4 4 0 0 0-2.53-2.53z" />
      <path d="M11.99 22 14 12l7.822 3.184" />
      <path d="M14 12 8.47 2.302" />
    </svg>
  )
}

export default StoneIcon
