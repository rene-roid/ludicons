import { type SVGProps, useId } from 'react'

export interface ChessQueenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Changes sides: ink spreads from the middle of the queen in every direction at once, the way she moves, out to her
// points until she is the black one; after a beat it clears from the middle the same way.
const css = `
.la-chess-queen .la-chess-queen__fx-ink { opacity: 0; }
.la-chess-queen .la-chess-queen__spread, .la-chess-queen .la-chess-queen__open { transform-box: view-box; transform-origin: 12px 14px; transform: scale(0); }
.la-chess-queen:hover .la-chess-queen__fx-ink, .la-chess-queen.la-on .la-chess-queen__fx-ink { animation: la-chess-queen-ink 1.05s both; }
.la-chess-queen:hover .la-chess-queen__spread, .la-chess-queen.la-on .la-chess-queen__spread { animation: la-chess-queen-spread 1.05s both; }
.la-chess-queen:hover .la-chess-queen__open, .la-chess-queen.la-on .la-chess-queen__open { animation: la-chess-queen-open 1.05s both; }
@keyframes la-chess-queen-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-chess-queen-spread {
  0%, 3.81% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  38.1% { transform: none; animation-timing-function: steps(1, end); }
  96.38%, 100% { transform: scale(0); }
}
@keyframes la-chess-queen-open {
  0%, 60.95% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  96.19% { transform: none; animation-timing-function: steps(1, end); }
  96.38%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-chess-queen .la-chess-queen__fx-ink, .la-chess-queen .la-chess-queen__spread, .la-chess-queen .la-chess-queen__open { animation: none !important; } }
`

export function ChessQueenIcon({ size = 24, animate, className, ...props }: ChessQueenIconProps) {
  const id = `la-chess-queen-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-chess-queen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-chess-queen__spread" cx="12" cy="14" r="13.5" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth="1.2" d="M5 16.4H19" />
          <circle className="la-chess-queen__open" cx="12" cy="14" r="13.5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-chess-queen__fx-ink" fill="currentColor" stroke="none" d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM3.571 8.952 5.885 7.663l2.668 3.113a.65.65 0 0 0 1.131-.295l.996-4.982h2.64l.995 4.982a.65.65 0 0 0 1.131.295l2.668-3.113 2.314 1.289L17.5 18h-11zM10 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0M18 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M2 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0" />
      </g>
      <path d="m10.68 5.499-.996 4.982a.65.65 0 0 1-1.131.295L5.885 7.663" />
      <path d="m13.32 5.5.995 4.98a.65.65 0 0 0 1.131.296l2.668-3.113" />
      <path d="M20.428 8.952 17.5 18" />
      <path d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <path d="M6.5 18 3.571 8.952" />
      <circle cx="12" cy="4" r="2" />
      <circle cx="20" cy="7" r="2" />
      <circle cx="4" cy="7" r="2" />
    </svg>
  )
}

export default ChessQueenIcon
