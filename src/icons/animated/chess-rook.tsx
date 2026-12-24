import { useId, type SVGProps } from 'react'

export interface ChessRookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The tower is taken: a flagpole shoots up out of the battlements, a big solid flag snaps open on it and waves in the
// wind, then it is furled and the pole sinks back into the rook. The flag flies above the frame, which is let show.
const css = `
.la-chess-rook { overflow: visible; }
.la-chess-rook .la-chess-rook__fx-pole, .la-chess-rook .la-chess-rook__fx-flag { opacity: 0; }
.la-chess-rook .la-chess-rook__fx-flag { transform-box: view-box; transform-origin: 12px -5.5px; }
.la-chess-rook:hover .la-chess-rook__mast, .la-chess-rook.la-on .la-chess-rook__mast { animation: la-chess-rook-hoist 1.25s both; }
.la-chess-rook:hover .la-chess-rook__fx-pole, .la-chess-rook.la-on .la-chess-rook__fx-pole { animation: la-chess-rook-show 1.25s both; }
.la-chess-rook:hover .la-chess-rook__fx-flag, .la-chess-rook.la-on .la-chess-rook__fx-flag { animation: la-chess-rook-wave 1.25s both; }
@keyframes la-chess-rook-hoist {
  0% { transform: translate(0px, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 73.6% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88% { transform: translate(0px, 12px); animation-timing-function: steps(1, end); }
  88.08% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chess-rook-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@keyframes la-chess-rook-wave {
  0% { opacity: 0; transform: skewY(0deg) scaleX(0.12); animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; transform: skewY(0deg) scaleX(0.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.4% { opacity: 1; transform: skewY(-9deg) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { opacity: 1; transform: skewY(9deg) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.6% { opacity: 1; transform: skewY(-9deg) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.2% { opacity: 1; transform: skewY(7deg) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.4% { opacity: 1; transform: skewY(0deg) scaleX(0.12); animation-timing-function: steps(1, end); }
  74.48%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-rook .la-chess-rook__mast, .la-chess-rook .la-chess-rook__fx-pole, .la-chess-rook .la-chess-rook__fx-flag { animation: none !important; } }
`

export function ChessRookIcon({ size = 24, animate, className, ...props }: ChessRookIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-chess-rook-sky-${uid}`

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
        <mask id={skyId} maskUnits="userSpaceOnUse" x="0" y="-16" width="32" height="20">
          <rect x="0" y="-16" width="32" height="19.5" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <path d="M10 2v2" />
      <path d="M14 2v2" />
      <path d="m17 18-1-9" />
      <path d="M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2" />
      <path d="M6 4h12" />
      <path d="m7 18 1-9" />
      <g mask={`url(#${skyId})`}>
        <g className="la-chess-rook__mast">
          <path className="la-chess-rook__fx-pole" d="M12 3V-8.4" />
          <path className="la-chess-rook__fx-flag" fill="currentColor" d="M12.2-9h9.6l-2.8 3.5 2.8 3.5h-9.6z" />
        </g>
      </g>
    </svg>
  )
}

export default ChessRookIcon
