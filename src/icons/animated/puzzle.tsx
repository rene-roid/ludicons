import { useId, type SVGProps } from 'react'

export interface PuzzleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The missing piece: the four pieces around it fly in from the corners and lock on one by one, its knobs in their sockets and
// theirs in its own, until it clicks in solid and the picture is complete; then the puzzle is taken apart again.
const css = `
.la-puzzle { overflow: visible; }
.la-puzzle .la-puzzle__fx-nw, .la-puzzle .la-puzzle__fx-ne, .la-puzzle .la-puzzle__fx-se, .la-puzzle .la-puzzle__fx-sw, .la-puzzle .la-puzzle__fx-solid { opacity: 0; }
.la-puzzle:hover .la-puzzle__fx-nw, .la-puzzle.la-on .la-puzzle__fx-nw { animation: la-puzzle-nw 1.15s both; }
.la-puzzle:hover .la-puzzle__fx-ne, .la-puzzle.la-on .la-puzzle__fx-ne { animation: la-puzzle-ne 1.15s both; }
.la-puzzle:hover .la-puzzle__fx-se, .la-puzzle.la-on .la-puzzle__fx-se { animation: la-puzzle-se 1.15s both; }
.la-puzzle:hover .la-puzzle__fx-sw, .la-puzzle.la-on .la-puzzle__fx-sw { animation: la-puzzle-sw 1.15s both; }
.la-puzzle:hover .la-puzzle__fx-solid, .la-puzzle.la-on .la-puzzle__fx-solid { animation: la-puzzle-solid 1.15s steps(1, end) both; }
@keyframes la-puzzle-nw {
  0%, 2.61% { opacity: 0; transform: translate(-6.5px, -6.5px); animation-timing-function: steps(1, end); }
  2.7% { opacity: 1; transform: translate(-6.5px, -6.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.04% { opacity: 1; transform: translate(-2px, -2px); animation-timing-function: steps(1, end); }
  13.91%, 74.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.09% { opacity: 1; transform: translate(-6.5px, -6.5px); animation-timing-function: steps(1, end); }
  86.17%, 100% { opacity: 0; transform: translate(-6.5px, -6.5px); }
}
@keyframes la-puzzle-ne {
  0%, 13.04% { opacity: 0; transform: translate(6.5px, -6.5px); animation-timing-function: steps(1, end); }
  13.13% { opacity: 1; transform: translate(6.5px, -6.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.48% { opacity: 1; transform: translate(2px, -2px); animation-timing-function: steps(1, end); }
  24.35%, 77.39% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.7% { opacity: 1; transform: translate(6.5px, -6.5px); animation-timing-function: steps(1, end); }
  88.78%, 100% { opacity: 0; transform: translate(6.5px, -6.5px); }
}
@keyframes la-puzzle-se {
  0%, 23.48% { opacity: 0; transform: translate(6.5px, 6.5px); animation-timing-function: steps(1, end); }
  23.57% { opacity: 1; transform: translate(6.5px, 6.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.91% { opacity: 1; transform: translate(2px, 2px); animation-timing-function: steps(1, end); }
  34.78%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.3% { opacity: 1; transform: translate(6.5px, 6.5px); animation-timing-function: steps(1, end); }
  91.39%, 100% { opacity: 0; transform: translate(6.5px, 6.5px); }
}
@keyframes la-puzzle-sw {
  0%, 33.91% { opacity: 0; transform: translate(-6.5px, 6.5px); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: translate(-6.5px, 6.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.35% { opacity: 1; transform: translate(-2px, 2px); animation-timing-function: steps(1, end); }
  45.22%, 82.61% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.91% { opacity: 1; transform: translate(-6.5px, 6.5px); animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; transform: translate(-6.5px, 6.5px); }
}
@keyframes la-puzzle-solid {
  0% { opacity: 0; }
  50.43% { opacity: 1; }
  74.78%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-puzzle .la-puzzle__fx-nw, .la-puzzle .la-puzzle__fx-ne, .la-puzzle .la-puzzle__fx-se, .la-puzzle .la-puzzle__fx-sw, .la-puzzle .la-puzzle__fx-solid { animation: none !important; } }
`

export function PuzzleIcon({ size = 24, animate, className, ...props }: PuzzleIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const socketId = `la-puzzle-socket-${uid}`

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
      className={`la-puzzle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={socketId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path fill="black" stroke="black" strokeWidth={4} d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />
        </mask>
      </defs>
      <g fill="currentColor" stroke="none">
        <g className="la-puzzle__fx-nw"><path mask={`url(#${socketId})`} d="M.5 11.6V3A2.5 2.5 0 0 1 3 .5h8.6v11.1z" className="la-puzzle__fx-nw-piece" /></g>
        <g className="la-puzzle__fx-ne"><path mask={`url(#${socketId})`} d="M12.4.5H21A2.5 2.5 0 0 1 23.5 3v8.6H12.4z" className="la-puzzle__fx-ne-piece" /></g>
        <g className="la-puzzle__fx-se"><path mask={`url(#${socketId})`} d="M23.5 12.4V21a2.5 2.5 0 0 1-2.5 2.5h-8.6V12.4z" className="la-puzzle__fx-se-piece" /></g>
        <g className="la-puzzle__fx-sw"><path mask={`url(#${socketId})`} d="M11.6 23.5H3A2.5 2.5 0 0 1 .5 21v-8.6h11.1z" className="la-puzzle__fx-sw-piece" /></g>
      </g>
      <path className="la-puzzle__fx-solid" fill="currentColor" d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />
      <path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />
    </svg>
  )
}

export default PuzzleIcon
