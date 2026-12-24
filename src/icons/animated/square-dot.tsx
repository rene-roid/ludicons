import { type SVGProps, useId } from 'react'

export interface SquareDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Selected: the dot is pressed, and ink bursts out of it until the box is solid; a white ring opens round the dot, holds,
// and spreads out to the walls to leave the dot in its box again.
// The ring is cut out of the ink with a mask.
const css = `
.la-square-dot .la-square-dot__fx-ink { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-square-dot .la-square-dot__ring { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-square-dot .la-square-dot__dot { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-dot:hover .la-square-dot__dot, .la-square-dot.la-on .la-square-dot__dot { animation: la-square-dot-dot 1s both; }
.la-square-dot:hover .la-square-dot__fx-ink, .la-square-dot.la-on .la-square-dot__fx-ink { animation: la-square-dot-ink 1s both; }
.la-square-dot:hover .la-square-dot__ring, .la-square-dot.la-on .la-square-dot__ring { animation: la-square-dot-ring 1s both; }
@keyframes la-square-dot-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 100% { transform: none; }
}
@keyframes la-square-dot-ink {
  0% { opacity: 0; transform: scale(.08); animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: scale(.08); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-dot-ring {
  0%, 32% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 68% { transform: scale(.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dot .la-square-dot__dot, .la-square-dot .la-square-dot__fx-ink, .la-square-dot .la-square-dot__ring { animation: none !important; } }
`

export function SquareDotIcon({ size = 24, animate, className, ...props }: SquareDotIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-square-dot-frame-${uid}`
  const ringId = `la-square-dot-ring-${uid}`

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
      className={`la-square-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={ringId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-square-dot__ring" cx="12" cy="12" r="13" fill="black" stroke="none" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g clipPath={`url(#${frameId})`}>
        <g mask={`url(#${ringId})`}>
          <circle className="la-square-dot__fx-ink" cx="12" cy="12" r="13" fill="currentColor" stroke="none" />
        </g>
      </g>
      <circle className="la-square-dot__dot" cx="12" cy="12" r="1" />
    </svg>
  )
}

export default SquareDotIcon
