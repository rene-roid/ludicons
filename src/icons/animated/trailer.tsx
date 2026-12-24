import { type SVGProps, useId } from 'react'

export interface TrailerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded and towed: the load comes up behind the slots until the trailer is full, the road runs by underneath, and it
// is unloaded again.
const css = `
.la-trailer .la-trailer__fx-load, .la-trailer .la-trailer__fx-road, .la-trailer .la-trailer__fx-over { opacity: 0; }
.la-trailer:hover .la-trailer__level, .la-trailer.la-on .la-trailer__level { animation: la-trailer-level 1s both; }
.la-trailer:hover .la-trailer__fx-load, .la-trailer.la-on .la-trailer__fx-load, .la-trailer:hover .la-trailer__fx-over, .la-trailer.la-on .la-trailer__fx-over { animation: la-trailer-load 1s both; }
.la-trailer:hover .la-trailer__fx-road, .la-trailer.la-on .la-trailer__fx-road { animation: la-trailer-road 1s both; }
@keyframes la-trailer-level {
  0% { transform: translate(0px, 10.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 70% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { transform: translate(0px, 10.5px); animation-timing-function: steps(1, end); }
  96.1%, 100% { transform: none; }
}
@keyframes la-trailer-load {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@keyframes la-trailer-road {
  0% { opacity: 0; stroke-dashoffset: 16; animation-timing-function: steps(1, end); }
  19% { opacity: 1; stroke-dashoffset: 16; animation-timing-function: cubic-bezier(.45, .1, .6, .9); }
  82% { opacity: 1; stroke-dashoffset: -19; animation-timing-function: steps(1, end); }
  82.1%, 100% { opacity: 0; stroke-dashoffset: -19; }
}
@media (prefers-reduced-motion: reduce) { .la-trailer .la-trailer__level, .la-trailer .la-trailer__fx-load, .la-trailer .la-trailer__fx-road, .la-trailer .la-trailer__fx-over { animation: none !important; } }
`

export function TrailerIcon({ size = 24, animate, className, ...props }: TrailerIconProps) {
  const id = `la-trailer-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-trailer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-load`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-trailer__level" fill="#fff" stroke="none" d="M2 6h16v11H2z" />
          <g stroke="#000">
            <path d="M10 11.341V10" />
            <path d="M14 13v-3" />
            <path d="M6 11.341V10" />
          </g>
          <circle cx="8" cy="17" r="2.4" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-empty`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-trailer__fx-over">
            <path className="la-trailer__level" fill="#000" stroke="none" d="M2 6h16v11H2z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-load)`}>
        <path className="la-trailer__fx-load" fill="currentColor" stroke="none" d="M18 17V8a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2z" />
      </g>
      <g mask={`url(#${id}-empty)`}>
        <path d="M10 11.341V10" />
        <path d="M14 13v-3" />
        <path d="M6 11.341V10" />
      </g>
      <path d="M18 17V8a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
      <path d="M22 15v1a1 1 0 0 1-1 1H10" />
      <circle cx="8" cy="17" r="2" />
      <path className="la-trailer__fx-road" pathLength={18} strokeDasharray="2.5 3.5 2.5 3.5 2.5 100" d="M21 22.5H3" />
    </svg>
  )
}

export default TrailerIcon
