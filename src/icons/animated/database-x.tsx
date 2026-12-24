import { type SVGProps, useId } from 'react'

export interface DatabaseXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Deleted: the drum fills up with data, the X is lifted off and slammed back against it, and the jolt knocks
// everything up and out: the ink leaves through the top and the drum is empty.
const css = `
.la-database-x__x { transform-box: view-box; transform-origin: 19.5px 19.5px; }
.la-database-x__fx-slug { opacity: 0; }
.la-database-x:hover .la-database-x__jolt, .la-database-x.la-on .la-database-x__jolt { animation: la-database-x-jolt 0.85s both; }
.la-database-x:hover .la-database-x__mid, .la-database-x.la-on .la-database-x__mid { animation: la-database-x-mid 0.85s both; }
.la-database-x:hover .la-database-x__fx-slug, .la-database-x.la-on .la-database-x__fx-slug { animation: la-database-x-slug 0.85s both; }
.la-database-x:hover .la-database-x__x, .la-database-x.la-on .la-database-x__x { animation: la-database-x-x 0.85s both; }
@keyframes la-database-x-jolt {
  0% { transform: none; animation-timing-function: steps(1, end); }
  55.59% { transform: translate(-1.5px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.41% { transform: none; }
  100% { transform: none; }
}
@keyframes la-database-x-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  23.47% { opacity: 0; animation-timing-function: steps(1, end); }
  65.47% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-database-x-slug {
  0% { opacity: 0; transform: translateY(14px); animation-timing-function: steps(1, end); }
  7.41% { opacity: 1; transform: translateY(14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.53% { opacity: 1; transform: translateY(7px); }
  22.24% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.35% { opacity: 1; transform: none; }
  55.59% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84% { opacity: 1; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  84.12% { opacity: 0; transform: translateY(-14px); }
  100% { opacity: 0; transform: translateY(-14px); }
}
@keyframes la-database-x-x {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  29.65% { transform: translate(-.4px, -3px) rotate(24deg); }
  40.76% { transform: translate(-.4px, -3px) rotate(24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.59% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-database-x .la-database-x__jolt, .la-database-x .la-database-x__mid, .la-database-x .la-database-x__fx-slug, .la-database-x .la-database-x__x { animation: none !important; } }
`

export function DatabaseXIcon({ size = 24, animate, className, ...props }: DatabaseXIconProps) {
  const id = `la-database-x-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-database-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M3 12a9 3 0 0 0 18 0" stroke="#000" />
          <path className="la-database-x__x" d="m17 17 5 5M22 17l-5 5" stroke="#000" strokeWidth={6} />
        </mask>
        <clipPath id={`${id}-body`}><path d="M3 5a9 3 0 0 0 18 0V19a9 3 0 0 1-18 0z" /></clipPath>
      </defs>
      <g className="la-database-x__jolt">
        <path d="M19.323 13.744A9 3 0 0 0 21 12" />
        <path d="M21 13.127V5" />
        <path className="la-database-x__mid" d="M3 12a9 3 0 0 0 10.563 2.954" />
        <path d="M3 5v14a9 3 0 0 0 10 2.981" />
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <g mask={`url(#${id}-cut)`}>
          <g clipPath={`url(#${id}-body)`}>
            <path className="la-database-x__fx-slug" fill="currentColor" stroke="none" d="M3 5a9 3 0 0 0 18 0V19a9 3 0 0 1-18 0z" />
          </g>
        </g>
      </g>
      <g className="la-database-x__x">
        <path d="m17 17 5 5" />
        <path d="m22 17-5 5" />
      </g>
    </svg>
  )
}

export default DatabaseXIcon
