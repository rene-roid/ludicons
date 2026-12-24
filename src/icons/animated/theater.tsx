import { type SVGProps, useId } from 'react'

export interface TheaterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scene change: the two curtains sweep shut across the stage, stay closed for a moment, and part again in front of
// the rows of seats.
const css = `
.la-theater .la-theater__fx-left { opacity: 0; transform-box: view-box; transform-origin: 1px 2px; }
.la-theater .la-theater__fx-right { opacity: 0; transform-box: view-box; transform-origin: 23px 2px; }
.la-theater:hover .la-theater__fx-left, .la-theater.la-on .la-theater__fx-left, .la-theater:hover .la-theater__fx-right, .la-theater.la-on .la-theater__fx-right { animation: la-theater-left 0.9s both; }
@keyframes la-theater-left {
  0% { opacity: 1; transform: scaleX(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.67%, 52.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56% { opacity: 1; transform: scaleX(0); animation-timing-function: steps(1, end); }
  95.67%, 100% { opacity: 0; transform: scaleX(0); }
}
@media (prefers-reduced-motion: reduce) { .la-theater .la-theater__fx-left, .la-theater .la-theater__fx-right { animation: none !important; } }
`

export function TheaterIcon({ size = 24, animate, className, ...props }: TheaterIconProps) {
  const id = `la-theater-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-theater${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-stage`}>
          <path d="M5 1v1c0 5-3 8-3 8s2 2 2 5h16c0-3 2-5 2-5s-3-3-3-8V1z" />
        </clipPath>
      </defs>
      <path d="M2 10s3-3 3-8" />
      <path d="M22 10s-3-3-3-8" />
      <path d="M10 2c0 4.4-3.6 8-8 8" />
      <path d="M14 2c0 4.4 3.6 8 8 8" />
      <path d="M2 10s2 2 2 5" />
      <path d="M22 10s-2 2-2 5" />
      <path d="M8 15h8" />
      <path d="M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" />
      <path d="M14 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" />
      <g clipPath={`url(#${id}-stage)`}>
        <path className="la-theater__fx-left" fill="currentColor" stroke="none" d="M1 1h10.6v11.4q-1.8 1.4-3.5 0-1.7 1.4-3.5 0-1.8 1.4-3.6 0Z" />
        <path className="la-theater__fx-right" fill="currentColor" stroke="none" d="M23 1H12.4v11.4q1.8 1.4 3.5 0 1.7 1.4 3.5 0 1.8 1.4 3.6 0Z" />
      </g>
    </svg>
  )
}

export default TheaterIcon
