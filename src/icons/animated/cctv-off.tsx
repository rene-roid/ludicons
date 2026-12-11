import type { SVGProps } from 'react'

export interface CctvOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Surveillance switched off: the slash pulls back up into its corner and the camera heals whole behind it (each
// patch appears as the slash's end passes its cut); the camera starts to sweep like cctv, its light blinking,
// but as it swings back down the slash strikes again: the camera stops dead in place, each cut opens the moment
// the slash reaches it, and the blow knocks the whole sign down for an instant. The slash is hidden while it is
// shorter than its caps, so it never shows as a lone dot.
const css = `
.la-cctv-off__thud { transform-box: view-box; transform-origin: 12px 22px; }
.la-cctv-off__cam { transform-box: view-box; transform-origin: 9px 15px; }
.la-cctv-off__fx-top, .la-cctv-off__fx-side, .la-cctv-off__fx-wedge { opacity: 0; }
.la-cctv-off:hover .la-cctv-off__thud, .la-cctv-off.la-on .la-cctv-off__thud { animation: la-cctv-off-thud 1.1s both; }
.la-cctv-off:hover .la-cctv-off__cam, .la-cctv-off.la-on .la-cctv-off__cam { animation: la-cctv-off-sweep 1.1s both; }
.la-cctv-off:hover .la-cctv-off__led, .la-cctv-off.la-on .la-cctv-off__led { animation: la-cctv-off-blink 1.1s steps(1, end) both; }
.la-cctv-off:hover .la-cctv-off__gate, .la-cctv-off.la-on .la-cctv-off__gate { animation: la-cctv-off-gate 1.1s steps(1, end) both; }
.la-cctv-off:hover .la-cctv-off__slash, .la-cctv-off.la-on .la-cctv-off__slash { animation: la-cctv-off-slash 1.1s both; }
.la-cctv-off:hover .la-cctv-off__fx-wedge, .la-cctv-off.la-on .la-cctv-off__fx-wedge { animation: la-cctv-off-heal-wedge 1.1s steps(1, end) both; }
.la-cctv-off:hover .la-cctv-off__fx-side, .la-cctv-off.la-on .la-cctv-off__fx-side { animation: la-cctv-off-heal-side 1.1s steps(1, end) both; }
.la-cctv-off:hover .la-cctv-off__fx-top, .la-cctv-off.la-on .la-cctv-off__fx-top { animation: la-cctv-off-heal-top 1.1s steps(1, end) both; }
@keyframes la-cctv-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  11%, 42% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cctv-off-gate { 0% { opacity: 1; } 10.6% { opacity: 0; } 45.2%, 100% { opacity: 1; } }
@keyframes la-cctv-off-heal-wedge { 0% { opacity: 0; } 3.6% { opacity: 1; } 49.5%, 100% { opacity: 0; } }
@keyframes la-cctv-off-heal-side { 0% { opacity: 0; } 6% { opacity: 1; } 49.3%, 100% { opacity: 0; } }
@keyframes la-cctv-off-heal-top { 0% { opacity: 0; } 9.6% { opacity: 1; } 47.2%, 100% { opacity: 0; } }
@keyframes la-cctv-off-sweep {
  0%, 13% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  46%, 100% { transform: none; }
}
@keyframes la-cctv-off-blink {
  0%, 20% { opacity: 1; }
  25% { opacity: 0; }
  31%, 100% { opacity: 1; }
}
@keyframes la-cctv-off-thud {
  0%, 49% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 55% { transform: translateY(.9px) scale(1.04, .88); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cctv-off .la-cctv-off__thud, .la-cctv-off .la-cctv-off__cam, .la-cctv-off .la-cctv-off__led, .la-cctv-off .la-cctv-off__gate, .la-cctv-off .la-cctv-off__slash, .la-cctv-off .la-cctv-off__fx-wedge, .la-cctv-off .la-cctv-off__fx-side, .la-cctv-off .la-cctv-off__fx-top { animation: none !important; } }
`

export function CctvOffIcon({ size = 24, animate, className, ...props }: CctvOffIconProps) {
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
      className={`la-cctv-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cctv-off__thud">
        <g className="la-cctv-off__cam">
          <path d="m12.309 6.652 4.797 2.401a1 1 0 0 1 .447 1.341l-.501 1.001.605.605h2.725a1 1 0 0 1 .894 1.447l-.724 1.448" />
          <path d="m15.166 15.166-.719 1.439a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.9 2.9 0 0 1 .873-1.037" />
          <path className="la-cctv-off__led" d="M7 9h.01" />
          {/* the whole camera, shown only while the slash is away */}
          <path className="la-cctv-off__fx-top" d="M4.563 4.563A2.92 2.92 0 0 1 7.61 4.3l4.699 2.352" />
          <path className="la-cctv-off__fx-side" d="M17.052 11.395 15.166 15.166M16.75 12h.907" />
          <path className="la-cctv-off__fx-wedge" d="M20.552 14.895l-1.31 2.621a1 1 0 0 1-1.708.134l-2.124-2.97" />
        </g>
        <path d="M2 19h3.76a2 2 0 0 0 1.8-1.1l1.441-2.902" />
        <path d="M2 21v-4" />
        <g className="la-cctv-off__gate">
          <path className="la-cctv-off__slash" pathLength={1} d="m2 2 20 20" />
        </g>
      </g>
    </svg>
  )
}

export default CctvOffIcon
