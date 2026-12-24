import { type SVGProps, useId } from 'react'

export interface SquareLetterPIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: light sweeps up from the bottom edge until the sign is solid with a white P, holds, and sweeps on out at the top.
// The P is cut out of the ink with one mask and hidden under it with another, so it turns exactly along the edge of the light.
const css = `
.la-square-letter-p .la-square-letter-p__fx-ink { opacity: 0; }
.la-square-letter-p:hover .la-square-letter-p__fx-ink, .la-square-letter-p.la-on .la-square-letter-p__fx-ink { animation: la-square-letter-p-ink 0.95s both; }
@keyframes la-square-letter-p-ink {
  0% { opacity: 1; transform: translateY(18px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; transform: translateY(-19px); animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-letter-p .la-square-letter-p__fx-ink { animation: none !important; } }
`

export function SquareLetterPIcon({ size = 24, animate, className, ...props }: SquareLetterPIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-square-letter-p-frame-${uid}`
  const cutId = `la-square-letter-p-cut-${uid}`
  const underId = `la-square-letter-p-under-${uid}`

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
      className={`la-square-letter-p${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" stroke="black" />
        </mask>
        <mask id={underId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-square-letter-p__fx-ink" x="3" y="3" width="18" height="18" fill="black" stroke="none" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${underId})`}>
        <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
      </g>
      <g clipPath={`url(#${frameId})`}>
        <g mask={`url(#${cutId})`}>
          <rect className="la-square-letter-p__fx-ink" x="3" y="3" width="18" height="18" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default SquareLetterPIcon
