import { useId, type SVGProps } from 'react'

export interface AwardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// First place: colour is poured down over the face of the medal, with a number 1 standing out of it in white, stays for a
// moment, and runs out again below.
const css = `
.la-award .la-award__fx-pour { opacity: 0; }
.la-award:hover .la-award__fx-pour, .la-award.la-on .la-award__fx-pour { animation: la-award-pour 1s both; }
@keyframes la-award-pour {
  0% { opacity: 1; transform: translateY(-13px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: translateY(13px); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: translateY(13px); }
}
@media (prefers-reduced-motion: reduce) { .la-award .la-award__fx-pour { animation: none !important; } }
`

export function AwardIcon({ size = 24, animate, className, ...props }: AwardIconProps) {
  const id = `la-award-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-award${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-face`}>
          <circle cx="12" cy="8" r="6" />
        </clipPath>
        <mask id={`${id}-one`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" d="M10.4 6.4 12.4 5v6" />
        </mask>
      </defs>
      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
      <circle cx="12" cy="8" r="6" />
      <g mask={`url(#${id}-one)`}>
        <g clipPath={`url(#${id}-face)`}>
          <path className="la-award__fx-pour" fill="currentColor" stroke="none" d="M5 1.5h14v13H5z" />
        </g>
      </g>
    </svg>
  )
}

export default AwardIcon
