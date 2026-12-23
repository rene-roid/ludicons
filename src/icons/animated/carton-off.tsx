import type { SVGProps } from 'react'

export interface CartonOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No milk: the slash pulls back and the cuts in the carton heal (__fx patches on the same lines); it tips over to pour,
// but the slash slices down as it swings and slams it back upright, cut again, before a drop gets out: it stops dead under the blow.
const css = `
.la-carton-off__thud { transform-box: view-box; transform-origin: 12px 23px; }
.la-carton-off__box { transform-box: view-box; transform-origin: 12px 12px; }
.la-carton-off__fx-patch-top, .la-carton-off__fx-patch-mid, .la-carton-off__fx-patch-side { opacity: 0; }
.la-carton-off:hover .la-carton-off__thud, .la-carton-off.la-on .la-carton-off__thud { animation: la-carton-off-thud 1.05s both; }
.la-carton-off:hover .la-carton-off__box, .la-carton-off.la-on .la-carton-off__box { animation: la-carton-off-pour 1.05s both; }
.la-carton-off:hover .la-carton-off__slash, .la-carton-off.la-on .la-carton-off__slash { animation: la-carton-off-slash 1.05s both; }
.la-carton-off:hover .la-carton-off__fx-patch-top, .la-carton-off.la-on .la-carton-off__fx-patch-top { animation: la-carton-off-patch-top 1.05s steps(1, end) both; }
.la-carton-off:hover .la-carton-off__fx-patch-mid, .la-carton-off.la-on .la-carton-off__fx-patch-mid { animation: la-carton-off-patch-mid 1.05s steps(1, end) both; }
.la-carton-off:hover .la-carton-off__fx-patch-side, .la-carton-off.la-on .la-carton-off__fx-patch-side { animation: la-carton-off-patch-side 1.05s steps(1, end) both; }
@keyframes la-carton-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  11%, 52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-carton-off-patch-side {
  0% { opacity: 0; }
  6% { opacity: 1; }
  60%, 100% { opacity: 0; }
}
@keyframes la-carton-off-patch-mid {
  0% { opacity: 0; }
  8.5% { opacity: 1; }
  60%, 100% { opacity: 0; }
}
@keyframes la-carton-off-patch-top {
  0% { opacity: 0; }
  10.5% { opacity: 1; }
  60%, 100% { opacity: 0; }
}
@keyframes la-carton-off-pour {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  40% { transform: translate(-.6px, -.3px) rotate(29deg) scale(.92); animation-timing-function: ease-in-out; }
  50% { transform: translate(-.6px, -.3px) rotate(31deg) scale(.92); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { transform: none; }
}
@keyframes la-carton-off-thud {
  0%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 78% { transform: scale(1.04, .87); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carton-off .la-carton-off__thud, .la-carton-off .la-carton-off__box, .la-carton-off .la-carton-off__slash, .la-carton-off .la-carton-off__fx-patch-top, .la-carton-off .la-carton-off__fx-patch-mid, .la-carton-off .la-carton-off__fx-patch-side { animation: none !important; } }
`

export function CartonOffIcon({ size = 24, animate, className, ...props }: CartonOffIconProps) {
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
      <g className="la-carton-off__thud">
        <g className="la-carton-off__box">
          <path d="M10 10H5v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1" />
          <path d="M13 22v-9" />
          <path d="M13.902 8.245 16 6h-4.343" />
          <path d="M19 13.343V10a2 2 0 0 0-.539-1.367L16 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-.857.486" />
          <path d="M7.034 7.034 5.539 8.633A2 2 0 0 0 5 10" />
          <path className="la-carton-off__fx-patch-top" d="M8.143 2.486A1 1 0 0 0 8 3v3L7.034 7.034M8 6h3.657" />
          <path className="la-carton-off__fx-patch-mid" d="M13 13v-3a2 2 0 0 1 .539-1.367L13.902 8.245M10 10h3" />
          <path className="la-carton-off__fx-patch-side" d="M19 13.343V19" />
        </g>
        <path className="la-carton-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default CartonOffIcon
