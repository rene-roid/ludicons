import type { SVGProps } from 'react'

export interface VolumeXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the two strokes of the X bend open into the two sound waves and the speaker plays, thumping solid while the
// waves roll out; then they snap back across each other into the X, and the speaker is knocked back and goes dead.
const css = `
.la-volume-x { overflow: visible; }
.la-volume-x .la-volume-x__speaker { transform-box: view-box; transform-origin: 2px 12px; }
.la-volume-x .la-volume-x__fx-wave-1, .la-volume-x .la-volume-x__fx-wave-2, .la-volume-x .la-volume-x__fx-wave-3, .la-volume-x .la-volume-x__fx-wave-4 { opacity: 0; }
.la-volume-x:hover .la-volume-x__jolt, .la-volume-x.la-on .la-volume-x__jolt { animation: la-volume-x-jolt 1.05s both; }
.la-volume-x:hover .la-volume-x__speaker, .la-volume-x.la-on .la-volume-x__speaker { animation: la-volume-x-speaker 1.05s both; }
.la-volume-x:hover .la-volume-x__cone, .la-volume-x.la-on .la-volume-x__cone { animation: la-volume-x-cone 1.05s both; }
.la-volume-x:hover .la-volume-x__x-1, .la-volume-x.la-on .la-volume-x__x-1 { animation: la-volume-x-x-1 1.05s both; }
.la-volume-x:hover .la-volume-x__x-2, .la-volume-x.la-on .la-volume-x__x-2 { animation: la-volume-x-x-2 1.05s both; }
.la-volume-x:hover .la-volume-x__fx-wave-1, .la-volume-x.la-on .la-volume-x__fx-wave-1 { animation: la-volume-x-wave-1 1.05s both; }
.la-volume-x:hover .la-volume-x__fx-wave-2, .la-volume-x.la-on .la-volume-x__fx-wave-2 { animation: la-volume-x-wave-2 1.05s both; }
.la-volume-x:hover .la-volume-x__fx-wave-3, .la-volume-x.la-on .la-volume-x__fx-wave-3 { animation: la-volume-x-wave-3 1.05s both; }
.la-volume-x:hover .la-volume-x__fx-wave-4, .la-volume-x.la-on .la-volume-x__fx-wave-4 { animation: la-volume-x-wave-4 1.05s both; }
@keyframes la-volume-x-jolt {
  0% { transform: none; }
  72.4% { transform: none; animation-timing-function: steps(1, end); }
  73.3% { transform: translateX(-1px); animation-timing-function: steps(1, end); }
  81% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.3% { transform: none; }
  100% { transform: none; }
}
@keyframes la-volume-x-speaker {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.6% { transform: scale(1.13); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.3% { transform: none; animation-timing-function: steps(1, end); }
  41.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.2% { transform: scale(1.13); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-volume-x-cone {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  14.3% { fill: currentColor; animation-timing-function: steps(1, end); }
  72.4% { fill: transparent; }
  100% { fill: transparent; }
}
@keyframes la-volume-x-x-1 {
  0% { opacity: 1; d: path("M16.5 14.5C18.17 12.83 19.83 11.17 21.5 9.5"); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  12.4% { opacity: 1; d: path("M16 15C17.35 13.2 17.35 10.8 16 9"); animation-timing-function: steps(1, end); }
  14.3% { opacity: 0; d: path("M16 15C17.35 13.2 17.35 10.8 16 9"); animation-timing-function: steps(1, end); }
  62.9% { opacity: 1; d: path("M16 15C17.35 13.2 17.35 10.8 16 9"); animation-timing-function: steps(1, end); }
  65.7% { opacity: 1; d: path("M16 15C17.35 13.2 17.35 10.8 16 9"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.4% { opacity: 1; d: path("M16.5 14.5C18.17 12.83 19.83 11.17 21.5 9.5"); }
  100% { opacity: 1; d: path("M16.5 14.5C18.17 12.83 19.83 11.17 21.5 9.5"); }
}
@keyframes la-volume-x-x-2 {
  0% { opacity: 1; d: path("M16.5 9.5C18.17 11.17 19.83 12.83 21.5 14.5"); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  12.4% { opacity: 1; d: path("M19.36 5.64C22.88 9.15 22.88 14.85 19.36 18.36"); animation-timing-function: steps(1, end); }
  14.3% { opacity: 0; d: path("M19.36 5.64C22.88 9.15 22.88 14.85 19.36 18.36"); animation-timing-function: steps(1, end); }
  62.9% { opacity: 1; d: path("M19.36 5.64C22.88 9.15 22.88 14.85 19.36 18.36"); animation-timing-function: steps(1, end); }
  65.7% { opacity: 1; d: path("M19.36 5.64C22.88 9.15 22.88 14.85 19.36 18.36"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.4% { opacity: 1; d: path("M16.5 9.5C18.17 11.17 19.83 12.83 21.5 14.5"); }
  100% { opacity: 1; d: path("M16.5 9.5C18.17 11.17 19.83 12.83 21.5 14.5"); }
}
@keyframes la-volume-x-wave-1 {
  0% { opacity: 0; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: steps(1, end); }
  14.3% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  34.3% { opacity: 1; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); animation-timing-function: steps(1, end); }
  39% { opacity: 0; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); }
  100% { opacity: 0; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); }
}
@keyframes la-volume-x-wave-2 {
  0% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  14.3% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  34.3% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: steps(1, end); }
  41.9% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  61.9% { opacity: 1; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); animation-timing-function: steps(1, end); }
  66.7% { opacity: 0; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); }
  100% { opacity: 0; d: path("M23.2 2.8A13 13 0 0 1 23.2 21.2"); }
}
@keyframes la-volume-x-wave-3 {
  0% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: steps(1, end); }
  14.3% { opacity: 1; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  34.3% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  41.9% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  61.9% { opacity: 1; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); animation-timing-function: steps(1, end); }
  62.9% { opacity: 0; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); }
  100% { opacity: 0; d: path("M19.36 5.64A9 9 0 0 1 19.36 18.36"); }
}
@keyframes la-volume-x-wave-4 {
  0% { opacity: 0; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: steps(1, end); }
  41.9% { opacity: 1; d: path("M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  61.9% { opacity: 1; d: path("M16 9A5 5 0 0 1 16 15"); animation-timing-function: steps(1, end); }
  62.9% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); }
  100% { opacity: 0; d: path("M16 9A5 5 0 0 1 16 15"); }
}
@media (prefers-reduced-motion: reduce) { .la-volume-x .la-volume-x__jolt, .la-volume-x .la-volume-x__speaker, .la-volume-x .la-volume-x__cone, .la-volume-x .la-volume-x__x-1, .la-volume-x .la-volume-x__x-2, .la-volume-x .la-volume-x__fx-wave-1, .la-volume-x .la-volume-x__fx-wave-2, .la-volume-x .la-volume-x__fx-wave-3, .la-volume-x .la-volume-x__fx-wave-4 { animation: none !important; } }
`

export function VolumeXIcon({ size = 24, animate, className, ...props }: VolumeXIconProps) {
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
      className={`la-volume-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-volume-x__jolt">
        <g className="la-volume-x__speaker">
          <path className="la-volume-x__cone" d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" />
        </g>
      </g>
      <path className="la-volume-x__x-1" d="m16.5 14.5 5-5" />
      <path className="la-volume-x__x-2" d="m16.5 9.5 5 5" />
      <path className="la-volume-x__fx-wave-1" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
      <path className="la-volume-x__fx-wave-2" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
      <path className="la-volume-x__fx-wave-3" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
      <path className="la-volume-x__fx-wave-4" d="M13.7 11.2A1.5 1.5 0 0 1 13.7 12.8" />
    </svg>
  )
}

export default VolumeXIcon
