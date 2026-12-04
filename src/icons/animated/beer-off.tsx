import type { SVGProps } from 'react'

export interface BeerOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No alcohol: the slash pulls back and the cuts in the mug heal (__fx patches on the same curves); the mug is
// swung far back for a toast, but the slash slices back down as it swings forward and stops it dead, cut again:
// the blow squashes the whole sign, which shivers to a halt. No clink, no foam.
const css = `
.la-beer-off .la-beer-off__thud { transform-box: view-box; transform-origin: 12px 23px; }
.la-beer-off .la-beer-off__mug { transform-box: view-box; transform-origin: 11px 13px; }
.la-beer-off .la-beer-off__fx-patch-handle, .la-beer-off .la-beer-off__fx-patch-wall, .la-beer-off .la-beer-off__fx-patch-lines, .la-beer-off .la-beer-off__fx-patch-foam-low, .la-beer-off .la-beer-off__fx-patch-foam-top { opacity: 0; }
.la-beer-off:hover .la-beer-off__thud, .la-beer-off.la-on .la-beer-off__thud { animation: la-beer-off-thud .9s both; }
.la-beer-off:hover .la-beer-off__mug, .la-beer-off.la-on .la-beer-off__mug { animation: la-beer-off-toast .9s both; }
.la-beer-off:hover .la-beer-off__slash, .la-beer-off.la-on .la-beer-off__slash { animation: la-beer-off-slash .9s both; }
.la-beer-off:hover .la-beer-off__fx-patch-handle, .la-beer-off.la-on .la-beer-off__fx-patch-handle { animation: la-beer-off-patch-handle .9s steps(1, end) both; }
.la-beer-off:hover .la-beer-off__fx-patch-wall, .la-beer-off.la-on .la-beer-off__fx-patch-wall { animation: la-beer-off-patch-wall .9s steps(1, end) both; }
.la-beer-off:hover .la-beer-off__fx-patch-lines, .la-beer-off.la-on .la-beer-off__fx-patch-lines { animation: la-beer-off-patch-lines .9s steps(1, end) both; }
.la-beer-off:hover .la-beer-off__fx-patch-foam-low, .la-beer-off.la-on .la-beer-off__fx-patch-foam-low { animation: la-beer-off-patch-foam-low .9s steps(1, end) both; }
.la-beer-off:hover .la-beer-off__fx-patch-foam-top, .la-beer-off.la-on .la-beer-off__fx-patch-foam-top { animation: la-beer-off-patch-foam-top .9s steps(1, end) both; }
@keyframes la-beer-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  11.11%, 41.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.78%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-beer-off-patch-handle {
  0% { opacity: 0; }
  5% { opacity: 1; }
  47.78%, 100% { opacity: 0; }
}
@keyframes la-beer-off-patch-wall {
  0% { opacity: 0; }
  6.67% { opacity: 1; }
  47.78%, 100% { opacity: 0; }
}
@keyframes la-beer-off-patch-lines {
  0% { opacity: 0; }
  8.33% { opacity: 1; }
  47.78%, 100% { opacity: 0; }
}
@keyframes la-beer-off-patch-foam-low {
  0% { opacity: 0; }
  10% { opacity: 1; }
  47.78%, 100% { opacity: 0; }
}
@keyframes la-beer-off-patch-foam-top {
  0% { opacity: 0; }
  11.11% { opacity: 1; }
  47.78%, 100% { opacity: 0; }
}
@keyframes la-beer-off-toast {
  0%, 12.22% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.67% { transform: translate(.6px, -.3px) rotate(14deg) scale(.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.78%, 100% { transform: none; }
}
@keyframes la-beer-off-thud {
  0%, 47.78% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { transform: scale(1.04, .86); animation-timing-function: ease-in-out; }
  62.22% { transform: scale(.98, 1.04); animation-timing-function: ease-in-out; }
  67.78% { transform: scale(1.015, .975); animation-timing-function: ease-in-out; }
  72.78% { transform: scale(.995, 1.01); animation-timing-function: ease-in-out; }
  77.78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-beer-off .la-beer-off__thud, .la-beer-off .la-beer-off__mug, .la-beer-off .la-beer-off__slash, .la-beer-off .la-beer-off__fx-patch-handle, .la-beer-off .la-beer-off__fx-patch-wall, .la-beer-off .la-beer-off__fx-patch-lines, .la-beer-off .la-beer-off__fx-patch-foam-low, .la-beer-off .la-beer-off__fx-patch-foam-top { animation: none !important; } }
`

export function BeerOffIcon({ size = 24, animate, className, ...props }: BeerOffIconProps) {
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
      className={`la-beer-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-beer-off__thud">
        <g className="la-beer-off__mug">
          <path d="M13 13v5" />
          <path d="M17 11.47V8" />
          <path d="M17 11h1a3 3 0 0 1 2.745 4.211" />
          <path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3" />
          <path d="M7.536 7.535C6.766 7.649 6.154 8 5.5 8a2.5 2.5 0 0 1-1.768-4.268" />
          <path d="M8.727 3.204C9.306 2.767 9.885 2 11 2c1.56 0 2 1.5 3 1.5s1.72-.5 2.5-.5a1 1 0 1 1 0 5c-.78 0-1.5-.5-2.5-.5a3.2 3.2 0 0 0-.842.12" />
          <path d="M9 14.6V18" />
          <path className="la-beer-off__fx-patch-handle" d="M20.745 15.211A3 3 0 0 1 18 17h-1" />
          <path className="la-beer-off__fx-patch-wall" d="M17 17v-5.53" />
          <path className="la-beer-off__fx-patch-lines" d="M9 12v2.6M13 12v1" />
          <path className="la-beer-off__fx-patch-foam-low" d="M13.158 7.62C12.612 7.765 12.069 8 11 8C9.44 8 9 7.5 8 7.5C7.839 7.5 7.684 7.513 7.536 7.535" />
          <path className="la-beer-off__fx-patch-foam-top" d="M3.732 3.732A2.5 2.5 0 0 1 5.5 3c.78 0 1.57.5 2.5.5C8.265 3.5 8.496 3.378 8.727 3.204" />
        </g>
        <path className="la-beer-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default BeerOffIcon
