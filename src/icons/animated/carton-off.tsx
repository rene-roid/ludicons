import { type SVGProps, useId } from 'react'

export interface CartonOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slash pulls back into its corner and the carton heals behind it, the drink rises in it as in carton, and the slash
// comes down through it again and the drink runs out.
const css = `
.la-carton-off .la-carton-off__fx-drink { opacity: 0; }
.la-carton-off .la-carton-off__fx-heal, .la-carton-off .la-carton-off__fx-whole { opacity: 0; }
.la-carton-off:hover .la-carton-off__slash, .la-carton-off.la-on .la-carton-off__slash { animation: la-carton-off-slash 1.05s both; }
.la-carton-off:hover .la-carton-off__fx-whole, .la-carton-off.la-on .la-carton-off__fx-whole { animation: la-carton-off-fx-whole 1.05s both; }
.la-carton-off:hover .la-carton-off__fx-heal, .la-carton-off.la-on .la-carton-off__fx-heal { animation: la-carton-off-fx-heal 1.05s both; }
.la-carton-off:hover .la-carton-off__cut, .la-carton-off.la-on .la-carton-off__cut { animation: la-carton-off-cut 1.05s both; }
.la-carton-off:hover .la-carton-off__fx-drink, .la-carton-off.la-on .la-carton-off__fx-drink { animation: la-carton-off-drink 1.05s both; }
@keyframes la-carton-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  69.52%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-carton-off-fx-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  69.52%, 100% { opacity: 0; }
}
@keyframes la-carton-off-fx-heal {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14.29%, 53.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  69.52%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@keyframes la-carton-off-cut {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14.29% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  53.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  69.52%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-carton-off-drink {
  0% { opacity: 0; transform: translate(0px, 12px); animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: translate(0px, 12px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  47% { opacity: 1; transform: translate(-5px, 0px); animation-timing-function: linear; }
  62% { opacity: 1; transform: translate(-7px, 0px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  96% { opacity: 1; transform: translate(-8px, 12px); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: translate(-8px, 12px); }
}
@media (prefers-reduced-motion: reduce) { .la-carton-off .la-carton-off__slash, .la-carton-off .la-carton-off__fx-whole, .la-carton-off .la-carton-off__fx-heal, .la-carton-off .la-carton-off__cut, .la-carton-off .la-carton-off__fx-drink { animation: none !important; } }
`

export function CartonOffIcon({ size = 24, animate, className, ...props }: CartonOffIconProps) {
  const id = `la-carton-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-carton-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-front`}>
          <path d="M5 10h8v12H7a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`${id}-healed`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-carton-off__fx-heal" pathLength={1} stroke="#fff" strokeWidth="9" strokeLinecap="butt" d="m2 2 20 20" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-carton-off__cut" pathLength={1} stroke="#000" strokeWidth="5.6" d="m2 2 20 20" />
        </mask>
      </defs>
      <path d="M10 10H5v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1" />
      <path d="M13 22v-9" />
      <path d="M13.902 8.245 16 6h-4.343" />
      <path d="M19 13.343V10a2 2 0 0 0-.539-1.367L16 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-.857.486" />
      <path d="M7.034 7.034 5.539 8.633A2 2 0 0 0 5 10" />
      <g className="la-carton-off__fx-whole" mask={`url(#${id}-healed)`}>
        <path className="la-carton-off__fx-whole-box" d="M13 22V10a2 2 0 0 1 .539-1.367L16 6H8L5.539 8.633A2 2 0 0 0 5 10v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-.539-1.367L16 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
        <path className="la-carton-off__fx-whole-front" d="M5 10h8" />
      </g>
      <g mask={`url(#${id}-dry)`}>
        <g clipPath={`url(#${id}-front)`}>
          <path className="la-carton-off__fx-drink" fill="currentColor" stroke="none" d="M-7 12.6q2-1.8 4 0t4 0 4 0 4 0 4 0 4 0 4 0V24H-7z" />
        </g>
      </g>
      <path className="la-carton-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CartonOffIcon
