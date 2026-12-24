import { useId, type SVGProps } from 'react'

export interface CircleSmallOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off (a breakpoint, a toggle): the slash is pulled back along itself and the little ring closes up whole
// (two arcs fill the cuts as the tip passes them); it comes on, solid from rim to rim, as in circle-off; then the slash
// strikes back across it with a straight, square-ended cut that travels with its tip, slicing the light in two, and
// it goes out along the cut.
const css = `
.la-circle-small-off .la-circle-small-off__fx-gap-br, .la-circle-small-off .la-circle-small-off__fx-gap-tl { opacity: 0; }
.la-circle-small-off .la-circle-small-off__fx-light { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-circle-small-off .la-circle-small-off__fx-dark { opacity: 0; }
.la-circle-small-off:hover .la-circle-small-off__slash, .la-circle-small-off.la-on .la-circle-small-off__slash { animation: la-circle-small-off-slash 1.15s both; }
.la-circle-small-off:hover .la-circle-small-off__fx-gap-br, .la-circle-small-off.la-on .la-circle-small-off__fx-gap-br { animation: la-circle-small-off-gap-br 1.15s both; }
.la-circle-small-off:hover .la-circle-small-off__fx-gap-tl, .la-circle-small-off.la-on .la-circle-small-off__fx-gap-tl { animation: la-circle-small-off-gap-tl 1.15s both; }
.la-circle-small-off:hover .la-circle-small-off__fx-light, .la-circle-small-off.la-on .la-circle-small-off__fx-light { animation: la-circle-small-off-light 1.15s both; }
.la-circle-small-off:hover .la-circle-small-off__fx-dark, .la-circle-small-off.la-on .la-circle-small-off__fx-dark { animation: la-circle-small-off-dark 1.15s both; }
@keyframes la-circle-small-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  1.74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  16.52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  16.61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  48.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.52%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-small-off-gap-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.01% { opacity: 1; animation-timing-function: steps(1, end); }
  55.57%, 100% { opacity: 0; }
}
@keyframes la-circle-small-off-gap-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.14% { opacity: 1; animation-timing-function: steps(1, end); }
  53.17%, 100% { opacity: 0; }
}
@keyframes la-circle-small-off-light {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  20% { transform: scale(0.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.78% { transform: none; animation-timing-function: steps(1, end); }
  80%, 100% { transform: scale(0); }
}
@keyframes la-circle-small-off-dark {
  0% { opacity: 0; stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.935; animation-timing-function: steps(1, end); }
  48.7% { opacity: 1; stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.935; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.52% { opacity: 1; stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.045; animation-timing-function: linear; }
  62.61% { opacity: 1; stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.045; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  79.9% { opacity: 1; stroke-width: 16; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.045; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; stroke-width: 5.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-small-off .la-circle-small-off__slash, .la-circle-small-off .la-circle-small-off__fx-gap-br, .la-circle-small-off .la-circle-small-off__fx-gap-tl, .la-circle-small-off .la-circle-small-off__fx-light, .la-circle-small-off .la-circle-small-off__fx-dark { animation: none !important; } }
`

export function CircleSmallOffIcon({ size = 24, animate, className, ...props }: CircleSmallOffIconProps) {
  const id = `la-circle-small-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-small-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-circle-small-off__fx-dark" stroke="#000" strokeLinecap="butt" pathLength={1} d="m2 2 20 20" />
        </mask>
      </defs>
      <g mask={`url(#${id}-cut)`}>
        <circle className="la-circle-small-off__fx-light" cx="12" cy="12" r="6" fill="currentColor" stroke="none" />
      </g>
      <path className="la-circle-small-off__fx-gap-tl" d="M7.757 7.757A6 6 0 0 1 11.666 6.01" />
      <path className="la-circle-small-off__fx-gap-br" d="M18 12A6 6 0 0 1 16.243 16.243" />
      <path d="M11.666 6.01A6 6 0 0 1 18 12" />
      <path d="M16.243 16.243a6 6 0 0 1-8.486-8.486" />
      <path className="la-circle-small-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CircleSmallOffIcon
