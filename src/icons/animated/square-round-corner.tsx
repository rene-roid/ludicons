import type { SVGProps } from 'react'

export interface SquareRoundCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rounded by hand: a handle pops up at the centre of the curve and is pushed out to the corner, which gives until it is a sharp
// point; then it is pulled back in, swelling into a ball, and the corner bends round it, wider and wider, until it is the big soft
// curve. The ball always sits at the centre of the curve; the curve is swapped for stand-ins of each radius as it passes.
const css = `
.la-square-round-corner .la-square-round-corner__fx-r0 { opacity: 0; }
.la-square-round-corner .la-square-round-corner__fx-r1 { opacity: 0; }
.la-square-round-corner .la-square-round-corner__fx-r2 { opacity: 0; }
.la-square-round-corner .la-square-round-corner__fx-r3 { opacity: 0; }
.la-square-round-corner .la-square-round-corner__fx-r4 { opacity: 0; }
.la-square-round-corner .la-square-round-corner__fx-handle { opacity: 0; }
.la-square-round-corner .la-square-round-corner__fx-dot { transform: scale(0); transform-box: view-box; transform-origin: 13px 11px; }
.la-square-round-corner:hover .la-square-round-corner__arc, .la-square-round-corner.la-on .la-square-round-corner__arc { animation: la-square-round-corner-arc 1.2s both; }
.la-square-round-corner:hover .la-square-round-corner__fx-r0, .la-square-round-corner.la-on .la-square-round-corner__fx-r0 { animation: la-square-round-corner-r0 1.2s both; }
.la-square-round-corner:hover .la-square-round-corner__fx-r1, .la-square-round-corner.la-on .la-square-round-corner__fx-r1 { animation: la-square-round-corner-r1 1.2s both; }
.la-square-round-corner:hover .la-square-round-corner__fx-r2, .la-square-round-corner.la-on .la-square-round-corner__fx-r2 { animation: la-square-round-corner-r2 1.2s both; }
.la-square-round-corner:hover .la-square-round-corner__fx-r3, .la-square-round-corner.la-on .la-square-round-corner__fx-r3 { animation: la-square-round-corner-r3 1.2s both; }
.la-square-round-corner:hover .la-square-round-corner__fx-r4, .la-square-round-corner.la-on .la-square-round-corner__fx-r4 { animation: la-square-round-corner-r4 1.2s both; }
.la-square-round-corner:hover .la-square-round-corner__fx-handle, .la-square-round-corner.la-on .la-square-round-corner__fx-handle { animation: la-square-round-corner-handle-show 1.2s both, la-square-round-corner-drag 1.2s both; }
.la-square-round-corner:hover .la-square-round-corner__fx-dot, .la-square-round-corner.la-on .la-square-round-corner__fx-dot { animation: la-square-round-corner-pick 1.2s both; }
@keyframes la-square-round-corner-arc {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.711% { opacity: 0; animation-timing-function: steps(1, end); }
  68.421%, 100% { opacity: 1; }
}
@keyframes la-square-round-corner-r0 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.289% { opacity: 1; animation-timing-function: steps(1, end); }
  46.579%, 100% { opacity: 0; }
}
@keyframes la-square-round-corner-r1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.513% { opacity: 1; animation-timing-function: steps(1, end); }
  27.289% { opacity: 0; animation-timing-function: steps(1, end); }
  46.579% { opacity: 1; animation-timing-function: steps(1, end); }
  52.653%, 100% { opacity: 0; }
}
@keyframes la-square-round-corner-r2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.5% { opacity: 1; animation-timing-function: steps(1, end); }
  23.513% { opacity: 0; animation-timing-function: steps(1, end); }
  52.653% { opacity: 1; animation-timing-function: steps(1, end); }
  57.5%, 100% { opacity: 0; }
}
@keyframes la-square-round-corner-r3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.487% { opacity: 1; animation-timing-function: steps(1, end); }
  20.5% { opacity: 0; animation-timing-function: steps(1, end); }
  57.5% { opacity: 1; animation-timing-function: steps(1, end); }
  62.347%, 100% { opacity: 0; }
}
@keyframes la-square-round-corner-r4 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.711% { opacity: 1; animation-timing-function: steps(1, end); }
  17.487% { opacity: 0; animation-timing-function: steps(1, end); }
  62.347% { opacity: 1; animation-timing-function: steps(1, end); }
  68.421%, 100% { opacity: 0; }
}
@keyframes la-square-round-corner-handle-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@keyframes la-square-round-corner-drag {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.364, 0, .636, 1); }
  32%, 39% { transform: translate(8px, -8px); animation-timing-function: cubic-bezier(.364, 0, .636, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-square-round-corner-pick {
  0%, 1% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8%, 60.476% { transform: none; animation-timing-function: linear; }
  62.027% { transform: scale(1.2); animation-timing-function: linear; }
  63.667% { transform: scale(1.4); animation-timing-function: linear; }
  65.451% { transform: scale(1.6); animation-timing-function: linear; }
  67.488% { transform: scale(1.8); animation-timing-function: linear; }
  70.048% { transform: scale(2); animation-timing-function: linear; }
  76%, 82% { transform: scale(2.2); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  96%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-square-round-corner .la-square-round-corner__arc, .la-square-round-corner .la-square-round-corner__fx-r0, .la-square-round-corner .la-square-round-corner__fx-r1, .la-square-round-corner .la-square-round-corner__fx-r2, .la-square-round-corner .la-square-round-corner__fx-r3, .la-square-round-corner .la-square-round-corner__fx-r4, .la-square-round-corner .la-square-round-corner__fx-handle, .la-square-round-corner .la-square-round-corner__fx-dot { animation: none !important; } }
`

export function SquareRoundCornerIcon({ size = 24, animate, className, ...props }: SquareRoundCornerIconProps) {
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
      className={`la-square-round-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-square-round-corner__arc" d="M21 11a8 8 0 0 0-8-8" />
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path className="la-square-round-corner__fx-r0" d="M21 11V3H13" />
      <path className="la-square-round-corner__fx-r1" d="M21 11V4.6a1.6 1.6 0 0 0-1.6-1.6H13" />
      <path className="la-square-round-corner__fx-r2" d="M21 11V6.2a3.2 3.2 0 0 0-3.2-3.2H13" />
      <path className="la-square-round-corner__fx-r3" d="M21 11V7.8a4.8 4.8 0 0 0-4.8-4.8H13" />
      <path className="la-square-round-corner__fx-r4" d="M21 11V9.4a6.4 6.4 0 0 0-6.4-6.4H13" />
      <g className="la-square-round-corner__fx-handle">
        <circle className="la-square-round-corner__fx-dot" cx="13" cy="11" r="2.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SquareRoundCornerIcon
