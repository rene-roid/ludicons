import { type SVGProps, useId } from 'react'

export interface TicTacToeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A quick game: the board is wiped, X goes, O goes, X goes and wins; a line is struck through the winning pair. Then
// the line is taken off and the last O gets its go after all.
const css = `
.la-tic-tac-toe .la-tic-tac-toe__fx-strike { opacity: 0; }
.la-tic-tac-toe:hover .la-tic-tac-toe__xa1, .la-tic-tac-toe.la-on .la-tic-tac-toe__xa1 { animation: la-tic-tac-toe-xa1 1.2s both; }
.la-tic-tac-toe:hover .la-tic-tac-toe__xa2, .la-tic-tac-toe.la-on .la-tic-tac-toe__xa2 { animation: la-tic-tac-toe-xa2 1.2s both; }
.la-tic-tac-toe:hover .la-tic-tac-toe__oa, .la-tic-tac-toe.la-on .la-tic-tac-toe__oa { animation: la-tic-tac-toe-oa 1.2s both; }
.la-tic-tac-toe:hover .la-tic-tac-toe__xb1, .la-tic-tac-toe.la-on .la-tic-tac-toe__xb1 { animation: la-tic-tac-toe-xb1 1.2s both; }
.la-tic-tac-toe:hover .la-tic-tac-toe__xb2, .la-tic-tac-toe.la-on .la-tic-tac-toe__xb2 { animation: la-tic-tac-toe-xb2 1.2s both; }
.la-tic-tac-toe:hover .la-tic-tac-toe__ob, .la-tic-tac-toe.la-on .la-tic-tac-toe__ob { animation: la-tic-tac-toe-ob 1.2s both; }
.la-tic-tac-toe:hover .la-tic-tac-toe__fx-strike, .la-tic-tac-toe.la-on .la-tic-tac-toe__fx-strike { animation: la-tic-tac-toe-strike 1.2s both; }
@keyframes la-tic-tac-toe-xa1 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  9.33% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  13.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  19.17%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tic-tac-toe-xa2 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  9.33% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  19.58% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  25.42%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tic-tac-toe-oa {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  9.33% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  37.5%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tic-tac-toe-xb1 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  9.33% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  39.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  45%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tic-tac-toe-xb2 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  9.33% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  45.42% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  51.25%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tic-tac-toe-ob {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  9.33% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  84.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  95%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tic-tac-toe-strike {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: linear; }
  74.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  83.42%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.02; }
}
@media (prefers-reduced-motion: reduce) { .la-tic-tac-toe .la-tic-tac-toe__xa1, .la-tic-tac-toe .la-tic-tac-toe__xa2, .la-tic-tac-toe .la-tic-tac-toe__oa, .la-tic-tac-toe .la-tic-tac-toe__xb1, .la-tic-tac-toe .la-tic-tac-toe__xb2, .la-tic-tac-toe .la-tic-tac-toe__ob, .la-tic-tac-toe .la-tic-tac-toe__fx-strike { animation: none !important; } }
`

export function TicTacToeIcon({ size = 24, animate, className, ...props }: TicTacToeIconProps) {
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
      className={`la-tic-tac-toe${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-tic-tac-toe-grid-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-tic-tac-toe__fx-strike" pathLength={1} stroke="#000" strokeWidth={5} d="M1.5 1.5 22.5 22.5" />
        </mask>
      </defs>
      <g mask={`url(#la-tic-tac-toe-grid-${uid})`}>
        <path d="M12 2v20" />
        <path d="M22 12H2" />
      </g>
      <g>
        <path className="la-tic-tac-toe__xa1" pathLength={1} d="M8 3 3 8" />
        <path className="la-tic-tac-toe__xa2" pathLength={1} d="M8 8 3 3" />
        <path className="la-tic-tac-toe__xb1" pathLength={1} d="m21 16-5 5" />
        <path className="la-tic-tac-toe__xb2" pathLength={1} d="m21 21-5-5" />
      </g>
      <circle className="la-tic-tac-toe__oa" pathLength={1} cx="18.5" cy="5.5" r="2.5" />
      <circle className="la-tic-tac-toe__ob" pathLength={1} cx="5.5" cy="18.5" r="2.5" />
      <path className="la-tic-tac-toe__fx-strike" pathLength={1} d="M1.5 1.5 22.5 22.5" />
    </svg>
  )
}

export default TicTacToeIcon
