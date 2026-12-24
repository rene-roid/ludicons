import type { SVGProps } from 'react'

export interface MaximizeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Full screen: a small window opens in the middle and grows until it fills the frame, pushing the four corners out;
// then its sides draw back into the corners.
const css = `
.la-maximize .la-maximize__window { transform-box: view-box; transform-origin: 12px 12px; }
.la-maximize .la-maximize__fx-nw { opacity: 0; }
.la-maximize .la-maximize__fx-ne { opacity: 0; }
.la-maximize .la-maximize__fx-se { opacity: 0; }
.la-maximize .la-maximize__fx-sw { opacity: 0; }
.la-maximize:hover .la-maximize__window, .la-maximize.la-on .la-maximize__window { animation: la-maximize-window 0.9s both; }
.la-maximize:hover .la-maximize__fx-nw, .la-maximize.la-on .la-maximize__fx-nw { animation: la-maximize-fx-nw 0.9s both; }
.la-maximize:hover .la-maximize__nw, .la-maximize.la-on .la-maximize__nw { animation: la-maximize-nw 0.9s both; }
.la-maximize:hover .la-maximize__fx-ne, .la-maximize.la-on .la-maximize__fx-ne { animation: la-maximize-fx-ne 0.9s both; }
.la-maximize:hover .la-maximize__ne, .la-maximize.la-on .la-maximize__ne { animation: la-maximize-ne 0.9s both; }
.la-maximize:hover .la-maximize__fx-se, .la-maximize.la-on .la-maximize__fx-se { animation: la-maximize-fx-se 0.9s both; }
.la-maximize:hover .la-maximize__se, .la-maximize.la-on .la-maximize__se { animation: la-maximize-se 0.9s both; }
.la-maximize:hover .la-maximize__fx-sw, .la-maximize.la-on .la-maximize__fx-sw { animation: la-maximize-fx-sw 0.9s both; }
.la-maximize:hover .la-maximize__sw, .la-maximize.la-on .la-maximize__sw { animation: la-maximize-sw 0.9s both; }
@keyframes la-maximize-window {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.22%, 100% { transform: none; }
}
@keyframes la-maximize-fx-nw {
  0%, 15.56% { opacity: 1; transform: translate(7px, 7px); stroke-dasharray: 0.164 3; stroke-dashoffset: -0.418; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  48.89%, 64.44% { opacity: 1; transform: translate(-1px, -1px); stroke-dasharray: 1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.78% { opacity: 1; transform: translate(0px, 0px); stroke-dasharray: 0.478 3; stroke-dashoffset: -0.261; animation-timing-function: steps(1, end); }
  97.89% { opacity: 0; transform: translate(0px, 0px); stroke-dasharray: 0.478 3; stroke-dashoffset: -0.261; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0px, 0px); stroke-dasharray: 0.478 3; stroke-dashoffset: -0.261; }
}
@keyframes la-maximize-nw {
  0%, 36.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.89% { opacity: 1; transform: translate(-1px, -1px); animation-timing-function: steps(1, end); }
  49% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  97.78%, 100% { opacity: 1; transform: none; }
}
@keyframes la-maximize-fx-ne {
  0%, 15.56% { opacity: 1; transform: translate(-7px, 7px); stroke-dasharray: 0.164 3; stroke-dashoffset: -0.418; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  48.89%, 64.44% { opacity: 1; transform: translate(1px, -1px); stroke-dasharray: 1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.78% { opacity: 1; transform: translate(0px, 0px); stroke-dasharray: 0.478 3; stroke-dashoffset: -0.261; animation-timing-function: steps(1, end); }
  97.89% { opacity: 0; transform: translate(0px, 0px); stroke-dasharray: 0.478 3; stroke-dashoffset: -0.261; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0px, 0px); stroke-dasharray: 0.478 3; stroke-dashoffset: -0.261; }
}
@keyframes la-maximize-ne {
  0%, 36.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.89% { opacity: 1; transform: translate(1px, -1px); animation-timing-function: steps(1, end); }
  49% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  97.78%, 100% { opacity: 1; transform: none; }
}
@keyframes la-maximize-fx-se {
  0%, 15.56% { opacity: 1; transform: translate(-7px, -7px); stroke-dasharray: 0.164 3; stroke-dashoffset: -0.418; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  48.89%, 64.44% { opacity: 1; transform: translate(1px, 1px); stroke-dasharray: 1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.78% { opacity: 1; transform: translate(0px, 0px); stroke-dasharray: 0.478 3; stroke-dashoffset: -0.261; animation-timing-function: steps(1, end); }
  97.89% { opacity: 0; transform: translate(0px, 0px); stroke-dasharray: 0.478 3; stroke-dashoffset: -0.261; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0px, 0px); stroke-dasharray: 0.478 3; stroke-dashoffset: -0.261; }
}
@keyframes la-maximize-se {
  0%, 36.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.89% { opacity: 1; transform: translate(1px, 1px); animation-timing-function: steps(1, end); }
  49% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  97.78%, 100% { opacity: 1; transform: none; }
}
@keyframes la-maximize-fx-sw {
  0%, 15.56% { opacity: 1; transform: translate(7px, -7px); stroke-dasharray: 0.164 3; stroke-dashoffset: -0.418; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  48.89%, 64.44% { opacity: 1; transform: translate(-1px, 1px); stroke-dasharray: 1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.78% { opacity: 1; transform: translate(0px, 0px); stroke-dasharray: 0.478 3; stroke-dashoffset: -0.261; animation-timing-function: steps(1, end); }
  97.89% { opacity: 0; transform: translate(0px, 0px); stroke-dasharray: 0.478 3; stroke-dashoffset: -0.261; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0px, 0px); stroke-dasharray: 0.478 3; stroke-dashoffset: -0.261; }
}
@keyframes la-maximize-sw {
  0%, 36.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.89% { opacity: 1; transform: translate(-1px, 1px); animation-timing-function: steps(1, end); }
  49% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  97.78%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-maximize .la-maximize__window, .la-maximize .la-maximize__fx-nw, .la-maximize .la-maximize__nw, .la-maximize .la-maximize__fx-ne, .la-maximize .la-maximize__ne, .la-maximize .la-maximize__fx-se, .la-maximize .la-maximize__se, .la-maximize .la-maximize__fx-sw, .la-maximize .la-maximize__sw { animation: none !important; } }
`

export function MaximizeIcon({ size = 24, animate, className, ...props }: MaximizeIconProps) {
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
      className={`la-maximize${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-maximize__nw" d="M8 3H5a2 2 0 0 0-2 2v3" />
      <path className="la-maximize__ne" d="M21 8V5a2 2 0 0 0-2-2h-3" />
      <path className="la-maximize__sw" d="M3 16v3a2 2 0 0 0 2 2h3" />
      <path className="la-maximize__se" d="M16 21h3a2 2 0 0 0 2-2v-3" />
      <g className="la-maximize__window">
        <path className="la-maximize__fx-nw" pathLength={1} d="M3 13V5a2 2 0 0 1 2-2h8" />
        <path className="la-maximize__fx-ne" pathLength={1} d="M11 3h8a2 2 0 0 1 2 2v8" />
        <path className="la-maximize__fx-se" pathLength={1} d="M21 11v8a2 2 0 0 1-2 2h-8" />
        <path className="la-maximize__fx-sw" pathLength={1} d="M13 21H5a2 2 0 0 1-2-2v-8" />
      </g>
    </svg>
  )
}

export default MaximizeIcon
