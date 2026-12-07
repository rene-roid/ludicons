import type { SVGProps } from 'react'

export interface BrainCircuitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Power cut and surge: the circuit goes dark, its traces sucked back into the brain one after another (the branch
// first) and each pad winking out as its trace leaves it; a beat later the current shoots back out along every
// trace at once (the branch sprouting as it passes) and each pad lights up with a pop as the current reaches it.
const css = `
.la-brain-circuit__p1, .la-brain-circuit__p2, .la-brain-circuit__p3, .la-brain-circuit__p4 { transform-box: fill-box; transform-origin: center; }
.la-brain-circuit:hover .la-brain-circuit__t1, .la-brain-circuit.la-on .la-brain-circuit__t1 { animation: la-brain-circuit-t1 1.2s both; }
.la-brain-circuit:hover .la-brain-circuit__t2, .la-brain-circuit.la-on .la-brain-circuit__t2 { animation: la-brain-circuit-t2 1.2s both; }
.la-brain-circuit:hover .la-brain-circuit__t3, .la-brain-circuit.la-on .la-brain-circuit__t3 { animation: la-brain-circuit-t3 1.2s both; }
.la-brain-circuit:hover .la-brain-circuit__t4, .la-brain-circuit.la-on .la-brain-circuit__t4 { animation: la-brain-circuit-t4 1.2s both; }
.la-brain-circuit:hover .la-brain-circuit__p1, .la-brain-circuit.la-on .la-brain-circuit__p1 { animation: la-brain-circuit-p1 1.2s both; }
.la-brain-circuit:hover .la-brain-circuit__p2, .la-brain-circuit.la-on .la-brain-circuit__p2 { animation: la-brain-circuit-p2 1.2s both; }
.la-brain-circuit:hover .la-brain-circuit__p3, .la-brain-circuit.la-on .la-brain-circuit__p3 { animation: la-brain-circuit-p3 1.2s both; }
.la-brain-circuit:hover .la-brain-circuit__p4, .la-brain-circuit.la-on .la-brain-circuit__p4 { animation: la-brain-circuit-p4 1.2s both; }
@keyframes la-brain-circuit-t4 {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  13%, 40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  50%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-circuit-t3 {
  0%, 10% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  21%, 36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  47%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-circuit-t1 {
  0%, 7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  17%, 36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  45%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-circuit-t2 {
  0%, 7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  19%, 36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  47%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-circuit-p4 {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8%, 50% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  75%, 100% { transform: none; }
}
@keyframes la-brain-circuit-p3 {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 47% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-brain-circuit-p1 {
  0%, 7% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11%, 45% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-brain-circuit-p2 {
  0%, 7% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11%, 47% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-brain-circuit .la-brain-circuit__t1, .la-brain-circuit .la-brain-circuit__t2, .la-brain-circuit .la-brain-circuit__t3, .la-brain-circuit .la-brain-circuit__t4, .la-brain-circuit .la-brain-circuit__p1, .la-brain-circuit .la-brain-circuit__p2, .la-brain-circuit .la-brain-circuit__p3, .la-brain-circuit .la-brain-circuit__p4 { animation: none !important; } }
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
      <path d="M12 9a4.17 4.17 0 0 1-3 4" />
      <path d="M6 18a4 4 0 0 1-2-7.465" />
      <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
      <path d="M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518" />
      <path className="la-brain-circuit__t1" pathLength={1} d="M12 13h4" />
      <path className="la-brain-circuit__t2" pathLength={1} d="M12 18h6a2 2 0 0 1 2 2v1" />
      <path className="la-brain-circuit__t3" pathLength={1} d="M12 8h8" />
      <path className="la-brain-circuit__t4" pathLength={1} d="M16 8V5a2 2 0 0 1 2-2" />
      <circle className="la-brain-circuit__p1" cx="16" cy="13" r=".5" fill="currentColor" />
      <circle className="la-brain-circuit__p4" cx="18" cy="3" r=".5" fill="currentColor" />
      <circle className="la-brain-circuit__p2" cx="20" cy="21" r=".5" fill="currentColor" />
      <circle className="la-brain-circuit__p3" cx="20" cy="8" r=".5" fill="currentColor" />
    </svg>
  )
}

export default BrainCircuitIcon
