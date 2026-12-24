import { type SVGProps, useId } from 'react'

export interface PuzzleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It fits: a neighbouring piece grows in from one corner and locks on to it, another one from the corner across, and
// after a beat they draw back out.
const css = `
.la-puzzle .la-puzzle__fx-nw, .la-puzzle .la-puzzle__fx-se { opacity: 0; }
.la-puzzle .la-puzzle__fx-nw { transform-box: view-box; transform-origin: .5px .5px; }
.la-puzzle .la-puzzle__fx-se { transform-box: view-box; transform-origin: 23.5px 23.5px; }
.la-puzzle:hover .la-puzzle__fx-nw, .la-puzzle.la-on .la-puzzle__fx-nw { animation: la-puzzle-fx-nw .95s both; }
.la-puzzle:hover .la-puzzle__fx-se, .la-puzzle.la-on .la-puzzle__fx-se { animation: la-puzzle-fx-se .95s both; }
@keyframes la-puzzle-fx-nw {
  0% { opacity: 0; transform: scale(.05); animation-timing-function: steps(1, end); }
  1.9% { opacity: 1; transform: scale(.05); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  32%, 62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  95% { opacity: 1; transform: scale(.05); animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-puzzle-fx-se {
  0% { opacity: 0; transform: scale(.05); animation-timing-function: steps(1, end); }
  18% { opacity: 1; transform: scale(.05); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  48%, 66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  98% { opacity: 1; transform: scale(.05); animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-puzzle .la-puzzle__fx-nw, .la-puzzle .la-puzzle__fx-se { animation: none !important; } }
`

export function PuzzleIcon({ size = 24, animate, className, ...props }: PuzzleIconProps) {
  const id = `la-puzzle-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-socket`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path fill="#000" stroke="#000" strokeWidth={4} d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />
        </mask>
      </defs>
      <g fill="currentColor" stroke="none">
        <g className="la-puzzle__fx-nw"><path className="la-puzzle__fx-nw-piece" mask={`url(#${id}-socket)`} d="M.5 11.6V3A2.5 2.5 0 0 1 3 .5h8.6l-4.1 7z" /></g>
        <g className="la-puzzle__fx-se"><path className="la-puzzle__fx-se-piece" mask={`url(#${id}-socket)`} d="M23.5 12.4V21a2.5 2.5 0 0 1-2.5 2.5h-8.6l4.1-7z" /></g>
      </g>
      <path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />
    </svg>
  )
}

export default PuzzleIcon
