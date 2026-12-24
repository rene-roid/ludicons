import type { SVGProps } from 'react'

export interface CctvOffPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nobody is watching: the slash pulls back up into its corner and the camera heals whole. A mouse scurries in like
// in cctv and the camera turns down after it, but the slash strikes and the camera drops dead; the mouse sees it,
// jumps for joy twice and is off.
const css = `
.la-cctv-off-playful .la-cctv-off-playful__fx-top, .la-cctv-off-playful .la-cctv-off-playful__fx-side, .la-cctv-off-playful .la-cctv-off-playful__fx-wedge, .la-cctv-off-playful .la-cctv-off-playful__fx-mouse { opacity: 0; }
.la-cctv-off-playful .la-cctv-off-playful__cam { transform-box: view-box; transform-origin: 9px 15px; }
.la-cctv-off-playful .la-cctv-off-playful__fx-mouse { transform-box: view-box; transform-origin: 10px 23.4px; }
.la-cctv-off-playful:hover .la-cctv-off-playful__thud, .la-cctv-off-playful.la-on .la-cctv-off-playful__thud { animation: la-cctv-off-playful-thud 1.24s both; }
.la-cctv-off-playful:hover .la-cctv-off-playful__slash, .la-cctv-off-playful.la-on .la-cctv-off-playful__slash { animation: la-cctv-off-playful-slash 1.24s both; }
.la-cctv-off-playful:hover .la-cctv-off-playful__cam, .la-cctv-off-playful.la-on .la-cctv-off-playful__cam { animation: la-cctv-off-playful-cam 1.24s both; }
.la-cctv-off-playful:hover .la-cctv-off-playful__fx-wedge, .la-cctv-off-playful.la-on .la-cctv-off-playful__fx-wedge { animation: la-cctv-off-playful-wedge 1.24s both; }
.la-cctv-off-playful:hover .la-cctv-off-playful__fx-side, .la-cctv-off-playful.la-on .la-cctv-off-playful__fx-side { animation: la-cctv-off-playful-side 1.24s both; }
.la-cctv-off-playful:hover .la-cctv-off-playful__fx-top, .la-cctv-off-playful.la-on .la-cctv-off-playful__fx-top { animation: la-cctv-off-playful-top 1.24s both; }
.la-cctv-off-playful:hover .la-cctv-off-playful__fx-mouse, .la-cctv-off-playful.la-on .la-cctv-off-playful__fx-mouse { animation: la-cctv-off-playful-mouse 1.24s both; }
@keyframes la-cctv-off-playful-thud {
  0%, 48.39% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.02% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.71%, 100% { transform: none; }
}
@keyframes la-cctv-off-playful-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.87% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  9.19% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  40.32% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.39%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cctv-off-playful-cam {
  0%, 8.87% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.71% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.58%, 100% { transform: none; }
}
@keyframes la-cctv-off-playful-wedge {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.23% { opacity: 1; animation-timing-function: steps(1, end); }
  47.98%, 100% { opacity: 0; }
}
@keyframes la-cctv-off-playful-side {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.32% { opacity: 1; animation-timing-function: steps(1, end); }
  47.58%, 100% { opacity: 0; }
}
@keyframes la-cctv-off-playful-top {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.06% { opacity: 1; animation-timing-function: steps(1, end); }
  45.16%, 100% { opacity: 0; }
}
@keyframes la-cctv-off-playful-mouse {
  0% { opacity: 0; transform: translate(8px, 0px) scale(0.2, 0.2); animation-timing-function: steps(1, end); }
  7.26% { opacity: 1; transform: translate(8px, 0px) scale(0.2, 0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.71% { opacity: 1; transform: translate(6.4px, 0px) scale(1, 1); animation-timing-function: ease-out; }
  17.04% { opacity: 1; transform: translate(5.83px, -0.7px) scale(1, 1); animation-timing-function: ease-in; }
  20.36% { opacity: 1; transform: translate(5.25px, 0px) scale(1, 1); animation-timing-function: ease-out; }
  23.69% { opacity: 1; transform: translate(4.67px, -0.7px) scale(1, 1); animation-timing-function: ease-in; }
  27.02% { opacity: 1; transform: translate(4.1px, 0px) scale(1, 1); animation-timing-function: ease-out; }
  30.34% { opacity: 1; transform: translate(3.52px, -0.7px) scale(1, 1); animation-timing-function: ease-in; }
  33.67% { opacity: 1; transform: translate(2.95px, 0px) scale(1, 1); animation-timing-function: ease-out; }
  37% { opacity: 1; transform: translate(2.38px, -0.7px) scale(1, 1); animation-timing-function: ease-in; }
  40.32%, 55.65% { opacity: 1; transform: translate(1.8px, 0px) scale(1, 1); animation-timing-function: ease-out; }
  60.89% { opacity: 1; transform: translate(1.8px, -1.5px) scale(1, 1); animation-timing-function: ease-in; }
  66.13% { opacity: 1; transform: translate(1.8px, 0px) scale(1, 1); animation-timing-function: ease-out; }
  71.37% { opacity: 1; transform: translate(1.8px, -1.5px) scale(1, 1); animation-timing-function: ease-in; }
  76.61%, 79.03% { opacity: 1; transform: translate(1.8px, 0px) scale(1, 1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.9% { opacity: 1; transform: translate(1.8px, 0px) scale(0.15, 0.15); animation-timing-function: steps(1, end); }
  88.06% { opacity: 0; transform: translate(1.8px, 0px) scale(0.15, 0.15); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cctv-off-playful .la-cctv-off-playful__thud, .la-cctv-off-playful .la-cctv-off-playful__slash, .la-cctv-off-playful .la-cctv-off-playful__cam, .la-cctv-off-playful .la-cctv-off-playful__fx-wedge, .la-cctv-off-playful .la-cctv-off-playful__fx-side, .la-cctv-off-playful .la-cctv-off-playful__fx-top, .la-cctv-off-playful .la-cctv-off-playful__fx-mouse { animation: none !important; } }
`

export function CctvOffPlayfulIcon({ size = 24, animate, className, ...props }: CctvOffPlayfulIconProps) {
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
      className={`la-cctv-off-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cctv-off-playful__thud">
        <g className="la-cctv-off-playful__cam">
          <path d="m12.309 6.652 4.797 2.401a1 1 0 0 1 .447 1.341l-.501 1.001.605.605h2.725a1 1 0 0 1 .894 1.447l-.724 1.448" />
          <path d="m15.166 15.166-.719 1.439a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.9 2.9 0 0 1 .873-1.037" />
          <path d="M7 9h.01" />
          <path className="la-cctv-off-playful__fx-top" d="M4.563 4.563A2.92 2.92 0 0 1 7.61 4.3l4.699 2.352" />
          <path className="la-cctv-off-playful__fx-side" d="M17.052 11.395 15.166 15.166M16.75 12h.907" />
          <path className="la-cctv-off-playful__fx-wedge" d="M20.552 14.895l-1.31 2.621a1 1 0 0 1-1.708.134l-2.124-2.97" />
        </g>
        <path d="M2 19h3.76a2 2 0 0 0 1.8-1.1l1.441-2.902" />
        <path d="M2 21v-4" />
        <path className="la-cctv-off-playful__slash" pathLength={1} d="m2 2 20 20" />
      </g>
      <g className="la-cctv-off-playful__fx-mouse">
        <path className="la-cctv-off-playful__fx-mouse-in" fill="currentColor" stroke="none" fillRule="evenodd" d="M5.5 22.5c.8-.9 1.4-1.5 2.1-1.9a1.35 1.35 0 1 1 2.6-.7c2.4-.5 4.3.9 4.3 3.5H6.2c-.7 0-1-.5-.7-.9zM7.3 22a.5.5 0 1 0 1 0a.5.5 0 1 0-1 0z" />
        <path className="la-cctv-off-playful__fx-mouse-in" strokeWidth="1.1" d="M14 22.8c1.8.4 1.4-1.7 2.9-1.5" />
      </g>
    </svg>
  )
}

export default CctvOffPlayfulIcon
