import { type SVGProps, useId } from 'react'

export interface ChessPawnIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Promoted: from the foot up, the pawn turns into a solid black queen, who stands there for a beat; then the change
// runs back down and it is the same pawn again.
const css = `
.la-chess-pawn .la-chess-pawn__fx-queen { opacity: 0; }
.la-chess-pawn:hover .la-chess-pawn__fx-queen, .la-chess-pawn.la-on .la-chess-pawn__fx-queen { animation: la-chess-pawn-queen 1.1s both; }
.la-chess-pawn:hover .la-chess-pawn__high, .la-chess-pawn.la-on .la-chess-pawn__high, .la-chess-pawn:hover .la-chess-pawn__low, .la-chess-pawn.la-on .la-chess-pawn__low { animation: la-chess-pawn-high 1.1s both; }
@keyframes la-chess-pawn-queen {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.45%, 100% { opacity: 0; }
}
@keyframes la-chess-pawn-high {
  0% { transform: none; animation-timing-function: linear; }
  1.82% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  38.18%, 60% { transform: translate(0px, -24px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  97.27%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-pawn .la-chess-pawn__fx-queen, .la-chess-pawn .la-chess-pawn__high, .la-chess-pawn .la-chess-pawn__low { animation: none !important; } }
`

export function ChessPawnIcon({ size = 24, animate, className, ...props }: ChessPawnIconProps) {
  const id = `la-chess-pawn-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-chess-pawn${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}>
          <path className="la-chess-pawn__high" d="M0-1h24v25H0z" />
        </clipPath>
        <clipPath id={`${id}-below`}>
          <path className="la-chess-pawn__low" d="M0 24h24v25H0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-above)`}>
        <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
        <path d="m14.5 10 1.5 8" />
        <path d="M7 10h10" />
        <path d="m8 18 1.5-8" />
        <circle cx="12" cy="6" r="4" />
      </g>
      <g clipPath={`url(#${id}-below)`}>
        <g className="la-chess-pawn__fx-queen" fill="currentColor">
          <path className="la-chess-pawn__fx-queen-body" d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
          <path className="la-chess-pawn__fx-queen-body" d="M4.4 8.6 5.9 7.7 8.55 10.78a.65.65 0 0 0 1.13-.3l1-4.98h2.64l1 4.98a.65.65 0 0 0 1.13.3l2.65-3.08 1.5.9L17.5 15h-11z" />
          <path className="la-chess-pawn__fx-queen-body" stroke="none" d="M1.2 7a2.8 2.8 0 1 0 5.6 0 2.8 2.8 0 1 0-5.6 0M9.2 4a2.8 2.8 0 1 0 5.6 0 2.8 2.8 0 1 0-5.6 0M17.2 7a2.8 2.8 0 1 0 5.6 0 2.8 2.8 0 1 0-5.6 0" />
        </g>
      </g>
    </svg>
  )
}

export default ChessPawnIcon
