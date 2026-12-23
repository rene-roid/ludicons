import { useId, type SVGProps } from 'react'

export interface ChessBishopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// a deep bow: the bishop draws himself up and leans back, then bows low from the waist over his planted base, holds it, and straightens up again
const css = `
.la-chess-bishop__mitre { transform-box: view-box; transform-origin: 12px 18px; }
.la-chess-bishop:hover .la-chess-bishop__mitre, .la-chess-bishop.la-on .la-chess-bishop__mitre { animation: la-chess-bishop-bow 1.1s both; }
@keyframes la-chess-bishop-bow {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  48%, 62% { transform: rotate(28deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-bishop .la-chess-bishop__mitre { animation: none !important; } }
`

export function ChessBishopIcon({ size = 24, animate, className, ...props }: ChessBishopIconProps) {
  const clip = `la-chess-bishop-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-chess-bishop${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clip}><path d="M-4-4h32v22H-4z" /></clipPath>
      </defs>
      {/* his foot goes down inside the base as he bows, never across it */}
      <g clipPath={`url(#${clip})`}>
        <g className="la-chess-bishop__mitre">
          <path d="M15 18c1.5-.615 3-2.461 3-4.923C18 8.769 14.5 4.462 12 2 9.5 4.462 6 8.77 6 13.077 6 15.539 7.5 17.385 9 18" />
          <path d="m16 7-2.5 2.5" />
          <path d="M9 2h6" />
        </g>
      </g>
      <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
    </svg>
  )
}

export default ChessBishopIcon
