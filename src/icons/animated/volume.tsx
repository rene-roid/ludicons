import type { SVGProps } from 'react'

export interface VolumeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned down low: the speaker plays three soft beats, thumping solid, and on each one a single small wave comes out of
// its mouth and dies right there. Shared by the volumes: the louder the setting, the further the waves get.
const css = `
.la-volume .la-volume__speaker { transform-box: view-box; transform-origin: 2px 12px; }
.la-volume .la-volume__fx-wave-1, .la-volume .la-volume__fx-wave-2, .la-volume .la-volume__fx-wave-3 { opacity: 0; }
.la-volume:hover .la-volume__speaker, .la-volume.la-on .la-volume__speaker { animation: la-volume-speaker 1.15s both; }
.la-volume:hover .la-volume__cone, .la-volume.la-on .la-volume__cone { animation: la-volume-cone 1.15s both; }
.la-volume:hover .la-volume__fx-wave-1, .la-volume.la-on .la-volume__fx-wave-1 { animation: la-volume-wave-1 1.15s both; }
.la-volume:hover .la-volume__fx-wave-2, .la-volume.la-on .la-volume__fx-wave-2 { animation: la-volume-wave-2 1.15s both; }
.la-volume:hover .la-volume__fx-wave-3, .la-volume.la-on .la-volume__fx-wave-3 { animation: la-volume-wave-3 1.15s both; }
@keyframes la-volume-speaker {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.1% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { transform: scale(1.06); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.5% { transform: none; animation-timing-function: steps(1, end); }
  33.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.8% { transform: scale(1.06); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.3% { transform: none; animation-timing-function: steps(1, end); }
  61.7% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.7% { transform: scale(1.06); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.1% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-volume-cone {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  6.1% { fill: currentColor; animation-timing-function: steps(1, end); }
  79.1% { fill: currentColor; animation-timing-function: linear; }
  87% { fill: transparent; }
  100% { fill: transparent; }
}
@keyframes la-volume-wave-1 {
  0% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: steps(1, end); }
  6.1% { opacity: 1; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  24.3% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  28.7% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); }
  100% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); }
}
@keyframes la-volume-wave-2 {
  0% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: steps(1, end); }
  33.9% { opacity: 1; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  52.2% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  56.5% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); }
  100% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); }
}
@keyframes la-volume-wave-3 {
  0% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: steps(1, end); }
  61.7% { opacity: 1; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  80% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  84.3% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); }
  100% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); }
}
@media (prefers-reduced-motion: reduce) { .la-volume .la-volume__speaker, .la-volume .la-volume__cone, .la-volume .la-volume__fx-wave-1, .la-volume .la-volume__fx-wave-2, .la-volume .la-volume__fx-wave-3 { animation: none !important; } }
`

export function VolumeIcon({ size = 24, animate, className, ...props }: VolumeIconProps) {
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
      className={`la-volume${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-volume__speaker">
        <path className="la-volume__cone" d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      </g>
      <path className="la-volume__fx-wave-1" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
      <path className="la-volume__fx-wave-2" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
      <path className="la-volume__fx-wave-3" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
    </svg>
  )
}

export default VolumeIcon
