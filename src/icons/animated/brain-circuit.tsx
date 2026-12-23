import type { SVGProps } from 'react'

export interface BrainCircuitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A thought fires: the brain draws all its circuits in, holds them a beat, then shoots them out again one after
// another from top to bottom, and each pad lights up big as the current reaches it.
const css = `
.la-brain-circuit .la-brain-circuit__p1, .la-brain-circuit .la-brain-circuit__p2, .la-brain-circuit .la-brain-circuit__p3, .la-brain-circuit .la-brain-circuit__p4 { transform-box: fill-box; transform-origin: center; }
.la-brain-circuit:hover .la-brain-circuit__t4, .la-brain-circuit.la-on .la-brain-circuit__t4 { animation: la-brain-circuit-t4 1.1s both; }
.la-brain-circuit:hover .la-brain-circuit__t3, .la-brain-circuit.la-on .la-brain-circuit__t3 { animation: la-brain-circuit-t3 1.1s both; }
.la-brain-circuit:hover .la-brain-circuit__t1, .la-brain-circuit.la-on .la-brain-circuit__t1 { animation: la-brain-circuit-t1 1.1s both; }
.la-brain-circuit:hover .la-brain-circuit__t2, .la-brain-circuit.la-on .la-brain-circuit__t2 { animation: la-brain-circuit-t2 1.1s both; }
.la-brain-circuit:hover .la-brain-circuit__p4, .la-brain-circuit.la-on .la-brain-circuit__p4 { animation: la-brain-circuit-p4 1.1s both; }
.la-brain-circuit:hover .la-brain-circuit__p3, .la-brain-circuit.la-on .la-brain-circuit__p3 { animation: la-brain-circuit-p3 1.1s both; }
.la-brain-circuit:hover .la-brain-circuit__p1, .la-brain-circuit.la-on .la-brain-circuit__p1 { animation: la-brain-circuit-p1 1.1s both; }
.la-brain-circuit:hover .la-brain-circuit__p2, .la-brain-circuit.la-on .la-brain-circuit__p2 { animation: la-brain-circuit-p2 1.1s both; }
@keyframes la-brain-circuit-t4 {
  0%, 1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  8%, 38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-circuit-t3 {
  0%, 5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  15%, 29% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  38%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-circuit-t1 {
  0%, 8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  15%, 47% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  55%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-circuit-t2 {
  0%, 9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  20%, 53% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  67%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-circuit-p4 {
  0%, 1% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  6%, 46% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 57% { transform: scale(1.55); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  75%, 100% { transform: none; }
}
@keyframes la-brain-circuit-p3 {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10%, 36% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 47% { transform: scale(1.55); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  65%, 100% { transform: none; }
}
@keyframes la-brain-circuit-p1 {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13%, 53% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 64% { transform: scale(1.55); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-brain-circuit-p2 {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 65% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73%, 76% { transform: scale(1.55); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-brain-circuit .la-brain-circuit__t4, .la-brain-circuit .la-brain-circuit__t3, .la-brain-circuit .la-brain-circuit__t1, .la-brain-circuit .la-brain-circuit__t2, .la-brain-circuit .la-brain-circuit__p4, .la-brain-circuit .la-brain-circuit__p3, .la-brain-circuit .la-brain-circuit__p1, .la-brain-circuit .la-brain-circuit__p2 { animation: none !important; } }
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
