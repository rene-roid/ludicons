import { type SVGProps, useId } from 'react'

export interface SquareOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lights out: the slash is pulled back, the box closes up and comes on, solid from wall to wall; then the slash
// strikes back down across it with a straight cut that travels with its tip, slicing the light in two, and it goes
// out along the cut.
const css = `
.la-square-off .la-square-off__fx-gap-br { opacity: 0; }
.la-square-off .la-square-off__fx-gap-tl { opacity: 0; }
.la-square-off .la-square-off__fx-light { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-square-off .la-square-off__fx-dark { opacity: 0; }
.la-square-off:hover .la-square-off__slash, .la-square-off.la-on .la-square-off__slash { animation: la-square-off-slash 1.15s both; }
.la-square-off:hover .la-square-off__fx-gap-br, .la-square-off.la-on .la-square-off__fx-gap-br { animation: la-square-off-gap-br-show 1.15s both; }
.la-square-off:hover .la-square-off__fx-gap-tl, .la-square-off.la-on .la-square-off__fx-gap-tl { animation: la-square-off-gap-tl-show 1.15s both; }
.la-square-off:hover .la-square-off__fx-light, .la-square-off.la-on .la-square-off__fx-light { animation: la-square-off-light 1.15s both; }
.la-square-off:hover .la-square-off__fx-dark, .la-square-off.la-on .la-square-off__fx-dark { animation: la-square-off-dark 1.15s both; }
@keyframes la-square-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  1.74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  16.52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  16.61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  48.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  62%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-off-gap-br-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.7% { opacity: 1; animation-timing-function: steps(1, end); }
  59%, 100% { opacity: 0; }
}
@keyframes la-square-off-gap-tl-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.09% { opacity: 1; animation-timing-function: steps(1, end); }
  52.5%, 100% { opacity: 0; }
}
@keyframes la-square-off-light {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  20% { transform: scale(0.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.78% { transform: none; animation-timing-function: steps(1, end); }
  92%, 100% { transform: scale(0); }
}
@keyframes la-square-off-dark {
  0% { stroke-width: 5.4; opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .819; animation-timing-function: steps(1, end); }
  48.7% { stroke-width: 5.4; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .819; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  62% { stroke-width: 5.4; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .206; animation-timing-function: steps(1, end); }
  62.1% { stroke-width: 5.4; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  66% { stroke-width: 5.4; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  92% { stroke-width: 24; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 5.4; opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-off .la-square-off__slash, .la-square-off .la-square-off__fx-gap-br, .la-square-off .la-square-off__fx-gap-tl, .la-square-off .la-square-off__fx-light, .la-square-off .la-square-off__fx-dark { animation: none !important; } }
`

export function SquareOffIcon({ size = 24, animate, className, ...props }: SquareOffIconProps) {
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
      className={`la-square-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-square-off-cut-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-square-off__fx-dark" pathLength={1} strokeLinecap="butt" stroke="#000" d="m-4-4 32 32" />
        </mask>
      </defs>
      <g mask={`url(#la-square-off-cut-${uid})`}>
        <rect className="la-square-off__fx-light" x="3" y="3" width="18" height="18" rx="2" fill="currentColor" stroke="none" />
      </g>
      <path className="la-square-off__fx-gap-tl" d="M3.59 3.59A2 2 0 0 1 5 3H8.7" />
      <path className="la-square-off__fx-gap-br" d="M21 15.3V19a2 2 0 0 1-.6 1.4" />
      <path d="M21 15.3V5a2 2 0 0 0-2-2H8.7" />
      <path d="M20.4 20.4a2 2 0 0 1-1.4.6H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .59-1.41" />
      <path className="la-square-off__slash" pathLength={1} d="M22 22 2 2" />
    </svg>
  )
}

export default SquareOffIcon
