import { type SVGProps, useId } from 'react'

export interface WheatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Harvest time: the ear ripens grain by grain from the stem up until it is solid but for the seams between the grains, holds for a beat, and the colour
// runs on out through the tip.
const css = `
.la-wheat .la-wheat__fx-ink { opacity: 0; }
.la-wheat .la-wheat__fx-ripe { opacity: 0; transform: translate(-22px, 22px); }
.la-wheat:hover .la-wheat__fx-ink, .la-wheat.la-on .la-wheat__fx-ink, .la-wheat:hover .la-wheat__fx-ripe, .la-wheat.la-on .la-wheat__fx-ripe { animation: la-wheat-fx-ink 1s both; }
@keyframes la-wheat-fx-ink {
  0% { opacity: 0; transform: translate(-22px, 22px); animation-timing-function: steps(1, end); }
  0% { opacity: 1; transform: translate(-22px, 22px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45%, 52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96% { opacity: 1; transform: translate(22px, -22px); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: translate(22px, -22px); }
}
@media (prefers-reduced-motion: reduce) { .la-wheat .la-wheat__fx-ink, .la-wheat .la-wheat__fx-ripe { animation: none !important; } }
`

export function WheatIcon({ size = 24, animate, className, ...props }: WheatIconProps) {
  const id = `la-wheat-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-wheat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-ears`}>
          <path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
          <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
          <path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
          <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" />
          <path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
          <path d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
          <path d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
        </clipPath>
        <clipPath id={`${id}-ripe`}>
          <path className="la-wheat__fx-ripe" d="M12-10 34 12 12 34-10 12z" />
        </clipPath>
        <mask id={`${id}-veins`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-ripe)`}>
            <path stroke="#000" strokeWidth={1.1} strokeLinecap="butt" d="M5 19 16 8M5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19M9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15M13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11M13 19l-1.53-1.53a3.5 3.5 0 0 0-4.94 0L5 19M17 15l-1.53-1.53a3.5 3.5 0 0 0-4.94 0L9 15M21 11l-1.53-1.53a3.5 3.5 0 0 0-4.94 0L13 11" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-veins)`}>
      <path d="M2 22 16 8" />
      <path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
      <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
      <path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
      <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" />
      <path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
      <path d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
      <path d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
      <g clipPath={`url(#${id}-ears)`}>
        <path className="la-wheat__fx-ink" fill="currentColor" stroke="none" d="M12-10 34 12 12 34-10 12z" />
      </g>
      </g>
    </svg>
  )
}

export default WheatIcon
