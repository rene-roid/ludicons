import { useId, type SVGProps } from 'react'

export interface BadgeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sealed: ink closes in from the rim until the badge is one solid seal, which is given a quarter turn as a
// gleam crosses it, and opens up again from the middle. The outline has eight equal lobes, so the turn ends
// exactly where it began.
const css = `
.la-badge .la-badge__hole, .la-badge .la-badge__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge .la-badge__fx-ink, .la-badge .la-badge__fx-gleam { opacity: 0; }
.la-badge:hover .la-badge__seal, .la-badge.la-on .la-badge__seal { animation: la-badge-turn .95s both; }
.la-badge:hover .la-badge__fx-ink, .la-badge.la-on .la-badge__fx-ink { animation: la-badge-ink .95s both; }
.la-badge:hover .la-badge__hole, .la-badge.la-on .la-badge__hole { animation: la-badge-hole .95s both; }
.la-badge:hover .la-badge__fx-gleam, .la-badge.la-on .la-badge__fx-gleam { animation: la-badge-gleam .95s both; }
@keyframes la-badge-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.68% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  72.63% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  72.74%, 100% { transform: none; }
}
@keyframes la-badge-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 0; }
}
@keyframes la-badge-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  20% { transform: scale(0); animation-timing-function: linear; }
  70.53% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { transform: none; }
}
@keyframes la-badge-gleam {
  0% { opacity: 1; transform: translate(-19px, 0); animation-timing-function: linear; }
  24.21% { opacity: 1; transform: translate(-19px, 0); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  67.37%, 100% { opacity: 1; transform: translate(19px, 0); }
}
@media (prefers-reduced-motion: reduce) { .la-badge .la-badge__seal, .la-badge .la-badge__fx-ink, .la-badge .la-badge__hole, .la-badge .la-badge__fx-gleam { animation: none !important; } }
`

export function BadgeIcon({ size = 24, animate, className, ...props }: BadgeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-badge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-badge-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-badge__fx-gleam" stroke="#000" strokeLinecap="butt" strokeWidth={3} d="M5 25 19-1" />
          <path className="la-badge__hole" fill="#000" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <g className="la-badge__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
      <g mask={`url(#la-badge-ink-${uid})`}>
        <g className="la-badge__seal">
          <path className="la-badge__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </g>
      </g>
    </svg>
  )
}

export default BadgeIcon
