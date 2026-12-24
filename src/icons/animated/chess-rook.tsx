import { type SVGProps, useId } from 'react'

export interface ChessRookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Changes sides: ink runs straight up through the tower, the way a rook moves, until it is the black one; after a
// beat it runs on out of the top and the tower is white again.
const css = `
.la-chess-rook .la-chess-rook__fx-ink { opacity: 0; }
.la-chess-rook:hover .la-chess-rook__fx-ink, .la-chess-rook.la-on .la-chess-rook__fx-ink { animation: la-chess-rook-ink 1.05s both; }
.la-chess-rook:hover .la-chess-rook__level, .la-chess-rook.la-on .la-chess-rook__level { animation: la-chess-rook-level 1.05s both; }
@keyframes la-chess-rook-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-chess-rook-level {
  0% { transform: translate(0px, 22px); animation-timing-function: linear; }
  2.86% { transform: translate(0px, 20px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  38.1%, 60.95% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  96.19% { transform: translate(0px, -20px); animation-timing-function: steps(1, end); }
  96.38%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-rook .la-chess-rook__fx-ink, .la-chess-rook .la-chess-rook__level { animation: none !important; } }
`

export function ChessRookIcon({ size = 24, animate, className, ...props }: ChessRookIconProps) {
  const id = `la-chess-rook-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-chess-rook${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-run`}>
          <path className="la-chess-rook__level" d="M0 3h24v20H0z" />
        </clipPath>
        <mask id={`${id}-seams`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth="1.2" d="M5 10.6H19" />
          <path stroke="#000" strokeWidth="1.2" d="M5 16.4H19" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-run)`}>
        <g mask={`url(#${id}-seams)`}>
          <path className="la-chess-rook__fx-ink" fill="currentColor" stroke="none" d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM6 4h12v3a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM8 9h8l1 9H7z" />
        </g>
      </g>
      <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <path d="M10 2v2" />
      <path d="M14 2v2" />
      <path d="m17 18-1-9" />
      <path d="M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2" />
      <path d="M6 4h12" />
      <path d="m7 18 1-9" />
    </svg>
  )
}

export default ChessRookIcon
