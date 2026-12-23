import { type SVGProps, useId } from 'react'

export interface HazeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The haze thickens: it rises off the ground in layers and swallows the sun up to its brow, its rays going out as it climbs; it
// hangs there, a break drifting along each layer, then sinks back and the sun comes out over it, its rays shooting out one after
// another from the left. The sun and its side rays are masked below the top layer, and a third layer lies hidden under the bottom one.
const css = `
.la-haze .la-haze__fx-floor { opacity: 0; }
.la-haze:hover .la-haze__top, .la-haze.la-on .la-haze__top { animation: la-haze-rise-top 1.1s both, la-haze-wisp-top 1.1s both; }
.la-haze:hover .la-haze__shade, .la-haze.la-on .la-haze__shade { animation: la-haze-rise-top 1.1s both; }
.la-haze:hover .la-haze__low, .la-haze.la-on .la-haze__low { animation: la-haze-rise-low 1.1s both, la-haze-wisp-low 1.1s both; }
.la-haze:hover .la-haze__fx-floor, .la-haze.la-on .la-haze__fx-floor { animation: la-haze-floor 1.1s steps(1, end) both, la-haze-wisp-floor 1.1s both; }
.la-haze:hover .la-haze__ray-tl, .la-haze.la-on .la-haze__ray-tl { animation: la-haze-ray-tl 1.1s both; }
.la-haze:hover .la-haze__ray-t, .la-haze.la-on .la-haze__ray-t { animation: la-haze-ray-t 1.1s both; }
.la-haze:hover .la-haze__ray-tr, .la-haze.la-on .la-haze__ray-tr { animation: la-haze-ray-tr 1.1s both; }
.la-haze:hover .la-haze__side, .la-haze.la-on .la-haze__side { animation: la-haze-side 1.1s steps(1, end) both; }
@keyframes la-haze-side {
  0% { opacity: 1; }
  15% { opacity: 0; }
  70%, 100% { opacity: 1; }
}
@keyframes la-haze-rise-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34%, 46% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-haze-rise-low {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34%, 46% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-haze-floor {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-haze-wisp-top {
  0% { stroke-dasharray: 21 5; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  40% { stroke-dasharray: 21 5; stroke-dashoffset: 18.7; animation-timing-function: linear; }
  90%, 100% { stroke-dasharray: 21 5; stroke-dashoffset: 26; }
}
@keyframes la-haze-wisp-low {
  0% { stroke-dasharray: 21 5; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  40% { stroke-dasharray: 21 5; stroke-dashoffset: 13.5; animation-timing-function: linear; }
  90%, 100% { stroke-dasharray: 21 5; stroke-dashoffset: 26; }
}
@keyframes la-haze-wisp-floor {
  0% { stroke-dasharray: 21 5; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  40% { stroke-dasharray: 21 5; stroke-dashoffset: 8.3; animation-timing-function: linear; }
  90%, 100% { stroke-dasharray: 21 5; stroke-dashoffset: 26; }
}
@keyframes la-haze-ray-tl {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  15%, 66% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-haze-ray-t {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  15%, 70% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-haze-ray-tr {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  15%, 74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-haze .la-haze__top, .la-haze .la-haze__shade, .la-haze .la-haze__low, .la-haze .la-haze__fx-floor, .la-haze .la-haze__ray-tl, .la-haze .la-haze__ray-t, .la-haze .la-haze__ray-tr, .la-haze .la-haze__side { animation: none !important; } }
`

export function HazeIcon({ size = 24, animate, className, ...props }: HazeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clearId = `la-haze-clear-${uid}`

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
      className={`la-haze${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* nothing shows through the haze: all that is below its top layer is hidden */}
        <mask id={clearId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" />
          <rect className="la-haze__shade" x="-2" y="16" width="28" height="28" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${clearId})`}>
        <path className="la-haze__side" d="M2 13h2" />
        <path className="la-haze__side" d="M20 13h2" />
        <path d="M16 13a4 4 0 0 0-8 0" />
      </g>
      <path className="la-haze__ray-tl" pathLength={1} d="m5.2 6.2 1.4 1.4" />
      <path className="la-haze__ray-t" pathLength={1} d="M12 5V2.5" />
      <path className="la-haze__ray-tr" pathLength={1} d="m17.4 7.6 1.4-1.4" />
      <path className="la-haze__top" d="M22 17H2" />
      <path className="la-haze__low" d="M22 21H2" />
      <path className="la-haze__fx-floor" d="M22 21H2" />
    </svg>
  )
}

export default HazeIcon
