import type { SVGProps } from 'react'

export interface VolumeOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut off mid-song. Shared by the volumes: the slash pulls out and the speaker heals, and it plays at full blast like
// volume-2, thumping solid with the waves rolling out; then the slash strikes across it, and the ink and every wave are
// gone at once.
const css = `
.la-volume-off { overflow: visible; }
.la-volume-off .la-volume-off__speaker { transform-box: view-box; transform-origin: 2px 12px; }
.la-volume-off .la-volume-off__fx-cone, .la-volume-off .la-volume-off__fx-wave-1, .la-volume-off .la-volume-off__fx-wave-2, .la-volume-off .la-volume-off__fx-wave-3, .la-volume-off .la-volume-off__fx-wave-4, .la-volume-off .la-volume-off__fx-wave-5 { opacity: 0; }
.la-volume-off:hover .la-volume-off__jolt, .la-volume-off.la-on .la-volume-off__jolt { animation: la-volume-off-jolt 1.1s both; }
.la-volume-off:hover .la-volume-off__cut, .la-volume-off.la-on .la-volume-off__cut { animation: la-volume-off-cut 1.1s both; }
.la-volume-off:hover .la-volume-off__speaker, .la-volume-off.la-on .la-volume-off__speaker { animation: la-volume-off-speaker 1.1s both; }
.la-volume-off:hover .la-volume-off__fx-cone, .la-volume-off.la-on .la-volume-off__fx-cone { animation: la-volume-off-cone 1.1s both; }
.la-volume-off:hover .la-volume-off__fx-wave-1, .la-volume-off.la-on .la-volume-off__fx-wave-1 { animation: la-volume-off-wave-1 1.1s both; }
.la-volume-off:hover .la-volume-off__fx-wave-2, .la-volume-off.la-on .la-volume-off__fx-wave-2 { animation: la-volume-off-wave-2 1.1s both; }
.la-volume-off:hover .la-volume-off__fx-wave-3, .la-volume-off.la-on .la-volume-off__fx-wave-3 { animation: la-volume-off-wave-3 1.1s both; }
.la-volume-off:hover .la-volume-off__fx-wave-4, .la-volume-off.la-on .la-volume-off__fx-wave-4 { animation: la-volume-off-wave-4 1.1s both; }
.la-volume-off:hover .la-volume-off__fx-wave-5, .la-volume-off.la-on .la-volume-off__fx-wave-5 { animation: la-volume-off-wave-5 1.1s both; }
.la-volume-off:hover .la-volume-off__slash, .la-volume-off.la-on .la-volume-off__slash { animation: la-volume-off-slash 1.1s both; }
@keyframes la-volume-off-jolt {
  0% { transform: none; }
  71.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.4% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.5% { transform: none; }
  100% { transform: none; }
}
@keyframes la-volume-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.5% { opacity: 0; animation-timing-function: steps(1, end); }
  71.8% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-volume-off-speaker {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.5% { transform: scale(1.13); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.6% { transform: none; animation-timing-function: steps(1, end); }
  39.9% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.1% { transform: scale(1.13); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.2% { transform: none; animation-timing-function: steps(1, end); }
  64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.2% { transform: scale(1.13); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.3% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-volume-off-cone {
  0% { opacity: 0; fill: transparent; animation-timing-function: steps(1, end); }
  10.5% { opacity: 1; fill: transparent; animation-timing-function: steps(1, end); }
  15.5% { opacity: 1; fill: currentColor; animation-timing-function: steps(1, end); }
  71.8% { opacity: 0; fill: transparent; }
  100% { opacity: 0; fill: transparent; }
}
@keyframes la-volume-off-wave-1 {
  0% { opacity: 0; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: steps(1, end); }
  10.5% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: steps(1, end); }
  15.5% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  34.5% { opacity: 1; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); animation-timing-function: steps(1, end); }
  39.1% { opacity: 0; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); }
  71.8% { opacity: 0; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); }
  100% { opacity: 0; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); }
}
@keyframes la-volume-off-wave-2 {
  0% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  10.5% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  15.5% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  34.5% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: steps(1, end); }
  40% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  59.1% { opacity: 1; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); animation-timing-function: steps(1, end); }
  63.6% { opacity: 0; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); }
  71.8% { opacity: 0; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); }
  100% { opacity: 0; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); }
}
@keyframes la-volume-off-wave-3 {
  0% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: steps(1, end); }
  15.5% { opacity: 1; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  34.5% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  40% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  59.1% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: steps(1, end); }
  64.1% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  71.8% { opacity: 0; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); }
  100% { opacity: 0; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); }
}
@keyframes la-volume-off-wave-4 {
  0% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: steps(1, end); }
  40% { opacity: 1; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  59.1% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  64.1% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  71.8% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); }
  100% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); }
}
@keyframes la-volume-off-wave-5 {
  0% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: steps(1, end); }
  64.1% { opacity: 1; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  71.8% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); }
  100% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); }
}
@keyframes la-volume-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  10.9% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  65.5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.7% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-volume-off .la-volume-off__jolt, .la-volume-off .la-volume-off__cut, .la-volume-off .la-volume-off__speaker, .la-volume-off .la-volume-off__fx-cone, .la-volume-off .la-volume-off__fx-wave-1, .la-volume-off .la-volume-off__fx-wave-2, .la-volume-off .la-volume-off__fx-wave-3, .la-volume-off .la-volume-off__fx-wave-4, .la-volume-off .la-volume-off__fx-wave-5, .la-volume-off .la-volume-off__slash { animation: none !important; } }
`

export function VolumeOffIcon({ size = 24, animate, className, ...props }: VolumeOffIconProps) {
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
      className={`la-volume-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-volume-off__jolt">
        <g className="la-volume-off__cut">
          <path d="M16 9a5 5 0 0 1 .95 2.293" />
          <path d="M19.364 5.636a9 9 0 0 1 1.889 9.96" />
          <path d="m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11" />
          <path d="M9.828 4.172A.686.686 0 0 1 11 4.657v.686" />
        </g>
        {/* the uncut speaker and its waves, shown only while the slash is away */}
        <g className="la-volume-off__speaker">
          <path className="la-volume-off__fx-cone" d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
        </g>
        <path className="la-volume-off__fx-wave-1" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
        <path className="la-volume-off__fx-wave-2" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
        <path className="la-volume-off__fx-wave-3" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
        <path className="la-volume-off__fx-wave-4" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
        <path className="la-volume-off__fx-wave-5" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
        <path className="la-volume-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default VolumeOffIcon
