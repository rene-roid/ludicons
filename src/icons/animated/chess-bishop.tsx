import { type SVGProps, useId } from 'react'

export interface ChessBishopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Changing sides on the diagonal, the only way a bishop ever goes: black ink sweeps through it from corner to
// corner along the cut in its hat, so the white bishop turns into the black one, which lands with a thud; then the
// ink sweeps on out of the other corner and it is white again.
const css = `
.la-chess-bishop .la-chess-bishop__fx-ink { opacity: 0; }
.la-chess-bishop:hover .la-chess-bishop__thud, .la-chess-bishop.la-on .la-chess-bishop__thud { animation: la-chess-bishop-thud 1.15s both; }
.la-chess-bishop:hover .la-chess-bishop__fx-ink, .la-chess-bishop.la-on .la-chess-bishop__fx-ink { animation: la-chess-bishop-ink 1.15s both; }
.la-chess-bishop:hover .la-chess-bishop__sweep, .la-chess-bishop.la-on .la-chess-bishop__sweep { animation: la-chess-bishop-sweep 1.15s both; }
.la-chess-bishop:hover .la-chess-bishop__cut, .la-chess-bishop.la-on .la-chess-bishop__cut { animation: la-chess-bishop-cut 1.15s both; }
@keyframes la-chess-bishop-thud {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.3%, 28.7% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.39%, 100% { transform: none; }
}
@keyframes la-chess-bishop-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.96% { opacity: 1; animation-timing-function: steps(1, end); }
  90.43%, 100% { opacity: 0; }
}
@keyframes la-chess-bishop-sweep {
  0%, 6.96% { transform: translate(22px, -22px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  36.52%, 60.87% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  90.43% { transform: translate(-22px, 22px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chess-bishop-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15.65% { opacity: 0; animation-timing-function: steps(1, end); }
  74.78%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-bishop .la-chess-bishop__thud, .la-chess-bishop .la-chess-bishop__fx-ink, .la-chess-bishop .la-chess-bishop__sweep, .la-chess-bishop .la-chess-bishop__cut { animation: none !important; } }
`

export function ChessBishopIcon({ size = 24, animate, className, ...props }: ChessBishopIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const sideId = `la-chess-bishop-side-${uid}`
  const notchId = `la-chess-bishop-notch-${uid}`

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
        <clipPath id={sideId}>
          <path className="la-chess-bishop__sweep" d="M12-10 34 12 12 34-10 12z" />
        </clipPath>
        <mask id={notchId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" d="m17.5 5.5-4 4" />
          <path stroke="#000" strokeWidth="1.2" d="M7 17.5h10" />
        </mask>
      </defs>
      <g className="la-chess-bishop__thud">
        <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
        <path d="M15 18c1.5-.615 3-2.461 3-4.923C18 8.769 14.5 4.462 12 2 9.5 4.462 6 8.77 6 13.077 6 15.539 7.5 17.385 9 18" />
        <path className="la-chess-bishop__cut" d="m16 7-2.5 2.5" />
        <path d="M9 2h6" />
        <g clipPath={`url(#${sideId})`} mask={`url(#${notchId})`}>
          <path className="la-chess-bishop__fx-ink" fill="currentColor" stroke="none" d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM15 18c1.5-.615 3-2.461 3-4.923C18 8.769 14.5 4.462 12 2 9.5 4.462 6 8.77 6 13.077 6 15.539 7.5 17.385 9 18z" />
        </g>
      </g>
    </svg>
  )
}

export default ChessBishopIcon
