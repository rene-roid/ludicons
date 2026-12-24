import { type SVGProps, useId } from 'react'

export interface DatabaseXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Deleted: the drum is full of data, the X is lifted off and slammed back against it, and the jolt knocks everything
// out of the open top: a 1 and a 0 fly off and the drum is empty.
const css = `
.la-database-x { overflow: visible; }
.la-database-x__x { transform-box: view-box; transform-origin: 19.5px 19.5px; }
.la-database-x__fx-one, .la-database-x__fx-zero { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-database-x__fx-slug { opacity: 0; }
.la-database-x:hover .la-database-x__jolt, .la-database-x.la-on .la-database-x__jolt { animation: la-database-x-jolt 1.05s both; }
.la-database-x:hover .la-database-x__mid, .la-database-x.la-on .la-database-x__mid { animation: la-database-x-mid 1.05s both; }
.la-database-x:hover .la-database-x__fx-slug, .la-database-x.la-on .la-database-x__fx-slug { animation: la-database-x-slug 1.05s both; }
.la-database-x:hover .la-database-x__x, .la-database-x.la-on .la-database-x__x { animation: la-database-x-x 1.05s both; }
.la-database-x:hover .la-database-x__fx-one, .la-database-x.la-on .la-database-x__fx-one { animation: la-database-x-one 1.05s both; }
.la-database-x:hover .la-database-x__fx-zero, .la-database-x.la-on .la-database-x__fx-zero { animation: la-database-x-zero 1.05s both; }
@keyframes la-database-x-jolt {
  0% { transform: none; animation-timing-function: steps(1, end); }
  45% { transform: translate(-1.5px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57% { transform: none; }
  100% { transform: none; }
}
@keyframes la-database-x-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  19% { opacity: 0; animation-timing-function: steps(1, end); }
  53% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-database-x-slug {
  0% { opacity: 0; transform: translateY(14px); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: translateY(14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { opacity: 1; transform: translateY(7px); }
  18% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { opacity: 1; transform: none; }
  45% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62% { opacity: 1; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  62.1% { opacity: 0; transform: translateY(-14px); }
  100% { opacity: 0; transform: translateY(-14px); }
}
@keyframes la-database-x-x {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  24% { transform: translate(1.5px, -3.5px) rotate(24deg); }
  33% { transform: translate(1.5px, -3.5px) rotate(24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-database-x-one {
  0% { opacity: 0; transform: translate(12px, 14px); animation-timing-function: steps(1, end); }
  47% { opacity: 1; transform: translate(12px, 14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { opacity: 1; transform: translate(6px, -6.5px) rotate(-24deg); }
  70% { opacity: 1; transform: translate(6px, -6.5px) rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82% { opacity: 0; transform: translate(3.9px, -3px) rotate(-43.2deg); }
  100% { opacity: 0; transform: translate(3.9px, -3px) rotate(-43.2deg); }
}
@keyframes la-database-x-zero {
  0% { opacity: 0; transform: translate(12px, 14px); animation-timing-function: steps(1, end); }
  47% { opacity: 1; transform: translate(12px, 14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { opacity: 1; transform: translate(17.5px, -6.5px) rotate(24deg); }
  70% { opacity: 1; transform: translate(17.5px, -6.5px) rotate(24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82% { opacity: 0; transform: translate(19.425px, -3px) rotate(43.2deg); }
  100% { opacity: 0; transform: translate(19.425px, -3px) rotate(43.2deg); }
}
@media (prefers-reduced-motion: reduce) { .la-database-x .la-database-x__jolt, .la-database-x .la-database-x__mid, .la-database-x .la-database-x__fx-slug, .la-database-x .la-database-x__x, .la-database-x .la-database-x__fx-one, .la-database-x .la-database-x__fx-zero { animation: none !important; } }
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
        <clipPath id={`${id}-mouth`}><path d="M-12-24H36V5H21a9 3 0 0 1-18 0H-12z" /></clipPath>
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
      <g clipPath={`url(#${id}-mouth)`}>
        <path className="la-database-x__fx-one" d="M-1.7-1.7L.2-3V3" />
        <path className="la-database-x__fx-zero" d="M-1.8-1.2a1.8 1.8 0 0 1 3.6 0v2.4a1.8 1.8 0 0 1-3.6 0z" />
      </g>
      <g className="la-database-x__x">
        <path d="m17 17 5 5" />
        <path d="m22 17-5 5" />
      </g>
    </svg>
  )
}

export default DatabaseXIcon
