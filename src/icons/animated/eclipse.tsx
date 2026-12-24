import { type SVGProps, useId } from 'react'

export interface EclipseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Total eclipse: the moon glides across the sun and darkens as it goes, until it stands in the middle as one black
// disc with a thin ring of light round it; after a moment it glides back out and clears.
const css = `
.la-eclipse .la-eclipse__fx-moon { opacity: 0; }
.la-eclipse .la-eclipse__fx-moon-shade { transform-box: view-box; transform-origin: 17px 7px; }
.la-eclipse:hover .la-eclipse__moon, .la-eclipse.la-on .la-eclipse__moon { animation: la-eclipse-moon 1.05s both; }
.la-eclipse:hover .la-eclipse__fx-moon, .la-eclipse.la-on .la-eclipse__fx-moon { animation: la-eclipse-fx-moon 1.05s both; }
.la-eclipse:hover .la-eclipse__fx-moon-shade, .la-eclipse.la-on .la-eclipse__fx-moon-shade { animation: la-eclipse-fx-moon-shade 1.05s both; }
@keyframes la-eclipse-moon {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  99.05% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-eclipse-fx-moon {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 57.14% { opacity: 1; transform: translate(-5px, 5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  99.05%, 100% { opacity: 0; transform: none; }
}
@keyframes la-eclipse-fx-moon-shade {
  0%, 5.71% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 57.14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-eclipse .la-eclipse__moon, .la-eclipse .la-eclipse__fx-moon, .la-eclipse .la-eclipse__fx-moon-shade { animation: none !important; } }
`

export function EclipseIcon({ size = 24, animate, className, ...props }: EclipseIconProps) {
  const id = `la-eclipse-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-eclipse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-sun`}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <path className="la-eclipse__moon" d="M12 2a7 7 0 1 0 10 10" />
      <g clipPath={`url(#${id}-sun)`}>
        <g className="la-eclipse__fx-moon">
          <circle className="la-eclipse__fx-moon-rim" cx="17" cy="7" r="7.071" />
          <circle className="la-eclipse__fx-moon-shade" cx="17" cy="7" r="7.3" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default EclipseIcon
