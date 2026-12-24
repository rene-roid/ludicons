import type { SVGProps } from 'react'

export interface SatelliteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Relayed: a signal goes up from the ground station in the corner and hits the satellite, whose solar panels light up one after the
// other; the aerial beams it on into space, twice, while the next signal is already leaving the ground.
const css = `
.la-satellite { overflow: visible; }
.la-satellite .la-satellite__wave { transform-box: view-box; transform-origin: 3px 21px; }
.la-satellite .la-satellite__fx-beam-1, .la-satellite .la-satellite__fx-beam-2 { opacity: 0; transform-box: view-box; transform-origin: 19px 5px; }
.la-satellite .la-satellite__fx-panel-1, .la-satellite .la-satellite__fx-panel-2 { opacity: 0; }
.la-satellite:hover .la-satellite__wave, .la-satellite.la-on .la-satellite__wave { animation: la-satellite-up 1.25s both; }
.la-satellite:hover .la-satellite__craft, .la-satellite.la-on .la-satellite__craft { animation: la-satellite-kick 1.25s both; }
.la-satellite:hover .la-satellite__fx-panel-1, .la-satellite.la-on .la-satellite__fx-panel-1 { animation: la-satellite-lit-1 1.25s steps(1, end) both; }
.la-satellite:hover .la-satellite__fx-panel-2, .la-satellite.la-on .la-satellite__fx-panel-2 { animation: la-satellite-lit-2 1.25s steps(1, end) both; }
.la-satellite:hover .la-satellite__fx-beam-1, .la-satellite.la-on .la-satellite__fx-beam-1 { animation: la-satellite-beam-1 1.25s both; }
.la-satellite:hover .la-satellite__fx-beam-2, .la-satellite.la-on .la-satellite__fx-beam-2 { animation: la-satellite-beam-2 1.25s both; }
@keyframes la-satellite-up {
  0% { opacity: 1; transform: scale(1); stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  3.68% { opacity: 1; transform: scale(1.1); stroke-width: 1.82; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  7.36% { opacity: 1; transform: scale(1.2); stroke-width: 1.67; stroke-dasharray: 1.09 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  11.04% { opacity: 1; transform: scale(1.29); stroke-width: 1.55; stroke-dasharray: 0.89 2; stroke-dashoffset: -0.09; animation-timing-function: linear; }
  14.72% { opacity: 1; transform: scale(1.37); stroke-width: 1.46; stroke-dasharray: 0.7 2; stroke-dashoffset: -0.18; animation-timing-function: linear; }
  18.4% { opacity: 1; transform: scale(1.42); stroke-width: 1.41; stroke-dasharray: 0.5 2; stroke-dashoffset: -0.27; animation-timing-function: linear; }
  18.48% { opacity: 0; transform: scale(0.25); stroke-width: 5; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  60.8% { opacity: 1; transform: scale(0.25); stroke-width: 5; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  65.6% { opacity: 1; transform: scale(0.66); stroke-width: 3.04; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  70.4% { opacity: 1; transform: scale(0.86); stroke-width: 2.33; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  75.2% { opacity: 1; transform: scale(0.95); stroke-width: 2.1; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  80% { opacity: 1; transform: scale(0.99); stroke-width: 2.02; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  84.8%, 100% { opacity: 1; transform: scale(1); stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
}
@keyframes la-satellite-kick {
  0%, 17.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.2% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  52.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-satellite-lit-1 {
  0% { opacity: 0; }
  19.2% { opacity: 1; }
  78.4%, 100% { opacity: 0; }
}
@keyframes la-satellite-lit-2 {
  0% { opacity: 0; }
  26.4% { opacity: 1; }
  85.6%, 100% { opacity: 0; }
}
@keyframes la-satellite-beam-1 {
  0% { opacity: 0; transform: scale(0.5); stroke-width: 4; animation-timing-function: steps(1, end); }
  35.2% { opacity: 1; transform: scale(0.5); stroke-width: 4; animation-timing-function: linear; }
  40.32% { opacity: 1; transform: scale(1.03); stroke-width: 1.94; animation-timing-function: linear; }
  45.44% { opacity: 1; transform: scale(1.44); stroke-width: 1.39; animation-timing-function: linear; }
  50.56% { opacity: 1; transform: scale(1.75); stroke-width: 1.15; animation-timing-function: linear; }
  55.68% { opacity: 1; transform: scale(1.97); stroke-width: 1.02; animation-timing-function: linear; }
  60.8% { opacity: 1; transform: scale(2.1); stroke-width: 0.95; animation-timing-function: linear; }
  60.88%, 100% { opacity: 0; transform: scale(0.5); stroke-width: 4; }
}
@keyframes la-satellite-beam-2 {
  0% { opacity: 0; transform: scale(0.5); stroke-width: 4; animation-timing-function: steps(1, end); }
  52.8% { opacity: 1; transform: scale(0.5); stroke-width: 4; animation-timing-function: linear; }
  57.92% { opacity: 1; transform: scale(1.03); stroke-width: 1.94; animation-timing-function: linear; }
  63.04% { opacity: 1; transform: scale(1.44); stroke-width: 1.39; animation-timing-function: linear; }
  68.16% { opacity: 1; transform: scale(1.75); stroke-width: 1.15; animation-timing-function: linear; }
  73.28% { opacity: 1; transform: scale(1.97); stroke-width: 1.02; animation-timing-function: linear; }
  78.4% { opacity: 1; transform: scale(2.1); stroke-width: 0.95; animation-timing-function: linear; }
  78.48%, 100% { opacity: 0; transform: scale(0.5); stroke-width: 4; }
}
@media (prefers-reduced-motion: reduce) { .la-satellite .la-satellite__wave, .la-satellite .la-satellite__craft, .la-satellite .la-satellite__fx-panel-1, .la-satellite .la-satellite__fx-panel-2, .la-satellite .la-satellite__fx-beam-1, .la-satellite .la-satellite__fx-beam-2 { animation: none !important; } }
`

export function SatelliteIcon({ size = 24, animate, className, ...props }: SatelliteIconProps) {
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
      className={`la-satellite${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-satellite__wave" pathLength={1} d="M9 21a6 6 0 0 0-6-6" />
      <g className="la-satellite__craft">
        <path className="la-satellite__fx-panel-1" fill="currentColor" d="m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5" />
        <path className="la-satellite__fx-panel-2" fill="currentColor" d="m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5" />
        <path d="m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5" />
        <path d="M16.5 7.5 19 5" />
        <path d="m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5" />
        <path d="M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z" />
      </g>
      <path className="la-satellite__fx-beam-1" d="M19.8.6a4.5 4.5 0 0 1 3.6 3.6" />
      <path className="la-satellite__fx-beam-2" d="M19.8.6a4.5 4.5 0 0 1 3.6 3.6" />
    </svg>
  )
}

export default SatelliteIcon
