import type { SVGProps } from 'react'

export interface BrainCircuitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charged and fired: the brain clenches like brain, squeezing in and trembling, and the circuit's traces are sucked
// back into it (the branch first); then it lets go and the current shoots back out along every trace at once, each
// pad flashing big as the current reaches it.
const css = `
.la-brain-circuit__clench { transform-box: view-box; transform-origin: 12px 12px; }
.la-brain-circuit__pad { transform-box: fill-box; transform-origin: center; }
.la-brain-circuit:hover .la-brain-circuit__clench, .la-brain-circuit.la-on .la-brain-circuit__clench { animation: la-brain-circuit-clench 1.25s both; }
.la-brain-circuit:hover .la-brain-circuit__shiver, .la-brain-circuit.la-on .la-brain-circuit__shiver { animation: la-brain-circuit-shiver 1.25s linear both; }
.la-brain-circuit:hover .la-brain-circuit__t1, .la-brain-circuit.la-on .la-brain-circuit__t1 { animation: la-brain-circuit-t1 1.25s both; }
.la-brain-circuit:hover .la-brain-circuit__t2, .la-brain-circuit.la-on .la-brain-circuit__t2 { animation: la-brain-circuit-t2 1.25s both; }
.la-brain-circuit:hover .la-brain-circuit__t3, .la-brain-circuit.la-on .la-brain-circuit__t3 { animation: la-brain-circuit-t3 1.25s both; }
.la-brain-circuit:hover .la-brain-circuit__t4, .la-brain-circuit.la-on .la-brain-circuit__t4 { animation: la-brain-circuit-t4 1.25s both; }
.la-brain-circuit:hover .la-brain-circuit__pad, .la-brain-circuit.la-on .la-brain-circuit__pad { animation: la-brain-circuit-flash 1.25s both; }
.la-brain-circuit .la-brain-circuit__p1 { animation-delay: .015s !important; }
.la-brain-circuit .la-brain-circuit__p3 { animation-delay: .065s !important; }
.la-brain-circuit .la-brain-circuit__p4 { animation-delay: .08s !important; }
.la-brain-circuit .la-brain-circuit__p2 { animation-delay: .095s !important; }
@keyframes la-brain-circuit-clench {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  22%, 40% { transform: scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-brain-circuit-shiver {
  0%, 14% { transform: none; }
  17%, 23%, 29%, 35% { transform: translateX(.45px); }
  20%, 26%, 32%, 38% { transform: translateX(-.45px); }
  40%, 100% { transform: none; }
}
@keyframes la-brain-circuit-t1 {
  0%, 10% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  20%, 40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  45%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-circuit-t2 {
  0%, 10% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  25%, 40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  50%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-circuit-t3 {
  0%, 13% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  24%, 40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-circuit-t4 {
  0%, 8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  15%, 43% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  49%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-circuit-flash {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: scale(1.75); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-brain-circuit .la-brain-circuit__clench, .la-brain-circuit .la-brain-circuit__shiver, .la-brain-circuit .la-brain-circuit__t1, .la-brain-circuit .la-brain-circuit__t2, .la-brain-circuit .la-brain-circuit__t3, .la-brain-circuit .la-brain-circuit__t4, .la-brain-circuit .la-brain-circuit__pad { animation: none !important; } }
`

export function BrainCircuitIcon({ size = 24, animate, className, ...props }: BrainCircuitIconProps) {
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
      className={`la-brain-circuit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-brain-circuit__clench">
        <g className="la-brain-circuit__shiver">
          <path d="M12 9a4.17 4.17 0 0 1-3 4" />
          <path d="M6 18a4 4 0 0 1-2-7.465" />
          <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
          <path d="M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518" />
          <path className="la-brain-circuit__t1" pathLength={1} d="M12 13h4" />
          <path className="la-brain-circuit__t2" pathLength={1} d="M12 18h6a2 2 0 0 1 2 2v1" />
          <path className="la-brain-circuit__t3" pathLength={1} d="M12 8h8" />
          <path className="la-brain-circuit__t4" pathLength={1} d="M16 8V5a2 2 0 0 1 2-2" />
          <circle className="la-brain-circuit__pad la-brain-circuit__p1" cx="16" cy="13" r=".5" fill="currentColor" />
          <circle className="la-brain-circuit__pad la-brain-circuit__p4" cx="18" cy="3" r=".5" fill="currentColor" />
          <circle className="la-brain-circuit__pad la-brain-circuit__p2" cx="20" cy="21" r=".5" fill="currentColor" />
          <circle className="la-brain-circuit__pad la-brain-circuit__p3" cx="20" cy="8" r=".5" fill="currentColor" />
        </g>
      </g>
    </svg>
  )
}

export default BrainCircuitIcon
