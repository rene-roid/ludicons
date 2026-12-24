import { type SVGProps, useId } from 'react'

export interface CapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The front panel of the cap is coloured in from the seam to the edge, so that it is a two-tone cap for a moment, and
// the colour runs back into the seam.
const css = `
.la-cap .la-cap__fx-colour { opacity: 0; }
.la-cap:hover .la-cap__fx-colour, .la-cap.la-on .la-cap__fx-colour { animation: la-cap-fx-colour 1s both; }
@keyframes la-cap-fx-colour {
  0% { opacity: 1; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 56% { opacity: 1; stroke-width: 24; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; stroke-width: 2; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-cap .la-cap__fx-colour { animation: none !important; } }
`

export function CapIcon({ size = 24, animate, className, ...props }: CapIconProps) {
  const id = `la-cap-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-cap${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-panel`}>
          <path d="M11.04 4.017a12 12 0 0 0-2.631 11.101C10.4 14.27 12.5 13 15 13a8 8 0 0 1 3.869.996A8.6 8.6 0 0 0 19 12.5a8.5 8.5 0 0 0-7.96-8.483z" />
        </clipPath>
      </defs>
      <path d="M11.04 4.017a12 12 0 0 0-2.631 11.101" />
      <path d="M5 16c3.298 0 6-3 10-3a8 8 0 0 1 6.81 3.799 1.33 1.33 0 0 1 .19.701.5.5 0 0 1-.5.5c-.732.001-2.04-1.004-3.5-1-3.005.008-5.197 2.982-8 3-2.761 0-5-1.79-5-4-1.5 0-2.543-.664-2.713-1.3A8.5 8.5 0 1 1 19 12.5a8.6 8.6 0 0 1-.131 1.496" />
      <g clipPath={`url(#${id}-panel)`}>
        <path className="la-cap__fx-colour" d="M11.04 4.017a12 12 0 0 0-2.631 11.101" />
      </g>
    </svg>
  )
}

export default CapIcon
