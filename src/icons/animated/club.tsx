import { type SVGProps, useId } from 'react'

export interface ClubIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A strong suit: ink wells up in the three lobes of the club, one after another, until it is solid; it is held for a
// beat and opens up again from the middle.
const css = `
.la-club .la-club__hole { transform: none; transform-box: view-box; transform-origin: 12px 12.4px; }
.la-club .la-club__fx-lobe-1 { opacity: 0; transform-box: view-box; transform-origin: 7.5px 14.5px; }
.la-club .la-club__fx-lobe-2 { opacity: 0; transform-box: view-box; transform-origin: 12px 7.5px; }
.la-club .la-club__fx-lobe-3 { opacity: 0; transform-box: view-box; transform-origin: 16.5px 14.5px; }
.la-club:hover .la-club__fx-lobe-1, .la-club.la-on .la-club__fx-lobe-1 { animation: la-club-lobe-1 1.05s both; }
.la-club:hover .la-club__fx-lobe-2, .la-club.la-on .la-club__fx-lobe-2 { animation: la-club-lobe-2 1.05s both; }
.la-club:hover .la-club__fx-lobe-3, .la-club.la-on .la-club__fx-lobe-3 { animation: la-club-lobe-3 1.05s both; }
.la-club:hover .la-club__hole, .la-club.la-on .la-club__hole { animation: la-club-hole 1.05s both; }
@keyframes la-club-lobe-1 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  2.86% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  24.76% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.43%, 100% { opacity: 0; transform: none; }
}
@keyframes la-club-lobe-2 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  17.14% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  39.05% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.43%, 100% { opacity: 0; transform: none; }
}
@keyframes la-club-lobe-3 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  31.43% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  53.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.43%, 100% { opacity: 0; transform: none; }
}
@keyframes la-club-hole {
  0%, 66.67% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  95.24%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-club .la-club__fx-lobe-1, .la-club .la-club__fx-lobe-2, .la-club .la-club__fx-lobe-3, .la-club .la-club__hole { animation: none !important; } }
`

export function ClubIcon({ size = 24, animate, className, ...props }: ClubIconProps) {
  const id = `la-club-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-club${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-club`}>
          <path d="M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-club__hole" fill="#000" stroke="#000" d="M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z" />
        </mask>
      </defs>
      <path d="M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z" />
      <path d="M12 17.66V22" />
      <g mask={`url(#${id}-ink)`}>
        <g clipPath={`url(#${id}-club)`} fill="currentColor" stroke="none">
          <circle className="la-club__fx-lobe-1" cx="7.5" cy="14.5" r="6.6" />
          <circle className="la-club__fx-lobe-2" cx="12" cy="7.5" r="6.6" />
          <circle className="la-club__fx-lobe-3" cx="16.5" cy="14.5" r="6.6" />
        </g>
      </g>
    </svg>
  )
}

export default ClubIcon
