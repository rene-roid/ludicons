import { type SVGProps, useId } from 'react'

export interface CircleOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lights out: the slash is pulled back, the ring closes up and comes on, solid from rim to rim; then the slash
// strikes back down across it with a straight cut that travels with its tip, slicing the light in two, and it goes
// out along the cut.
const css = `
.la-circle-off .la-circle-off__fx-gap-br { opacity: 0; }
.la-circle-off .la-circle-off__fx-gap-tl { opacity: 0; }
.la-circle-off .la-circle-off__fx-light { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-circle-off .la-circle-off__fx-dark { opacity: 0; }
.la-circle-off:hover .la-circle-off__slash, .la-circle-off.la-on .la-circle-off__slash { animation: la-circle-off-slash 1.15s both; }
.la-circle-off:hover .la-circle-off__fx-gap-br, .la-circle-off.la-on .la-circle-off__fx-gap-br { animation: la-circle-off-gap-br-show 1.15s both; }
.la-circle-off:hover .la-circle-off__fx-gap-tl, .la-circle-off.la-on .la-circle-off__fx-gap-tl { animation: la-circle-off-gap-tl-show 1.15s both; }
.la-circle-off:hover .la-circle-off__fx-light, .la-circle-off.la-on .la-circle-off__fx-light { animation: la-circle-off-light 1.15s both; }
.la-circle-off:hover .la-circle-off__fx-dark, .la-circle-off.la-on .la-circle-off__fx-dark { animation: la-circle-off-dark 1.15s both; }
@keyframes la-circle-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  1.74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  16.52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  16.61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  48.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  62%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-off-gap-br-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.7% { opacity: 1; animation-timing-function: steps(1, end); }
  59%, 100% { opacity: 0; }
}
@keyframes la-circle-off-gap-tl-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.09% { opacity: 1; animation-timing-function: steps(1, end); }
  52.5%, 100% { opacity: 0; }
}
@keyframes la-circle-off-light {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  20% { transform: scale(0.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.78% { transform: none; animation-timing-function: steps(1, end); }
  92%, 100% { transform: scale(0); }
}
@keyframes la-circle-off-dark {
  0% { stroke-width: 5.4; opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .819; animation-timing-function: steps(1, end); }
  48.7% { stroke-width: 5.4; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .819; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  62% { stroke-width: 5.4; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .206; animation-timing-function: steps(1, end); }
  62.1% { stroke-width: 5.4; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  66% { stroke-width: 5.4; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  92% { stroke-width: 24; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 5.4; opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-off .la-circle-off__slash, .la-circle-off .la-circle-off__fx-gap-br, .la-circle-off .la-circle-off__fx-gap-tl, .la-circle-off .la-circle-off__fx-light, .la-circle-off .la-circle-off__fx-dark { animation: none !important; } }
`

export function CircleOffIcon({ size = 24, animate, className, ...props }: CircleOffIconProps) {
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
      className={`la-circle-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-circle-off-cut-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-circle-off__fx-dark" pathLength={1} strokeLinecap="butt" stroke="#000" d="m-4-4 32 32" />
        </mask>
      </defs>
      <g mask={`url(#la-circle-off-cut-${uid})`}>
        <circle className="la-circle-off__fx-light" cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      </g>
      <path className="la-circle-off__fx-gap-tl" d="M4.92 4.92A10 10 0 0 1 8.35 2.69" />
      <path className="la-circle-off__fx-gap-br" d="M21.3 15.65A10 10 0 0 1 19.08 19.08" />
      <path d="M8.35 2.69A10 10 0 0 1 21.3 15.65" />
      <path d="M19.08 19.08A10 10 0 1 1 4.92 4.92" />
      <path className="la-circle-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CircleOffIcon
