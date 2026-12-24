import { type SVGProps, useId } from 'react'

export interface ChessKingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Changes sides: ink closes in from the outline to the middle of the king until he is the black one, stands for a
// beat, and opens up again the same way.
const css = `
.la-chess-king .la-chess-king__fx-ink { opacity: 0; }
.la-chess-king .la-chess-king__open { transform-box: view-box; transform-origin: 12px 13px; }
.la-chess-king .la-chess-king__open-base { transform-box: view-box; transform-origin: 12px 20px; }
.la-chess-king:hover .la-chess-king__fx-ink, .la-chess-king.la-on .la-chess-king__fx-ink { animation: la-chess-king-ink 1.05s both; }
.la-chess-king:hover .la-chess-king__open, .la-chess-king.la-on .la-chess-king__open { animation: la-chess-king-open 1.05s both; }
.la-chess-king:hover .la-chess-king__open-base, .la-chess-king.la-on .la-chess-king__open-base { animation: la-chess-king-open-base 1.05s both; }
@keyframes la-chess-king-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-chess-king-open {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31.43%, 60.95% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-chess-king-open-base {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  23.81%, 66.67% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-king .la-chess-king__fx-ink, .la-chess-king .la-chess-king__open, .la-chess-king .la-chess-king__open-base { animation: none !important; } }
`

export function ChessKingIcon({ size = 24, animate, className, ...props }: ChessKingIconProps) {
  const id = `la-chess-king-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-chess-king${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth="1.2" d="M5 16.4H19" />
          <path className="la-chess-king__open" fill="#000" stroke="none" d="m6.7 18-1-1C4.35 15.682 3 14.09 3 12a5 5 0 0 1 4.95-5c1.584 0 2.7.455 4.05 1.818C13.35 7.455 14.466 7 16.05 7A5 5 0 0 1 21 12c0 2.082-1.359 3.673-2.7 5l-1 1z" />
          <path className="la-chess-king__open-base" fill="#000" stroke="none" d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-chess-king__fx-ink" fill="currentColor" stroke="none" d="m6.7 18-1-1C4.35 15.682 3 14.09 3 12a5 5 0 0 1 4.95-5c1.584 0 2.7.455 4.05 1.818C13.35 7.455 14.466 7 16.05 7A5 5 0 0 1 21 12c0 2.082-1.359 3.673-2.7 5l-1 1zM4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      </g>
      <path d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <path d="m6.7 18-1-1C4.35 15.682 3 14.09 3 12a5 5 0 0 1 4.95-5c1.584 0 2.7.455 4.05 1.818C13.35 7.455 14.466 7 16.05 7A5 5 0 0 1 21 12c0 2.082-1.359 3.673-2.7 5l-1 1" />
      <path d="M10 4h4" />
      <path d="M12 2v6.818" />
    </svg>
  )
}

export default ChessKingIcon
