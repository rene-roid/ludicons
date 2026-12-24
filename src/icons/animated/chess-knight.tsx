import { type SVGProps, useId } from 'react'

export interface ChessKnightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Changes sides: ink moves through the knight in an L, up his back and then across to his nose, until he is the black
// one; after a beat it leaves by the same two steps.
const css = `
.la-chess-knight .la-chess-knight__fx-ink { opacity: 0; }
.la-chess-knight .la-chess-knight__across { transform-box: view-box; transform-origin: 11.5px 12px; }
.la-chess-knight:hover .la-chess-knight__fx-ink, .la-chess-knight.la-on .la-chess-knight__fx-ink { animation: la-chess-knight-ink 1.1s both; }
.la-chess-knight:hover .la-chess-knight__up, .la-chess-knight.la-on .la-chess-knight__up { animation: la-chess-knight-up 1.1s both; }
.la-chess-knight:hover .la-chess-knight__mane, .la-chess-knight.la-on .la-chess-knight__mane { animation: la-chess-knight-mane 1.1s both; }
.la-chess-knight:hover .la-chess-knight__across, .la-chess-knight.la-on .la-chess-knight__across { animation: la-chess-knight-across 1.1s both; }
@keyframes la-chess-knight-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.55%, 100% { opacity: 0; }
}
@keyframes la-chess-knight-up {
  0% { transform: translate(0px, 24px); animation-timing-function: linear; }
  1.82% { transform: translate(0px, 22.5px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  26.36%, 60% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  81.82% { transform: translate(0px, -24px); animation-timing-function: steps(1, end); }
  96.55%, 100% { transform: none; }
}
@keyframes la-chess-knight-mane {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  23.82% { opacity: 0; animation-timing-function: steps(1, end); }
  75.64%, 100% { opacity: 1; }
}
@keyframes la-chess-knight-across {
  0%, 22.73% { transform: scaleX(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  40.91%, 77.27% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  96.36% { transform: translate(-10px, 0px); animation-timing-function: steps(1, end); }
  96.55%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-knight .la-chess-knight__fx-ink, .la-chess-knight .la-chess-knight__up, .la-chess-knight .la-chess-knight__mane, .la-chess-knight .la-chess-knight__across { animation: none !important; } }
`

export function ChessKnightIcon({ size = 24, animate, className, ...props }: ChessKnightIconProps) {
  const id = `la-chess-knight-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-chess-knight${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-run`}>
          <path className="la-chess-knight__up" d="M11.4 0H24v24H11.4z" />
          <path className="la-chess-knight__across" d="M1.5 0h10v24h-10z" />
        </clipPath>
        <mask id={`${id}-seams`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth="1.2" d="M5 16.4H19" />
          <path stroke="#000" strokeWidth="1.8" d="m14.8 5.2 3-3M16.8 8.2l3-3" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-run)`}>
        <g mask={`url(#${id}-seams)`}>
          <path className="la-chess-knight__fx-ink" fill="currentColor" stroke="none" d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456L7 18z" />
        </g>
      </g>
      <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <path d="M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456" />
      <path className="la-chess-knight__mane" d="m15 5 1.425-1.425" />
      <path className="la-chess-knight__mane" d="m17 8 1.53-1.53" />
      <path d="M9.713 12.185 7 18" />
    </svg>
  )
}

export default ChessKnightIcon
