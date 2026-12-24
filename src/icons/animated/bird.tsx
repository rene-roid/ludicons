import type { SVGProps } from 'react'

export interface BirdIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Songbird: it bends its legs, stands up tall and sings two notes, its beak opening and its wing lifting on each,
// then settles again. The legs bend by shortening from the top (a dash), so they always reach from the feet to the
// body; the beak opens as two halves hinged at the head.
const css = `
.la-bird .la-bird__fx-upper, .la-bird .la-bird__fx-lower { opacity: 0; }
.la-bird .la-bird__lean { transform-box: view-box; transform-origin: 12px 21px; }
.la-bird .la-bird__wing { transform-box: view-box; transform-origin: 7px 18px; }
.la-bird .la-bird__fx-upper { transform-box: view-box; transform-origin: 20px 7px; }
.la-bird .la-bird__fx-lower { transform-box: view-box; transform-origin: 20px 8px; }
.la-bird:hover .la-bird__lean, .la-bird.la-on .la-bird__lean { animation: la-bird-lean 1s both; }
.la-bird:hover .la-bird__body, .la-bird.la-on .la-bird__body { animation: la-bird-body 1s both; }
.la-bird:hover .la-bird__leg-l, .la-bird.la-on .la-bird__leg-l { animation: la-bird-leg-l 1s both; }
.la-bird:hover .la-bird__leg-r, .la-bird.la-on .la-bird__leg-r { animation: la-bird-leg-r 1s both; }
.la-bird:hover .la-bird__wing, .la-bird.la-on .la-bird__wing { animation: la-bird-wing 1s both; }
.la-bird:hover .la-bird__beak, .la-bird.la-on .la-bird__beak { animation: la-bird-beak 1s both; }
.la-bird:hover .la-bird__fx-upper, .la-bird.la-on .la-bird__fx-upper { animation: la-bird-upper 1s both; }
.la-bird:hover .la-bird__fx-lower, .la-bird.la-on .la-bird__fx-lower { animation: la-bird-lower 1s both; }
@keyframes la-bird-lean {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31%, 66% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-bird-body {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 100% { transform: none; }
}
@keyframes la-bird-leg-l {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { stroke-dasharray: .65 2; stroke-dashoffset: -.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-bird-leg-r {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { stroke-dasharray: .681 2; stroke-dashoffset: -.369; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-bird-wing {
  0%, 31% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-bird-beak {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 1; }
}
@keyframes la-bird-upper {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39% { opacity: 1; transform: rotate(-34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { opacity: 1; transform: rotate(-34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 0; transform: none; }
}
@keyframes la-bird-lower {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39% { opacity: 1; transform: rotate(30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { opacity: 1; transform: rotate(30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bird .la-bird__lean, .la-bird .la-bird__body, .la-bird .la-bird__leg-l, .la-bird .la-bird__leg-r, .la-bird .la-bird__wing, .la-bird .la-bird__beak, .la-bird .la-bird__fx-upper, .la-bird .la-bird__fx-lower { animation: none !important; } }
`

export function BirdIcon({ size = 24, animate, className, ...props }: BirdIconProps) {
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
      className={`la-bird${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bird__lean">
        <g className="la-bird__body">
          <path d="M16 7h.01" />
          <path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" />
          <path className="la-bird__beak" d="m20 7 2 .5-2 .5" />
          <path className="la-bird__fx-upper" d="M20 7l2 .5" />
          <path className="la-bird__fx-lower" d="M22 7.5 20 8" />
          <path className="la-bird__wing" d="M7 18a6 6 0 0 0 3.84-10.61" />
        </g>
        <path className="la-bird__leg-l" pathLength={1} d="M10 18v3" />
        <path className="la-bird__leg-r" pathLength={1} d="M14 17.75V21" />
      </g>
    </svg>
  )
}

export default BirdIcon
