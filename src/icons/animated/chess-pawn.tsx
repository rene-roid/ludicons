import type { SVGProps } from 'react'

export interface ChessPawnIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Promotion: the pawn hops forward onto the last square and the moment it lands it is a queen, solid black with her
// crown and jewels, and rays burst off her; she lets herself be admired, then it is a humble pawn again.
const css = `
.la-chess-pawn { overflow: visible; }
.la-chess-pawn .la-chess-pawn__fx-body, .la-chess-pawn .la-chess-pawn__fx-ray-1, .la-chess-pawn .la-chess-pawn__fx-ray-2, .la-chess-pawn .la-chess-pawn__fx-ray-3 { opacity: 0; }
.la-chess-pawn .la-chess-pawn__queen { transform-box: view-box; transform-origin: 12px 22px; }
.la-chess-pawn:hover .la-chess-pawn__pawn, .la-chess-pawn.la-on .la-chess-pawn__pawn { animation: la-chess-pawn-hop 1.3s both; }
.la-chess-pawn:hover .la-chess-pawn__shown, .la-chess-pawn.la-on .la-chess-pawn__shown { animation: la-chess-pawn-swap 1.3s both; }
.la-chess-pawn:hover .la-chess-pawn__queen, .la-chess-pawn.la-on .la-chess-pawn__queen { animation: la-chess-pawn-queen 1.3s both; }
.la-chess-pawn:hover .la-chess-pawn__fx-body, .la-chess-pawn.la-on .la-chess-pawn__fx-body { animation: la-chess-pawn-show 1.3s both; }
.la-chess-pawn:hover .la-chess-pawn__fx-ray-1, .la-chess-pawn.la-on .la-chess-pawn__fx-ray-1 { animation: la-chess-pawn-ray-1 1.3s both; }
.la-chess-pawn:hover .la-chess-pawn__fx-ray-2, .la-chess-pawn.la-on .la-chess-pawn__fx-ray-2 { animation: la-chess-pawn-ray-2 1.3s both; }
.la-chess-pawn:hover .la-chess-pawn__fx-ray-3, .la-chess-pawn.la-on .la-chess-pawn__fx-ray-3 { animation: la-chess-pawn-ray-3 1.3s both; }
@keyframes la-chess-pawn-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  6.92% { transform: translate(0px, 0.6px); animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  20% { transform: translate(0px, -5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.77% { transform: translate(0px, 0.6px); animation-timing-function: steps(1, end); }
  76.92% { transform: translate(0px, 0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.38%, 100% { transform: none; }
}
@keyframes la-chess-pawn-swap {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  30.77% { opacity: 0; animation-timing-function: steps(1, end); }
  76.92%, 100% { opacity: 1; }
}
@keyframes la-chess-pawn-queen {
  0% { transform: scale(0.72); animation-timing-function: steps(1, end); }
  30.77% { transform: scale(0.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.54%, 69.23% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.92% { transform: scale(0.72); animation-timing-function: steps(1, end); }
  77%, 100% { transform: none; }
}
@keyframes la-chess-pawn-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.77% { opacity: 1; animation-timing-function: steps(1, end); }
  76.92%, 100% { opacity: 0; }
}
@keyframes la-chess-pawn-ray-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.92% { opacity: 1; transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.23% { opacity: 1; transform: translate(0px, -2.2px); animation-timing-function: steps(1, end); }
  49.31%, 100% { opacity: 0; transform: translate(0px, -2.2px); }
}
@keyframes la-chess-pawn-ray-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.92% { opacity: 1; transform: translate(0.62px, 0.78px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.23% { opacity: 1; transform: translate(-1.36px, -1.72px); animation-timing-function: steps(1, end); }
  49.31%, 100% { opacity: 0; transform: translate(-1.36px, -1.72px); }
}
@keyframes la-chess-pawn-ray-3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.92% { opacity: 1; transform: translate(-0.62px, 0.78px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.23% { opacity: 1; transform: translate(1.36px, -1.72px); animation-timing-function: steps(1, end); }
  49.31%, 100% { opacity: 0; transform: translate(1.36px, -1.72px); }
}
@media (prefers-reduced-motion: reduce) { .la-chess-pawn .la-chess-pawn__pawn, .la-chess-pawn .la-chess-pawn__shown, .la-chess-pawn .la-chess-pawn__queen, .la-chess-pawn .la-chess-pawn__fx-body, .la-chess-pawn .la-chess-pawn__fx-ray-1, .la-chess-pawn .la-chess-pawn__fx-ray-2, .la-chess-pawn .la-chess-pawn__fx-ray-3 { animation: none !important; } }
`

export function ChessPawnIcon({ size = 24, animate, className, ...props }: ChessPawnIconProps) {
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
      <g className="la-chess-pawn__pawn">
        <g className="la-chess-pawn__shown">
          <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
          <path d="m14.5 10 1.5 8" />
          <path d="M7 10h10" />
          <path d="m8 18 1.5-8" />
          <circle cx="12" cy="6" r="4" />
        </g>
      </g>
      <g className="la-chess-pawn__queen">
        <path className="la-chess-pawn__fx-body" fill="currentColor" d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
        <path className="la-chess-pawn__fx-body" fill="currentColor" d="M4.4 8.6 5.9 7.7 8.55 10.78a.65.65 0 0 0 1.13-.3l1-4.98h2.64l1 4.98a.65.65 0 0 0 1.13.3l2.65-3.08 1.5.9L17.5 15h-11z" />
        <circle className="la-chess-pawn__fx-body" fill="currentColor" stroke="none" cx="4" cy="7" r="2.8" />
        <circle className="la-chess-pawn__fx-body" fill="currentColor" stroke="none" cx="12" cy="4" r="2.8" />
        <circle className="la-chess-pawn__fx-body" fill="currentColor" stroke="none" cx="20" cy="7" r="2.8" />
      </g>
      <path className="la-chess-pawn__fx-ray-1" d="M12 -1.5l0 -2.6" />
      <path className="la-chess-pawn__fx-ray-2" d="M3.2 1.4l-1.61 -2.03" />
      <path className="la-chess-pawn__fx-ray-3" d="M20.8 1.4l1.61 -2.03" />
    </svg>
  )
}

export default ChessPawnIcon
